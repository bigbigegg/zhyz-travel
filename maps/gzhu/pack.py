"""Pack the six original gzhu-3d GLBs in stable path order, without remeshing."""
import gzip
import hashlib
import json
from pathlib import Path
import sys

here = Path(__file__).resolve().parent
models = sorted((Path(sys.argv[1]) / "public/models").glob("*.glb"))
if len(models) != 6:
    raise ValueError("Expected six GLBs from gzhu-3d 2fab26f")
payload = bytearray()
ranges = {}
for path in models:
    start = len(payload)
    payload.extend(path.read_bytes())
    ranges["./models/" + path.name] = [start, len(payload)]
data = gzip.compress(bytes(payload), compresslevel=9, mtime=0)
name = "gzhu-" + hashlib.sha256(data).hexdigest()[:16] + ".bin"
(here.parents[1] / "site/maps" / name).write_bytes(data)
(here / "bundle.json").write_text(json.dumps(dict(uri="/maps/" + name, ranges=ranges), indent=2) + "\n")
print(name, len(data))
