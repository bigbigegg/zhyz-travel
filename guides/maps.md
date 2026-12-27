# 地图维护

[返回游戏首页](../README.md) · [部署指南](operations.md)

一中原版模型随仓库提供。二中由前端场景模块构建。**中大珠海、中大东校园、华工、广州大学和浙大**用独立的压缩模型包，Git 忽略这些 `.bin` 文件。只需准备你要玩的地图。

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

参考[东校园地图说明](../maps/east/README.md)，使用 gh-pages 的完整网页场景。当前分包为 `east-ce83d084af5f9386.bin`。

### 浙江大学紫金港校区

使用 [ZJU-LAPUTA/zju-laputa-campus](https://github.com/ZJU-LAPUTA/zju-laputa-campus/tree/73a3a4e) 的校园场景代码、58 个 GLB 及贴图。仓库未标明通用授权，使用和发布前请核实许可。首次构建需要解压并初始化材质、植被和反射探针。当前分包为 `zju-6419ade1c3d36ce7.bin`。

```sh
python3 maps/zju/pack.py ../zju-laputa-campus
```

### 广州大学大学城校区

参考[广州大学说明](../maps/gzhu/README.md)。保留校园场景与六个原始 GLB，当前分包为 `gzhu-838013df53460486.bin`。

### 华南理工大学大学城校区

按照[华工地图说明](../maps/scut/README.md)准备指定版本的 `docs/geometry.js` 和 `docs/town.bin`。脚本会同时重建碰撞轮廓和模型包。

```sh
python3 -m pip install numpy opencv-python-headless
python3 maps/scut/bake.py ../scut-campus-walk
```

当前分包为 `scut-693f175d5713e733.bin`。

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
    source = Path("site/maps", key+".js").read_text(encoding="utf-8")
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

## 珠海二中快照

二中场景同步自 [MiaoYoH/zh2z-campus 的 f0f8514 版本](https://github.com/MiaoYoH/zh2z-campus/tree/f0f8514d8200ca5cdd934a7b95609f1606cc03a3)。保留上游的建筑、广场、北校门、球场、花园、地形与布局模块，游戏入口和战术地图分别在 `maps/zh2z/entry.js` 和 `radar.js`。安装地图依赖后可在项目根目录执行 `node maps/build.mjs zh2z`，同时更新二中的客户端包和服务端碰撞数据。修改地形后应检查孔子德广场台阶、鱼塘桥、架空层和图书馆山路，并同步核对六条合作路线。

## 珠海一中快照

一中采用 [zh1z-campus V3.3.0](https://github.com/revalue-o/zh1z-campus/tree/bb16d5c) 所附的地图，保留[原项目 MIT 许可](../maps/zh1z/LICENSE)。上游地图标签为 `map-ac4e310893c70ff3`，压缩包 31,954,356 字节。**一中的文件名使用解压后 GLB 的 SHA-256 前 16 位**。更新时请核对上游 `assets/map.lock.json` 与 `assets/campus.map.json` 的摘要，保持 gzip 格式。

更新导航前在根目录运行 `npm --prefix maps install`，再运行 `node tools/sync-zh1z.cjs ../zh1z-campus` 同步室内导航和地面数据。核对室外 NPC 网格后，运行 `node tools/bake-defense-geometry.cjs` 重建防线碰撞，运行 `node tools/bake-stairs.cjs` 同步楼梯数据。

最后运行 `.venv/bin/python tools/bake-world.py`，同步[房主创作台](extensions.md)的室内空间和 NPC 出生点。将 `maps/zh1z/world.json` 与本次导航和碰撞数据一起更新。

## 新增校园及构建检查

1. 在 [maps/catalog.json](../maps/catalog.json) 注册校园 ID，填写城市、校名、来源、守点、三处入口、六条路线、封面、编辑评分 score（8–10 分）与简评 review。注明是否使用 OSM 数据。地图按需加载的单独广播和模型大小也在此维护。
2. 在 `maps/<id>/` 添加 `entry.js` 和 `collision.json`。对照[华工模块](../maps/scut/entry.js)实现出生点、地名、战术地图、模型加载及碰撞。
3. 在 `server/defense_<id>.py` 配置同一坐标系下的出生点、补给箱、固定机枪、掩体、六条进攻路线及朝向。路线顺序须与目录一致。碰撞和视线查询共用 [campus_geometry.py](../server/campus_geometry.py)。
4. 用 Node.js 22.12 或更新版本执行以下命令。构建脚本会重建二中碰撞数据，并按目录打包除一中外的各校园模块。检查 `site/maps/<id>.js` 与碰撞数据是否同步更新。

```sh
npm --prefix maps install
npm --prefix maps run build
.venv/bin/python -m unittest discover -s tests
for file in tests/*.cjs; do node "$file" || exit 1; done
```

5. 在两种合作模式中各建一间房，核对出生朝向、补给距离、大小地图、步行碰撞和怪物追击。防线还需检查六条路线与实际道路吻合、敌情预报使用本校地名。补齐地图鸣谢、授权信息和预览图。
