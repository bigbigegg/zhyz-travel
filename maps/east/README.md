# 中山大学广州校区东校园

使用 [xy3xy3/sysueast-blender 的网页版地图](https://github.com/xy3xy3/sysueast-blender/tree/cb77db6c58f638d58379154df3447757c7551c8d/models) 中全部五个场景文件。图书馆、北门、兰园、教学区、体育区、生活区、校外街区和远景由作者发布的原版模型绘制。核心与外围 GLB 保留上游几何和材质，植被、车辆与设施沿用原型和实例矩阵。游戏内不显示上游师生角色，未引入其音乐。植被等实例按相机位置分批绘制。

main 分支没有放出完整 Blender 工程和电影版贴图，gh-pages 分支的原生 Web 版本以 PBR 材质参数表现建筑表面，无外部纹理贴图。参见上游的[场景说明](https://github.com/xy3xy3/sysueast-blender/blob/002cc58/output/说明.md)。底图部分来自 [© OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，适用 ODbL。上游未附通用授权文件，使用或再分发前请核实授权范围。

## 联机玩法适配

全图使用相同等比缩放和偏移，将整个校园放在联机 16 位坐标范围内。原始图书馆中心 (0,0) 对应地图 (73,-164.25)，水平方向转换为 ((x+100)×0.73, (z-225)×0.73)。场景涵盖校园外的城市背景，玩家活动范围为整个东校园与周围缓冲区。

游戏的碰撞和小地图是独立的辅助数据。建筑碰撞从原始几何的水平剖面生成，树干、灯柱与车辆参与碰撞，图书馆入口和北门补充逐级台阶。道路标线为战术示意。地面为单层，水面按浅水处理，地下通道不支持分层通行。主战区在图书馆前广场，三条出发方向各有两种路线。

## 重建

在仓库根目录执行，先安装 maps 下的 Node 依赖。生成碰撞数据另需 Python、NumPy 和 Shapely 2。临时目录需有约 400 MB 空间。

~~~sh
work=$(mktemp -d)
git clone --branch gh-pages --single-branch https://github.com/xy3xy3/sysueast-blender.git "$work/source"
git -C "$work/source" checkout cb77db6c58f638d58379154df3447757c7551c8d
mkdir "$work/models"
cp "$work"/source/models/*.glb "$work"/source/models/instances.* "$work/models/"
python3 maps/east/pack.py "$work/models"
node maps/east/sections.mjs "$work/models"
python3 maps/east/bake.py "$work/models"
~~~

若 gzip 版本造成文件名变化，更新 entry.js 中的 uri 和地图资源字节数，再运行地图打包命令。客户端自行解压资源包，分发 .bin 时保留原始字节，不设置 Content-Encoding 为 gzip。
