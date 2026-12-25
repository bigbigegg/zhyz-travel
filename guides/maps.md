# 地图维护

[返回游戏首页](../README.md) · [部署指南](operations.md)

一中原版模型随仓库提供。二中、浙江大学紫金港校区和广州大学城由前端场景模块构建。**中大珠海、中大东校园和华工**用独立的压缩模型包，Git 忽略这些 `.bin` 文件。只需准备你要玩的地图。

以下命令在游戏仓库根目录运行，假定对应上游项目已检出到相邻目录。获取上游文件时请遵循各项目的许可。线上部署若已正确配置模型的对象存储映射，浏览器可直接下载。

## 准备本地模型

### 中山大学珠海校区

从 [sysu-zhuhai-3d 的 f2b185b 版本](https://github.com/lichh53/sysu-zhuhai-3d/tree/f2b185b) 复制原始压缩文件，保留压缩格式。

```sh
cp ../sysu-zhuhai-3d/docs/assets/campus.bin site/maps/sysu-c277e5868457350e.bin
```

只有更新中大路网、建筑轮廓或可行走区域时，才需要用上游的 `docs/assets/walk.bin` 重新生成碰撞数据。

```sh
python3 -m pip install numpy opencv-python-headless
python3 maps/sysu/bake.py ../sysu-zhuhai-3d
```

### 中山大学东校园

[上游版本 002cc58](https://github.com/xy3xy3/sysueast-blender/tree/002cc58) 包含建模脚本。使用 Blender 4.5 或更新版本在后台生成图书馆和北门牌坊，再压缩成游戏需要的格式。执行前先检查上游建模脚本。

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
  -P maps/east/export.py -- ../sysueast-blender /tmp/east.glb
python3 - <<'PY'
import gzip, hashlib
from pathlib import Path
data = gzip.compress(Path('/tmp/east.glb').read_bytes(), compresslevel=9, mtime=0)
name = hashlib.sha256(data).hexdigest()[:16]
path = Path('site/maps') / f'east-{name}.bin'
path.write_bytes(data)
print(path, len(data))
PY
```

当前分包为 `east-72afa1d4f6f47cce.bin`。如修改了地图布局，先运行 `node maps/east/layout.mjs`，再重新构建地图。其他楼群及植被在游戏中程序化绘制。

### 华南理工大学大学城校区

按照[华工地图说明](../maps/scut/README.md)准备指定版本的 `docs/geometry.js` 和 `docs/town.bin`。脚本会同时重建碰撞轮廓和模型包。

```sh
python3 -m pip install numpy opencv-python-headless
python3 maps/scut/bake.py ../scut-campus-walk
```

当前分包为 `scut-d01a11b0083ca609.bin`。

### 核对文件名和大小

模型包文件名包含压缩后内容的 SHA-256 前 16 位，大小按字节计。不同版本的建模软件、压缩库可能产生不同结果。以下命令检查已放在本地的独立模型。

```sh
python3 - <<'PY'
import hashlib, json
from pathlib import Path
catalog = json.loads(Path("maps/catalog.json").read_text(encoding="utf-8"))
for key, school in catalog.items():
    if "modelBytes" not in school:
        continue
    source = Path("maps", key, "entry.js").read_text(encoding="utf-8")
    paths = [p for p in Path("site/maps").glob(key + "-*.bin") if p.name in source]
    if not paths:
        print(key, "未安装当前模型")
        continue
    for p in paths:
        data = p.read_bytes()
        digest = hashlib.sha256(data).hexdigest()[:16]
        assert p.stem == f"{key}-{digest}" and len(data) == school["modelBytes"], p
        print(key, len(data), "OK")
PY
```

分包变化后要同步 `maps/<id>/entry.js` 的模型地址、[地图目录](../maps/catalog.json)中的 `modelBytes` 以及部署环境的对象存储映射，再执行下文的构建和测试。新旧文件分开保存，便于回滚。

## 珠海一中快照

一中采用 [zh1z-campus V3.3.0](https://github.com/revalue-o/zh1z-campus/tree/bb16d5c) 所附的地图，保留[原项目 MIT 许可](../maps/zh1z/LICENSE)。上游地图标签为 `map-ac4e310893c70ff3`，压缩包 31,954,356 字节。**一中的文件名使用解压后 GLB 的 SHA-256 前 16 位**。更新时请核对上游 `assets/map.lock.json` 与 `assets/campus.map.json` 的摘要，保持 gzip 格式。

更新导航前在根目录运行 `npm --prefix maps install`，再运行 `node tools/sync-zh1z.cjs ../zh1z-campus` 同步室内导航和地面数据。核对室外 NPC 网格后，运行 `node tools/bake-defense-geometry.cjs` 重建防线碰撞，运行 `node tools/bake-stairs.cjs` 同步楼梯数据。

## 新增校园及构建检查

1. 在 [maps/catalog.json](../maps/catalog.json) 注册校园 ID，填写城市、校名、来源、守点、三处入口、六条路线及封面。注明是否使用 OSM 数据。地图按需加载的单独广播和模型大小也在此维护。
2. 在 `maps/<id>/` 添加 `entry.js` 和 `collision.json`。对照[华工模块](../maps/scut/entry.js)实现出生点、地名、战术地图、模型加载及碰撞。广州大学城的全岛数据生成另见[地图说明](../maps/gzhu/README.md)。
3. 在 `server/defense_<id>.py` 配置同一坐标系下的出生点、补给箱、固定机枪、掩体、六条进攻路线及朝向。路线顺序须与目录一致。碰撞和视线查询共用 [campus_geometry.py](../server/campus_geometry.py)。
4. 用 Node.js 22.12 或更新版本执行以下命令。构建脚本会重建二中碰撞数据，并按目录打包除一中外的各校园模块。检查 `site/maps/<id>.js` 与碰撞数据是否同步更新。

```sh
npm --prefix maps install
npm --prefix maps run build
.venv/bin/python -m unittest discover -s tests
for file in tests/*.cjs; do node "$file" || exit 1; done
```

5. 在两种合作模式中各建一间房，核对出生朝向、补给距离、大小地图、步行碰撞和怪物追击。防线还需检查六条路线与实际道路吻合、敌情预报使用本校地名。补齐地图鸣谢、授权信息和预览图。
