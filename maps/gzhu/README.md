# 广州大学城

战斗集中在广州大学图书馆南广场。正门、校训塔、文科楼三路各有两条线路。按 M 显示小谷围岛总图，广州大学范围内的小地图会自动放大。沿道路可到达其他九所高校的简化区域。场景为游戏比例，室外通行，水面作为浅水处理。

## 数据来源与范围

- 广州大学楼宇、道路与至善湖的近似方位参考 [RenardYu/gzhu-3d](https://github.com/RenardYu/gzhu-3d/tree/2fab26f42211cde4c6b768b4811ff13429bb3efc/public/geo)。建筑外观由本项目程序生成，未采用上游 GLB、贴图或源代码。上游未列明授权许可，发布前应核实地理数据的使用许可。
- 小谷围岛岸线、外围建筑轮廓、道路和校区中心来自 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。外围地图数据经简化、筛选和变形，按照 [ODbL](https://opendatacommons.org/licenses/odbl/1-0/) 提供。提取范围和 Overpass 查询见 [island.py](island.py)。在 [collision.json](collision.json) 中，`network` 为外围路网，`stops` 为九校入口，`obstacles[outer:walls]` 为外围建筑，`lakes[2:]` 为外围湖泊，`boundary` 为适配游戏后的岛岸。远区仅保留部分地物，未逐楼还原。
- 校内水平比例为 0.4，外围进一步压缩，以便多人位置在有符号 16 位坐标范围内同步。出生点、基地和路线采用相同坐标。标注和地理比例仅用于游戏，不适合导航。

## 重新生成

客户端和服务端共同读取已提交的 `collision.json`，运行游戏无需请求外部地图服务。若要重新生成，请在开发环境安装 Shapely 2，将上述 Overpass 的 JSON 响应保存至本地后，在仓库根目录运行下列命令。更新的地理数据可能改变楼宇数量与传送点，需要复查通行情况。

```sh
python3 maps/gzhu/bake.py /path/to/gzhu-3d/public/geo /path/to/overpass.json
```
