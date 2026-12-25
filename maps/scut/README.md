# 华南理工大学大学城校区

游戏直接读取 Geezer565 的[《云游华园》](https://github.com/Geezer565/scut-campus-walk/tree/0e796a4a4c69b315fa5c21674d2ed2f26dc110ed)发布的大学城校区完整网页模型。原创建模按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。校名及标识归原权利人所有，仅用于校园再现。地图数据 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，衍生地图数据按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。详见[原作者来源说明](https://github.com/Geezer565/scut-campus-walk/blob/0e796a4a4c69b315fa5c21674d2ed2f26dc110ed/SOURCES.md)。

## 模型与范围

- 上游 `docs/town.bin` 直接作为 `site/maps/scut-693f175d5713e733.bin` 使用，原始字节不变。原始包为 gzip 压缩的自定义几何数据，大小 7,560,070 字节。原始 SHA-256 为 `693f175d5713e733930caa42a1311feb4b3deb0adfff5f9138be92ee2dc294bd`。对象存储按二进制原样返回，客户端解压。
- `town.json` 保留大学城模型索引。游戏读取全部 869 个静态块，共 684,601 个三角形，保留所有植被实例与上游 18 种植被网格，按视锥和距离批量渲染。上游以顶点色、材质编号和着色器表现表面，无外部图片贴图。`surface.js` 使用原材质编号和颗粒噪声在 Three.js 里重建铺砖、石材、草地、玻璃与湖水。光照和反射适配游戏引擎，画面会与独立漫游器有差异。
- 上游步行范围为 X 从 −424 到 800 米、Y 从 −263 到 965 米。游戏坐标为 `x = X - 188`、`z = 351 - Y`，保持原始比例和范围，适配联机坐标编码。防线守点位于中心广场。可前往博学桥、琴湖、北区宿舍等地。
- 原始半米通行栅格按行无损合并为矩形。烘焙时逐格比较还原结果。楼高和树木碰撞高度为战斗估算值，图书馆入口按模型加入 22 级台阶。可行走区域沿用上游室外范围。雷达及路线标注仅供游戏使用。

## 重新生成

从上述上游版本取出 `docs/geometry.js`、`docs/town.bin` 和 `modeling/south/town-map.json`，保留原目录结构。在游戏仓库根目录执行以下命令。仅本地运行时也可直接把原始 `town.bin` 复制到上面的模型路径。

```sh
python3 -m pip install numpy opencv-python-headless
python3 maps/scut/bake.py ../scut-campus-walk
npm --prefix maps run build
```

版本变化后同步更新摘要、`maps/catalog.json` 中的模型字节数与对象存储映射。跨版本保留旧包便于回滚。
