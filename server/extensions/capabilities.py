"""Model-facing SDK 2 signatures. Location data stays in the separate map catalogs."""
from . import builder, encounters, logic


def _signature(required, optional=()):
    return " ".join([*required, *(field + "?" for field in optional)])


def catalog():
    """Return a fresh JSON value using the same vocabulary as the compiler."""
    event_args = {**dict.fromkeys(logic.REGIONS, "building floor zone?"),
                  "timer": "timer", "player.choice": "choice",
                  "object.near": "object distance", "npc.near": "group distance"}
    return {
        "sdk": "2",
        "syntax": "?可选；events补rule；动作必带type，再按actions和variants填字段",
        "script": "sdk title vars rules maxActionsPerTick?",
        "rule": "when actions id? repeat? if?",
        "events": {event: event_args.get(event, "") for event in logic.EVENTS},
        "if": ["var op value", "quest=inactive|active|complete"],
        "ops": list(logic.OPS),
        "actions": {name: _signature(args, logic.OPTIONAL.get(name, ()))
                    for name, args in logic.ACTIONS.items()},
        "variants": {
            "npc.spawn": "定点替换为 group origin count name? appearance?；count=1 origin=here|target|fountain|canteen2",
            "npc.spawn.appearance": "height:0.5..3 parts，展开≤32件/人",
            "object.create": "origin=here|target|fountain，offset世界XYZ各±100，name≤24字",
            "kind=model": "+parts yaw? motion? bubbles?；height:0.2..40，yaw:±360°，展开≤64件",
            "kind=poop": "+bubbles color?；height整数1..12",
            "parts": "1..32个{shape at size color rotate? finish? radial?}",
            "shape": "box|sphere|cylinder|cone|torus|diamond",
            "finish": "matte|metal|glow|glass",
            "motion": "none|spin|float|floatSpin|walk；walk高≤3米，唯一创建，自动往返",
            "geometry": "XYZ三元数组，Y上Z正面，at±100 size0.01..100 rotate±360° radial绕Y复制1..16含原件",
            "light": "normal|night|sunset|dream",
            "weather": "clear|stars|snow|rain|fireflies",
            "particle": "仅stars可选{shape:heart|star|diamond|circle|petal|polygon color size:0.5..3}；仅polygon必加points闭合轮廓3..16个[x,y]各-1..1，Y上",
            "terrain.create": "shape=bridge|ramp|island origin=here|target|前置平台id direction="
                              + "|".join((*logic.DIRECTIONS, "forward"))
                              + " material=stone|grass|ice|glass 整数length2..80 width2..32 rise=0(坡≤min(24,length//3))",
            "building.transform": "仅无条件不重复room.start，building取flightBuildings每栋一次 form=robot motion=takeoff 禁室内引用",
            "building.transform.appearance": "可选{name:1..24字 parts}，复用模型部件自定义整个机体，可非人形，"
                                             f"展开≤64件/栋，与造物和NPC共用全房{logic.MAX_MODEL_PARTS}件；换装只重播该楼",
            "building.transform.appearance.parts": "仅机体部件可加row?{count:1..16含原件 step:[dx,dy,dz]}各中心±100、"
                                                   "mirrorX?布尔。先排成行，再沿X镜像双份，再radial，数量相乘",
        },
        "map": "building字符串，floor整数，map[building].floors[floor]=[房间数,人数上限,类型]；zone从1起每间≤4人，例外smallRooms[楼,层,间,人数]；objective楼层成对",
        "origin": "target需scene.target here前方(NPC4m/造物8m/平台脚下) fountain创美泉 canteen2二饭堂门廊",
        "limits": {
            "scriptBytes": builder.MAX_SCRIPT_BYTES,
            "rules": "数组1..24 id唯一 repeat布尔默认否 if数组≤8项全满足 actions数组1..8 maxActionsPerTick1..384",
            "vars": "对象≤16 var和counter须声明 整数±999999 标识符1..24字母汉字数字下划线",
            "text": "1..80字可用{变量}，title≤32，color=#RRGGBB，bubbles布尔",
            "timer": "≤8 seconds整数1..600 须启动，同名固定类型和周期",
            "choices": "options数组0..4个{id text} id唯一对应choice text≤20",
            "voice.say": "≤8 name≤24 voice=young|female|male|elder|child 纯台词禁变量链接标签",
            "quest.start": "≤1 count=1..房间数 countEntry布尔 text≤32 禁从quest.complete启动",
            "near": "distance整数1..30米 引用已创建的物体id或NPC组",
            "wave": f"1≤count≤maxAlive ΣmaxAlive≤{encounters.MAX_ALIVE} 同组同配置 不与NPC同组 "
                    "lifetimeSeconds1..600 damage0..20 cooldownSeconds1..60 speedMps(0,4]",
            "npc": f"各组人数+ΣmaxAlive≤{logic.MAX_NPCS} count≥1 name及wave名≤16",
            "terrainIds": logic.MAX_PLATFORMS,
            "objectIds": logic.MAX_PROPS,
            "expandedPartsIncludingNPCs": logic.MAX_MODEL_PARTS,
        },
    }
