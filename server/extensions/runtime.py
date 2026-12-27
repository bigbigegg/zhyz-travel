"""Bounded event/action DSL. No expression evaluation, host objects or script callbacks."""
from __future__ import annotations

from collections import deque
from dataclasses import dataclass, field
import math
import secrets
import time

from . import flight, memory, walking, world

EVENTS = ("room.start", "player.enter", "player.leave", "player.move", "player.death",
          "zone.enter", "zone.leave", "building.enter", "npc.spawn", "quest.complete")
ACTIONS = ("npc.spawn", "npc.remove", "quest.create", "ui.broadcast")
MAX_NPCS = 30
FIRST_ID = 61000  # outside player, roaming NPC and enemy ranges


def fields(obj, *keys):
    if type(obj) is not dict or set(obj) != set(keys):
        raise ValueError("脚本字段应为 " + ", ".join(keys))


def number(value, maximum):
    if type(value) is not int or not 1 <= value <= maximum:
        raise ValueError(f"数量需要在 1 至 {maximum} 之间")
    return value


def clean_text(value, limit):
    if type(value) is not str or not value.strip() or len(value) > limit or not value.isprintable():
        raise ValueError(f"请使用 1 至 {limit} 个可显示字符")
    return value


@dataclass(frozen=True)
class Plan:
    script: dict
    spaces: list
    points: list
    actions: dict
    zones: dict
    count: int
    goal: int
    title: str

    @property
    def location(self):
        return self.script["building"], self.script["floor"]

    def compatible(self, other):
        if not isinstance(other, Plan):
            return False
        def bindings(plan):
            return {e: [a["type"] for a in actions] for e, actions in plan.actions.items()}
        return self.location == other.location and self.zones == other.zones and bindings(self) == bindings(other)

    def summary(self):
        building, floor = self.location
        trigger = next((e for e, batch in self.actions.items()
                        if any(a["type"] == "quest.create" for a in batch)), None)
        if trigger == "npc.spawn":
            trigger = next((e for e, batch in self.actions.items()
                            if any(a["type"] == "npc.spawn" for a in batch)), None)
        return dict(building=building, name=world.BUILDINGS[building]["name"], floor=floor,
                    count=self.count, goal=self.goal, title=self.title, rooms=len(self.spaces),
                    trigger=trigger, targetZone=self.zones.get(trigger),
                    permissions=sorted({a["type"] for rule in self.actions.values() for a in rule}))


def compile_script(script):
    fields(script, "sdk", "building", "floor", "rules")
    if script["sdk"] != "1" or type(script["rules"]) is not list or not 1 <= len(script["rules"]) <= len(EVENTS):
        raise ValueError("需要 SDK 1 和 1 至 10 条触发规则")
    spaces = world.get_spaces(script["building"], script["floor"])
    points = world.spawn_points(spaces)
    actions, zones = {}, {}
    count = goal = 0
    title = ""
    for rule in script["rules"]:
        if isinstance(rule, dict) and "zone" in rule:
            fields(rule, "when", "actions", "zone")
            if rule["when"] not in ("zone.enter", "zone.leave"):
                raise ValueError("只有区域事件可以指定房间序号")
            zones[rule["when"]] = number(rule["zone"], len(spaces))
        else:
            fields(rule, "when", "actions")
        event, batch = rule["when"], rule["actions"]
        if event not in EVENTS or event in actions or type(batch) is not list or not 1 <= len(batch) <= 3:
            raise ValueError("事件不受支持、重复或动作数量无效")
        actions[event] = batch
        for action in batch:
            if type(action) is not dict or action.get("type") not in ACTIONS:
                raise ValueError("未授权的动作")
            kind = action["type"]
            if kind == "npc.spawn":
                fields(action, "type", "count")
                if count or event == "npc.spawn":
                    raise ValueError("每个扩展只能创建一组 NPC，禁止递归刷新")
                count = number(action["count"], min(MAX_NPCS, len(points)))
            elif kind == "quest.create":
                fields(action, "type", "count", "title")
                if goal or event == "quest.complete":
                    raise ValueError("每个扩展只能创建一个探索任务")
                goal = number(action["count"], len(spaces))
                title = clean_text(action["title"], 32)
            elif kind == "ui.broadcast":
                fields(action, "type", "text")
                clean_text(action["text"], 80)
            else:
                fields(action, "type")
    return Plan(script, spaces, points, actions, zones, count, goal, title)


