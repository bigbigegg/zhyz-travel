"""Bake selectable building roots and oriented occupancy bounds from the shipped campus GLB."""
import gzip
import json
import math
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
# Reuse viewer navigation keys. Extra landmarks use the OSM id or a stable slug.
# Authoring names are intentional. The theatre and Duxing share an OSM id.
MAIN = {
    "40":"立德楼③", "41":"立德楼②", "65":"立德楼①", "63":"尚德楼③", "62":"尚德楼②",
    "64":"尚德楼①", "66":"格致楼③", "67":"格致楼②", "69":"格致楼①", "27":"厚德楼①",
    "29":"厚德楼②", "219":"笃行楼", "28":"图书馆", "17":"体育馆", "38":"博物馆",
    "35":"一饭堂", "3467367":"二饭堂", "2191":"梦想剧场", "940":"钟楼",
    "31":"雁德楼", "32":"至美楼", "206":"至明楼", "207":"至善楼", "208":"至贤楼",
    "209":"至诚楼", "903603130":"报告厅", "258360611":"艺体楼", "market":"疯狂水世界",
    "lectureN":"北阶梯教室", "lectureS":"南阶梯教室", "eastGate":"东门门岗",
    "southGate":"南门门房", "westGate":"西门门房", "pavilion":"六角亭", "plant":"设备房",
}
EXTRA = {
    "钟楼":["天文塔"], "艺体楼":["学生综合活动中心","ART"],
    "东门门岗":["东门·门岗与伸缩门"], "南门门房":["南门·门房与校名石"],
    "西门门房":["西门·门房与伸缩门"], "六角亭":["耕读园·池边六角亭"], "设备房":["饭堂·林下设备房"],
}
# Shared bridges, pedestrian paths and landscaping stay on the map.
SHARED = {"图书馆·二层连廊", "图书馆·西侧双层连廊", "体育馆·门前大阶梯", "体育馆·西侧坡道",
          "二饭堂·门前绿地收边", "二饭堂·门前绿地与移位路灯", "艺体楼·运动场旗杆"}


# Two source meshes contain disconnected parts from distant buildings. Partition
# on empty planes. Unclaimed faces (a landscaped island) stay in the scenery.
PARTS = {
    "2191": ("梦想剧场 · 屋顶角楼", 0, -25, 100),
    "219": ("梦想剧场 · 屋顶角楼", 0, -100, -25),
    "southGate": ("南门 · 门房与校名石", 2, 290, 350),
    "westGate": ("南门 · 门房与校名石", 2, 100, 200),
}


def points(data, buf, node):
    tx, ty, tz = node.get("translation", (0, 0, 0))
    x, y, z, w = node.get("rotation", (0, 0, 0, 1))
    sx, sy, sz = node.get("scale", (1, 1, 1))
    for p in data["meshes"][node["mesh"]]["primitives"]:
        a = data["accessors"][p["attributes"]["POSITION"]]
        v = data["bufferViews"][a["bufferView"]]
        assert a["type"] == "VEC3" and a["componentType"] == 5126
        start = v.get("byteOffset", 0) + a.get("byteOffset", 0)
        stride = v.get("byteStride", 12)
        for i in range(start, start + stride*a["count"], stride):
            u, b, c = struct.unpack_from("<fff", buf, i)
            u, b, c = sx*u, sy*b, sz*c
            dx, dy, dz = 2*(y*c-z*b), 2*(z*u-x*c), 2*(x*b-y*u)
            yield (tx+u+w*dx+y*dz-z*dy, ty+b+w*dy+z*dx-x*dz, tz+c+w*dz+x*dy-y*dx)


def bake():
    with gzip.open(ROOT / "site/large/campus-fffea98764ad63f8.glb") as f:
        data = json.loads(f.read(int.from_bytes(f.read(20)[12:16], "little")))
        f.read(8)
        buf = f.read()
    blocks = {}
    mixed = {v[0] for v in PARTS.values()}
    for key, name in MAIN.items():
        part = PARTS.get(key)
        names = [name, *EXTRA.get(name, [])]
        nodes = []
        for node in data["nodes"]:
            extras = node.get("extras", {})
            label = node["name"].replace(" ", "")
            if label in SHARED or "species" in extras:
                continue
            if node["name"] in mixed:
                if part and part[0] == node["name"]:
                    nodes.append(node)
                continue
            if not any(label == t or label.startswith(t+"·") for t in names) and extras.get("wing", "").replace(" ", "") != name:
                continue
            nodes.append(node)
        yaw = .402791 if key in ("27", "29", "28", "17") else 0.
        if key == "29":
            yaw += math.pi/2
        if key in ("40", "63", "66"):
            yaw = 2*math.asin(nodes[0]["rotation"][1])
        cs, sn = math.cos(yaw), math.sin(yaw)
        lo, hi = [math.inf]*3, [-math.inf]*3
        for node in nodes:
            split = part if part and node["name"] == part[0] else None
            for x, y, z in points(data, buf, node):
                if split and not split[2] <= (x, y, z)[split[1]] < split[3]:
                    continue
                for j,v in enumerate((cs*x-sn*z, y, sn*x+cs*z)):
                    lo[j], hi[j] = min(v,lo[j]), max(v,hi[j])
        u,h,v = [(a+b)*.5 for a,b in zip(lo,hi)]
        dims = [round(b-a+.002,4) for a,b in zip(lo,hi)]
        pivot = [round(t,4) for t in (cs*u+sn*v,h,-sn*u+cs*v)]
        solid = [n["name"] for n in nodes if not any(k in n.get("extras", {}) for k in ("meal_unit", "water_unit", "dorm_unit", "fitout"))]
        assert solid and all(0 < d < 200 for d in dims), (name, dims)
        blocks[key] = dict(name=name, pivot=pivot, yaw=round(yaw,8), size=dims, roots=solid)
        if part:
            solid[solid.index(part[0])] += "#" + key
            blocks[key]["part"] = part
    return blocks


if __name__ == "__main__":
    result = bake()
    output = ROOT / "site/dream-buildings.json"
    output.write_text("{\n"+",\n".join(f'  "{k}":'+json.dumps(v,ensure_ascii=False,separators=(",",":"))
                                        for k,v in result.items())+"\n}\n", encoding="utf-8")
    for k,v in result.items():
        print(k,v["name"],v["pivot"],v["size"],len(v["roots"]))
