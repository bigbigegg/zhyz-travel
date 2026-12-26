"""Bounded, room-local enemies for SDK 2. No background tasks or global combat state."""
import math
from functools import lru_cache

from . import world

if "." in __package__:
    from .. import defense_geometry as geometry, horde
else:  # python server/app.py
    import defense_geometry as geometry
    import horde


MAX_ALIVE = 10
CONTACT = 1.35
_ID_BASE = 64001
_ID_COUNT = 65535 - _ID_BASE  # 65535 is the wide-coordinate packet marker.


def approach(spaces, zone=None):
    """A fixed, walkable corridor pose on the outside of an actual doorway."""
    for space in ([spaces[zone-1]] if zone else spaces):
        x, y, z = space["entry"]
        yaw = space["angle"]
        for distance in (1.8, 1.6, 1.4, 2.):
            pos = (x - math.sin(yaw) * distance, y, z - math.cos(yaw) * distance)
            if not world.locate(spaces, pos) and geometry.supports(pos, 1.8):
                return [*pos, yaw]
    return None


def _locations(state, spaces):
    """Try one point in each space before doubling up. Prefer occupied spaces."""
    players = list(state.positions.values())
    occupied = {world.locate(spaces, pos) for pos in players}
    taken = [horde.position(m) for m in state.enemies.values()]
    zones = sorted(enumerate(spaces, 1), key=lambda pair: pair[0] not in occupied)
    candidates = []
    for zone, space in zones:
        free = []
        for point in space["points"]:
            if any(math.dist(point, other) < 1.2 for other in taken):
                continue
            # A jump must not permit a spawn directly under the player.
            gap = min((math.hypot(point[0]-p[0], point[2]-p[2])
                       for p in players if abs(point[1]-p[1]) <= 2.5), default=math.inf)
            if gap >= 1.9:
                free.append((gap, point))
        candidates.append((zone, sorted(free, key=lambda pair: -pair[0])))
    for index in range(max((len(points) for _, points in candidates), default=0)):
        for zone, points in candidates:
            if index < len(points):
                point = points[index][1]
                if all(math.dist(point, other) >= 1.2 for other in taken) and geometry.supports(point, 1.8):
                    taken.append(point)
                    yield zone, point


def spawn(state, action, now):
    """Stage the entire validated batch, including IDs, before committing any change."""
    group, count = action["group"], action["count"]
    siblings = [m for m in state.enemies.values() if m["group"] == group]
    if (not 1 <= count <= MAX_ALIVE - len(state.enemies)
            or len(siblings) + count > action["maxAlive"]):
        return False
    spaces = world.get_spaces(action["building"], action["floor"])
    slots = _locations(state, spaces)
    serial = state.serial
    batch = {}
    for _ in range(count):
        location = next(slots, None)
        if location is None:
            return False
        zone, (x, y, z) = location
        while True:  # At most MAX_ALIVE occupied IDs, including across wraparound.
            zid = _ID_BASE + serial % _ID_COUNT
            serial += 1
            if zid not in state.enemies and zid not in batch:
                break
        batch[zid] = dict(
            id=zid, name=f"{action['name']}{serial:02}", type="normal", color=0, hp=100, max_hp=100,
            x=x, y=y, z=z, yaw=0., jump_start=0., group=group, building=action["building"],
            floor=action["floor"], zone=zone, speed=action["speedMps"], damage=action["damage"],
            cooldown=action["cooldownSeconds"], expires_at=now + action["lifetimeSeconds"],
            ready_at=now + 1., retry_at=now, route=(),
            hits=siblings[0]["hits"] if siblings else (),
        )
    state.enemies.update(batch)
    state.serial = serial
    return True


def clear(state, group):
    for zid, mob in list(state.enemies.items()):
        if mob["group"] == group:
            del state.enemies[zid]


def expire(state, now):
    before = len(state.enemies)
    for zid, mob in list(state.enemies.items()):
        if now >= mob["expires_at"]:
            del state.enemies[zid]
    return len(state.enemies) != before


