"""Room editor. Local exploration grammar, or opt-in OpenAI-compatible chat model."""
import asyncio
import json
import re
from copy import deepcopy
from dataclasses import replace
from pathlib import Path

from . import flight, provider, world, worldspec
from .runtime import compile_script, simulate, fields, clean_text, MAX_NPCS

MAX_SCRIPT_BYTES = 48 * 1024
_RAIN_NIGHT = worldspec.loads((Path(__file__).resolve().parents[2] /
                               "schemas/dream/rain-night.sdk.json").read_text(encoding="utf-8"))


def exploration(building, floor, count, goal):
    world.get_spaces(building, floor)
    name = world.BUILDINGS[building]["name"]
    steps = [
        {"type": "npc.spawn", "count": count},
        {"type": "quest.create", "title": f"探索{name} · {floor} 层", "count": goal},
        {"type": "ui.broadcast", "text": f"发现幸存者！全队探索 {goal} 个不同房间。"}
    ]
    return {"sdk": "1", "building": building, "floor": floor, "rules": [
        {"when": "building.enter", "actions": steps},
        {"when": "quest.complete", "actions": [{"type": "ui.broadcast", "text": "探索完成，全队已完成任务！"}]}
    ]}


def quantity(token):
    if token.isdecimal():
        return int(token)
    digits = "零一二三四五六七八九"
    token = token.replace("两", "二")
    if token in digits and len(token) == 1:
        return digits.index(token)
    if re.fullmatch("[一二三]?十[一二三四五六七八九]?", token):
        a, b = token.split("十")
        return (digits.index(a) if a else 1)*10 + (digits.index(b) if b else 0)
    raise ValueError("请使用阿拉伯数字填写数量")


def local(text, building, floor, current):
    from . import conversation
    result = (conversation.pig_response(re.sub(r"\s+", "", text), source(current), {}) or
              conversation.flight_response(re.sub(r"\s+", "", text), source(current), {}, local=True) or
              conversation.local_world(text, source(current), dict(here=dict(building=building, floor=floor))))
    if result:
        if result[2] is None:
            raise ValueError(result[0])
        return result[2]
    if current and current.script["sdk"] == "2":
        current = None
    text = re.sub(r"\s+", "", text.lower())
    if re.search(r"百|千|万|[-.负]\d", text):
        raise ValueError("请使用 1 至 30 之间的正整数")
    if re.search(r"丧尸|僵尸|钥匙|奖励|武器|删除|移除|巡逻|追击|攻击|杀死|天气|守卫|金币|道具", text):
        raise ValueError("本地模板仅支持待机幸存者和探索任务，请调整描述")
    if not re.search(r"npc|幸存者|探索|搜查|办公室|教室|房间|同学", text):
        raise ValueError("请描述 NPC 数量或探索目标，也可以使用示例")
    num = r"([0-9零一二两三四五六七八九十]+)"
    level = re.search(num + r"[层楼]", text)
    if level:
        floor = quantity(level[1])
    for key, info in world.BUILDINGS.items():
        name = info["name"]
        if name in text:
            building = key
            break
    else:
        # Remove floor references before matching a wing, e.g. 进入一楼.
        location = re.sub(num + r"[层楼]", "", text).replace("教学楼", "").replace("大楼", "")
        match = re.search(r"([\u4e00-\u9fff]{2}楼)([123一二三]?)", location)
        if match:
            label, part = match.groups()
            choices = [k for k, b in world.BUILDINGS.items() if b["name"].startswith(label)]
            if part:
                choices = [k for k in choices if world.BUILDINGS[k]["name"].endswith("①②③"[quantity(part)-1])]
            if not part and building in choices:
                choices = [building]
            if len(choices) != 1:
                raise ValueError("请从列表中选择支持的教学楼，并注明楼号")
            building = choices[0]
    spaces = world.get_spaces(building, floor)
    count, goal = 5, min(3, len(spaces))
    if current and current.location == (building, floor):
        count, goal = current.count or count, current.goal or goal
    npc = re.search(num + r"[个名位只]?(?:待机)?(?:npc|幸存者|同学)", text)
    if not npc:
        npc = re.search(r"(?:npc|幸存者|同学)(?:的)?(?:数量)?(?:改成|调整为|改为|设为|增加到|减少到|变成|为)" + num, text)
    rooms = re.search(num + r"[处间个]?(?:不同的?)?(?:房间|教室|办公室|空间)", text)
    if npc:
        value = quantity(npc[1])
        prefix = text[:npc.start()]
        count = count + value if current and prefix.endswith(("增加", "加", "新增")) else (
            count - value if prefix.endswith(("减少", "减")) else value)
    if rooms:
        goal = quantity(rooms[1])
    return exploration(building, floor, count, goal)


def flight_catalog():
    """The flight whitelist is independent of floors available to indoor gameplay."""
    return {key: flight.name(key) for key in flight.BLOCKS}