@dataclass
class State:
    fired: set = field(default_factory=set)
    visited: set = field(default_factory=set)
    spawned: bool = False
    started: bool = False

    def copy(self):
        return State(self.fired.copy(), self.visited.copy(), self.spawned, self.started)


def dispatch(plan, state, events):
    """Apply to a private copy. Every handler fires at most once per room/plan lineage."""
    messages = []
    pending = deque(events)
    while pending:
        event, zone = pending.popleft()
        if event in plan.actions and event not in state.fired and plan.zones.get(event, zone) == zone:
            state.fired.add(event)
            for action in plan.actions[event]:
                kind = action["type"]
                if kind == "npc.spawn":
                    state.spawned = True
                    pending.append(("npc.spawn", None))
                elif kind == "npc.remove":
                    state.spawned = False
                elif kind == "quest.create":
                    state.started = True
                else:
                    messages.append(action["text"])
        if event == "zone.enter" and state.started and len(state.visited) < plan.goal:
            state.visited.add(zone)
            if len(state.visited) == plan.goal:
                pending.append(("quest.complete", None))
    return messages


def simulate(plan):
    state = State()
    events = [("room.start", None), ("player.enter", None), ("player.move", None)]
    for zone, space in enumerate(plan.spaces, 1):
        if world.locate(plan.spaces, space["center"]) != zone:
            raise ValueError("地图房间边界重叠，请更换目标楼层")
        events.extend([("building.enter", None), ("zone.enter", zone), ("zone.leave", zone)])
    dispatch(plan, state, events)
    # A task may only be assigned on the final entry or on player death.
    dispatch(plan, state, [("player.death", None), ("player.leave", None)] + events)
    return dict(spawned=state.spawned, visited=len(state.visited))


@dataclass
class Release:
    version: int
    plan: Plan
    state: State
    paused: float = 0.
    run: int = 0
    journal: memory.Journal = field(default_factory=memory.Journal)