def shift(state, seconds):
    for mob in state.enemies.values():
        for key in ("expires_at", "ready_at", "retry_at"):
            mob[key] += seconds
        mob["hits"] = tuple((pid, until + seconds) for pid, until in mob["hits"])


def _move(mob, space, target, now, dt, search_allowed, enemies):
    """Follow a short indoor detour. Never trust a waypoint as proof of clearance."""
    x, y, z = pos = horde.position(mob)

    def surface(a, b):
        point = (a, y, b)
        if world.locate((space,), point) and geometry.supports(point, 1.8):
            return y
        return None

    route = mob["route"]
    if route and math.dist(target, mob["goal"]) > 2:
        route = ()
    while route and math.hypot(route[0][0]-x, route[0][1]-z) <= .05:
        route = route[1:]
    mob["route"] = route
    gx, gz = route[0] if route else (target[0], target[2])
    dx, dz = gx-x, gz-z
    distance = math.hypot(dx, dz)
    if not distance:
        return False
    step = min(mob["speed"] * dt, distance)
    samples = max(1, math.ceil(step / .2))
    heading = math.atan2(dx, dz)
    # Reinforcements may approach along the exact same line. Step around the
    # leading actor, or wait without spending the room's terrain search budget.
    neighbors = [other for other in enemies if other is not mob and now < other["expires_at"]
                 and math.dist(pos, horde.position(other)) < step + .75]
    for offset in (0., 1.15, -1.15):
        yaw = heading + offset
        nx, nz = x + step*math.sin(yaw), z + step*math.cos(yaw)
        if any(math.dist((nx, y, nz), horde.position(other)) < .75 for other in neighbors):
            continue
        if (geometry.visible(pos, (nx, y, nz), .93)
                and all(surface(x + (nx-x)*i/samples, z + (nz-z)*i/samples) is not None
                        for i in range(1, samples+1))):
            mob.update(x=nx, z=nz, yaw=yaw)
            return False
        if not offset:
            break
    else:
        return False
    if search_allowed and now >= mob["retry_at"]:
        # Reuse the bounded campus search. Its mutable deque must not leak into
        # hot-reload history. Memoize only this search's half-metre grid.
        path = horde.plan(pos, target, lru_cache(maxsize=256)(surface), budget=24)
        mob.update(route=tuple(path), goal=tuple(target), retry_at=now + 1.)
        return True
    return False


def advance(state, players, now, dt):
    """Return contact damage only. The caller owns membership, HP and death events."""
    targets = {p.id: pos for p in players if p.hp > 0 and (pos := p.position()) is not None}
    hits = {}
    attacks = {}
    search_allowed = True
    for mob in state.enemies.values():
        if now >= mob["expires_at"]:
            continue
        group = mob["group"]
        if group not in hits:
            hits[group] = {pid: until for pid, until in mob["hits"] if until > now}
        space = world.get_spaces(mob["building"], mob["floor"])[mob["zone"]-1]
        pos = horde.position(mob)
        nearest = min(((math.dist(pos, p), pid, p) for pid, p in targets.items()
                       if world.locate((space,), p)), default=None)
        if not nearest:
            mob["route"] = ()
            continue
        distance, pid, target = nearest
        if distance <= CONTACT and geometry.visible(pos, target, .93):
            mob["route"] = ()
            mob["yaw"] = math.atan2(target[0]-pos[0], target[2]-pos[2])
            if (mob["damage"] and now >= mob["ready_at"]
                    and pid not in hits[group] and pid not in attacks):
                attacks[pid] = mob["damage"]
                hits[group][pid] = now + mob["cooldown"]
        elif dt > 0 and _move(mob, space, target, now, min(dt, .2), search_allowed, state.enemies.values()):
            search_allowed = False
    # Copy immutable group cooldowns to every survivor so the oldest wave can
    # expire without rearming a newer wave or aliasing a paused release.
    for mob in state.enemies.values():
        if mob["group"] in hits:
            mob["hits"] = tuple(hits[mob["group"]].items())
    return list(attacks.items())
