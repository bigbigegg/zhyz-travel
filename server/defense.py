"""Cooperative campus defense. Positions and combat are simulated at room tick rate."""

from __future__ import annotations

from importlib import import_module
from pathlib import Path
import json
import math
import random
import time
from bisect import bisect_right
from functools import lru_cache

if __package__:
    from . import escape
    from . import defense_geometry as geometry, defense_zh2z as second
    from . import defense_sysu as university, campus_geometry as outdoor
    from .defense_routes import ROADS, active_routes, choose_lane
else:
    import escape
    import defense_geometry as geometry, defense_zh2z as second
    import defense_sysu as university, campus_geometry as outdoor
    from defense_routes import ROADS, active_routes, choose_lane

ROAD, EAST, WEST = ROADS[:3]
# One combat metre in campus coordinates. Keep geometry and navigation in their native space.
UNIT = 1.3


def lengths(road):
    result = [0.0]
    for a, b in zip(road, road[1:]):
        result.append(result[-1] + math.dist(a, b))
    return result


# Magazine capacity and reload time. The shotgun inserts one shell per interval.
CAPACITY = (200, 8, 6, 0, 0, 30, 5, 12, 30, 7, 100, 50, 40, 30, 1)
RELOAD = (3.4, 0.46, 3.05, 0, 0, 1.86, 2.65, 1.46, 2.22, 1.75, 3.85, 2.48, 2.62, 2.04, 3.35)
SPIN_UP, SPIN_DOWN = 0.48, 0.72
FIRE_GRACE = 0.025
PRICES = (390, 145, 310, 0, 0, 0, 265, 0, 180, 95, 285, 155, 230, 195, 420)
UPGRADE_COSTS = (160, 320)
# Reserves exclude the loaded magazine. Slot 4 holds individual grenades.
RESERVE = (600, 56, 18, 0, 2, 240, 35, 72, 210, 49, 400, 300, 240, 240, 6)
DEPOT_REACH = 3.5
SHOP_RADIUS = 12 * UNIT
START_FUNDS = 40
JOIN_ALLOWANCE = 600
WEAPON_POWER = (1, 1.35, 1.8)
ARMOR_POWER = (1, 1.15, 1.3)
EFFECT_RANGE = (1, 1.1, 1.2)
TOWER_POWER = (1, 1.58, 2.16)
TOWER_RANGE = (1, 1.08, 1.16)
GATLING, SWORD, GRENADE = 0, 3, 4
RPG = 14
BLAST_RADIUS = {2: 8, GRENADE: 10, RPG: 11}
# Stable network IDs; the throwable is separate from the five cycling slots.
WEAPON_GROUPS = ((5, 8, 13), (10, 12, GATLING), (11,), (6,), (1,), (2, RPG))
PRIMARY = tuple(k for group in WEAPON_GROUPS for k in group)
SIDEARMS = (7, 9)
WEAPON_SLOTS = (PRIMARY, PRIMARY, PRIMARY, SIDEARMS, (SWORD,))
STARTING_LOADOUT = (5, None, None, 7, SWORD, GRENADE)
STARTING_OWNED = (5, 7)
# cooldown, reach, damage
GUNS = (
    (0.05, 68, 14),
    (0.68, 24, 115),
    (1.24, 76, 162),
    (0.4, 3.45, 95),
    (3.8, 28, 210),
    (0.11, 78, 26),
    (1.05, 110, 285),
    (0.165, 39, 35),  # USP
    (0.123, 75, 36),  # AK-47
    (0.335, 52, 82),  # Desert Eagle
    (0.095, 72, 29),  # M60
    (0.076, 42, 22),  # Thompson
    (0.105, 82, 32),  # RPK
    (0.094, 70, 25),  # QBZ-95
    (0.9, 105, 440),  # RPG
)
# cost, reach, cooldown, damage
TOWERS = (
    (65, 24, 0.52, 14),
    (55, 16, 1.2, 4),
    (90, 21, 1.85, 35),
    (85, 48, 1, 108),
    (165, 65, 2.4, 135),
    (95, 13, 0.36, 14),
    (115, 23, 0.95, 32),
    (145, 50, 2.9, 85),
    None,  # 8 and 9 remain the rotary and laser model / sound IDs.
    None,
    (85, 19, 2.1, 7),
    (105, 22, 2.4, 11),
    None,  # 12 is the first stage of the anti-armour gun.
    (160, 39, 2.25, 54),
    (45, 4, 1.18, 70),
)
# The construction ID stays stable for placement, upgrades, repair and refunds.
# Stage IDs select meshes, muzzle effects and sound without adding shop entries.
TOWER_GROUPS = ((0, 6, 13), (1, 10, 14), (2, 5, 11), (3, 4, 7))
BUILDABLE = frozenset(k for group in TOWER_GROUPS for k in group)
TOWER_FORMS = {0: (0, 8, 9), 4: (12, 4, 4)}
CANNON_DELAY = (TOWERS[0][2], .32, .30)
CANNON_RAMP = (0, .05, .1)
ANTI_ARMOR = 1.75
# Fixed collision envelopes in model metres, independent of the rotating barrel.
TOWER_HEIGHTS = (1.9, 2.5, 2, 2.1, 1.9, 2, 2.8, 2.7, 1.9, 2.1, 2.8, 2.4, 2, 2.1, .34)
MAX_TOWERS = 36
WAVES = (165, 24, 30, 36, 44)
MAX_LIVE = 36
RUSH_LIVE = 72
REFIT_INTERVAL = 10
INTERACT_REACH = 3 * UNIT
HUNT_REACH = 9 * UNIT
HUNT_LIMIT = 12  # Keep one player from diverting an entire wave.
REBUILD_COST = 30
BOSS_INTERVAL = 5
SIEGE_STOP = 26.0  # Outside the arch, with room for the brood's front legs.
SIEGE_PERIOD = 9.0
COUNTDOWN_SECONDS = 10
BREAK_SECONDS = 15
WAIT_PHASES = ("break", "countdown")
CRATE_REACH = 2.7 * UNIT
SUPPLIES = {"orbital": 2, "frost": 1, "repair": 1}
TOWER_REPLIES = {"df_build": "df_built", "df_remove": "df_removed", "df_relocate": "df_relocated"}


def wave_size(wave):
    # An opening swarm of fragile infected precedes the mixed formations.
    if wave <= len(WAVES):
        return WAVES[wave - 1]
    cycle, stage = divmod(wave - 1, BOSS_INTERVAL)
    return min(84, 34 + 4 * cycle + stage * 3)


def start_wave(s, count):
    wave = s["wave"] + 1
    s.update(phase="fight", wave=wave, left=wave_size(wave), spawn=0, wait=0, scale=1 + 0.52 * (count - 1))
    if s.get("escape"):
        s.update(wait=escape.DURATION, left=0, sync=0)
    # Keep unclaimed drops through the next wave. Roll once per room, never per tick.
    s["crates"] = {i: c for i, c in s["crates"].items() if c["wave"] >= wave - 1}
    if wave == 1 or wave % BOSS_INTERVAL == 0 or wave - s["last_drop"] >= 3 or random.random() < .55:
        s["drop_at"] = s["clock"] + random.uniform(2, 6)
    else:
        s["drop_at"] = None


def drop_crates(s, count):
    # Known flat courtyard around the objective. Never place a crate inside a tower.
    s["drop_at"] = None
    home = field(s).home
    spots = [(round(home[0] + dx, 2), home[1], round(home[2] + dz, 2))
             for dx in (-8, -5, -2, 2, 5, 8) for dz in (-4, 0, 4, 8)
             if 5 <= math.hypot(dx, dz) <= 10]
    random.shuffle(spots)
    occupied = list(field(s).posts) + [t["pos"] for t in s["towers"].values()] + [c["pos"] for c in s["crates"].values()]
    needed = (count + 1) // 2
    for pos in spots:
        if not needed or len(s["crates"]) >= 6:
            break
        if math.dist(pos, field(s).depot) <= DEPOT_REACH + CRATE_REACH:
            continue
        if field(s) is not ATRIUM and not field(s).geometry.walkable(pos[0], pos[2], .8):
            continue
        if any(math.dist(p, pos) < 2.7 for p in occupied):
            continue
        s["next_crate"] += 1
        s["last_drop"] = s["wave"]
        s["crates"][s["next_crate"]] = {"pos": pos, "wave": s["wave"]}
        occupied.append(pos)
        needed -= 1


# Surveyed from the middle arch. The stair foot is oblique to the campus grid.
POSTS = ((-102.8, 2.16, -198.38), (-100.08, 2.16, -199.48))
POST_HEIGHT = 1.85
POST_RANGE = 112
POST_INTERVAL = .068
POST_BELT = 150  # ~10 seconds at full rate, no reload.
POST_HEAT = 100 / POST_BELT
POST_COOL = 36
POST_UNLOCK = 35
POST_DELAY = .18
WALL_YAW = .407
WALL_POS = (-100.0, .05, -192.48)
SIDE = (math.cos(WALL_YAW), -math.sin(WALL_YAW))

# Stair-local coordinates: eight contiguous panels, four staggered forward
# positions and two angled returns. Each is separately destructible.
def cover_panel(offset, gap, angle, hp, kind, height):
    x = WALL_POS[0] + offset * SIDE[0] - gap * SIDE[1]
    z = WALL_POS[2] + offset * SIDE[1] + gap * SIDE[0]
    # The raised traffic island starts just behind the first pair of sandbags.
    y = .195 if gap > 6 else .063 if offset in (-7.8,10.4) else WALL_POS[1]
    return ((round(x, 2), y, round(z, 2)), hp, kind, WALL_YAW + angle, height)


FILES = (0, -2.6, 2.6, -5.2, 5.2, -7.8, 7.8, 10.4)
FRONT = {1: (8, 7.35), 2: (9, 7.35), 3: (10, 4.1), 4: (11, 4.1)}
BARRIERS = (
    cover_panel(FILES[0], .55, 0, 150, "plate", 1.08),
    cover_panel(FILES[1], .55, 0, 180, "concrete", 1.2),
    cover_panel(FILES[2], .55, 0, 170, "bags", .99),
    cover_panel(FILES[3], .55, 0, 150, "bags", .99),
    cover_panel(FILES[4], .55, 0, 180, "concrete", 1.2),
    cover_panel(FILES[5], .55, 0, 160, "gabion", 1.32),
    cover_panel(FILES[6], .55, 0, 150, "plate", 1.08),
    cover_panel(FILES[7], .55, 0, 160, "gabion", 1.32),
    *(cover_panel(FILES[i], gap, .25 if i % 2 else -.25, 90,
                  "sand" if gap > 6 else "gabion", 1.32)
      for i, (_, gap) in FRONT.items()),
    cover_panel(-9.15, 1.85, 1.36, 120, "plate", 1.08),
    cover_panel(11.75, 1.85, -1.36, 120, "plate", 1.08),
)
# The two outermost files round the end caps before reaching the main line.
APPROACH = {**FRONT, 5: (12, 3.05), 7: (13, 3.05)}


def behind_cover(s, start, end, solid=False):
    return blocking_panel(s, start, end, solid) is not None


def blocking_panel(s, start, end, solid):
    """Ground movement cannot cross even a damaged bottom course."""
    if field(s) is ATRIUM and (min(start[2], end[2]) > -179 or max(start[2], end[2]) < -199):
        return None
    dx, dy, dz = (b-a for a,b in zip(start, end))
    first, section = 1, None
    for i, hp in enumerate(s["walls"]):
        if not hp:
            continue
        (x, y, z), maximum, _, _, height = field(s).barriers[i]
        c, sn = field(s).axes[i]
        speed = dx*sn + dz*c
        if abs(speed) < 1e-6:
            continue
        t = ((x-start[0])*sn + (z-start[2])*c) / speed
        if 0 < t < first and abs((start[0]+dx*t-x)*c - (start[2]+dz*t-z)*sn) <= 1.3:
            if solid or y <= start[1] + .93 + dy*t <= y + height*math.ceil(hp*3/maximum)/3:
                first, section = t, i
    return section


