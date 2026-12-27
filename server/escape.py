"""Timed co-op survival, sharing the defense armory and its combat protocol."""

import math
import random

if __package__:
    from . import defense as df, stairs, horde
else:
    import defense as df
    import stairs, horde


DURATION = 300


def join(s, player):
    stats = player.mode_stats
    # A new connection gets a new player id. The locker follows the guest.
    wave, hp = stats.pop("life", (None, 100))
    player.hp = hp if wave == s["wave"] and s["phase"] in ("fight", "lost") else 100
    if s["phase"] == "lost":
        player.hp = 0
    if 0 < player.hp < 100:
        stats["regen_at"] = s["clock"] + 5
    s["vitals"][player.id] = player.hp


def leave(s, player):
    s["vitals"].pop(player.id, None)
    s["lockers"][player.guest].update(life=(s["wave"], player.hp),
                                      deaths=player.mode_stats.get("deaths", 0))


def report(s):
    hp = s["vitals"]
    dead = [pid for pid, value in hp.items() if value <= 0]
    return dict(escape=True, alive=len(hp) - len(dead), eliminated=dead, vitals=hp.copy(),
                theme="生化大逃亡")


async def rally(hub, room, players):
    s = room.mode_state
    arena = df.field(s)
    spawn, yaw = getattr(arena.geometry, "SPAWN", (arena.home, .32))
    for p in players:
        p.hp = s["vitals"][p.id] = 100
        p.mode_stats.pop("threat_after", None)
        p.mode_stats.pop("regen_at", None)
        await hub.broadcast_fun(["hp", p.id, p.name, 100], room_id=room.id)
    await hub.broadcast_fun(["df_move", spawn, yaw], room_id=room.id)


async def health(hub, room, players, attacks):
    """Apply damage after guard resolution. Client HP echoes never affect survival."""
    s = room.mode_state
    clock = s["clock"]
    damage = {}
    for event in attacks:
        if event[0] == "hit":
            pid = event[2]
            damage[pid] = damage.get(pid, 0) + event[3]
    for p in players:
        stats = p.mode_stats
        if p.hp > 0 and p.id in damage:
            p.hp = max(0, p.hp - damage[p.id])
            stats["regen_at"] = clock + 5
            if not p.hp:
                stats["deaths"] = stats.get("deaths", 0) + 1
                p.charge_start = None
                await df.stop_spin(hub, p)
        elif 0 < p.hp < 100 and clock >= stats.get("regen_at", math.inf):
            p.hp = min(100, p.hp + 2)
            stats["regen_at"] = clock + .5
        if s["vitals"].get(p.id) != p.hp:
            s["vitals"][p.id] = p.hp
            s["sync"] = 0
            await hub.broadcast_fun(["hp", p.id, p.name, p.hp], room_id=room.id)


def ground(arena, walkable, x, z):
    if arena is df.ATRIUM:
        # The raised courtyard and slanted arch steps are absent from outdoor nav.
        if -122 <= x <= -90 and -226 <= z <= -198:
            return 2.18 if arena.geometry.supports((x, 2.18, z), 1.6) else None
        if -198 < z < -193 and abs(x + 100.4 - .38 * (z + 193)) < 3.3:
            return .06 + (-193 - z) * .42
        return .12 if walkable(x, z) else None
    if arena.terrain_height:
        return arena.geometry.geometry.surface(x, z)
    return arena.home[1] if walkable(x, z) else None


def spawn(room, targets, walkable):
    """Pressure different survivors. Bound sampling even inside a sealed building."""
    s = room.mode_state
    arena = df.field(s)
    _, center = random.choice(tuple(targets.values()))
    for _ in range(16):
        a, radius = random.uniform(0, math.tau), random.uniform(13, 29)
        x, z = center[0] + math.sin(a) * radius, center[2] + math.cos(a) * radius
        y = ground(arena, walkable, x, z)
        if y is None or any(math.dist((x, y, z), pos) < 11 for _, pos in targets.values()):
            continue
        break
    else:
        return
    wave = s["wave"]
    s["serial"] += 1
    n = s["serial"]
    kinds = ("infected", "infected", "infected", "sprinter", "leaper", "spitter")
    if wave > 1:
        kinds += df.ASSAULTS[(wave - 2) % len(df.ASSAULTS)][1]
    kind = random.choice(kinds)
    name, scale, pace, damage = df.SPECIES[kind]
    hp = round((48 + min(22, wave - 1) * 13) * scale)
    room.zombies.append(dict(
        campus=arena.campus, id=64001 + (n - 1) % 1534, name=f"{name}·{n}", type=kind,
        hp=hp, max_hp=hp, x=x, y=y, z=z, ground=y, d=0, lane=0, yaw=a + math.pi,
        jump_start=0, leap=0, speed=pace, velocity=0, damage=damage, slow=0, scan=s["clock"] + .65,
        rift=False, boss=False, turn=random.choice((-1, 1)), check=s["clock"] + 6,
        previous=(x, z), leap_at=s["clock"] + random.uniform(1, 4),
    ))


