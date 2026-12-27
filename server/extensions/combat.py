"""Dream encounters, called under the hub lock. Never write Player.hp or global scores."""
import json
import math
from dataclasses import dataclass
from types import SimpleNamespace

from . import encounters


REVIVE_SECONDS = 3
PROTECTION_SECONDS = 3
_KEY = "dream_health"


@dataclass
class _Health:
    hp: int = 100
    revive_at: float = 0.
    protected_until: float = 0.
    last_sent: tuple = ()


def active(room):
    return _KEY in room.mode_state


def alive(room, player):
    health = room.mode_state.get(_KEY, {}).get(player.id)
    return health is None or health.hp > 0


def _packet(room, hp=None, revive=0, damage=0):
    return json.dumps(["ext_health", room.id, hp, revive, damage], separators=(",", ":"))


async def leave(room, player):
    release = room.runtime.active
    game = getattr(release.state, "scene", None) if release else None
    if game:
        game.leave(player.id, player.position())
    if room.mode_state.get(_KEY, {}).pop(player.id, None) is None or player.ws.closed:
        return
    # A connection may leave for the lobby and join a different room without closing.
    try:
        await player.ws.send_str(_packet(room))
    except (ConnectionError, RuntimeError):
        pass


async def reset(hub, room):
    """Detach the live projection. Saved releases keep their own enemy snapshots."""
    if room.mode_id != "dream":
        return
    health = room.mode_state.pop(_KEY, {})
    if room.zombies:
        room.zombies.clear()
        await hub.broadcast_roster(room.id)
    if health:
        for player in hub._room_players(room.id):
            if player.id in health:
                await hub._send_text(player.ws, _packet(room))


async def _sync(hub, room, enemies):
    # The room list doubles as the server's late-join snapshot. Never let engine
    # code mutate a saved release by sharing a dictionary with the runtime.
    def roster(mobs):
        return [(m["id"], m["name"], m["type"], m["hp"], m["max_hp"]) for m in mobs]

    def poses(mobs):
        return [(m["x"], m["y"], m["z"], m["yaw"]) for m in mobs]

    changed = roster(room.zombies) != roster(enemies)
    if not changed and poses(room.zombies) == poses(enemies):
        return
    room.zombies[:] = [m.copy() for m in enemies]
    if changed:
        await hub.broadcast_roster(room.id)
    if enemies:
        return hub._npc_move_packet_locked(room.zombies)


async def tick(hub, room, rt, now, dt, *, defer_moves=False):
    """Sync health and roster now. Optionally return a position frame for unlocked delivery."""
    if room.mode_id != "dream" or rt is None or room.runtime is not rt:
        return
    release = rt.active
    game = getattr(release.state, "scene", None) if release else None
    if (not release or not (game or getattr(release.plan, "max_enemies", 0)) or release.state.finished
            or (not game and release.state.quest_status == "complete" and not release.state.enemies)):
        if active(room) or room.zombies:
            await reset(hub, room)
        return
    members = hub._room_players(room.id)
    health = room.mode_state.setdefault(_KEY, {})
    session = game.session if game else None
    if game:
        game.assign(members)
    if session and session.begin(game) and game.defs.rounds:
        health.clear()
        for p in members:
            rt.resume_player(p)
    targets = []
    for p in members:
        if p.id not in health:
            health[p.id] = _Health(protected_until=now + 1.)
        life = health[p.id]
        if session and p.id in session.fallen and not game.defs.factions.get(game.teams.get(p.id), {}).get("respawn",True):
            life.hp = 0
            life.revive_at = 0.
        if life.hp == 0 and life.revive_at and now >= life.revive_at:
            if session:
                session.fallen.discard(p.id)
            life.hp = 100
            life.revive_at = 0.
            life.protected_until = now + PROTECTION_SECONDS
            rt.resume_player(p)
        if life.hp > 0 and now >= life.protected_until:
            # Core HP may still reflect a client report from before activation.
            targets.append(SimpleNamespace(id=p.id, hp=life.hp, position=p.position))

    damage = dict(encounters.advance(release.state, targets, now, dt))
    if game and (not session or session.running):
        for pid, amount in game.advance(targets, now, dt).items():
            damage[pid] = damage.get(pid, 0)+amount
    for p in members:
        life = health[p.id]
        hit = min(life.hp, damage.get(p.id, 0))
        if hit:
            life.hp -= hit
            if not life.hp:
                life.revive_at = now + REVIVE_SECONDS
                if session:
                    session.exit(game,p.id,p.position())
                    if not game.defs.factions.get(game.teams.get(p.id),{}).get("respawn",True):
                        life.revive_at = 0.
                rt.enqueue("player.death", p.id)
        status = life.hp, max(0, math.ceil(life.revive_at - now))
        if life.last_sent != status:
            await hub._send_text(p.ws, _packet(room, *status, hit))
            life.last_sent = status

    if session and session.running and (game.defs.items or game.defs.interactions):
        session.update(game,{p.id:pos for p in members if health[p.id].hp and
                             (pos := p.position()) is not None},now)
    packet = await _sync(hub, room, [m for m in release.state.enemies.values() if m["expires_at"] > now])
    if game and now >= game.next_frame:
        frame = game.frame(now)
        frame.update(shots=game.shots, players=[
            [p.id, round(pos[0], 2), round(pos[2], 2), health[p.id].hp]
            for p in members if (pos := p.position()) is not None])
        data = json.dumps(["ext_entities", room.id, rt.instance, rt.revision, frame], separators=(",", ":"))
        game.next_frame = now + .19
        game.shots.clear()
        if defer_moves:
            return (packet, data) if packet else data
        for player in members:
            await hub._send_text(player.ws, data)
    if defer_moves:
        return packet
    if packet:
        for player in members:
            await hub._send_bytes(player.ws, packet)
