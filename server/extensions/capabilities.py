"""Model-facing SDK 2 signatures. Location data stays in the separate map catalogs."""
from . import builder, encounters, interactions, logic


def _signature(required, optional=()):
    return " ".join([*required, *(field + "?" for field in optional)])


def catalog():
    """Return a fresh JSON value using the same vocabulary as the compiler."""
    event_args = {**interactions.EVENTS, **dict.fromkeys(logic.REGIONS, "building floor zone?"),
                  "entity.destroyed": "entity", "entity.arrived": "entity",
                  "timer": "timer", "player.choice": "choice",
                  "object.near": "object distance", "npc.near": "group distance"}
    return {
        "sdk": "2",
        "syntax": "?可选 events→rule",
        "script": "sdk title vars rules maxActionsPerTick?",
        "rule": "when actions id? repeat? if?",
        "events": {event: event_args.get(event, "") for event in logic.EVENTS},
        "if": ["var op value", "quest=inactive|active|complete", "alive value"],
        "ops": list(logic.OPS),
        "actions": {name: _signature(args, logic.OPTIONAL.get(name, ()))
                    for name, args in logic.ACTIONS.items()},
        "variants": {
            "attack": "range damage cooldown projectile?{speed radius color?}",
            "npc.spawn": "group origin count name? appearance?；单人=here|target|fountain|canteen2",
            "npc.spawn.appearance": "height0.5..3 parts≤32",
            "object.create": "origin=here|target|fountain offset XYZ±100 name≤24",
            "kind=model": "+parts yaw? motion? bubbles? animation? height0.2..40 yaw±360° ≤64",
            "animation": "joint→tracks[id 转轴 parent? keys blend? limits?] seconds|beats+bpm loop? delay?",
            "kind=poop": "+bubbles color?；height整数1..12",
            "parts": "1..32{shape at size color rotate? finish? radial?}",
            "shape": "box|sphere|cylinder|cone|torus|diamond",
            "finish": "matte|metal|glow|glass",
            "motion": "none|spin|float|floatSpin|walk；walk≤3m 单例",
            "geometry": "[X,Y↑,Z前] at±100 size0.01..100 rotate±360° radial绕Y共1..16",
            "light": "normal|night|sunset|dream",
            "weather": "clear|stars|snow|rain|fireflies",
            "particle": "stars?{shape:heart|star|diamond|circle|petal|polygon color size:0.5..3} polygon需points闭合3..16个[x,y↑]各-1..1",
            "terrain.create": "shape=bridge|ramp|island origin=here|target|平台id direction="
                              + "|".join((*logic.DIRECTIONS, "forward"))
                              + " material=stone|grass|ice|glass 整数length2..80 width2..32 rise=0(坡≤min(24,length//3))",
            "building.transform": "room.start每栋一次 flightBuildings form=robot motion=takeoff 禁室内引用",
            "building.transform.appearance": "{name:1..24字 parts} 非人形可 "
                                             f"≤64/栋 共{logic.MAX_MODEL_PARTS}件",
            "building.transform.appearance.parts": "仅机体row?{count:1..16含原件 step:[dx,dy,dz]}中心±100 "
                                                   "mirrorX?布尔 row×2×radial",
        },
        "map": "map[building:str].floors[floor:int]=[房间数,容量,类型] zone从1≤4人 smallRooms例外 objective楼层成对",
        "origin": "target需scene.target here前方(NPC4m/造物8m/平台脚下) fountain创美泉 canteen2二饭堂门廊",
        "limits": {
            "entities": "6阵营8路线16类 Σlimit+npc≤30",
            "scriptBytes": builder.MAX_SCRIPT_BYTES,
            "rules": "1..24 id唯一 repeat默认false if≤8全满足 actions1..8 maxActionsPerTick1..384",
            "vars": "≤16 var/counter须声明 ±999999 id 1..24字母汉字数字_",
            "text": "1..80字可用{变量}，title≤32，color=#RRGGBB，bubbles布尔",
            "timer": "≤8 seconds整数1..600 同名同类同周期",
            "choices": "options0..4{id text} id唯一对应choice text≤20",
            "voice.say": "≤8 name≤24 voice=young|female|male|elder|child 禁变量链接标签",
            "quest.start": "≤1 count=1..房间数 countEntry布尔 text≤32 禁从quest.complete启动",
            "near": "distance整数1..30米",
            "wave": f"1≤count≤maxAlive ΣmaxAlive≤{encounters.MAX_ALIVE} "
                    "lifetimeSeconds1..600 damage0..20 cooldownSeconds1..60 speedMps(0,4]",
            "npc": f"各组人数+ΣmaxAlive≤{logic.MAX_NPCS} count≥1 name及wave名≤16",
            "terrainIds": logic.MAX_PLATFORMS,
            "objectIds": logic.MAX_PROPS,
            "expandedPartsIncludingNPCs": logic.MAX_MODEL_PARTS,
        },
    }