def pursue(z, arena, surface, targets, climb, clock, dt, wave, state):
    step = dt * z["speed"] * (3.5 + min(1.5, wave * .13))
    if z["slow"] > clock:
        step *= .5
    if "_stairs" in z:
        pid, goal = climb or (None, None)
        stairs.advance(z, goal, targets[pid][1] if goal else None, step)
        z["ground"] = z["y"]
        return
    x, depth = z["x"], z["z"]
    here = (x, z["y"], depth)
    _, target = min(targets.values(), key=lambda item: math.dist(here, item[1]))
    dx, dz = target[0] - x, target[2] - depth
    distance = math.hypot(dx, dz)
    if clock >= z["check"]:
        # Recycle stranded enemies without awarding a kill or growing the roster.
        stuck = distance > 3 and math.dist((x,depth),z["previous"]) < .9
        z["_stalls"] = z.get("_stalls",0)+1 if stuck else 0
        if distance > 65 or z["_stalls"] >= 2:
            z["dead"] = True
            return
        z.update(check=clock + 6, previous=(x, depth))
    if clock >= z["leap_at"] and 3 < distance < 10 and z["type"] not in df.AIR:
        z["leap"] = clock
        z["leap_at"] = clock + random.uniform(3, 6)
    elapsed = clock - z["leap"]
    jump = z["leap"] and elapsed < .72
    if jump:
        step *= 1.85 if z["type"] == "leaper" else 1.35
    dx,dz=horde.steer(z,target,surface,clock,state)
    reserve = 0 if z.get("_detour") or abs(z["ground"]-target[1])>1.2 else 1.25
    step = min(step, max(0, math.hypot(dx,dz) - reserve))
    bearing = math.atan2(dx, dz)
    for offset in (0, .75, -.75, 1.5, -1.5):
        angle = bearing + offset * z["turn"]
        nx, nz = x + math.sin(angle) * step, depth + math.cos(angle) * step
        mid = surface((x+nx)*.5, (depth+nz)*.5)
        y = surface(nx,nz)
        if mid is None or y is None or abs(mid-z["ground"])>.43 or abs(y-mid)>.43:
            continue
        z.update(x=nx, z=nz, ground=y, yaw=angle)
        break
    z["y"] = z["ground"]
    if jump:
        z["y"] += (1.42 if z["type"] == "leaper" else .89) * math.sin(math.pi * elapsed / .72)
    elif z["type"] in df.AIR:
        z["y"] += 1.06 + .19 * math.sin(clock * 3 + z["id"])


def separate(mobs, arena, walkable):
    """A local hash keeps space between attackers without scanning every pair."""
    grid = {}
    for mob in mobs:
        if mob.get("dead") or "_stairs" in mob or "_stack" in mob:
            continue
        x, z, y = mob["x"], mob["z"], mob["ground"]
        i, j = math.floor(x), math.floor(z)
        px = pz = 0
        for a in (i - 1, i, i + 1):
            for b in (j - 1, j, j + 1):
                for other in grid.get((a, b), ()):
                    dx, dz = x - other["x"], z - other["z"]
                    d2 = dx * dx + dz * dz
                    if d2 >= 1 or abs(other["ground"] - y) > 1:
                        continue
                    d = math.sqrt(d2) or .01
                    push = min(.22, 1 - d) / d
                    px += push * dx
                    pz += push * dz
        if px or pz:
            f = .22 / max(.22, math.hypot(px, pz))
            nx, nz = x + px * f, z + pz * f
            ny = ground(arena, walkable, nx, nz)
            if ny is not None and abs(ny - y) < .25:
                mob.update(x=nx, z=nz, y=mob["y"] + ny - y, ground=ny)
        grid.setdefault((i, j), []).append(mob)


