# 中山大学广州校区东校园

本战区覆盖北门牌坊至图书馆的校园中轴与两侧部分教学区。坐标原点在图书馆，单位为米，北向对应负 Z。防守目标在图书馆前广场。

感谢 [xy3xy3/sysueast-blender](https://github.com/xy3xy3/sysueast-blender/tree/002cc58)。图书馆和牌坊通过上游建模脚本生成，保留顶点色，简化牌坊重复雕花。其他建筑参考上游楼群投影核对表和建模核对图，用简化体块、树阵和战术道路重建。部分底图由 [© OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright) 提供，适用 ODbL。上游未附通用授权文件，使用或再分发地标前请确认授权范围。

## 生成资源

在项目根目录执行，将第一条命令中的路径改为本机上游源码路径。Blender 只运行静态地标导出脚本，不需要上游影片、音频或整套工程。

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P maps/east/export.py -- /path/to/sysueast-blender /tmp/east.glb
python3 - <<'PY'
import gzip, hashlib, pathlib
data = gzip.compress(pathlib.Path('/tmp/east.glb').read_bytes(), mtime=0)
target = pathlib.Path('site/maps/east-' + hashlib.sha256(data).hexdigest()[:16] + '.bin')
target.write_bytes(data)
print(target, len(data))
PY
node maps/east/layout.mjs
```

若重新生成的文件名不同，更新 entry.js 中的 uri 和地图资源字节数，再运行地图打包命令。场景下载后自行解压，分发 .bin 文件时保持原始字节，不设置 Content-Encoding 为 gzip。

layout.mjs 写入的 collision.json 由浏览器和服务端共享。调整布局后应重新检查 server/defense_east.py 中的路线、出生点和炮位。
