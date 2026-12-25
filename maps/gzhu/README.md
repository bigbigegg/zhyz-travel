# 广州大学 · 大学城校区

接入 [RenardYu/gzhu-3d 的校园场景](https://github.com/RenardYu/gzhu-3d/tree/2fab26f42211cde4c6b768b4811ff13429bb3efc)。使用原项目米制坐标、道路、景观、程序化建筑及六个 GLB 地标。地图专用 TypeScript 位于 upstream，加载器从一个压缩包解析原始模型，渲染按材质分批。上游仓库未列明通用授权，使用和再分发前请确认许可。

范围限于广州大学。广州大学城全岛尚待接入。战斗区在图书馆南广场，正门、校训塔、文科楼各有两条路线。碰撞依据地理轮廓和地标台阶生成，主要覆盖室外通行，标注仅供游戏使用。

从仓库根目录重建，保持上游版本一致。模型包文件名和字节数变动后请更新地图目录与对象存储映射。

```sh
python3 maps/gzhu/pack.py ../gzhu-3d
python3 maps/gzhu/bake.py ../gzhu-3d/public/geo
node maps/build.mjs
```