def chase(mode, room, targets, dt):
    s = room.mode_state
    arena = df.field(s)
    clock = s["clock"]
    walkable = mode.walkable if arena is df.ATRIUM else arena.geometry.walkable
    s["spawn"] -= dt
    cap = min(44, 12 + 5 * len(targets) + 2 * s["wave"])
    if len(room.zombies) < cap and s["spawn"] <= 0:
        spawn(room, targets, walkable)
        s["spawn"] = max(.35, 1.15 - .1 * len(targets) - .06 * s["wave"])
    climbs, elevated = {}, {}
    if arena is df.ATRIUM:
        elevated = {pid: node for pid, (_, pos) in targets.items()
                    if pos[1] > .8 and (node := stairs.nearest(pos,arena.geometry.visible))}
        climbs = stairs.assign(room.zombies, elevated, mode.nav, clock, 55, limit=5)
    surface = (lambda x,z: ground(arena,walkable,x,z)) if arena is df.ATRIUM else arena.geometry.geometry.surface
    # Other campuses model climbable stairs as a continuous height field.
    # A survivor already on a walkable tread needs no human ladder.
    routed = set(elevated)
    for pid, (_, (x, y, z)) in targets.items():
        if pid not in routed and 1.45 < y < 8:
            floor = surface(x, z)
            if floor is not None and abs(y - floor) < .5:
                routed.add(pid)
    columns = horde.towers(s, room.zombies, {pid: p for pid, (_, p) in targets.items()},
                           routed, clock, dt, arena.geometry.visible)
    attacks, effects = [], []
    df.resolve_bolts(s, targets, attacks, effects)
    for z in room.zombies:
        if z.get("dead"):
            continue
        if z["id"] in columns:
            pid=columns[z["id"]]
            if pid is not None and z.get("frozen",0)<=clock:
                df.passing_attack(z,{pid:targets[pid]},clock,walkable,attacks,s)
            continue
        if z["type"] in df.RANGED and df.ranged_attack(z, s, targets, effects):
            continue
        if z.get("frozen", 0) > clock:
            continue
        striking, _ = df.passing_attack(z, targets, clock, walkable, attacks, s)
        if not striking:
            pursue(z, arena, surface, targets, climbs.get(z["id"]), clock, dt, s["wave"], s)
    separate(room.zombies, arena, walkable)
    return attacks, effects


async def tick(mode, hub, room, players, now, dt):
    s = room.mode_state
    clock = s["clock"]
    s["wait"] = max(0, round(s["wait"] - dt, 9))
    targets = {p.id: (p, pos) for p in players if p.hp > 0 and (pos := p.position())}
    before = s["serial"]
    dirty = False
    if s["wait"] and targets:
        if s["drop_at"] is not None and clock >= s["drop_at"]:
            df.drop_crates(s, len(players))
            dirty = True
        attacks, effects = chase(mode, room, targets, min(.2, dt))
        await df.send_attacks(hub, room, now, targets, attacks, effects)
        await health(hub, room, players, attacks)
    if before != s["serial"] or any(z.get("dead") for z in room.zombies):
        room.zombies[:] = [z for z in room.zombies if not z.get("dead")]
        dirty = True
    survived = any(p.hp > 0 for p in players)
    if not s["wait"] or not survived:
        room.zombies.clear()
        for key in ("_perches", "_columns", "_next_column", "_planned"):
            s.pop(key, None)
        s["shots"].clear()
        s["bolts"].clear()
        dirty = True
        if survived:
            s.update(phase="break", wait=df.BREAK_SECONDS, bonus=(70, 0), income=s["income"] + 70)
            await rally(hub, room, players)
        else:
            s.update(phase="lost", wait=0, vitals={p.id: 0 for p in players})
            s["crates"].clear()
            for p in players:
                p.mode_stats.pop("supply", None)
    if dirty:
        await hub.broadcast_roster(room.id)
    if dirty or clock >= s["sync"]:
        s["sync"] = clock + .4
        await hub.broadcast_fun(["df_state", df.status(room, False)], room_id=room.id)
    return hub._npc_move_packet_locked(room.zombies)
