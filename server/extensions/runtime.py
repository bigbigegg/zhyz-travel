"""Bounded event/action DSL. No expression evaluation, host objects or script callbacks."""
from __future__ import annotations

from collections import deque
from dataclasses import dataclass, field
import secrets
import time

from . import world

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


class RoomRuntime:
    def __init__(self):
        self.instance = secrets.token_hex(12)
        self.revision = 0
        self.active = None
        self.history = deque(maxlen=10)
        self.draft = None
        self.busy = False
        self.next_preview = 0.
        self.next_model = 0.
        self.next_change = 0.
        self.change = None
        self.moves = {}
        self.inside = {}
        self.pending = set()
        self.new_release = False

    def enqueue(self, event, pid, pos=None):
        if event == "player.move":
            if not self.active:
                return
            self.moves[pid] = pos
        else:
            if event == "player.leave":
                if self.draft and self.draft[0] == pid:
                    self.draft = None
                if self.change and self.change[0].id == pid:
                    self.change = None
            if event in ("player.leave", "player.death"):
                self.moves.pop(pid, None)
                self.inside.pop(pid, None)
            if self.active:
                self.pending.add(event)

    def _migrate(self, plan):
        old = self.active
        state = State()
        if old and old.plan.compatible(plan):
            state = old.state.copy()
            if plan.goal > len(state.visited):
                state.fired.discard("quest.complete")
        return state

    def activate(self, plan, players):
        self._switch(Release(self.revision + 1, plan, self._migrate(plan)), players)

    def _switch(self, release, players):
        if self.active:
            self.history.append(self.active)
        self.revision += 1
        self.active = release
        self.draft = None
        self.moves.clear()
        self.pending.clear()
        self.inside.clear()
        self.new_release = bool(release)
        if release:
            self.pending.update(("room.start", "player.enter"))
            for p in players:
                if p.hp > 0 and p.position() is not None:
                    self.moves[p.id] = p.position()

    def rollback(self, players, *, recover=False):
        if not self.history:
            raise ValueError("没有可回滚的版本")
        target = self.history.pop()
        # Manual compatible edits keep progress made since publication.
        # Fault recovery always uses the last known good state.
        if not recover and self.active and self.active.plan.compatible(target.plan):
            target.state = self._migrate(target.plan)
        self.active = None
        self._switch(target, players)

    def disable(self):
        self._switch(None, ())

    def tick(self):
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

    def entities(self):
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
            out.update(live.plan.summary(), started=state.started, spawned=state.spawned,
                       visited=sorted(state.visited), entries=[s["entry"] for s in live.plan.spaces])
        return out
