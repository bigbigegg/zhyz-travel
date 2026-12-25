# 华南理工大学大学城校区

大学城校区三维模型源于 Geezer565 的[《云游华园》](https://github.com/Geezer565/scut-campus-walk/tree/0e796a4a4c69b315fa5c21674d2ed2f26dc110ed)，原创建模内容按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。校名和标识归原权利人所有，仅用于校园再现。底图和衍生地图数据 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，遵循 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)。详见[原始来源说明](https://github.com/Geezer565/scut-campus-walk/blob/0e796a4a4c69b315fa5c21674d2ed2f26dc110ed/SOURCES.md)。

以中心广场为原点，保留南门至图书馆、运动场、韵湖一带的户外战区。模型转换包括裁剪、坐标变换、细节简化、材质重映射、植被实例化与空间分块。基于原始通行栅格生成前后端共享的碰撞轮廓，楼高与室外小型障碍为近似值。战术道路为手动标注。

在项目根目录使用装有 NumPy 和 opencv-python-headless 的 Python 3 环境，运行 `python3 maps/scut/bake.py /path/to/scut-campus-walk`，上游版本使用链接中的提交。只读取上游 docs/geometry.js 中的元数据和 docs/town.bin。生成 collision.json 和带内容摘要的 gzip GLB 分包。变更分包时同步 entry.js 的 uri 及部署资源清单。
