"""Private authoring context. Immutable journals can share entries across releases."""
from __future__ import annotations

import re
from collections import Counter
from dataclasses import dataclass

from . import redact

MAX_EDITS = 128
MAX_BRIEF = 480
MAX_REQUEST = 240


def excerpt(value, limit):
    text = " ".join(redact.clean(value).split())
    return text if len(text) <= limit else text[:limit-1] + "…"


def brief(value):
    if type(value) is not str or len(value) > MAX_BRIEF or not value.replace("\n", "").isprintable():
        raise ValueError(f"世界设定最多 {MAX_BRIEF} 字，请使用普通文字")
    if redact.clean(value) != value:
        raise ValueError("设定中可能含有联系方式、链接或敏感信息，请移除后再保存")
    return value.strip()


def _actions(plan):
    """Pair like actions by type, identity and occurrence, even if rules moved."""
    seen = Counter()
    for rule in plan.script["rules"]:
        for action in rule["actions"]:
            kind = action["type"]
            key = next((action[k] for k in ("id", "timer", "group", "var", "building") if k in action), "")
            seen[kind, key] += 1
            yield (kind, key, seen[kind, key]), action


def _changes(before, after):
    # Report the validated change rather than recording the model's promises.
    old = dict(_actions(before)) if before else {}
    changes = []
    for ref, action in _actions(after):
        kind, key, _ = ref
        previous = old.pop(ref, None)
        if previous == action:
            continue
        name = str(key or kind)
        if previous is None:
            changes.append("新增 " + name)
            continue
        for field in sorted(previous.keys() | action.keys()):
            a, b = previous.get(field), action.get(field)
            if a == b:
                continue
            if isinstance(a, (int, float, str)) and isinstance(b, (int, float, str)):
                changes.append(f"{name}.{field} {a}→{b}")
            else:
                changes.append(f"{name}.{field} 已调整")
    changes.extend("移除 " + str(key or kind) for kind, key, _ in old)
    if not changes:
        return "规则或作品信息已调整"
    return excerpt("，".join(changes[:4]) + ("等" if len(changes)>4 else ""), 120)


def _terms(text):
    # Bigrams for unsegmented Chinese plus whole words for SDK names and values.
    text = text.casefold()
    terms = set(re.findall(r"[a-z0-9_]+", text))
    for s in re.findall(r"[\u3400-\u9fff]+", text):
        terms.update(s[i:i+2] for i in range(len(s)-1))
    return terms


@dataclass(frozen=True)
class Edit:
    turn: int
    request: str
    changes: str

    def data(self):
        return dict(turn=self.turn, request=self.request, changes=self.changes)


@dataclass(frozen=True)
class Journal:
    origin: Edit | None = None
    edits: tuple = ()

    def record(self, turn, request, before, after, history=()):
        if before and before.script == after.script:
            return self
        # A clarification such as "第二个" needs the wish that prompted it.
        wishes = [request]
        for i in range(len(history)-1, 0, -2):
            if not history[i].get("suggestions"):
                break
            wishes.insert(0, history[i-1]["content"])
        text = excerpt(" / ".join(wishes), MAX_REQUEST)
        entry = Edit(turn, text, _changes(before, after))
        if self.origin is None:
            return Journal(entry)
        return Journal(self.origin, (*self.edits[-(MAX_EDITS-1):], entry))

    def view(self, note):
        return dict(brief=note, origin=self.origin.data() if self.origin else None,
                    edits=[e.data() for e in self.edits])

    def recall(self, text, note):
        if not self.origin and not note:
            return None
        # Bound the input independently of how long the author has been editing.
        query = _terms(text)
        scored = []
        if query:
            for entry in self.edits[:-3]:
                score = len(query & _terms(entry.request + " " + entry.changes))
                if score:
                    scored.append((score, entry.turn, entry))
        selected = [e for _, _, e in sorted(scored, reverse=True)[:3]]
        selected.sort(key=lambda e: e.turn)
        return Journal(self.origin, (*selected, *self.edits[-3:])).view(note)