class RoomRuntime:
    def __init__(self):
        self.instance = secrets.token_hex(12)
        self.revision = 0
        # Diagnostics use room-local counters, never draft tokens or player IDs.
        self.turn = self.draft_turn = self.release_turn = 0
        self.render_revision = 0
        self.voices = []
        self.spoken = set()
        self.voice_requests = deque()
        self.active = None
        self.history = deque(maxlen=10)
        self.draft = None
        self.dialogue = deque(maxlen=12)
        self.draft_journal = memory.Journal()
        self.brief = ""
        self.editor_epoch = 0
        self.choice = None
        self.choice_id = 0
        self.busy = False
        self.next_preview = 0.
        self.next_model = 0.
        self.next_change = 0.
        self.change = None
        self.moves = {}
        self.inside = {}
        self.positions = {}
        self.nearby = {}
        self.check_near = False
        self._near_chain = set()
        self.pending = set()
        self.new_release = False
        self.paused_at = None

    def pause(self):
        if self.paused_at is None and self.active and self.active.plan.script["sdk"] == "2":
            self.paused_at = time.monotonic()

    @staticmethod
    def _shift(state, elapsed):
        from . import encounters
        state.timers = {k: end + elapsed for k, end in state.timers.items()}
        for key in state.flight_started:
            state.flight_started[key] += elapsed
        for prop in state.props.values():
            if "_start" in prop:
                prop["_start"] += elapsed
        encounters.shift(state, elapsed)
        if state.scene:
            state.scene.shift(elapsed)

    def resume(self):
        if self.paused_at is not None:
            if self.active:
                self._shift(self.active.state, time.monotonic() - self.paused_at)
            self.paused_at = None

    def resume_player(self, player):
        """Rebuild membership on revival without counting movement made while down."""
        if not self.active or (pos := player.position()) is None:
            return
        plan, state = self.active.plan, self.active.state
        self.inside[player.id] = self._locate(plan, pos, None)
        self.positions[player.id] = state.positions[player.id] = pos
        if plan.near:
            self.nearby[player.id] = self._near(plan, state, pos)

    def enqueue(self, event, pid, pos=None):
        if event == "player.move":
            if not self.active or pos is None:
                return
            scene = getattr(self.active.state, "scene", None)
            if scene and scene.session:
                scene.session.move(pid,pos)
            self.moves[pid] = pos
        else:
            if event == "player.leave":
                if self.draft and self.draft[0] == pid:
                    self.draft = None
                    self.draft_journal = memory.Journal()
                if self.change and self.change[0].id == pid:
                    self.change = None
                if self.choice and self.choice[0] == pid:
                    self.choice = None
            if event in ("player.leave", "player.death"):
                self.moves.pop(pid, None)
                self.inside.pop(pid, None)
                self.positions.pop(pid, None)
                self.nearby.pop(pid, None)
            if self.active:
                self.pending.add(event)

    def _migrate(self, plan):
        old = self.active
        state = State()
        if old and self.compatible(plan):
            state = old.state.copy()
            if plan.goal > len(state.visited):
                state.fired.discard("quest.complete")
        return state

    def activate(self, plan, players, anchor=None, target=None, placements=None):
        resume = False
        if plan.script["sdk"] == "2":
            from . import logic
            resume = self.compatible(plan, target, placements)
            if resume:
                state = self.active.state.copy()
                logic.migrate(self.active.plan, plan, state, time.monotonic())
            else:
                state = logic.State(anchor=anchor or (0, 0, 0, 0), target=target if plan.uses_target else None,
                                    placements=dict(placements or {}))
                previous = getattr(self.active.state, "props", None) if self.active else None
                logic.prepare_walks(plan, state, previous)
        else:
            state = self._migrate(plan)
        run = self.active.run if resume else self.revision + 1
        journal = self.draft_journal if self.draft and self.draft[2] is plan else memory.Journal()
        self._switch(Release(self.revision + 1, plan, state, run=run, journal=journal), players, resume=resume)

    def replay(self, players):
        """Replay a completed SDK 2 game, preserving authored object placements."""
        from . import logic
        if (not self.active or not isinstance(self.active.plan, logic.Plan)
                or not (self.active.state.finished or self.active.state.quest_status == "complete")):
            raise ValueError("当前玩法尚未完成")
        old = self.active.state
        fresh = logic.State(anchor=old.anchor, target=old.target, placements=old.placements.copy())
        logic.prepare_walks(self.active.plan, fresh)
        version = self.revision + 1
        self._switch(Release(version, self.active.plan, fresh, run=version, journal=self.active.journal), players)

    def journal(self):
        if self.draft:
            return self.draft_journal
        return self.active.journal if self.active else memory.Journal()

    def forget(self, *, include_brief=True):
        """Erase private notes even from dormant versions that could be restored."""
        self.dialogue.clear()
        self.draft_journal = memory.Journal()
        if include_brief:
            self.brief = ""
        for release in (*self.history, self.active):
            if release:
                release.journal = memory.Journal()

    def clear_editor(self):
        self.editor_epoch += 1
        self.draft = None
        self.draft_journal = memory.Journal()
        self.dialogue.clear()

    def compatible(self, plan, target=None, placements=None):
        return bool(self.active and self.active.plan.script["sdk"] == plan.script["sdk"]
                    and (target is None or target == getattr(self.active.state, "target", None))
                    and self.active.plan.compatible(plan)
                    and all(self.active.state.placements.get(key) == point
                            for key, point in (placements or {}).items() if key[1] in ("target", "here")))

    def choose(self, pid, value):
        if not self.active or self.active.plan.script["sdk"] != "2" or self.choice:
            return
        if not isinstance(value, dict) or type(value.get("id")) is not int or value["id"] != self.choice_id:
            return
        if any(o["id"] == value.get("option") for o in self.active.state.options):
            self.choice = (pid, value["option"])

    def _switch(self, release, players, *, resume=False, rollback=False, discard_failed=False):
        # Prepare the new membership before committing a revision or consuming history.
        before = getattr(self.active.plan, "flights", ()) if self.active else ()
        after = getattr(release.plan, "flights", ()) if release else ()
        flight.check_change(before, after, players)
        if before and after:
            # A new look replays only that flight. Migration and recovery have
            # already set the right clock for changed looks in their own state.
            now = time.monotonic()
            for key, start in self.active.state.flight_started.items():
                if key not in after:
                    continue
                if self.active.plan.same_flight_look(release.plan, key):
                    release.state.flight_started[key] = start
                elif not rollback and not resume:
                    release.state.flight_started[key] = now
        restore = rollback and release.plan.script["sdk"] == "2"
        moves, inside, positions, nearby = {}, {}, {}, {}
        if release and not resume:
            for p in players:
                if (p.hp <= 0 and not getattr(release.plan, "max_enemies", 0)) or (pos := p.position()) is None:
                    continue
                if restore:
                    # Restore progress without fabricating a second entry or rearming timers.
                    inside[p.id] = self._locate(release.plan, pos, None)
                    if release.plan.near or release.plan.max_enemies:
                        positions[p.id] = pos
                    if release.plan.near:
                        nearby[p.id] = self._near(release.plan, release.state, pos)
                else:
                    moves[p.id] = pos
        if rollback:
            self.history.pop()
        elif self.active and not discard_failed:
            self.active.paused = time.monotonic()
            self.history.append(self.active)
        self.revision += 1
        self.voices.clear()
        self.spoken.clear()
        self.active = release
        if release and getattr(release.state, "scene", None) and release.state.scene.session:
            session = release.state.scene.session
            session.holds.clear()
            session.await_release.clear()
            session.offers.clear()
        self.draft = None
        self.draft_journal = memory.Journal()
        if rollback or not release or discard_failed:
            self.dialogue.clear()
        self.choice = None
        self.choice_id += 1
        self.new_release = bool(release)
        if resume:
            return
        self.moves, self.inside = moves, inside
        self.positions, self.nearby = positions, nearby
        self.pending.clear()
        self.check_near = False
        self._near_chain.clear()
        if release and not restore:
            self.pending.update(("room.start", "player.enter"))

    def rollback(self, players, *, recover=False):
        if not self.history:
            raise ValueError("没有可回滚的版本")
        target = self.history[-1]
        # Manual compatible edits keep progress made since publication.
        # Fault recovery always uses the last known good state.
        sdk2 = target.plan.script["sdk"] == "2"
        resume = (not recover and self.compatible(target.plan, getattr(target.state, "target", None))
                  and (not sdk2 or target.run == self.active.run))
        state = target.state
        if resume:
            state = self.active.state.copy() if sdk2 else self._migrate(target.plan)
            if sdk2:
                from . import logic
                now = time.monotonic()
                logic.migrate(self.active.plan, target.plan, state, now)
                for k, start in target.state.flight_started.items():
                    if k not in self.active.state.flight_started:
                        state.flight_started[k] = start + (now - target.paused)
        elif sdk2:
            state = target.state.copy()
            elapsed = time.monotonic() - target.paused
            self._shift(state, elapsed)
        self._switch(Release(target.version, target.plan, state, run=target.run, journal=target.journal), players,
                     resume=resume and sdk2, rollback=True)

    def disable(self, players=(), *, discard_failed=False):
        try:
            self._switch(None, players, discard_failed=discard_failed)
        except flight.Occupied:
            if not discard_failed:
                raise
            # Stop the faulty rules, but don't materialize walls around players.
            # Keep only the original flight until a safe recall or disable.
            from . import logic
            plan = logic.compile_script(flight.demo(self.active.plan.flights,
                                                    appearances=self.active.plan.flight_appearances))
            safe = Release(self.revision + 1, plan, logic.State(), run=self.revision + 1)
            self._switch(safe, players, discard_failed=True)

    def tick(self):
        self.voices = []
        if self.paused_at is not None:
            return None
        if self.active and self.active.plan.script["sdk"] == "2":
            return self._logic_tick()
        if not self.active or not (self.pending or self.moves or self.new_release):
            return None
        start = time.thread_time()
        plan, old = self.active.plan, self.active.state
        events = [(event, None) for event in EVENTS if event in self.pending]
        self.pending.clear()
        if self.moves:
            events.append(("player.move", None))
        for pid, pos in self.moves.items():
            before = self.inside.get(pid)
            zone = world.locate(plan.spaces, pos, before)
            if zone != before:
                if before:
                    events.append(("zone.leave", before))
                if zone:
                    if not before:
                        events.append(("building.enter", None))
                    events.append(("zone.enter", zone))
                self.inside[pid] = zone
        self.moves.clear()
        state = old.copy()
        if state.started and len(state.visited) >= plan.goal and "quest.complete" not in state.fired:
            events.append(("quest.complete", None))
        messages = dispatch(plan, state, events)
        if time.thread_time() - start > .002:
            raise RuntimeError("扩展计算超时")
        changed = self.new_release or state != old
        self.active.state = state
        self.new_release = False
        return messages if changed else None

    @staticmethod
    def _near_points(plan, state, now=None):
        from . import logic
        if now is None:
            now = time.monotonic()
        points = {key: [walking.position(item, now)] for key, item in state.props.items()}
        if state.groups and "npc.near" in plan.handlers:
            for _, action, _, point in logic.npc_slots(plan, state):
                points.setdefault("npc:" + action["group"], []).append(point)
        return points

    @classmethod
    def _near(cls, plan, state, pos, points=None):
        if points is None:
            points = cls._near_points(plan, state)
        # All radii for one group share the nearest eligible actor. Exclude
        # other floors before taking the minimum, even for large radii.
        nearest, inside = {}, set()
        for key, distance in plan.near:
            if key not in nearest:
                actor = key.startswith("npc:")
                nearest[key] = min((math.dist(pos, p) for p in points.get(key, ())
                                    if not actor or abs(pos[1] - p[1]) <= 2.5 + 1e-6), default=math.inf)
            if nearest[key] <= distance + 1e-6:
                inside.add((key, distance))
        return inside

    def _approaches(self, plan, state, now, walking_near):
        from . import logic
        # Detect crossings per player, coalescing simultaneous entries for the
        # same room rule. Standing still or rotating in place cannot re-fire it.
        if not self.check_near:
            self._near_chain.clear()
        entered = set()
        points = self._near_points(plan, state, now)
        positions = self.positions | self.moves if self.check_near or walking_near else self.moves
        for pid, pos in positions.items():
            current = self._near(plan, state, pos, points)
            crossings = current.difference(self.nearby.get(pid, ()))
            # A stationary spawn/remove cycle consumes each (key, radius) at
            # most once. Still record membership, so only a real reentry fires.
            if not crossings.isdisjoint(self._near_chain) and pid in self.positions:
                previous = self.positions[pid]
                # A player moving within a newly respawned radius is still
                # inside. Preserve genuine crossings by other moving players.
                prior = current if previous == pos else self._near(plan, state, previous, points)
                crossings.difference_update(self._near_chain & prior)
            entered.update(crossings)
            self.nearby[pid] = current
        self.positions.update(self.moves)
        self._near_chain.update(entered)
        self.check_near = False
        return [logic.near_event(key) for key in plan.near if key in entered]

    @staticmethod
    def _locate(plan, pos, before):
        for location, spaces in plan.locations.items():
            previous = before[2] if before and before[:2] == location else None
            zone = world.locate(spaces, pos, previous)
            if zone:
                return (*location, zone)
        return None

    def _logic_tick(self):
        from . import encounters, logic
        plan, old = self.active.plan, self.active.state
        now = time.monotonic()
        signals = old.scene and old.scene.events and not old.finished
        due = signals or any(end <= now for end in old.timers.values()) or any(
            e["expires_at"] <= now for e in old.enemies.values())
        walking_near = bool(self.positions and not old.finished and old.routes and any(
            "_path" in old.props.get(key, {}) for key, _ in plan.near))
        if not (self.new_release or self.pending or self.moves or self.choice or self.check_near or due or walking_near):
            return None
        start = time.thread_time()
        events = [(e, None, None, None, None) for e in EVENTS if e in self.pending]
        self.pending.clear()
        if self.choice:
            events.append(("player.choice", None, None, None, self.choice[1]))
            self.choice = None
            self.choice_id += 1
        for pid, pos in self.moves.items():
            before = self.inside.get(pid)
            current = self._locate(plan, pos, before)
            if current != before:
                if before:
                    events.append(("zone.leave", *before, None))
                if current:
                    if not before or current[:2] != before[:2]:
                        events.append(("building.enter", *current, None))
                    events.append(("zone.enter", *current, None))
                self.inside[pid] = current
        if plan.near:
            events.extend(self._approaches(plan, old, now, walking_near))
        elif plan.max_enemies:
            self.positions.update(self.moves)
        self.moves.clear()
        if not events and not self.new_release and not due:
            return None
        state = old.copy(for_tick=True)
        if plan.max_enemies:
            state.positions = self.positions.copy()
            encounters.expire(state, now)
        voices = []
        messages = logic.dispatch(plan, state, events, now, voices=voices)
        if plan.near and (state.props != old.props or state.groups != old.groups):
            # A spawn can cover a stationary player, including one created
            # by another proximity rule. Recheck only on the following tick.
            self.check_near = bool(self.positions)
            live = state.props.keys() | {"npc:" + group for group in state.groups}
            for keys in self.nearby.values():
                keys.difference_update({key for key in keys if key[0] not in live})
        if time.thread_time() - start > .005:
            raise RuntimeError("扩展计算超时")
        if state.options != old.options:
            self.choice_id += 1
        changed = self.new_release or state != old or messages or any(e[0] == "player.choice" for e in events)
        self.active.state = state
        self.voices = voices
        self.spoken.update((v["name"], v["voice"], v["text"]) for v in voices)
        self.new_release = False
        return messages if changed or voices else None

    def entities(self):
        if self.active and self.active.plan.script["sdk"] == "2":
            from . import logic
            return logic.entities(self.active.plan, self.active.state)
        if not self.active or not self.active.state.spawned:
            return []
        plan = self.active.plan
        return [dict(id=FIRST_ID+i, name=f"幸存者{i+1:02}", color=i%10, x=x, y=y, z=z,
                     yaw=0., jump_start=0., hp=100, kind="extension")
                for i, (x, y, z) in enumerate(plan.points[:plan.count])]

    def snapshot(self):
        live = self.active
        out = dict(instance=self.instance, revision=self.revision, version=live.version if live else 0,
                   previous=self.history[-1].version if self.history else 0)
        if live:
            state = live.state
            if live.plan.script["sdk"] == "2":
                from . import logic
                now = self.paused_at if self.paused_at is not None else time.monotonic()
                out.update(logic.snapshot(live.plan, state, now), choiceId=self.choice_id)
                if state.scene:
                    out["scene"]["run"] = live.run
                return out
            out.update(live.plan.summary(), started=state.started, spawned=state.spawned,
                       visited=sorted(state.visited), entries=[s["entry"] for s in live.plan.spaces])
        return out