CONFIG = {
    "posts": POSTS, "postHeight": POST_HEIGHT, "postReach": INTERACT_REACH, "postRange": POST_RANGE,
    "postYaw": (.33, .20), "postDelay": POST_DELAY, "postInterval": POST_INTERVAL, "postCool": POST_COOL, "postUnlock": POST_UNLOCK,
    "barriers": BARRIERS, "repairReach": INTERACT_REACH, "rebuildCost": REBUILD_COST,
    "refitInterval": REFIT_INTERVAL,
    "crateReach": CRATE_REACH,
    "roads": ROADS,
    "unit": UNIT,
    "capacity": CAPACITY,
    "weaponGroups": WEAPON_GROUPS,
    "sidearms": SIDEARMS,
    "loadout": STARTING_LOADOUT,
    "owned": STARTING_OWNED,
    "spinUp": SPIN_UP,
    "spinDown": SPIN_DOWN,
    "prices": PRICES,
    "shopRadius": SHOP_RADIUS,
    "reserve": RESERVE,
    "depotReach": DEPOT_REACH,
    "upgradeCosts": UPGRADE_COSTS,
    "weaponPower": WEAPON_POWER,
    "armorPower": ARMOR_POWER,
    "blastRadius": BLAST_RADIUS,
    "effectRange": EFFECT_RANGE,
    "towerHeights": TOWER_HEIGHTS,
    "towerPower": TOWER_POWER,
    "towerRange": TOWER_RANGE,
    "maxTowers": MAX_TOWERS,
    "reload": RELOAD,
    "guns": GUNS,
    "towers": TOWERS,
    "towerGroups": TOWER_GROUPS,
    "towerForms": TOWER_FORMS,
    "cannonDelay": CANNON_DELAY,
    "cannonRamp": CANNON_RAMP,
    "antiArmor": ANTI_ARMOR,
    "bossInterval": BOSS_INTERVAL,
}


class Battlefield:
    """Immutable route tables shared by rooms. Never switch the global world on join."""
    def __init__(self, campus, roads, posts, barriers, yaw, collision):
        self.campus, self.roads, self.posts, self.barriers = campus, roads, posts, barriers
        self.home, self.yaw, self.geometry = roads[0][-1], yaw, collision
        self.terrain_height = getattr(collision, "terrain_height", None)
        self.depot = getattr(collision, "DEPOT", (-112.4, 2.18, -212.9))
        self.axes = tuple((math.cos(b[3]), math.sin(b[3])) for b in barriers)
        self.distances = tuple(map(lengths, roads))
        self.ends = tuple(d[-1] for d in self.distances)
        self.rifts = tuple(end-min(left, end*.78) if campus != "zhyz" else end-left
                           for end, left in zip(self.ends, (65, 66, 92, 116, 73, 64)))

    def config(self):
        return dict(CONFIG, campus=self.campus, depot=self.depot, posts=self.posts, barriers=self.barriers, roads=self.roads,
                    postYaw=self.yaw, spawn=getattr(self.geometry, "SPAWN", None),
                    rifts=[sample(d, lane, self) for lane, d in enumerate(self.rifts)])


ATRIUM = Battlefield("zhyz", ROADS, POSTS, BARRIERS, CONFIG["postYaw"], geometry)
CAMPUSES = json.loads((Path(__file__).resolve().parents[1] / "maps/catalog.json").read_text(encoding="utf-8"))
FIELDS = {"zhyz": ATRIUM}
for campus in CAMPUSES:
    if campus == "zhyz":
        continue
    module = import_module(f".defense_{campus}", __package__) if __package__ else import_module(f"defense_{campus}")
    FIELDS[campus] = Battlefield(campus, module.ROADS, module.POSTS, module.BARRIERS, module.YAW, module)
PLAZA, SYSU = FIELDS["zh2z"], FIELDS["sysu"]


def field(state):
    return FIELDS.get(state.get("campus"), ATRIUM) if state else ATRIUM


def remaining(z):
    return field(z).ends[z["lane"]] - z["d"]


def sample(distance, lane=0, arena=ATRIUM):
    road, points = arena.roads[lane], arena.distances[lane]
    i = min(len(road) - 2, bisect_right(points, distance) - 1)
    a, b = road[i : i + 2]
    t = (distance - points[i]) / (points[i + 1] - points[i])
    pos = [round(v + (w - v) * t, 2) for v, w in zip(a, b)]
    if arena.terrain_height:
        pos[1] = round(arena.terrain_height(pos[0], pos[2]), 3)
    return pos, math.atan2(b[0] - a[0], b[2] - a[2])


# Measured from the crystal along each cleared path. A rift starts partway
# along its existing road, so navigation, turret priority and travel agree.
DISTANCES, ENDS, RIFT_START, COVER_AXES = ATRIUM.distances, ATRIUM.ends, ATRIUM.rifts, ATRIUM.axes
CONFIG["rifts"] = [sample(d, lane) for lane, d in enumerate(RIFT_START)]


@lru_cache(maxsize=32)
def rift_lanes(wave):
    plan = active_routes(wave)
    count = 3 if wave % BOSS_INTERVAL == 0 else 1 if wave < 3 else 2
    return tuple(plan[(wave - 1 + i) % 3] for i in range(count))


@lru_cache(maxsize=32)
def rift_schedule(wave):
    # Every third reinforcement uses a portal. Keep the boss at the south gate.
    lanes = rift_lanes(wave)
    if wave == 1:
        # Feed the first rush through the nearby breach before the gate columns arrive.
        # Dispatch the long routes first. End with nearby ranks, not stragglers.
        gates = {0, 1, 2, *range(5, 35, 2), 84, 87, 90}
        return {i: lanes[0] for i in range(wave_size(wave)) if i not in gates}
    end = wave_size(wave) - int(wave % BOSS_INTERVAL == 0)
    return {i: lanes[n % len(lanes)] for n, i in enumerate(range(5, end, 3))}


def rifts_remaining(wave, spawned):
    counts = dict.fromkeys(rift_lanes(wave), 0)
    for i, lane in rift_schedule(wave).items():
        if i >= spawned:
            counts[lane] += 1
    return [(lane, count) for lane, count in counts.items() if count]


def position(z):
    return z["x"], z["y"], z["z"]


def fresh(room):
    room.zombies.clear()
    arena = FIELDS.get(getattr(room, "campus", None), ATRIUM)
    room.mode_state = {
        "campus": arena.campus,
        "phase": "ready",
        "wave": 0,
        "hp": 100,
        "cash": 150, "income": START_FUNDS, "lockers": {},
        "bonus": (0, 0),
        "unlimited": getattr(room, "unlimited", False),
        "kills": 0, "frags": {},
        "left": 0,
        "wait": 0.0,
        "spawn": 0.0,
        "serial": 0,
        "towers": {},
        # Keep stale requests from a previous match from targeting a new tower.
        "next_tower": room.mode_state.get("next_tower", 0),
        "next_crate": room.mode_state.get("next_crate", 0),
        "crates": {}, "drop_at": None, "last_drop": 0,
        "shots": [], "bolts": [],
        "walls": [b[1] for b in arena.barriers],
        "mounts": [dict(owner=None, heat=0, at=0, hot=False, ready=0) for _ in arena.posts],
        "sync": 0.0,
        "clock": 0.0,
    }
    if getattr(room, "escape", False):
        room.mode_state.update(escape=True, vitals={}, mounts=[], walls=[])


def status(room, include_towers=True):
    s = room.mode_state
    alive = [z for z in room.zombies if not z.get("dead")]
    lead = None if s.get("escape") else min(alive, key=remaining, default=None)
    route_wave = s["wave"] + (s["phase"] == "ready" or s["phase"] in WAIT_PHASES)
    payload = {
        "phase": s["phase"],
        "wave": s["wave"],
        "hp": s["hp"],
        "cash": s["cash"], "income": s["income"], "bonus": s["bonus"],
        "kills": s["kills"],
        "remaining": len(alive) + s["left"],
        "walls": s["walls"][:],
        "wear": {i: t["hp"] for i, t in s["towers"].items() if t.get("hp", 100) < 100},
        "hasTargets": bool(alive),
        "wait": math.ceil(s["wait"]),
        "distance": round(remaining(lead) / UNIT) if lead else None,
        "lane": lead["lane"] % 3 if lead else None,
        "riftLead": bool(lead and lead.get("rift")),
        "rifts": [] if s.get("escape") or s["phase"] == "lost" else rifts_remaining(
            route_wave, wave_size(route_wave) - s["left"] if s["phase"] == "fight" else 0
        ),
        "routes": [] if s.get("escape") else active_routes(route_wave),
        "nextRoutes": [] if s.get("escape") else active_routes(route_wave + 1),
        "unlimited": s["unlimited"],
        "crates": [[i, c["pos"]] for i, c in s["crates"].items()],
    }
    if s.get("escape"):
        payload.update(escape.report(s), seats=[])
        if include_towers:
            payload["towers"] = []
        return payload
    payload["theme"] = wave_plan(route_wave)[0]
    if s["phase"] == "ready" or s["phase"] in WAIT_PHASES:
        payload["intel"] = forecast(route_wave, s["serial"])
    payload["seats"] = [m["owner"] for m in s["mounts"]]
    boss = next((z for z in alive if z.get("boss")), None)
    if boss:
        payload["boss"] = [boss["id"], boss["hp"], boss["max_hp"],
                           round(remaining(boss)/UNIT), math.ceil(boss.get("siege", 0))]
    if include_towers:
        payload["towers"] = [[i, t["kind"], t["level"], t["pos"]] for i, t in s["towers"].items()]
    return payload


# HP multiplier, pace and damage at the crystal. Rotate the starting point with
# the room serial so that fast/heavy enemies don't always take the same turn.
SPECIES = {
    "stalker": ("伏行异种", 0.84, 1.12, 8),
    "scout": ("浮空哨兵", 0.74, 1.18, 9),
    "herald": ("唤群者", 1.15, 0.92, 12),
    "brood": ("巢母", 7, 0.72, 25),
    "infected": ("感染者", 1, 1, 10),
    "sprinter": ("疾行尸", 0.72, 1.38, 8),
    "leaper": ("跃行异种", 0.93, 1.15, 10),
    "brute": ("重装感染者", 2.35, 0.8, 22),
    "mantis": ("断刃螳", 1.07, 1.02, 11),
    "manta": ("雷翼鳐", 0.89, 1.24, 9),
    "bastion": ("盾角犀", 2.1, 0.76, 20),
    "hound": ("脊猎犬", 0.77, 1.21, 8),
    "oracle": ("垂星祭司", 1.34, 0.88, 13),
    "spitter": ("裂囊蛛", .85, 1.04, 9),
    "lancer": ("棱光猎手", 1.14, .94, 12),
}
OPENING = ("infected", "infected", "infected", "infected", "sprinter")

# Separate rotations keep boss escorts independent of normal wave themes.
# A short motif distributes escorts through the formation instead of a single clump.
ASSAULTS = (
    ("猎群突袭", ("hound", "sprinter", "hound", "leaper", "hound")),
    ("酸雨伏击", ("spitter", "infected", "spitter", "stalker", "infected")),
    ("低空封锁", ("scout", "manta", "leaper", "scout", "manta")),
    ("棱光狙击", ("lancer", "stalker", "lancer", "hound", "stalker")),
    ("破阵重甲", ("bastion", "infected", "infected", "brute", "infected", "infected")),
    ("刃潮冲锋", ("mantis", "sprinter", "mantis", "herald", "sprinter")),
    ("祭司夜巡", ("oracle", "scout", "stalker", "oracle", "stalker")),
    ("地面潜袭", ("stalker", "leaper", "stalker", "hound")),
    ("交叉火力", ("spitter", "lancer", "sprinter", "spitter", "sprinter")),
    ("雷翼风暴", ("manta", "herald", "manta", "scout", "manta")),
    ("铁壁推进", ("brute", "infected", "spitter", "infected", "brute", "infected")),
    ("狂热奔袭", ("sprinter", "leaper", "herald", "sprinter", "leaper")),
)
ESCORTS = (
    ("巢母降临", ("infected", "hound", "spitter", "infected", "hound")),
    ("巢母禁卫", ("bastion", "scout", "lancer", "scout", "scout")),
    ("巢母怒潮", ("mantis", "oracle", "leaper", "mantis", "leaper")),
)


def wave_plan(wave):
    if wave == 1:
        return "尸潮压境", OPENING
    bosses, stage = divmod(wave, BOSS_INTERVAL)
    if not stage:
        return ESCORTS[(bosses-1) % len(ESCORTS)]
    return ASSAULTS[(wave-2-bosses) % len(ASSAULTS)]


AIR = frozenset(("scout", "manta", "oracle"))
ARMORED = frozenset(("brute", "brood", "bastion"))
# Shared with rendering so each silhouette scales with its hit volume.
SIZES = {"brood": 4.6, "brute": 1.44, "sprinter": 0.89, "bastion": 1.52, "mantis": 1.08, "hound": 1.06}
CONFIG["enemySizes"] = SIZES


