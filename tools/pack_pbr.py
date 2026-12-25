"""Bundle the compressed JPEG planes for ten PBR materials in a single OSS object."""
import hashlib
import json
import struct
import sys
from pathlib import Path


def pack(folder):
    entries = []
    parts = []
    for material in sorted(folder.iterdir()):
        if not material.is_dir():
            continue
        for plane in ("diff", "nor", "arm"):
            data = (material / (plane + ".jpg")).read_bytes()
            entries.append([material.name, plane, len(data)])
            parts.append(data)
    if len(parts) != 30:
        raise ValueError("Expected 10 complete PBR materials")
    index = json.dumps(entries, separators=(",", ":")).encode("ascii")
    return b"PBR1" + struct.pack("<I", len(index)) + index + b"".join(parts)


if __name__ == "__main__":
    blob = pack(Path(sys.argv[1]))
    name = "dusk-" + hashlib.sha256(blob).hexdigest()[:16] + ".pack"
    (Path(sys.argv[2]) / name).write_bytes(blob)
    print(name, len(blob))
