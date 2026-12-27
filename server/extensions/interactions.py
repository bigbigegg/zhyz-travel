"""Reusable room primitives for proximity actions, custody and round lifecycles."""
from __future__ import annotations

import math
from dataclasses import dataclass, field, replace

EVENTS = {"interaction.complete": "interaction", "faction.empty": "faction", "round.start": "", "round.end": ""}
ACTIONS = {"item.create": ("id",), "interaction.create": ("id", "op", "seconds", "range"),
           "round.next": ()}
OPTIONAL = {"item.create": ("at", "faction"), "interaction.create": ("item", "at", "faction")}
DECLARATIONS = tuple(OPTIONAL)


def compile_rules(defs, rules, terrain):
    from .logic import _identifier, _number
    defs.rounds = any(r["when"] == "round.start" for r in rules)
    if len(defs.items) > 8 or len(defs.interactions) > 12:
        raise ValueError("最多 8 件独立物品和 12 种交互")
    for a in (*defs.items.values(), *defs.interactions.values()):
        if "faction" in a and not defs.factions.get(_identifier(a["faction"]), {}).get("capacity"):
            raise ValueError("请引用有玩家席位的阵营")
        if "at" in a:
            coords = terrain.position(a["at"])
            defs.sites[a["at"]] = coords
        if a["type"] == "item.create":
            if ("at" in a) == ("faction" in a):
                raise ValueError("物品初始位置必须选择 at 地标或 faction 阵营之一")
            continue
        _number(a["seconds"], .2, 60)
        _number(a["range"], 1, 15)
        op = a["op"]
        if op not in ("take", "place", "consume", "use"):
            raise ValueError("交互 op 只能是 take、place、consume 或 use")
        if ("at" in a) != (op in ("place", "use")):
            raise ValueError("仅 place 和 use 必须填写 at 地标，take 和 consume 自动跟随物品")
        if ("item" in a) != (op != "use") or ("item" in a and _identifier(a["item"]) not in defs.items):
            raise ValueError("take、place、consume 必须引用已声明的 item，use 不填 item")
    for key, item in defs.items.items():
        ops = {a["op"] for a in defs.interactions.values() if a.get("item") == key}
        if "at" in item and "take" not in ops:
            raise ValueError(f"{key} 在地面，需声明 take 才能拾取")
        if "consume" in ops and "place" not in ops:
            raise ValueError(f"{key} 缺少 place，无法触发 consume")
    for rule in rules:
        event = rule["when"]
        if event == "round.end" and not defs.rounds:
            raise ValueError("round.end 需配合 round.start")
        if event == "interaction.complete" and _identifier(rule["interaction"]) not in defs.interactions:
            raise ValueError("interaction.complete 需引用已声明的交互")
        if event == "faction.empty" and not defs.factions.get(_identifier(rule["faction"]), {}).get("capacity"):
            raise ValueError("faction.empty 需引用有玩家席位的阵营")
        for index,a in enumerate(rule["actions"]):
            if a["type"] == "round.next" and (not defs.rounds or index != len(rule["actions"])-1
                                              or event in ("room.start","round.start","round.end")):
                raise ValueError("round.next 需配合 round.start，放在非开局规则的末尾")


@dataclass
class Item:
    state: str  # waiting, carried, loose, placed, spent
    holder: int | None = None
    point: tuple | None = None


@dataclass
class Hold:
    key: str
    origin: tuple
    start: float
    seen: float