CONFIG["enemyNames"] = {k: v[0] for k, v in SPECIES.items()}


def wave_entry(w, index, serial):
    """One schedule for both the planning display and live spawns."""
    size = wave_size(w)
    boss = w % BOSS_INTERVAL == 0 and index == size - 1
    _, formation = wave_plan(w)
    kind = "brood" if boss else formation[serial % len(formation)]
    rift = rift_schedule(w).get(index)
    if rift is not None:
        return kind, rift
    # Release the short eastern flank in the second half.
    if boss or index < 3:
        gate = 0
    elif index >= size // 2 and index % 3 == 0:
        gate = 1
    else:
        gate = 2 if index % 2 else 0
    return kind, choose_lane(w, index, boss, gate)


@lru_cache(maxsize=32)
def forecast(wave, serial):
    counts = {}
    lanes = [0] * len(ROADS)
    for i in range(wave_size(wave)):
        kind, lane = wave_entry(wave, i, serial + i)
        counts[kind] = counts.get(kind, 0) + 1
        lanes[lane] += 1
    return {"wave": wave, "theme": wave_plan(wave)[0], "counts": counts, "lanes": lanes}


def spawn(room):
    s = room.mode_state
    w = s["wave"]
    index = wave_size(w) - s["left"]
    kind, lane = wave_entry(w, index, s["serial"])
    rift = index in rift_schedule(w)
    s["serial"] += 1
    n = s["serial"]
    boss = kind == "brood"
    name, scale, speed, damage = SPECIES[kind]
    extra = max(0, w - len(WAVES))
    if boss:
        # Long-range preparation, then a sustained team DPS check at the arch.
        hp = round((8000 + (w // BOSS_INTERVAL - 1) * 2400) * s["scale"])
    elif w == 1:
        # One rifle or Gatling round kills even in a full room.
        hp = 10 if kind == "sprinter" else 14
        damage = 1
    else:
        hp = round((66 + min(w, len(WAVES)) * 35 + extra * 21) * scale * s["scale"])
    start = field(s).rifts[lane] if rift else 0
    (x, y, z), yaw = sample(start, lane, field(s))
    room.zombies.append(
        {
            "campus": field(s).campus,
            "id": 64000 + 1 + (n - 1) % 1534,
            "name": f"{name}·{n}",
            "type": kind,
            "hp": hp,
            "max_hp": hp,
            "x": x,
            "y": y,
            "z": z,
            "d": start,
            "rift": rift,
            "lane": lane,
            "yaw": yaw,
            "jump_start": 0,
            "speed": speed, "velocity": 0,
            # Stable per-creature variation. Do not reroll a steering direction each tick.
            "flank": 1.3 + 9.7 * (2 * ((n * .618034 + .137) % 1) - 1),
            "drift": (n * .414214) % 1,
            "damage": damage,
            "slow": 0, "scan": s["clock"] + .5,
            "boss": boss,
        }
    )
    s["left"] -= 1
    # Opening ranks flow continuously. Later formations leave time to reload.
    if w == 1:
        s["spawn"] = .30
    else:
        s["spawn"] = max(.50, .84 - w * .044) + (1.05 if (index + 1) % 6 == 0 else 0)


def march_speed(wave, left, pace, nearby):
    # Late waves already add health and density. Limit stacked sprint and aura
    # bonuses before applying tower slows. Fast travel is for empty roads only.
    late = min(1.0, max(0, wave - 5) / 10)
    if left <= 52:
        base, cap = 3.6 - 0.6 * late, 5.6 - 1.2 * late
    elif left <= 110:
        base, cap = 7 - 1.6 * late, 10 - 3 * late
    else:
        base, cap = 16 - 5 * late, 20 - 6 * late
    if nearby:
        base, cap = min(base, 4.2), min(cap, 5.4)
    return min(cap, base * pace) * UNIT


def route_floor(z):
    # Flanking and pursuit take the monster off the centreline of sloped paths.
    arena = field(z)
    if arena.terrain_height:
        return arena.terrain_height(z["x"], z["z"])
    return sample(z["d"], z["lane"], arena)[0][1]


def close_enough(z, pos, distance, walkable):
    # Compare feet to the route surface, even for hovering monsters. The
    # outdoor ground grid excludes the raised landing and the arch steps.
    x, y, depth = pos
    if "ground" in z:
        floor = z["y"] if "_stack" in z else z["ground"]
        return abs(y - floor) <= 1.25 and abs(y - z["y"]) <= 2.05
    ground = route_floor(z)
    if abs(y - ground) > 1.25 or abs(y - z["y"]) > 2.05:
        return False
    if ground > 0.4 and -226 <= depth <= -192 and -122 <= x <= -90:
        return True
    steps = max(1, math.ceil(distance / 0.5))
    return all(walkable(z["x"] + (x - z["x"]) * i / steps,
                        z["z"] + (depth - z["z"]) * i / steps) for i in range(1, steps + 1))


def passing_attack(z, targets, clock, walkable, events, s=None):
    """Reserve a telegraphed strike. Recheck cover and dodges at contact."""
    def reachable(pos, distance):
        return (close_enough(z, pos, distance, walkable) and
                (s is None or (not behind_cover(s, position(z), pos, True)
                               and field(s).geometry.visible(position(z), pos, .93))))

    active = z.get("strike")
    if z.get("jam", 0) > clock:
        z.pop("strike", None)
        return False, False
    reach = (2.35 if z["boss"] else 1.7) * UNIT
    if active:
        target, due = active
        if clock < due:
            return True, True
        del z["strike"]
        # Recheck only the original target. A dodge must not hit a teammate.
        if target in targets:
            player, pos = targets[target]
            distance = math.hypot(pos[0] - z["x"], pos[2] - z["z"])
            if distance <= reach + 0.3 and reachable(pos, distance):
                damage = 26 if z["boss"] else 17 if z["type"] in ARMORED else 11
                events.append(["hit", z["id"], target, damage, z["name"], position(z)])
        return False, True

    nearby = False
    candidate = None
    best = reach
    for player, pos in targets.values():
        dx, dz = pos[0] - z["x"], pos[2] - z["z"]
        d2 = dx * dx + dz * dz
        if d2 > (12 * UNIT) ** 2 or abs(pos[1] - z["y"]) > 2.05:
            continue
        nearby = True
        if (d2 > best * best or clock < z.get("strike_after", 0)
                or clock < player.mode_stats.get("threat_after", 0)):
            continue
        distance = math.sqrt(d2)
        if reachable(pos, distance):
            candidate, best = (player, math.atan2(dx, dz)), distance
    if candidate is None:
        return False, nearby
    player, z["yaw"] = candidate
    delay = 0.7 if z["boss"] else 0.5
    z["strike"] = (player.id, clock + delay)
    z["strike_after"] = clock + delay + 2.5
    player.mode_stats["threat_after"] = clock + delay + 0.85
    events.append(["warn", z["id"], player.id, delay, z["name"]])
    return True, True


# The guard is personal, with a horizontal arc matching the rendered panel.
# Use real seconds for player abilities, simulation time for enemy movement.
GUARD_TIME, GUARD_CD = 5, 12
# Reach, damage per hit, cooldown, wind-up, projectile speed, second shot delay.
RANGED = {
    "scout": (17, 12, 4.8, .8, 24, 0),
    "oracle": (23, 19, 4.1, .8, 24, 0),
    "spitter": (15, 7, 4.4, .65, 17, .32),
    "lancer": (29, 24, 6.2, 1.32, 42, 0),
}
DISRUPTION = 1.2
FIRING_DISTANCE = {"spitter": 5.5 * UNIT, "lancer": 8 * UNIT}


def guarded(player, pos, source, now):
    if player.mode_stats.get("guard_end", 0) <= now:
        return False
    dx, dz = source[0] - pos[0], source[2] - pos[2]
    yaw = player.yaw * .001
    return dx * math.sin(yaw) + dz * math.cos(yaw) >= .5 * math.hypot(dx, dz)


async def toggle_guard(hub, room, player, now):
    stats = player.mode_stats
    if stats.get("guard_end", 0) > now:
        duration = 0
    elif now >= stats.get("guard_ready", 0):
        duration = GUARD_TIME
    else:
        return
    stats.update(guard_end=now + duration, guard_ready=now + duration + GUARD_CD)
    await hub.broadcast_fun(["df_guard", player.id, duration, GUARD_CD], room_id=room.id)


def ranged_attack(z, s, targets, effects):
    """Lock a point, never home in on a moving target. Only scan on cooldown."""
    clock = s["clock"]
    if z.get("jam", 0) > clock or z.get("frozen", 0) > clock:
        if z.pop("charge", None):
            effects.append(["cancel", z["id"]])
        return False
    kind = z["type"]
    reach, damage, interval, delay, speed, second = RANGED[kind]
    if "charge" in z:
        due, tower, target, aim = z["charge"]
        if clock < due:
            return True
        del z["charge"]
        origin = position(z)
        flight = max(.30 if kind == "lancer" else .35, math.dist(origin, aim) / (speed * UNIT))
        # Both sacs discharge at once, with the second glob travelling more slowly.
        # Each arrival independently checks for cover, a dodge or a raised shield.
        for offset in ((0, second) if second else (0,)):
            s["bolts"].append((clock + flight + offset, z["id"], tower, target, origin, aim, damage, z["name"]))
        effects.append(["bolt", z["id"], origin, aim, flight, tower, target, kind, second])
        return False
    if "strike" in z or clock < z.get("scan", 0):
        return False
    z["scan"] = clock + .55
    origin = position(z)
    choices = []
    for pid, (player, pos) in targets.items():
        dist = math.dist(origin, pos)
        if dist < 2.5 * UNIT:
            return False  # keep the close-quarters strike
        if dist <= reach * UNIT and clock >= player.mode_stats.get("threat_after", 0):
            choices.append((dist, False, pid, pos, player.mode_stats))
    # A nearby tracked player takes priority over suppressing a gun even during dodge grace.
    if not choices and any(math.dist(origin, pos) <= HUNT_REACH and field(s).geometry.visible(origin, pos, .93)
                           and not behind_cover(s, origin, pos) for _, pos in targets.values()):
        return False
    for tid, tower in s["towers"].items():
        if tower["kind"] == 14 or not tower.get("hp", 100) or clock < tower.get("threat_after", 0):
            continue  # buried mines cannot be targeted
        dist = math.dist(origin, tower["pos"])
        if dist <= reach * UNIT:
            choices.append((dist, True, tid, tower["pos"], tower))
    # Bound expensive visibility work even in a dense indoor battery.
    for _, tower, target, aim, stats in sorted(choices, key=lambda row: (row[1], row[0]))[:4]:
        if not field(s).geometry.visible(origin, aim, .93) or behind_cover(s, origin, aim):
            continue
        z["yaw"] = math.atan2(aim[0] - origin[0], aim[2] - origin[2])
        z["charge"] = (clock + delay, tower, target, tuple(aim))
        z["scan"] = clock + interval
        stats["threat_after"] = clock + (4.8 if tower else 2.4)
        effects.append(["charge", z["id"], origin, aim, delay, tower, target, kind])
        return True
    return False


def resolve_bolts(s, targets, attacks, effects):
    clock = s["clock"]
    pending = []
    for shot in s["bolts"]:
        due, source, tower, target, origin, aim, damage, name = shot
        if due > clock:
            pending.append(shot)
        elif behind_cover(s, origin, aim):
            continue
        elif tower:
            t = s["towers"].get(target)
            if t and t.get("hp", 100) and tuple(t["pos"]) == aim:
                t["hp"] = max(0, t.get("hp", 100) - math.ceil(damage / 3))
                t.update(ready=max(t["ready"], clock + DISRUPTION), lock=None, streak=0)
                effects.append(["jam", source, aim, DISRUPTION, target, t["hp"]])
        elif target in targets:
            _, pos = targets[target]
            if math.dist(pos, aim) <= .95 * UNIT and field(s).geometry.visible(origin, pos, .93):
                attacks.append(["hit", source, target, damage, name, origin])
    s["bolts"] = pending


def bounty(wave, kind):
    """Personal credits per defender, team construction credits once per kill."""
    if wave == 1:
        return 1, 1
    if kind == "brood":
        return 100, 80
    if kind in ARMORED:
        return 9, 6
    if kind in ("oracle", "herald", "lancer", "spitter"):
        return 6, 4
    return 4, 3


def damage_mob(s, z, damage, owner=None):
    if z.get("dead"):
        return 0
    actual = min(damage, z["hp"])
    z["hp"] -= actual
    if not z["hp"]:
        z["dead"] = True
        if z.get("boss"):
            s["boss_killed"] = s["wave"]
        s["kills"] += 1
        if owner is not None:
            s["frags"][owner] = s["frags"].get(owner, 0) + 1
        pay, team = bounty(s["wave"], z["type"])
        s["income"] += pay
        s["cash"] += team
    return actual


def mob_health(z):
    packet = ["hp", z["id"], z["name"], z["hp"]]
    if z["hp"] == 0:
        # Final pose travels with the kill. No persistent corpse entities in the roster.
        floor = z.get("ground", z["y"])
        if "ground" not in z and (z["type"] in AIR or z["type"] == "leaper"):
            floor = route_floor(z)
        packet.append([z["type"], position(z), round(z["yaw"], 3), floor])
    return packet


async def hit(hub, room, z, damage, owner=None):
    if z.get("dead"):
        return 0
    actual = damage_mob(room.mode_state, z, damage, owner)
    await hub.broadcast_fun(mob_health(z), room_id=room.id)
    return actual


def ray_hit(z, origin, direction, limit, scatter):
    """Intersect the fixed sight line with the monster silhouette, expanded only for buckshot."""
    kind = z["type"]
    low = kind in ("stalker", "leaper", "brood", "scout", "manta", "bastion", "hound", "spitter")
    scale = UNIT * SIZES.get(kind, 1)
    x, y, depth_z = position(z)
    delta = (x - origin[0], y + (0.64 if low else 0.89) * scale - origin[1], depth_z - origin[2])
    depth = sum(a * b for a, b in zip(delta, direction))
    if depth <= 0 or depth > limit + scale:
        return None
    spread = 0.115 * depth if scatter else 0
    width = (0.53 if low else 0.42) * scale + spread
    height = (0.59 if low else 0.93) * scale + spread
    if kind == "brood":
        width, height = .76 * scale + spread, .76 * scale + spread
    if kind == "manta":
        width, height = 0.83 * scale + spread, 0.38 * scale + spread
    elif kind in ("hound", "bastion"):
        width = (0.61 if kind == "hound" else 0.72) * scale + spread
    radii = (width, height, width)
    a = b = 0
    c = -1
    for offset, axis, radius in zip(delta, direction, radii):
        a += (axis / radius) ** 2
        b += offset * axis / radius**2
        c += (offset / radius) ** 2
    disc = b * b - a * c
    if disc < 0:
        return None
    entry = max(0, (b - math.sqrt(disc)) / a)
    return entry if entry <= limit else None


def new_kit(s):
    # Room earnings are shared as a counter. A purchase changes only this defender's ledger.
    return dict(gun=STARTING_LOADOUT[0], ammo=list(CAPACITY), reserve=list(RESERVE),
                loadout=list(STARTING_LOADOUT), owned=list(STARTING_OWNED),
                levels=[1] * len(GUNS), spent=max(0, s["income"] - JOIN_ALLOWANCE))


def store_kit(room, player):
    # Preserve only durable inventory, never a mount, spin-up or reload in progress.
    s = room.mode_state
    if not s or "spent" not in player.mode_stats:
        return
    lockers = s["lockers"]
    lockers[player.guest] = {
        k: player.mode_stats[k] for k in ("ammo", "reserve", "loadout", "owned", "levels", "spent", "grenade")
        if k in player.mode_stats
    }
    if s.get("escape"):
        escape.leave(s, player)
    if len(lockers) > 64:
        del lockers[next(iter(lockers))]


def kit_packet(stats):
    kit = {k: stats[k] for k in ("loadout", "owned", "ammo", "reserve", "spent")}
    kit["grenadeMs"] = max(0, round((stats.get("grenade", 0) - time.monotonic()) * 1000))
    return kit


def at_shop(player, s=None):
    pos = player.position()
    return (pos is not None and player.hp > 0 and not player.car_mode and
            abs(pos[1] - field(s).home[1]) <= 3 and math.dist(pos, field(s).home) <= SHOP_RADIUS)


def charge(s, stats, cost):
    if s["unlimited"]:
        return True
    if cost > s["income"] - stats["spent"]:
        return False
    stats["spent"] += cost
    return True


def restock(s, stats, data):
    if len(data) != 3 or type(data[1]) is not int or type(data[2]) is not bool:
        return "无效的补给请求"
    _, k, fill = data
    if k != GRENADE and k not in stats["owned"]:
        return "请先购买这件武器"
    pack = CAPACITY[k] or 1
    missing = RESERVE[k] - stats["reserve"][k]
    if not missing:
        return "携带量已满"
    count = missing if fill else min(pack, missing)
    stats["reserve"][k] += count
    return count, 0


def resupply(s, player, now):
    stats = player.mode_stats
    pos = player.position()
    depot = field(s).depot
    if (s["phase"] == "lost" or player.hp <= 0 or player.car_mode or not pos or
            abs(pos[1]-depot[1]) > 1.65 or math.dist(pos, depot) > DEPOT_REACH or
            not field(s).geometry.visible(pos, depot, 1.1)):
        return "请靠近基地弹药箱"
    if now < stats.get("depot_after", 0):
        return "正在取弹"
    weapons = [*stats["owned"], GRENADE]
    if all(stats["ammo"][k] == CAPACITY[k] and stats["reserve"][k] == RESERVE[k] for k in weapons):
        return "弹药已满"
    stats.pop("loading", None)
    stats.pop("load_limit", None)
    stats["depot_after"] = now + .85
    for k in weapons:
        stats["ammo"][k], stats["reserve"][k] = CAPACITY[k], RESERVE[k]


async def ammo(hub, p, stock=False):
    stats = p.mode_stats
    packet = ["df_ammo", stats["ammo"]]
    if stock:
        packet.extend((stats["reserve"], "loading" in stats))
    await hub._send_text(p.ws, json.dumps(packet))


def spin_speed(stats, now):
    # Evaluate only on an input edge or a late join. No per-tick rotor packets.
    held, initial, since = stats.get("spin", (False, 0, now))
    elapsed = max(0, now - since)
    return min(1, initial + elapsed / SPIN_UP) if held else max(0, initial - elapsed / SPIN_DOWN)


async def stop_spin(hub, p):
    if p.mode_stats.pop("spin", None) is not None:
        await hub.broadcast_fun(["df_spin", p.id, False, 0], room_id=p.room_id)


async def reload(hub, p, now):
    stats = p.mode_stats
    k = stats["gun"]
    if not CAPACITY[k] or "loading" in stats or stats["ammo"][k] >= CAPACITY[k]:
        return
    remaining = stats["ammo"][k]
    needed = min(CAPACITY[k] - remaining, stats["reserve"][k])
    if not needed:
        return
    count = needed if k == 1 else 1
    # Opening and closing the MGL takes a fixed time. Replace spent cases only.
    interval = RELOAD[k] - 0.28 * (CAPACITY[k] - needed) if k == 2 else RELOAD[k]
    stats["loading"] = now + interval
    stats["load_limit"] = remaining + needed
    await stop_spin(hub, p)
    await hub.broadcast_fun(["df_reload", p.id, k, round(interval * count * 1000), remaining, needed],
                            room_id=p.room_id)


async def finish_reload(hub, p, now):
    stats = p.mode_stats
    k = stats["gun"]
    if now < stats.get("loading", math.inf):
        return
    limit = stats.get("load_limit", CAPACITY[k])
    count = min(limit - stats["ammo"][k], stats["reserve"][k])
    if k == 1:
        count = min(count, 1 + int((now - stats["loading"]) / RELOAD[k]))
        stats["loading"] += count * RELOAD[k]
    stats["reserve"][k] -= count
    stats["ammo"][k] += count
    if stats["ammo"][k] >= limit or not stats["reserve"][k]:
        del stats["loading"]
        stats.pop("load_limit", None)
    await ammo(hub, p, stock=True)


async def melee(hub, room, p, data, now):
    stats = p.mode_stats
    pos = p.position()
    if stats["gun"] != SWORD or not pos or p.hp <= 0 or p.car_mode:
        return
    if data[0] == "sword_charge":
        stats["charge"] = max(stats.get("ready", 0), now) if len(data) > 1 and data[1] is True else math.inf
        return
    wave = data[0] == "wave"
    if now < stats.get("ready", 0) - 0.045 or (wave and now < stats.get("wave", 0)):
        return
    combo = data[2] if len(data) > 2 and type(data[2]) is int and 0 <= data[2] <= 3 else 0
    if combo == 3 and now - stats.get("charge", math.inf) < 0.51:
        combo = 0
    heavy = combo == 3
    stats.pop("charge", None)
    stats["ready"] = now + (0.68 if heavy else 0.4)
    if wave:
        stats["wave"] = now + 4
    event = ["wave", p.id, p.yaw, pos] if wave else ["sword", p.id, p.name, p.yaw, combo]
    await hub.broadcast_fun(event, room_id=p.room_id, exclude=p.ws)
    yaw = p.yaw * 0.001
    tier = stats["levels"][SWORD] - 1
    power = int((118 if wave else 205 if heavy else GUNS[SWORD][2]) * WEAPON_POWER[tier] + 0.5)
    contacts = []
    for z in room.zombies:
        if z.get("dead") or abs(z["y"] - pos[1]) > 2.5:
            continue
        dx, dz = z["x"] - pos[0], z["z"] - pos[2]
        dist = math.hypot(dx, dz)
        forward = dx * math.sin(yaw) + dz * math.cos(yaw)
        reach = (12 if wave else 4.4 if heavy else GUNS[SWORD][1]) * UNIT
        if dist > reach or forward <= 0 or forward < dist * (0.83 if wave else 0.23 if heavy else 0.34):
            continue
        damage = await hit(hub, room, z, power, p.id)
        if wave and not z["boss"]:
            if room.mode_state.get("escape"):
                z["frozen"] = max(z.get("frozen", 0), room.mode_state["clock"] + .8 * EFFECT_RANGE[tier])
            else:
                z["d"] = max(0, z["d"] - 3.5 * UNIT * EFFECT_RANGE[tier])
        contacts.append([z["id"], damage, z["hp"]])
    if contacts:
        strike = data[1] if len(data) > 1 and type(data[1]) is int else 0
        if not wave:
            await hub._send_text(p.ws, json.dumps(["sword_fx", "hit", len(contacts), contacts, strike]))
        else:
            await hub._send_text(p.ws, json.dumps(["df_hits", contacts]))


async def shoot(hub, room, player, ray, now):
    s, stats = room.mode_state, player.mode_stats
    pos = player.position()
    if (
        s["phase"] not in ("ready", "break", "countdown", "fight")
        or not pos
        or player.hp <= 0
        or player.car_mode
        or now < stats.get("ready", 0) - FIRE_GRACE
        or not isinstance(ray, list)
        or len(ray) != 7
        or not all(type(v) in (float, int) and -5000 < v < 5000 for v in ray)
    ):
        return
    origin, direction, limit = ray[:3], ray[3:6], ray[6]
    offset = math.dist(origin, pos)
    if offset > 8 * UNIT or abs(math.hypot(*direction) - 1) > 0.001 or limit < 0:
        return
    k = stats["gun"]
    if k == SWORD:
        return
    fire_time = max(now, stats.get("ready", 0))
    if k == GATLING:
        held, initial, since = stats.get("spin", (False, 0, now))
        full_speed = since + (1 - initial) * SPIN_UP
        if not held or now < full_speed - FIRE_GRACE:
            return
        # Grace can advance an arriving packet but must not compound into a higher rate.
        fire_time = max(fire_time, full_speed)
    if CAPACITY[k]:
        await finish_reload(hub, player, now)
        if not stats["ammo"][k]:
            await reload(hub, player, now)
            return
        if "loading" in stats:
            if k != 1:
                return
            del stats["loading"]
            stats.pop("load_limit", None)
            await hub.broadcast_fun(["df_reload", player.id, k, 0], room_id=room.id)
        stats["ammo"][k] -= 1
    elif not stats["reserve"][GRENADE] or now < stats.get("grenade", 0):
        return
    delay, reach, damage = GUNS[k]
    level = stats["levels"][k]
    tier = level - 1
    power = WEAPON_POWER[tier]
    wall = limit < reach * UNIT + offset - 0.08
    limit = min(limit, reach * UNIT + offset)
    if k == GRENADE:
        stats["reserve"][GRENADE] -= 1
        stats["grenade"] = now + delay
        stats["ready"] = now + 0.46
    else:
        stats["ready"] = fire_time + delay
    impacts = []
    for m in room.zombies:
        if m.get("dead") or math.dist(pos, position(m)) > reach * UNIT + 1:
            continue
        contact = ray_hit(m, origin, direction, limit, k == 1)
        if contact is not None:
            impacts.append((contact, m))
    impacts.sort(key=lambda pair: pair[0])
    max_hits = 6 + tier if k == 1 else 1
    depth = impacts[0][0] if impacts and k != 1 else limit
    end = [v + d * depth for v, d in zip(origin, direction)]
    hits = []
    if k in BLAST_RADIUS:
        # Ballistic delay, fixed point of impact. Leading a moving target is up to the player.
        if k == GRENADE:
            end[1] = min(end[1], max(pos[1], 0.08) + 0.26)
        # Damage and radius follow the launch tier even after a swap, upgrade or disconnect.
        flight = min(.95, .12 + math.dist(pos, end)/160) if k == RPG else .85 if k == GRENADE else .4
        due = s["clock"] + flight
        s["shots"].append((due, end, int(damage * power + 0.5), player.id, k, level))
        s["shots"].sort(key=lambda shot: shot[0])
    else:
        for _, m in impacts[:max_hits]:
            amount = damage
            if k == 1 and math.dist(position(m), pos) >= 13 * UNIT:
                amount = 65
            elif k in (7, 11) and math.dist(position(m), pos) > 18 * UNIT:
                amount = 22 if k == 7 else 14
            bonus = ARMOR_POWER[tier] if k != 1 and m["type"] in ARMORED else 1
            hits.append([m["id"], await hit(hub, room, m, int(amount * power * bonus + 0.5), player.id)])
    effect = 6 if k == GRENADE else k + 10 if k >= 5 else k
    event = ["df_shot", player.id, effect, pos, end, hits, wall]
    if wall and not impacts and CAPACITY[k]:
        event.extend((None, origin))
    await hub.broadcast_fun(event, room_id=room.id)
    if k == GRENADE:
        await ammo(hub, player, stock=True)
    elif CAPACITY[k]:
        await ammo(hub, player)
        if not stats["ammo"][k]:
            await reload(hub, player, now)


def tower_targets(k, level, candidates):
    """Candidates are in order of distance to the crystal."""
    first = candidates[0]
    if k == 4:
        return [max(candidates, key=lambda z: (z["type"] in ARMORED, z["hp"]))]
    if k in (2, 7, 11):
        radius = {2: 6, 7: 9, 11: 7}[k] * UNIT
        return [z for z in candidates if math.dist(position(z), position(first)) <= radius]
    if k == 6:
        chain = [first]
        for _ in range(level + 1):
            start = position(chain[-1])
            nxt = min(
                (z for z in candidates if z not in chain),
                key=lambda z: math.dist(position(z), start),
                default=None,
            )
            if not nxt or math.dist(start, position(nxt)) > 9 * UNIT:
                break
            chain.append(nxt)
        return chain
    if k == 13:
        return candidates[:3]
    if k in (1, 5, 10, 14):
        return candidates
    return [first]


async def fire_towers(hub, room, s):
    now = s["clock"]
    if not s["towers"] or not room.zombies:
        return
    alive = sorted((m for m in room.zombies if not m.get("dead")), key=remaining)
    changed = {}
    for m in alive:
        if m.get("poison", 0) >= now and m.get("poisonTick", 0) <= now and "venom" in m:
            m["poisonTick"] = now + 0.5
            damage_mob(s, m, m["venom"], m.get("poison_owner"))
            changed[m["id"]] = m
    for index, t in s["towers"].items():
        if not t.get("hp", 100) or now < t["ready"]:
            continue
        pos, k, level = t["pos"], t["kind"], t["level"]
        _, reach, delay, power = TOWERS[k]
        form = TOWER_FORMS[k][level - 1] if k in TOWER_FORMS else k
        if k == 0:
            delay = CANNON_DELAY[level - 1]
        distance_limit = reach * UNIT * TOWER_RANGE[level - 1]
        candidates = []
        for m in alive:
            if m.get("dead") or k == 3 and m["type"] not in AIR or k == 14 and m["type"] in AIR:
                continue
            dist = math.dist(pos, position(m))
            if dist > distance_limit or (k == 7 and dist < 9 * UNIT):
                continue
            if k == 14 and abs(m["y"] - pos[1]) > .65:
                continue
            if t.get("structural") and not field(s).geometry.visible(pos, position(m), (.2 if k == 14 else 1.37) * UNIT):
                continue
            candidates.append(m)
            # These weapons only use the leading visible target.
            if k in (0, 3):
                break
        if not candidates:
            t.update(ready=now + 0.16, lock=None, streak=0)
            continue
        targets = tower_targets(k, level, candidates)
        target = targets[0]
        end = position(target)
        t["ready"] = now + delay
        damage = power * TOWER_POWER[level - 1]
        if k == 0 and level > 1:
            if level == 3 and target["id"] != t.get("lock"):
                t["streak"] = 0
            t["lock"] = target["id"]
            damage *= 1 + CANNON_RAMP[level - 1] * t.get("streak", 0)
            t["streak"] = min(6, t.get("streak", 0) + 1)
        for m in targets:
            if k == 1 and m["type"] not in AIR:
                m["slow"] = now + 1.3
            if k == 5 and m is not target:
                dx, dz = end[0] - pos[0], end[2] - pos[2]
                mx, mz = m["x"] - pos[0], m["z"] - pos[2]
                if dx * mx + dz * mz < 0.84 * math.hypot(dx, dz) * math.hypot(mx, mz):
                    continue
            if k == 10 and now >= m.get("resist", 0):
                m.update(jam=now + 0.55, resist=now + 1.6)
            if k == 11:
                if now >= m.get("poison", 0):
                    m.update(poisonTick=now + 0.5, venom=0)
                if int(damage + 0.5) >= m["venom"]:
                    m.update(venom=int(damage + 0.5), poison_owner=t.get("owner"))
                m["poison"] = now + 2.2
            bonus = ANTI_ARMOR if k == 4 and m["type"] in ARMORED else 1
            damage_mob(s, m, int(damage * bonus + 0.5), t.get("owner"))
            changed[m["id"]] = m
        points = [position(m) for m in targets[1:]] if k in (6, 13) else []
        await hub.broadcast_fun(["df_shot", -index - 1, form + 3, pos, end, [], False, points], room_id=room.id)
    # Multiple towers may hit the same monster in this tick. Send its final HP once.
    for m in changed.values():
        await hub.broadcast_fun(mob_health(m), room_id=room.id)


def valid_point(pos):
    return (
        isinstance(pos, list)
        and len(pos) == 3
        and all(type(v) in (float, int) and -600 < v < 600 for v in pos)
    )


def tower_cost(kind, level):
    """Price of the next level. A new placement starts at level zero."""
    return TOWERS[kind][0] + level * 20


def upgrade_weapon(s, stats, data):
    # Levels belong to weapon IDs, not loadout slots.
    if s["phase"] == "lost":
        return "本局已结束"
    if len(data) != 3 or type(data[1]) is not int or type(data[2]) is not int:
        return "无效的武器升级请求"
    _, k, level = data
    if k not in (SWORD, GRENADE) and k not in stats["owned"]:
        return "请先购买这件武器"
    if stats["levels"][k] != level:
        return "武器等级已变化"
    if level >= len(WEAPON_POWER):
        return "武器已满级"
    if not charge(s, stats, UPGRADE_COSTS[level - 1]):
        return "军费不足"
    stats["levels"][k] += 1
    return None


async def supply_action(hub, room, player, data, now):
    """One server-owned consumable slot, independent of loadout and ammunition."""
    s, stats = room.mode_state, player.mode_stats
    pos = player.position()
    if (s["phase"] in ("ready", "lost") or not pos or player.hp <= 0 or player.car_mode
            or len(data) < 2 or type(data[1]) is not int):
        return
    item = stats.get("supply")
    key = data[1]
    if data[0] == "df_open_crate":
        crate = s["crates"].get(key)
        if len(data) != 2 or not crate or item or math.dist(pos, crate["pos"]) > CRATE_REACH:
            return
        del s["crates"][key]
        choices = ("orbital", "frost", "repair") if s["hp"] < 100 else ("orbital", "frost")
        kind = random.choice(choices)
        stats["supply"] = item = [key, kind, SUPPLIES[kind]]
        await hub._send_text(player.ws, json.dumps(["df_supply", item]))
        await hub.broadcast_fun(["df_special", player.id, "open", crate["pos"]], room_id=room.id)
    else:
        # Include the remaining count so a duplicate cannot spend the next charge.
        if (not item or len(data) != 3 or type(data[2]) is not int or (key, data[2]) != (item[0], item[2])
                or now < stats.get("supply_ready", 0)):
            return
        kind = item[1]
        alive = [m for m in room.zombies if not m.get("dead")]
        hits = []
        point = field(s).home
        if kind == "repair":
            if s["hp"] >= 100:
                return
            s["hp"] = min(100, s["hp"] + 30)
        elif s["phase"] != "fight" or not alive:
            return
        elif kind == "orbital":
            point = position(min(alive, key=remaining))
            amount = 450 + min(s["wave"], 40) * 30
            for m in alive:
                if math.dist(point, position(m)) <= 9 * UNIT:
                    hits.append([m["id"], await hit(hub, room, m, amount, player.id)])
        elif kind == "frost":
            point = pos
            for m in alive:
                duration = 1.5 if m["boss"] else 4
                m["frozen"] = s["clock"] + duration
                hits.append([m["id"], duration])
                m.pop("strike", None)
        item[2] -= 1
        stats["supply_ready"] = now + .8
        if not item[2]:
            del stats["supply"]
        await hub._send_text(player.ws, json.dumps(["df_supply", stats.get("supply")]))
        await hub.broadcast_fun(["df_special", player.id, kind, point, hits], room_id=room.id)
    await hub.broadcast_fun(["df_state", status(room, False)], room_id=room.id)


def siege(s, z, dt, events):
    """The giant cannot fit under the arch. Smash the front, then bombard the core."""
    z["d"] = field(s).ends[z["lane"]] - SIEGE_STOP
    (z["x"], z["y"], z["z"]), _ = sample(z["d"], z["lane"], field(z))
    if field(s) is ATRIUM:
        z["x"] += 2.2  # Center the wide stance on the open plaza, clear of the brick wall.
    z["velocity"] = 0
    z["yaw"] = math.atan2(field(s).home[0]-z["x"], field(s).home[2]-z["z"])
    if s["clock"] < z.get("jam", 0):
        return False
    if any(s["walls"]):
        if s["clock"] >= z.get("bash", 0):
            z["bash"] = s["clock"] + 1.6
            for i, hp in enumerate(s["walls"]):
                if hp:
                    s["walls"][i] = max(0, hp - 110)
                    events.append([i, s["walls"][i], z["id"]])
        return False
    z["siege"] = z.get("siege", SIEGE_PERIOD) - dt
    if z["siege"] > 0:
        return False
    z["siege"] = SIEGE_PERIOD
    s["hp"] = max(0, s["hp"] - z["damage"])
    return True


def rush_offset(z, left):
    width = min(1, max(0, (68 - left) / 14))
    return (z["flank"] - 1.3) * width * .82


def pursuit(s, z, targets, dt, walkable, hunters, blows):
    """Leave the route locally. Keep route distance frozen until physically back."""
    clock = s["clock"]
    home = z.get("anchor")
    if z["boss"] or (not home and (clock < z.get("resume", 0) or not targets)):
        return False
    origin = position(z)
    x, y, depth = origin
    previous = z.get("hunt")
    terrain = field(s).terrain_height
    ground = route_floor(z)
    landing = ground > 1.8 and -226 <= depth <= -197 and -122 <= x <= -90
    if not home and not landing and not walkable(x, depth):
        return False

    def clear(start, end):
        distance = math.hypot(end[0]-start[0], end[2]-start[2])
        steps = max(1, math.ceil(distance/.55))
        if landing:
            if not (-226 <= end[2] <= -197 and -122 <= end[0] <= -90):
                return False
        elif terrain:
            prev = terrain(start[0], start[2])
            for i in range(1, steps+1):
                px = start[0] + (end[0]-start[0])*i/steps
                pz = start[2] + (end[2]-start[2])*i/steps
                floor = terrain(px, pz)
                if not walkable(px, pz) or abs(floor-prev) > .43:
                    return False
                prev = floor
        elif not all(walkable(start[0]+(end[0]-start[0])*i/steps,
                              start[2]+(end[2]-start[2])*i/steps) for i in range(1,steps+1)):
            return False
        return not behind_cover(s, start, end, True) and field(s).geometry.visible(start, end, .93)

    candidates = []
    if not home or (previous is not None and clock < z["hunt_until"]):
        for pid, (_, pos) in targets.items():
            if previous != pid and len(hunters[pid]) >= HUNT_LIMIT:
                continue
            dist = math.hypot(pos[0]-x, pos[2]-depth)
            if dist > (12*UNIT if pid == previous else HUNT_REACH) or abs(pos[1]-y) > 2.05:
                continue
            if home and math.hypot(pos[0]-home[0],pos[2]-home[2]) > 14*UNIT:
                continue
            if abs(ground-pos[1]) > 1.25:
                continue
            candidates.append((dist-(1.8 if pid==previous else 0), pid, pos))
    target = None
    for _,pid,pos in sorted(candidates)[:3]:
        if clear(origin,pos):
            target = pos
            z["hunt"] = pid
            hunters[pid][z["id"]] = (x, depth)
            if not home:
                home = z["anchor"] = origin
                z["hunt_until"] = clock + 6 + 2*z["drift"]
            break
    if not home:
        return False
    speed = min(5.4, 4*z["speed"]) * UNIT
    if z["slow"] > clock:
        speed *= .55
    step = speed * min(.2,dt)
    z["velocity"] = 0
    if z.get("jam",0) > clock:
        return True
    if target is None:
        z.pop("hunt",None)
        # The whole path back was checked on each outward step. Only a new
        # barricade can block it. Walk up to that panel and break it first.
        target = home
        section = blocking_panel(s, origin, home, True)
        if section is not None and math.dist(origin, field(s).barriers[section][0]) < 1.95:
            bash_panel(s, z, section, blows)
            return True
    dx, dz = target[0]-x, target[2]-depth
    dist = math.hypot(dx,dz)
    returning = "hunt" not in z
    if returning and dist <= step+.02:
        z.update(x=target[0],y=target[1],z=target[2],resume=clock+2)
        z.pop("anchor")
        return True
    if dist < .01:
        return True
    z["yaw"] = math.atan2(dx,dz)
    if not returning:
        # Fan around the player rather than occupying the exact same attack point.
        # Ranged specialists hold their firing line between volleys, but still
        # return to the objective when their local pursuit timer expires.
        reach = FIRING_DISTANCE.get(z["type"], 1.34) + z["drift"]*.62
        step = min(step,max(0,dist-reach))
        if step and dist < 7:
            turn = (z["drift"]-.5)*1.38 * min(1,(dist-reach)/1.4)
            dx,dz = dx*math.cos(turn)-dz*math.sin(turn), dz*math.cos(turn)+dx*math.sin(turn)
        for px,pz in hunters[z["hunt"]].values():
            ax,az = x-px,depth-pz
            sep = ax*ax+az*az
            if 0 < sep < 1.6:
                push = (1.27/math.sqrt(sep)-1)*dist
                dx += ax*push
                dz += az*push
        dist = max(.001, math.hypot(dx,dz))
    if step:
        px, pz = x+step*dx/dist, depth+step*dz/dist
        point = (px, terrain(px, pz) + y-ground if terrain else y, pz)
        if returning or (clear(origin,point) and clear(point,home)):
            z.update(x=point[0],y=point[1],z=point[2],velocity=step/max(.001,dt))
        elif not returning:
            z.pop("hunt",None)
    return True


def spread_plaza(z):
    # Fan out as the plaza opens up. Stay in the clear corridor in the arcades.
    left = remaining(z)
    arena = field(z)
    if arena is PLAZA:
        # Stay between the arcade columns and clear of the statue until the sandbags.
        width = min(2.6, max(.42, 13.65-left), left*.38)
    else:
        width = min(3.7, max(.5, 38-left), left*.38)
    side = (z["flank"] - 1.3) / 9.7 * width
    x, depth = z["x"]+side*math.cos(z["yaw"]), z["z"]-side*math.sin(z["yaw"])
    if arena.geometry.walkable(x, depth):
        if arena.terrain_height:
            floor = arena.terrain_height(x, depth)
            if abs(floor-z["y"]) > .43:
                return
            z["y"] = floor
        z["x"], z["z"] = x, depth


def breach(s, z, crowd, events, dt=.1):
    """Use continuous lateral positions and nearby bodies, not per-panel queues."""
    left = remaining(z)
    if field(s) is not ATRIUM:
        if z["type"] in AIR or left < outdoor.STOP-1 or left > outdoor.STOP+2:
            return False
        lane = z["lane"]
        front = outdoor.FRONTS.index(4 if lane == 4 else lane % 3)
        section = 3*front + 1 + round((z["flank"]-1.3)/9.7)
        if not s["walls"][section]:
            return False
        contact = outdoor.STOP + 1.1 + z["drift"]*.3
        if left > contact:
            return False
        z["d"] = field(s).ends[lane] - contact
        (z["x"], z["y"], z["z"]), z["yaw"] = sample(z["d"], lane, field(s))
        spread_plaza(z)
        z["velocity"] = 0
        bash_panel(s, z, section, events)
        return True
    if left > 42 or left < 15 or z["type"] in AIR:
        return False
    offset = z["flank"]
    track = min(range(len(FILES)), key=lambda i: abs(FILES[i]-offset))
    section, depth = track, .55
    if track in APPROACH:
        outer, gap = APPROACH[track]
        if left >= 20.45 + gap and s["walls"][outer]:
            section, depth = outer, gap
    closed = left >= 19.5 and s["walls"][section]
    if not closed and not z.get("file") and s["wave"] != 1:
        return False
    contact = 21.38 + depth + z["drift"]*.34
    stop = contact
    if closed:
        # Only test the near arc of the swarm. Slip sideways into open space when crowded.
        cell = math.floor(offset/1.45)
        push = 0
        for key in (cell-1,cell,cell+1):
            for side,ahead in crowd.get(key,()):
                delta = offset-side
                if abs(delta) < 1.3 and abs(ahead-left) < 1.6:
                    stop = max(stop, ahead + math.sqrt(1.69-delta*delta))
                    push += math.copysign(1.3-abs(delta),delta)
        if push and left > contact+.45 and z.get("jam",0) <= s["clock"]:
            slide = min(dt,.16)*2
            z["flank"] = max(-8.86,min(11.46,offset+max(-slide,min(slide,push))))
        if left <= stop:
            left = min(stop,left+dt*z["velocity"])
            z["d"] = field(s).ends[z["lane"]] - left
            z["velocity"] = 0
        crowd.setdefault(cell,[]).append((offset,left))
    z["file"] = True
    gap = left - 20.45
    if track in (5, 7):
        offset += (-1 if track == 5 else 1) * max(0, min(1, (gap-1.6)/2.25))
    tx = WALL_POS[0] + SIDE[0]*offset - SIDE[1]*gap
    tz = WALL_POS[2] + SIDE[1]*offset + SIDE[0]*gap
    xyz, yaw = sample(z["d"], z["lane"], field(z))
    if s["wave"] == 1 and left > 30:
        xyz[0] += rush_offset(z, left)
    mix = max(0, (left-30)/12, (20.45-left)/5.45)
    z.update(x=tx+(xyz[0]-tx)*mix, y=xyz[1], z=tz+(xyz[2]-tz)*mix,
             yaw=WALL_YAW-math.pi if mix < .5 else yaw)
    if not closed or left > contact+.36:
        return True
    bash_panel(s, z, section, events)
    return True


def bash_panel(s, z, section, events):
    if s["clock"] < z.get("bash", 0) or s["clock"] < z.get("jam", 0):
        return
    z["bash"] = s["clock"] + .74 + .22*z["drift"]
    amount = 31 if z["type"] in ARMORED else 10 if s["wave"] == 1 else 16
    # Additional blows within one swing share the panel's damage budget.
    swings = s.setdefault("wall_hit", {})
    if s["clock"] < swings.get(section,0):
        amount = max(2,amount//3)
    else:
        swings[section] = s["clock"] + .66
    hp = s["walls"][section] = max(0, s["walls"][section]-amount)
    events.append([section, hp, z["id"]])


def cool_post(post, now):
    # Heat belongs to the emplacement. Leaving and remounting cannot reset it.
    elapsed = max(0, now - post["at"])
    post["heat"] = max(0, post["heat"] - POST_COOL*elapsed)
    post["at"] = max(now, post["at"])
    if post["heat"] <= POST_UNLOCK:
        post["hot"] = False


def repair_cost(hp, maximum=100):
    return math.ceil(REBUILD_COST * (maximum-hp) / maximum)


def repair(s, player, data):
    # Validate the displayed HP inside the room lock so two quotes cannot both be charged.
    if (len(data) != 4 or type(data[2]) is not int or type(data[3]) is not int
            or s["phase"] == "lost" or player.hp <= 0 or player.car_mode):
        return "无法修复"
    _, kind, index, quote = data
    if kind == "wall" and 0 <= index < len(field(s).barriers):
        pos, maximum = field(s).barriers[index][:2]
        hp = s["walls"][index]
    elif kind == "tower" and index in s["towers"]:
        tower = s["towers"][index]
        pos, maximum, hp = tower["pos"], 100, tower.get("hp", 100)
    else:
        return "工事不存在"
    origin = player.position()
    if not origin or math.dist(origin, pos) > INTERACT_REACH or not field(s).geometry.visible(origin, pos, 1.1*UNIT):
        return "请靠近并瞄准工事"
    if hp >= maximum or hp != quote:
        return "工事耐久已变化"
    cost = 0 if s["unlimited"] else repair_cost(hp, maximum)
    if s["cash"] < cost:
        return "工事金不足"
    s["cash"] -= cost
    if kind == "wall":
        s["walls"][index] = maximum
    else:
        tower["hp"] = maximum
    return cost


def refit(s):
    s["walls"] = [b[1] for b in field(s).barriers]
    for tower in s["towers"].values():
        tower.update(hp=100, ready=0, lock=None, streak=0)
    for post in s["mounts"]:
        post.update(heat=0, hot=False, at=0)


async def dismount(hub, room, player):
    index = player.mode_stats.pop("post", None)
    if index is None:
        return
    post = room.mode_state["mounts"][index]
    if post["owner"] == player.id:
        post["owner"] = None
        await hub.broadcast_fun(["df_seat", index, None], room_id=room.id)


async def mount(hub, room, player, index, now):
    s, stats = room.mode_state, player.mode_stats
    if "post" in stats:
        if index == -1:
            await dismount(hub, room, player)
        return
    pos = player.position()
    if (not 0 <= index < len(field(s).posts) or not pos or player.hp <= 0 or player.car_mode
            or s["phase"] == "lost" or math.dist(pos, field(s).posts[index]) > INTERACT_REACH
            or not field(s).geometry.visible(pos, field(s).posts[index], 1.1 * UNIT)):
        return
    post = s["mounts"][index]
    if post["owner"] is not None:
        await hub._send_text(player.ws, json.dumps(["df_error", "机枪已有队友操作"]))
        return
    await stop_spin(hub, player)
    stats.pop("charge", None)
    stats["post"] = index
    stats["seated_at"] = now
    post["owner"] = player.id
    cool_post(post, now)
    await hub.broadcast_fun(["df_seat", index, player.id, round(post["heat"], 2), post["hot"]], room_id=room.id)


async def post_fire(hub, room, player, data, now):
    s = room.mode_state
    index = player.mode_stats.get("post")
    if index is None or len(data) not in (5, 6) or s["phase"] == "lost" or player.hp <= 0:
        return
    seq = data[5] if len(data) == 6 and type(data[5]) is int and 0 <= data[5] <= 65535 else None
    post = s["mounts"][index]
    pos = player.position()
    if (post["owner"] != player.id or now < post["ready"] - .014 or not pos
            or math.dist(pos, field(s).posts[index]) > 2.6 or not all(type(v) in (float,int) and -200 < v < 200 for v in data[1:5])):
        return
    direction = data[1:4]
    yaw = field(s).yaw[index] if field(s) is not ATRIUM else 0
    forward = direction[0]*math.sin(yaw) + direction[2]*math.cos(yaw)
    if abs(math.hypot(*direction)-1) > .001 or forward < .10 or abs(direction[1]) > .78 or data[4] <= 0:
        return
    cool_post(post, now)
    if post["hot"]:
        return
    post["ready"] = max(now, post["ready"]) + POST_INTERVAL
    post["heat"] = min(100, post["heat"] + POST_HEAT)
    if post["heat"] > 99.999:
        post["heat"] = 100
    post["hot"] = post["heat"] >= 100
    post["at"] = now + POST_DELAY
    x, y, depth = field(s).posts[index]
    origin = (x, y+POST_HEIGHT, depth)
    limit = min(POST_RANGE, data[4])
    impacts = []
    for mob in room.zombies:
        if mob.get("dead"):
            continue
        distance = ray_hit(mob, origin, direction, limit, False)
        if distance is not None and field(s).geometry.visible(field(s).posts[index], position(mob), POST_HEIGHT):
            impacts.append((distance, mob))
    hits = []
    for distance, mob in sorted(impacts, key=lambda row: row[0])[:3]:
        hits.append([mob["id"], await hit(hub, room, mob, 46, player.id)])
        limit = distance
    end = [round(v + d * limit, 3) for v,d in zip(origin,direction)]
    solid = bool(hits) or limit < POST_RANGE - .08
    await hub.broadcast_fun(["df_mg", index, player.id, end, hits, round(post["heat"],2), post["hot"],
                             solid, seq], room_id=room.id)


async def send_attacks(hub, room, now, targets, attacks, effects):
    for event in attacks:
        if event[0] == "hit" and guarded(*targets[event[2]], event[5], now):
            defender, pos = targets[event[2]]
            source = event[5]
            angle = math.atan2(source[0]-pos[0], source[2]-pos[2]) - defender.yaw*.001
            side = math.atan2(math.sin(angle), math.cos(angle)) / (math.pi/3)
            event.extend((event[3], round(max(-1, min(1, side)), 3)))
            event[0], event[3] = "block", 0
    if attacks:
        await hub.broadcast_fun(["df_attacks", attacks], room_id=room.id)
    if effects:
        await hub.broadcast_fun(["df_projectiles", effects], room_id=room.id)


class Defense:
    id = "defense"
    name = "校园防线 2126"
    allow_coins = allow_npcs = allow_teams = allow_items = False

    def info(self, hub, room):
        return status(room, False) if room.mode_state else {"phase": "ready"}

    async def on_join(self, hub, room, player):
        if not room.mode_state:
            fresh(room)
        s = room.mode_state
        stats = player.mode_stats = new_kit(s)
        stats.update(s["lockers"].pop(player.guest, {}))
        stats["gun"] = next(k for k in stats["loadout"] if k is not None)
        players = hub._joined_players(hub, room.id)
        guns = {p.id: p.mode_stats.get("gun", 0) for p in players}
        levels = {p.id: p.mode_stats["levels"] for p in players}
        config = field(s).config()
        if s.get("escape"):
            config.update(escape=True, posts=[], barriers=[], rifts=[])
            escape.join(s, player)
        await hub._send_text(player.ws, json.dumps(["df_init", config, status(room), guns, levels, kit_packet(stats)]))
        if s.get("escape"):
            await hub.broadcast_fun(["df_state", status(room, False)], room_id=room.id)
        now = time.monotonic()
        for p in players:
            remaining_guard = p.mode_stats.get("guard_end", 0) - now
            if remaining_guard > 0:
                await hub._send_text(player.ws, json.dumps(["df_guard", p.id, remaining_guard, GUARD_CD]))
            if "spin" in p.mode_stats:
                held = p.mode_stats["spin"][0]
                speed = spin_speed(p.mode_stats, now)
                if held or speed:
                    await hub._send_text(player.ws, json.dumps(["df_spin", p.id, held, speed]))
        await hub.broadcast_fun(["df_gun", player.id, stats["gun"]], room_id=room.id)

    async def handle_command(self, hub, room, player, data):
        cmd = data[0]
        if cmd in ("equip", "car"):
            return True
        if not cmd.startswith("df_") and cmd not in ("sword", "sword_charge", "wave"):
            return False
        async with hub.lock:
            if not player.joined or player.room_id != room.id:
                return True
            now = time.monotonic()
            s = room.mode_state
            stats = player.mode_stats
            value = data[1] if len(data) > 1 and type(data[1]) is int else -1
            if s.get("escape"):
                if cmd in TOWER_REPLIES or cmd in ("df_mount", "df_mg", "df_repair", "df_travel"):
                    return True
                if player.hp <= 0 and cmd not in ("df_scores", "df_reset"):
                    return True
            if cmd == "df_mount":
                if len(data) == 2 and type(data[1]) is int:
                    await mount(hub, room, player, value, now)
                return True
            if cmd == "df_mg":
                await post_fire(hub, room, player, data, now)
                return True
            if "post" in stats and cmd not in ("df_scores","df_start","df_reset","df_guard"):
                return True
            if cmd == "df_repair":
                result = repair(s, player, data)
                if isinstance(result, str):
                    await hub._send_text(player.ws, json.dumps(["df_error", result]))
                else:
                    await hub.broadcast_fun(["df_state", status(room, False)], room_id=room.id)
                    await hub._send_text(player.ws, json.dumps(["df_repaired", result]))
                return True
            if cmd in ("df_open_crate", "df_use_supply"):
                await supply_action(hub, room, player, data, now)
                return True
            if cmd in ("sword", "sword_charge", "wave"):
                await melee(hub, room, player, data, now)
                return True
            if cmd == "df_scores":
                # Only the member holding the scoreboard key needs this snapshot.
                if now >= stats.get("score_after", 0):
                    stats["score_after"] = now + .25
                    rows = [[p.id, p.name, s["frags"].get(p.id, 0), p.mode_stats.get("deaths", 0), p.hp]
                            for p in hub._joined_players(hub, room.id)]
                    await hub._send_text(player.ws, json.dumps(["df_scores", room.owner_id, rows, s["kills"]]))
                return True
            if cmd == "df_guard":
                if len(data) == 1 and s["phase"] != "lost" and player.hp > 0 and not player.car_mode:
                    await toggle_guard(hub, room, player, now)
                return True
            if cmd == "df_resupply" and len(data) == 1:
                if now < stats.get("depot_request", 0):
                    return True
                stats["depot_request"] = now + .35
                error = resupply(s, player, now)
                if error:
                    await hub._send_text(player.ws, json.dumps(["df_error", error]))
                else:
                    await ammo(hub, player, stock=True)
                    await hub.broadcast_fun(["df_resupplied", player.id], room_id=room.id)
                return True
            if cmd == "df_reload":
                await reload(hub, player, now)
                return True
            if cmd == "df_spin":
                if len(data) != 2 or type(data[1]) is not bool or stats["gun"] != GATLING:
                    return True
                held = data[1]
                if held == stats.get("spin", (False,))[0]:
                    return True
                if held:
                    if s["phase"] == "lost" or player.hp <= 0 or player.car_mode:
                        return True
                    await finish_reload(hub, player, now)
                    if "loading" in stats or not stats["ammo"][GATLING]:
                        return True
                speed = spin_speed(stats, now)
                stats["spin"] = (held, speed, now)
                await hub.broadcast_fun(["df_spin", player.id, held, speed], room_id=room.id)
                return True
            if cmd == "df_fire":
                if now < stats.get("depot_after", 0):
                    return True
                await shoot(hub, room, player, data[1:], now)
                return True
            if cmd in ("df_buy", "df_restock", "df_upgrade"):
                if s["phase"] == "lost" or not at_shop(player, s):
                    await hub._send_text(player.ws, json.dumps(["df_error", "请回到出生点商店" if s.get("escape") else "请回到水晶附近的基地商店"]))
                    return True
            if cmd == "df_restock":
                result = restock(s, stats, data)
                if isinstance(result, str):
                    await hub._send_text(player.ws, json.dumps(["df_error", result]))
                    return True
                await hub._send_text(player.ws, json.dumps(["df_stock", stats["spent"], value, *result]))
                await ammo(hub, player, stock=True)
                if value == stats["gun"] and not stats["ammo"][value]:
                    await reload(hub, player, now)
                return True
            if cmd == "df_upgrade":
                error = upgrade_weapon(s, stats, data)
                if error:
                    await hub._send_text(player.ws, json.dumps(["df_error", error]))
                    return True
                await hub.broadcast_fun(["df_levels", player.id, stats["levels"][:]], room_id=room.id)
                await hub._send_text(player.ws, json.dumps(["df_stock", stats["spent"]]))
                return True
            if cmd == "df_buy":
                if (
                    s["phase"] == "lost"
                    or len(data) != 3
                    or not 0 <= value < len(WEAPON_SLOTS) - 1
                    or type(data[2]) is not int
                    or data[2] not in WEAPON_SLOTS[value]
                ):
                    return True
                slots, owned = stats["loadout"], stats["owned"]
                slot, value = value, data[2]
                if value not in owned:
                    if not charge(s, stats, PRICES[value]):
                        await hub._send_text(player.ws, json.dumps(["df_error", "军费不足"]))
                        return True
                    owned.append(value)
                # A carried gun moves between primary slots, never duplicates.
                # Ammo and upgrades stay on the weapon, not on the slot.
                if value in slots:
                    slots[slots.index(value)] = slots[slot]
                slots[slot] = value
                await hub._send_text(player.ws, json.dumps(["df_loadout", slots, owned, stats["spent"]]))
                cmd = "df_gun"
            if cmd == "df_gun" and value in stats["loadout"]:
                if stats["gun"] != value:
                    await finish_reload(hub, player, now)
                    await stop_spin(hub, player)
                    stats.pop("loading", None)
                    stats.pop("load_limit", None)
                    stats.pop("charge", None)
                    stats["gun"] = value
                    player.weapon = "sword" if value == SWORD else "empty"
                    await hub.broadcast_fun(["equip", player.id, player.weapon], room_id=room.id)
                    await hub.broadcast_fun([cmd, player.id, value], room_id=room.id)
                    if CAPACITY[value] and not stats["ammo"][value]:
                        await reload(hub, player, now)
                return True
            if cmd == "df_travel" and now >= stats.get("travel", 0):
                if value >= 2:
                    if s["phase"] not in ("ready", *WAIT_PHASES):
                        return True
                    lanes = rift_lanes(s["wave"] + 1)
                    if value - 2 >= len(lanes):
                        return True
                    lane = lanes[value - 2]
                    pos, _ = sample(field(s).rifts[lane] + 14, lane, field(s))
                    (x, _, z), _ = sample(field(s).rifts[lane], lane, field(s))
                    facing = math.atan2(x - pos[0], z - pos[2])
                    stats["travel"] = now + 3
                    await hub._send_text(player.ws, json.dumps(["df_move", pos, facing]))
                    return True
                stats["travel"] = now + 3
                lead = min((z for z in room.zombies if not z.get("dead")), key=remaining, default=None)
                lane = lead["lane"] if lead and value else 0
                if value and (s["phase"] == "ready" or s["phase"] in WAIT_PHASES):
                    lane = active_routes(s["wave"] + 1)[0]
                end = field(s).ends[lane]
                d = lead["d"] if lead and value else 0
                ahead = 32 if end - d > 90 * UNIT else 18
                pos, yaw = sample(min(end - 2.5, d + ahead * UNIT) if value else end - 2.5, lane, field(s))
                facing = yaw + math.pi
                if lead and value:
                    facing = math.atan2(lead["x"] - pos[0], lead["z"] - pos[2])
                await hub._send_text(player.ws, json.dumps(["df_move", pos, facing]))
                return True
            if cmd == "df_start" and s["phase"] == "ready":
                s.update(phase="countdown", wait=COUNTDOWN_SECONDS)
            elif cmd == "df_start" and s["phase"] in WAIT_PHASES:
                start_wave(s, len(hub._joined_players(hub, room.id)))
            elif cmd == "df_reset" and s["phase"] == "lost":
                fresh(room)
                players = hub._joined_players(hub, room.id)
                if room.mode_state.get("escape"):
                    await escape.rally(hub, room, players)
                for p in players:
                    await stop_spin(hub, p)
                    p.mode_stats = new_kit(room.mode_state)
                    p.weapon = "empty"
                    await hub._send_text(p.ws, json.dumps(["df_kit", kit_packet(p.mode_stats)]))
                    await hub.broadcast_fun(["equip", p.id, "empty"], room_id=room.id)
                    await hub.broadcast_fun(["df_gun", p.id, p.mode_stats["gun"]], room_id=room.id)
                    await hub.broadcast_fun(["df_levels", p.id, p.mode_stats["levels"][:]], room_id=room.id)
            elif cmd in TOWER_REPLIES and s["phase"] != "lost":
                # Throttle construction independently. Starting a wave immediately
                # after placing the last tower must not swallow the G key.
                if now < stats.get("action", 0):
                    return True
                stats["action"] = now + 0.16
                error = self.build(s, data, player.id) if cmd == "df_build" else self.edit_tower(s, data)
                if error:
                    await hub._send_text(player.ws, json.dumps(["df_error", error]))
                    return True
                reply = [TOWER_REPLIES[cmd]]
                if cmd != "df_build":
                    reply.append(value)
                await hub._send_text(player.ws, json.dumps(reply))
            else:
                return True
            await hub.broadcast_fun(["df_state", status(room)], room_id=room.id)
        return True

    def structural_site(self, pos, s=None):
        if field(s) is not ATRIUM:
            return True
        x, y, z = pos
        court = -122 <= x <= -90 and -226 <= z <= -197 and abs(y - 2.18) < 0.35
        return not court and (abs(y) > 0.55 or not self.walkable(x, z))

    def site_error(self, s, pos, moving=None, *, kind=0):
        if self.structural_site(pos, s) and not field(s).geometry.supports(pos, TOWER_HEIGHTS[kind] * UNIT):
            return "请选择平整、有足够空间的地面、楼板或屋顶"
        if math.dist(pos, field(s).depot) < 2.6:
            return "请避开弹药箱"
        if any(math.dist(pos, p) < 2.35 for p in field(s).posts) or any(
            math.dist(pos, b[0]) < 2.4 for b in field(s).barriers
        ):
            return "请避开机枪和围挡"
        if any(math.dist(pos, c["pos"]) < 2.7 for c in s["crates"].values()):
            return "请避开补给宝箱"
        if math.dist(pos, field(s).home) < 4.2 or any(
            i != moving and math.dist(pos, t["pos"]) < 3.1 for i, t in s["towers"].items()
        ):
            return "请避开水晶和已有防御塔"
        return None

    def edit_tower(self, s, data):
        # Check the snapshot the teammate acted on before changing shared state.
        remove = data[0] == "df_remove"
        if len(data) != (4 if remove else 5):
            return "无效的布防请求"
        site, level, old_pos = data[1:4]
        if type(site) is not int or type(level) is not int or not valid_point(old_pos):
            return "无效的布防请求"
        tower = s["towers"].get(site)
        if not tower or tower["level"] != level or tower["pos"] != old_pos:
            return "队友已调整这座塔"
        if remove:
            if not s["unlimited"]:
                # Selling and rebuying must not provide a free full repair.
                spent = sum(tower_cost(tower["kind"], n) for n in range(level))
                s["cash"] += max(0, spent - repair_cost(tower.get("hp", 100)))
            del s["towers"][site]
        else:
            if not valid_point(data[4]):
                return "无效坐标"
            pos = [round(v, 2) for v in data[4]]
            error = self.site_error(s, pos, moving=site, kind=tower["kind"])
            if error:
                return error
            tower["pos"] = pos
            if self.structural_site(pos, s):
                tower["structural"] = True
            else:
                tower.pop("structural", None)
        return None

    def build(self, s, data, owner=None):
        # A new tower carries a ground point. Upgrades reference a server-assigned id and level.
        if (
            len(data) != 4
            or type(data[2]) is not int
            or data[2] not in BUILDABLE
            or type(data[3]) is not int
        ):
            return "无效的布防请求"
        _, site, k, level = data
        towers = s["towers"]
        if type(site) is int:
            old = towers.get(site)
            if not old or level != old["level"] or level >= len(TOWER_POWER) or k != old["kind"]:
                return "队友已调整这座塔"
            pos = old["pos"]
        elif valid_point(site) and level == 0:
            pos = [round(v, 2) for v in site]
            error = self.site_error(s, pos, kind=k)
            if error:
                return error
            if len(towers) >= MAX_TOWERS:
                return "房间防御塔已达上限"
            site = s["next_tower"]
        else:
            return "请选择建造位置"
        cost = tower_cost(k, level)
        if not s["unlimited"]:
            if s["cash"] < cost:
                return "工事金不足"
            s["cash"] -= cost
        if level == 0:
            s["next_tower"] += 1
            towers[site] = {"owner": owner, "pos": pos, "kind": k, "level": 1, "ready": 0}
            if self.structural_site(pos, s):
                towers[site]["structural"] = True
        else:
            # Preserve firing cooldown, lock and ramp-up across upgrades.
            towers[site]["level"] += 1
        return None

    async def tick(self, hub, room, now, dt):
        players = hub._joined_players(hub, room.id)
        if not players:
            return b""
        s = room.mode_state
        for player in players:
            index = player.mode_stats.get("post")
            if index is not None and (player.hp <= 0 or s["phase"] == "lost" or
                    (now > player.mode_stats.get("seated_at", 0)+1.5 and
                     (not player.position() or math.dist(player.position(), field(s).posts[index]) > 2.6))):
                await dismount(hub, room, player)
            if player.hp <= 0 and player.mode_stats.get("guard_end", 0) > now:
                await toggle_guard(hub, room, player, now)
            if "loading" in player.mode_stats:
                await finish_reload(hub, player, now)
        if s["phase"] == "lost":
            return b""
        s["clock"] += dt
        clock = s["clock"]
        while s["shots"] and s["shots"][0][0] <= clock:
            _, point, power, owner, kind, level = s["shots"].pop(0)
            hits = []
            if s["phase"] == "fight":
                radius = BLAST_RADIUS[kind] * EFFECT_RANGE[level - 1] * UNIT
                for z in room.zombies:
                    if not z.get("dead") and math.dist(point, position(z)) <= radius:
                        hits.append([z["id"], await hit(hub, room, z, power, owner)])
            await hub.broadcast_fun(["df_burst", owner, point, hits, level, kind], room_id=room.id)
        if s["phase"] == "ready":
            return b""
        dirty = False
        if s["phase"] in WAIT_PHASES:
            # Send one update per visible second. Ignore sub-nanosecond rounding
            # residue at whole-second boundaries, including the final tick.
            before = s["wait"]
            wait = s["wait"] = max(0, round(before - dt, 9))
            if wait:
                if wait <= COUNTDOWN_SECONDS:
                    s["phase"] = "countdown"
                if math.ceil(wait) != math.ceil(before):
                    await hub.broadcast_fun(["df_state", status(room, False)], room_id=room.id)
                return b""
            dt = max(0, dt - before)
            start_wave(s, len(players))
        if s.get("escape"):
            return await escape.tick(self, hub, room, players, now, dt)
        if s["phase"] == "fight":
            if s["drop_at"] is not None and clock >= s["drop_at"]:
                drop_crates(s, len(players))
                dirty = True
            s["spawn"] -= dt
            rush = s["wave"] == 1
            room_left = (RUSH_LIVE if rush else MAX_LIVE) - len(room.zombies)
            if s["left"] and s["spawn"] <= 0 and room_left > 0:
                # Batch roster broadcasts, never backfill a stalled tick beyond one rank.
                for _ in range(min(room_left, s["left"], 5 if rush else 1)):
                    spawn(room)
                dirty = True
            heralds = [
                position(m)
                for m in room.zombies
                if m["type"] == "herald" and not m.get("dead") and clock >= max(m.get("jam", 0), m.get("frozen", 0))
            ]
            targets = {p.id: (p, pos) for p in players if p.hp > 0 and not p.car_mode and (pos := p.position())}
            attacks, effects = [], []
            if s["bolts"]:
                resolve_bolts(s, targets, attacks, effects)
            walkable = field(s).geometry.walkable if field(s) is not ATRIUM else self.walkable
            crowd, blows = {}, []
            hunters = {pid: {} for pid in targets}
            for mob in room.zombies:
                if mob.get("hunt") in hunters and not mob.get("dead"):
                    hunters[mob["hunt"]][mob["id"]] = (mob["x"], mob["z"])
            ordered = sorted(room.zombies, key=remaining) if any(s["walls"]) else room.zombies
            for z in ordered:
                if z.get("dead"):
                    continue
                if z["type"] in RANGED and ranged_attack(z, s, targets, effects):
                    z["velocity"] = 0
                    continue
                if clock < z.get("frozen", 0):
                    z["velocity"] = 0
                    continue
                left = remaining(z) / UNIT
                waiting, nearby = passing_attack(z, targets, clock, walkable, attacks, s)
                if waiting:
                    z["velocity"] = 0
                    continue
                if (nearby or "anchor" in z) and pursuit(s, z, targets, dt, walkable, hunters, blows):
                    continue
                slow = 0.55 if z["slow"] > clock else 1
                boost = z["type"] != "herald" and any(math.dist(d, position(z)) <= 13 * UNIT for d in heralds)
                if z.get("jam", 0) > clock:
                    slow = 0
                slow = max(0.8, slow) if z["boss"] else slow
                pace = z["speed"]
                if z["type"] == "mantis" and left < 30:
                    pace *= 1.38
                elif z["type"] == "hound":
                    # Short bounds, out of phase across a pack. Never bypass a stun.
                    pace *= 1.42 if (clock + z["id"] * 0.31) % 2 < 0.55 else 0.9
                elif z["type"] == "oracle" and z["hp"] < z["max_hp"] / 2:
                    pace *= 1.35
                z["velocity"] = march_speed(s["wave"], left, pace * (1.22 if boost else 1), nearby) * slow
                if rush and left < 54:
                    z["velocity"] *= .90 + .20*z["drift"]
                z["d"] += dt * z["velocity"]
                if z["boss"] and remaining(z) <= SIEGE_STOP:
                    if siege(s, z, dt, blows):
                        dirty = True
                        await hub.broadcast_fun(["df_leak", z["damage"], position(z)], room_id=room.id)
                    continue
                if breach(s, z, crowd, blows, dt):
                    continue
                if remaining(z) <= UNIT:
                    s["hp"] = max(0, s["hp"] - z["damage"])
                    z["dead"] = True
                    await hub.broadcast_fun(["df_leak", z["damage"]], room_id=room.id)
                    continue
                (z["x"], z["y"], z["z"]), z["yaw"] = sample(z["d"], z["lane"], field(z))
                if field(s) is not ATRIUM and not z["boss"]:
                    spread_plaza(z)
                if z["boss"] and field(s) is ATRIUM:
                    z["x"] += 2.2 * max(0, 1-(remaining(z)-SIEGE_STOP)/12)
                if field(s) is ATRIUM and rush and 42 < remaining(z) < 68:
                    z["x"] += rush_offset(z, remaining(z))
                if z["type"] == "leaper":
                    z["y"] += 0.55 * abs(math.sin(clock * 4))
                elif z["type"] == "scout":
                    z["y"] += 1.03 + 0.22 * math.sin(clock * 3)
                elif z["type"] == "manta":
                    z["y"] += 1.48 + 0.42 * math.sin(clock * 2 + z["id"])
                elif z["type"] == "oracle":
                    z["y"] += 0.76 + 0.16 * math.sin(clock * 2)
                elif z["type"] == "stalker":
                    z["y"] += 0.079 * abs(math.sin(clock * 6 + z["id"]))
            if blows:
                await hub.broadcast_fun(["df_walls", blows], room_id=room.id)
            await send_attacks(hub, room, now, targets, attacks, effects)
            await fire_towers(hub, room, s)
            if any(z.get("dead") for z in room.zombies):
                room.zombies[:] = [z for z in room.zombies if not z.get("dead")]
                dirty = True
            if not s["hp"] or (not room.zombies and not s["left"]):
                dirty = True
                s["shots"].clear()
                s["bolts"].clear()
                room.zombies.clear()
                if not s["hp"]:
                    s.update(phase="lost", left=0)
                    s["crates"].clear()
                    for player in players:
                        player.mode_stats.pop("supply", None)
                else:
                    if s["wave"] % BOSS_INTERVAL == 0:
                        s["hp"] = min(100, s["hp"] + 15)
                    if s["wave"] % REFIT_INTERVAL == 0 and s.get("boss_killed") == s["wave"]:
                        refit(s)
                        await hub.broadcast_fun(["df_refit", s["wave"]], room_id=room.id)
                    pay, team = (70, 65) if s["wave"] % BOSS_INTERVAL == 0 else (35, 40)
                    s.update(phase="break", wait=BREAK_SECONDS, bonus=(pay, team),
                             income=s["income"] + pay, cash=s["cash"] + team)
        if dirty:
            await hub.broadcast_roster(room.id)
        if dirty or clock >= s["sync"]:
            s["sync"] = clock + 0.4
            # Construction and join events carry all positions. Keep the 2.5 Hz updates small.
            await hub.broadcast_fun(["df_state", status(room, False)], room_id=room.id)
        return hub._npc_move_packet_locked(room.zombies)
