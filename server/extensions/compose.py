"""Expand a model's ordered edits before the ordinary SDK 2 validation pipeline."""
import json

from . import builder, logic
from .runtime import clean_text, fields

FORMAT = "dream.compose/v1"
MAX_RULES = 24
MAX_ACTIONS = 8
MAX_OPS = MAX_RULES * MAX_ACTIONS
MAX_BATCH = 35
# Branch-specific SDK fields plus model-only placement hints resolved by conversation.
_EXTRA = {"npc.spawn": ("origin",),
          "object.create": ("parts", "motion", "animation", "yaw", "bubbles", "color", "viewOffset", "relativeTo")}


def _copy(value):
    """Bound the encoded size before materializing independent copies of batch members."""
    encoder = json.JSONEncoder(ensure_ascii=False, allow_nan=False, separators=(",", ":"))
    chunks = []
    left = builder.MAX_SCRIPT_BYTES
    try:
        for chunk in encoder.iterencode(value):
            left -= len(chunk.encode("utf-8"))
            if left < 0:
                break
            chunks.append(chunk)
        else:
            return json.loads("".join(chunks))
    except (TypeError, ValueError, RecursionError, OverflowError):
        raise ValueError("组合编辑需要有效的 JSON，请检查数值和嵌套层次") from None
    raise ValueError("组合编辑或展开后的脚本超过 48 KiB，请精简规则或部件")


def _index(index, items, label):
    if type(index) is not int or not 0 <= index < len(items):
        raise ValueError(f"{label}序号从 0 开始，请按前一步编辑后的顺序选择有效序号")
    return index


def _check_action(action, changed=()):
    kind = action.get("type") if type(action) is dict else None
    if type(kind) is not str or kind not in logic.ACTIONS:
        raise ValueError("组合编辑需要支持的 SDK 2 动作 type")
    allowed = (*logic.ACTIONS[kind], *logic.OPTIONAL.get(kind, ()), *_EXTRA.get(kind, ()))
    if any(key != "type" and key not in allowed for key in action):
        raise ValueError("动作中有不支持的字段，请检查 SDK 2 能力清单")
    if any(key not in allowed for key in changed):
        raise ValueError("只能编辑对应动作的字段，不能修改 type")


def _check_rule(rule):
    if type(rule) is not dict or rule.get("when") not in logic.EVENTS:
        raise ValueError("组合编辑需要支持的 SDK 2 事件 when")
    actions = rule.get("actions")
    if type(actions) is not list or not 1 <= len(actions) <= MAX_ACTIONS:
        raise ValueError("每条规则需要 1 至 8 个动作")
    for action in actions:
        _check_action(action)


def _batch(op, rules):
    fields(op, "op", "when", "action", "field", "values")
    template, field, values = op["action"], op["field"], op["values"]
    if op["when"] != "room.start":
        raise ValueError("批量动作仅支持 room.start")
    if type(field) is not str:
        raise ValueError("批量动作需要字段名 field")
    _check_action(template, (field,))
    if type(values) is not list or not 1 <= len(values) <= MAX_BATCH:
        raise ValueError("批量动作需要 1 至 35 个 values")
    for start in range(0, len(values), MAX_ACTIONS):
        # All edits replace top-level fields. Share nested template data until
        # the final bounded JSON copy, avoiding a 35x allocation on rejection.
        actions = [{**template, field: item} for item in values[start:start + MAX_ACTIONS]]
        rules.append(dict(when="room.start", actions=actions))


def expand(script, current):
    """Apply zero-based operations in order, never mutating either input."""
    if (type(script) is not dict or script.get("format") != FORMAT
            or script.keys() - {"format", "title", "ops"}):
        raise ValueError("组合编辑仅接受 dream.compose/v1、ops 和可选的 title")
    ops = script.get("ops")
    if type(ops) is not list or not 1 <= len(ops) <= MAX_OPS:
        raise ValueError("组合编辑需要 1 至 192 个操作")
    if current is None:
        result = dict(sdk="2", title="我的梦境", vars={}, rules=[])
    else:
        if (type(current) is not dict or current.get("sdk") != "2"
                or type(current.get("rules")) is not list or len(current["rules"]) > MAX_RULES
                or type(current.get("vars")) is not dict or type(current.get("title")) is not str):
            raise ValueError("组合编辑仅适用于空房间或现有 SDK 2 作品")
        result = _copy(current)
        for rule in result["rules"]:
            _check_rule(rule)
    if "title" in script:
        result["title"] = clean_text(script["title"], 32)
    rules = result["rules"]
    for op in _copy(ops):
        kind = op.get("op") if type(op) is dict else None
        if kind == "append":
            fields(op, "op", "rule")
            _check_rule(op["rule"])
            rules.append(op["rule"])
        elif kind == "batch":
            _batch(op, rules)
        elif kind in ("update", "remove"):
            if kind == "update":
                fields(op, "op", "rule", "action", "set")
            else:
                fields(op, "op", "rule", "action")
            i = _index(op["rule"], rules, "规则")
            actions = rules[i]["actions"]
            j = _index(op["action"], actions, "动作")
            if kind == "remove":
                del actions[j]
                if not actions:
                    del rules[i]
            else:
                changed = op["set"]
                if type(changed) is not dict or not changed:
                    raise ValueError("更新动作需要非空的 set 字段对象")
                # Models sometimes echo the whole action. Accept its original
                # discriminator as an assertion but never write a new type.
                if "type" in changed:
                    if changed.pop("type") != actions[j]["type"] or not changed:
                        raise ValueError("set 只能修改原动作的参数，请保留类型并至少提供一个参数")
                _check_action(actions[j], changed)
                actions[j].update(changed)
        else:
            raise ValueError("组合编辑仅支持 update、append、batch 和 remove")
        if len(rules) > MAX_RULES:
            raise ValueError("组合编辑最多 24 条规则，请先移除不需要的动作")
    if not rules:
        raise ValueError("请至少保留一条规则，清空作品请使用房间的停用功能")
    return _copy(result)