def catalog():
    # Share floor limits and room types without sending coordinates or player state.
    catalog = world.catalog()
    for key, info in catalog.items():
        for level, size in info["floors"].items():
            spaces = world.get_spaces(key, int(level))
            limit = min(MAX_NPCS, len(world.spawn_points(spaces)))
            kinds = ["教室" if s["kind"] == "classroom" else "办公室" for s in spaces]
            info["floors"][level] = [size, limit, kinds[0] if len(set(kinds)) == 1 else kinds]
    return catalog


def source(plan):
    return (getattr(plan, "world", None) or plan.script) if plan else None


async def preview(request, current, *, local_client=False):
    if type(request) is dict and request.get("template") == "walk":
        from .characters import walking_pig
        if request.keys() - {"template", "origin"} or request.get("origin", "here") not in ("here", "fountain"):
            raise ValueError("散步示例请选择面前或创美泉")
        if current:
            raise ValueError("散步演示只适用于空房间，请通过对话修改当前作品")
        return validate(walking_pig(request.get("origin", "here")))
    if type(request) is dict and request.get("template") in ("takeoff", "recall"):
        if request == {"template": "recall"}:
            return validate(flight.recall(source(current)))
        if "buildings" in request:
            fields(request, "template", "buildings")
            keys = request["buildings"]
            if type(keys) is not list:
                raise ValueError("请选择起飞目录中的建筑列表")
        else:
            fields(request, "template", "building")
            keys = [request["building"]]
        edit = flight.launch if request["template"] == "takeoff" else flight.recall
        return validate(edit(source(current), keys))
    if request == {"template": "guard"}:
        return validate(dict(sdk="2", title="二饭堂 · 门廊保安", vars={}, rules=[
            dict(when="room.start", actions=[
                dict(type="npc.spawn", group="门岗", name="保安", count=1, origin="canteen2")]),
            dict(when="npc.near", group="门岗", distance=4, repeat=True, actions=[
                dict(type="voice.say", name="保安", voice="male", text="欢迎来到二饭堂，祝你用餐愉快！")])
        ]))
    if request == {"template": "outbreak"}:
        return validate(worldspec.outbreak())
    if request == {"template": "rain-night"}:
        return validate(_RAIN_NIGHT)
    if type(request) is dict and "script" in request:
        fields(request, "script")
        script = request["script"]
        if type(script) is str:
            script = worldspec.loads(script)
        if isinstance(script, dict) and script.get("format") == "dream.patch/v1":
            if not getattr(current, "world", None):
                raise ValueError("请先导入或发布与补丁匹配的世界")
            script = worldspec.apply_patch(current.world, script)
    else:
        fields(request, "text", "building", "floor", "model")
        text = clean_text(request["text"], 400)
        building, floor = request["building"], request["floor"]
        # The basic editor's building/floor dropdown is for SDK 1 exploration.
        # An explicit whole-building request does not require a classroom map.
        if request["model"] is False:
            from . import conversation
            result = conversation.flight_response(re.sub(r"\s+", "", text), source(current), {}, local=True)
            if result:
                if result[2] is None:
                    raise ValueError(result[0])
                return validate(result[2])
        world.get_spaces(building, floor)
        if request["model"] is True:
            from . import conversation
            config = provider.configured(local_client)
            if not config:
                raise ValueError("当前连接未启用模型服务")
            # Legacy clients supply a floor selection, not a player pose.
            scene = dict(here=dict(building=building, floor=floor), selectedFloor=True, canPlaceHere=False)
            answer, _, script = await conversation.respond(config, text, [], source(current), scene, validate)
            if script is None:
                raise ValueError(answer)
        elif request["model"] is False:
            script = local(text, building, floor, current)
        else:
            raise ValueError("尚未配置模型服务")
    if len(json.dumps(script, ensure_ascii=False, separators=(",", ":")).encode()) > MAX_SCRIPT_BYTES:
        raise ValueError("脚本过长，请将去除缩进后的 JSON 缩短至 48 KiB 内")
    return await asyncio.to_thread(validate, script)


def validate(script):
    if isinstance(script, dict) and script.get("format") == "dream.world/v1":
        from . import logic
        plan = replace(logic.compile_script(worldspec.compile_world(script)), world=deepcopy(script))
        return plan, logic.simulate(plan)
    if isinstance(script, dict) and script.get("sdk") == "2":
        from . import logic
        plan = logic.compile_script(script)
        # The validated plan owns a private copy. Expand the preset before
        # preview so the editor, renderer and future edits see the same model.
        guards = [a for a in plan.actions.values() if a["type"] == "npc.spawn"
                  and "保安" in a.get("name", "") and "appearance" not in a]
        if guards:
            from .characters import guard_appearance
            for action in guards:
                action["appearance"] = guard_appearance()
            plan = logic.compile_script(plan.script)
        if (guards or plan.flights) and len(json.dumps(
                plan.script, ensure_ascii=False, separators=(",", ":")).encode()) > MAX_SCRIPT_BYTES:
            raise ValueError("加入保安造型后脚本超过 48 KiB，请精简部件或角色" if guards
                             else "脚本超过 48 KiB，请精简作品后再追加")
        return plan, logic.simulate(plan)
    plan = compile_script(script)
    report = simulate(plan)
    if plan.goal and report["visited"] < plan.goal:
        raise ValueError("模拟探索未能完成任务，请修改触发条件")
    return plan, report
