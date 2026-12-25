"""Losslessly bundle xy3xy3/sysueast-blender gh-pages commit cb77db6."""
import gzip
import hashlib
from pathlib import Path
import struct
import sys

root = Path(sys.argv[1])
items = [root / name for name in ('campus_core.glb', 'campus_outer.glb',
                                   'props_prototypes.glb', 'instances.json', 'instances.bin')]
data = b''.join(struct.pack('<I', item.stat().st_size) + item.read_bytes() for item in items)
packed = gzip.compress(data, compresslevel=6, mtime=0)
name = 'east-' + hashlib.sha256(packed).hexdigest()[:16] + '.bin'
out = Path(__file__).resolve().parents[2] / 'site/maps' / name
out.write_bytes(packed)
print(out.name, len(packed))