@dataclass
class Session:
    number: int = 0
    running: bool = False
    fallen: set = field(default_factory=set)
    items: dict = field(default_factory=dict)
    holds: dict = field(default_factory=dict)
    offers: dict = field(default_factory=dict)
    await_release: set = field(default_factory=set)

    def copy(self):
        return replace(self, await_release=self.await_release.copy(), fallen=self.fallen.copy(), items={k:replace(v) for k,v in self.items.items()},
                       holds={k:replace(v) for k,v in self.holds.items()}, offers=self.offers.copy())

    def begin(self, scene):
        """Wait for every player faction to be represented before starting its clocks."""
        if self.running:
            return False
        if scene.defs.rounds and any(f["capacity"] and k not in scene.teams.values()
                                     for k,f in scene.defs.factions.items()):
            return False
        self.running = True
        self.number += 1
        self.fallen.clear()
        self.holds.clear()
        self.await_release.clear()
        self.offers.clear()
        for key,spec in scene.defs.items.items():
            if "at" in spec:
                x,z = scene.defs.sites[spec["at"]]
                self.items[key] = Item("loose", point=(x,.12,z))
            else:
                self.items[key] = Item("waiting")
        if scene.defs.rounds:
            scene._event("round.start", None)
        return True

    def reset(self, scene):
        self.running = False
        self.holds.clear()
        self.await_release.clear()
        self.offers.clear()
        self.items.clear()
        scene.events.clear()
        scene.units.clear()
        scene.ready.clear()
        scene.shots.clear()
        scene.projectiles.clear()
        scene.impacts.clear()
        scene.next_frame = 0

    def exit(self, scene, pid, pos=None):
        self.holds.pop(pid, None)
        self.await_release.discard(pid)
        self.offers.pop(pid, None)
        for item in self.items.values():
            if item.holder == pid:
                item.point = pos or item.point
                item.state = "loose" if item.point else "waiting"
                item.holder = None
        side = scene.teams.get(pid)
        if self.running and side and pid not in self.fallen:
            self.fallen.add(pid)
            if not any(team == side and p not in self.fallen for p,team in scene.teams.items()):
                scene._event("faction.empty", side)

    def move(self, pid, pos):
        hold = self.holds.get(pid)
        if hold and (pos is None or math.dist(hold.origin,pos) > .35):
            self.holds.pop(pid)

    def target(self, scene, pid, spec):
        if not self.running or pid in self.fallen:
            return None
        side = scene.teams.get(pid)
        if (not side and any(f["capacity"] for f in scene.defs.factions.values())) or ("faction" in spec and side != spec["faction"]):
            return None
        op = spec["op"]
        if op != "use":
            item = self.items.get(spec["item"])
            if not item:
                return None
            if op == "take":
                return item.point if item.state == "loose" else None
            if op == "consume":
                return item.point if item.state == "placed" else None
            if item.holder != pid:
                return None
        x,z = scene.defs.sites[spec["at"]]
        return x,.12,z

    def eligible(self, scene, pid, pos, key):
        spec = scene.defs.interactions.get(key)
        if not spec or pos is None:
            return False
        point = self.target(scene,pid,spec)
        return (point is not None and math.dist(pos, point) <= spec["range"]
                and scene.defs.visible(pos, point, .93))

    def input(self, scene, pid, pos, value, now):
        # Start once. Refresh packets extend a short lease, never supply a duration.
        if (type(value) is not dict or value.keys() != {"round","id"} or type(value["round"]) is not int
                or value["round"] != self.number):
            return
        key = value["id"]
        if key is None:
            self.await_release.discard(pid)
        elif pid in self.await_release:
            # Require a release before another activation, even if renewals are in flight.
            return
        if type(key) is not str or not self.eligible(scene,pid,pos,key):
            self.holds.pop(pid,None)
            return
        self.move(pid,pos)
        old = self.holds.get(pid)
        if old and old.key == key and now-old.seen <= .65:
            old.seen = now
        else:
            self.holds[pid] = Hold(key,pos,now,now)

    def update(self, scene, positions, now):
        for key,item in self.items.items():
            if item.state == "waiting":
                side = scene.defs.items[key]["faction"]
                holder = next((p for p in positions if scene.teams.get(p) == side),None)
                if holder is not None:
                    item.holder, item.state = holder, "carried"
            if item.holder in positions:
                item.point = positions[item.holder]
        # Recheck after each transfer. Only one claimant can take the same item.
        def deadline(pair):
            hold = pair[1]
            return hold.start + scene.defs.interactions[hold.key]["seconds"]

        for pid,h in sorted(self.holds.items(), key=deadline):
            pos = positions.get(pid)
            self.move(pid,pos)
            if pid not in self.holds:
                continue
            if now-h.seen > .65 or not self.eligible(scene,pid,pos,h.key):
                self.holds.pop(pid)
                continue
            spec = scene.defs.interactions[h.key]
            if now-h.start < spec["seconds"]:
                continue
            self.holds.pop(pid)
            self.await_release.add(pid)
            op = spec["op"]
            if op == "take":
                self.items[spec["item"]] = Item("carried",pid,pos)
            elif op == "place":
                self.items[spec["item"]] = Item("placed",point=pos)
            elif op == "consume":
                self.items[spec["item"]] = Item("spent")
            scene._event("interaction.complete",h.key)
        self.offers = {}
        for pid,pos in positions.items():
            options = []
            for key,spec in scene.defs.interactions.items():
                point = self.target(scene,pid,spec)
                if point is None:
                    continue
                hold = self.holds.get(pid)
                fraction = (now-hold.start)/spec["seconds"] if hold and hold.key==key else 0
                options.append([key,round(point[0],2),round(point[2],2),
                                self.eligible(scene,pid,pos,key),round(fraction,2)])
            if options:
                self.offers[pid] = options

    def frame(self):
        return dict(round=self.number, running=self.running, fallen=sorted(self.fallen),
                    items={k:[v.state,v.holder,list(v.point) if v.point and v.holder is None else None] for k,v in self.items.items()},
                    offers=self.offers.copy())
