"""Bake two static, two-sided landmark meshes from xy3xy3/sysueast-blender (002cc58).

Run with Blender 4.5+ in background, from the game repository:
blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
    -P maps/east/export.py -- /path/to/sysueast-blender /tmp/east.glb

Only library.py and archway.py are needed, along with their local data.
The result uses metres, Y up, north along -Z and the library as origin.
"""
import importlib.util
import json
from pathlib import Path
import struct
import sys

import bpy
import numpy as np


def build(source, name):
    spec = importlib.util.spec_from_file_location(name, source / (name + ".py"))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    collection = module.build()
    bpy.context.view_layer.update()
    return [obj for obj in collection.all_objects if obj.type == "MESH"]


def geometry(obj, simplify):
    # Decimate only repeated gate ornaments. Retain the two inscriptions,
    # the library's curtain walls and its entrance geometry at authored detail.
    mesh = obj.data
    if simplify:
        modifier = obj.modifiers.new(name="Simplify ornament", type="DECIMATE")
        modifier.ratio = 0.105
        modifier.use_collapse_triangulate = True
        mesh = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data

    vertices = np.empty((len(mesh.vertices), 3), dtype=np.float32)
    mesh.vertices.foreach_get("co", vertices.ravel())
    mesh.calc_loop_triangles()
    triangles = mesh.loop_triangles
    ids = np.empty((len(triangles), 3), dtype=np.int32)
    triangles.foreach_get("vertices", ids.ravel())
    mat_ids = np.empty(len(triangles), dtype=np.int32)
    triangles.foreach_get("material_index", mat_ids)
    colors = np.array([m.diffuse_color[:3] for m in mesh.materials], dtype=np.float32)
    return vertices[ids], colors[mat_ids]


def batch(objects):
    # Collapse local copies of the same carved details only once.
    cache = {}
    positions, colors = [], []
    for obj in objects:
        if obj.data not in cache:
            cache[obj.data] = geometry(obj, obj.data.users > 1)
        xyz, rgb = cache[obj.data]
        m = np.asarray(obj.matrix_world, dtype=np.float32)
        world = xyz @ m[:3, :3].T + m[:3, 3]
        world = world[:, :, [0, 2, 1]]
        world[:, :, 2] *= -1
        positions.append(world)
        colors.append(rgb)

    # Retain flat shading across hard edges and merge coplanar vertices.
    xyz = np.concatenate(positions).round(4)
    rgb = np.concatenate(colors)
    n = np.cross(xyz[:, 1]-xyz[:, 0], xyz[:, 2]-xyz[:, 0])
    lengths = np.linalg.norm(n, axis=1)
    keep = lengths > 1e-9
    n = n[keep] / lengths[keep, None]
    rgb = np.rint(np.clip(rgb[keep], 0, 1) * 255).astype(np.uint8)
    pos = xyz[keep].reshape(-1, 3)
    # Use a fixed-width byte key so sorting large triangle sets stays cheap.
    records = np.empty(len(pos), dtype=[("p", "<f4", 3), ("n", "<i2", 3), ("c", "u1", 3)])
    records["p"] = pos
    records["n"] = np.repeat(np.rint(n * 32767).astype(np.int16), 3, axis=0)
    records["c"] = np.repeat(rgb, 3, axis=0)
    _, first, inv = np.unique(records.view("V" + str(records.itemsize)), return_index=True, return_inverse=True)
    # Preserve original locality for the post-transform vertex cache.
    order = np.argsort(first)
    keys = records[first[order]]
    indices = np.argsort(order)[inv].astype("<u4").reshape(-1)
    return keys["p"], keys["n"].astype("<f4") / 32767, keys["c"], indices


def write_glb(groups, target):
    binary = bytearray()
    doc = {
        "asset": {"version": "2.0", "generator": "SYSU East campus landmark baker",
                  "copyright": "Landmarks by xy3xy3/sysueast-blender"},
        "scene": 0, "scenes": [{"nodes": []}], "nodes": [], "meshes": [],
        "materials": [{"doubleSided": True, "pbrMetallicRoughness": {"metallicFactor": 0, "roughnessFactor": 0.8}}],
        "accessors": [], "bufferViews": [],
    }

    def attribute(arr, code, size="VEC3"):
        view = {"buffer": 0, "byteOffset": len(binary), "byteLength": arr.nbytes}
        binary.extend(arr.tobytes())
        binary.extend(bytes(-len(binary) % 4))
        index = len(doc["bufferViews"])
        doc["bufferViews"].append(view)
        accessor = {"bufferView": index, "componentType": code, "count": len(arr), "type": size}
        if code == 5121:
            accessor["normalized"] = True
        elif size == "VEC3":
            accessor.update(min=arr.min(axis=0).tolist(), max=arr.max(axis=0).tolist())
        doc["accessors"].append(accessor)
        return index

    for name, objects, z in groups:
        pos, normals, rgb, indices = batch(objects)
        print(name, len(indices)//3, "triangles.", pos.min(axis=0), pos.max(axis=0), flush=True)
        # Four bytes per colour so each vertex starts on a 4-byte boundary.
        rgba = np.pad(rgb, ((0, 0), (0, 1)), constant_values=255)
        attrs = {"POSITION": attribute(pos, 5126), "NORMAL": attribute(normals, 5126),
                 "COLOR_0": attribute(rgba, 5121, "VEC4")}
        mesh = {"name": name, "primitives": [{"attributes": attrs, "material": 0,
                                             "indices": attribute(indices, 5125, "SCALAR")}]}
        doc["scenes"][0]["nodes"].append(len(doc["nodes"]))
        doc["nodes"].append({"name": name, "mesh": len(doc["meshes"]), "translation": [0, 0, z]})
        doc["meshes"].append(mesh)

    doc["buffers"] = [{"byteLength": len(binary)}]
    metadata = json.dumps(doc, separators=(",", ":"), allow_nan=False).encode()
    metadata += b" " * (-len(metadata) % 4)
    with target.open("wb") as out:
        out.write(struct.pack("<4sII", b"glTF", 2, 28 + len(metadata) + len(binary)))
        out.write(struct.pack("<I4s", len(metadata), b"JSON"))
        out.write(metadata)
        out.write(struct.pack("<I4s", len(binary), b"BIN\0"))
        out.write(binary)


if __name__ == "__main__":
    source_dir, output = map(Path, sys.argv[sys.argv.index("--")+1:])
    bpy.ops.wm.read_factory_settings(use_empty=True)
    src = source_dir / "src"
    write_glb([("Library", build(src, "library"), 0),
               ("NorthGate", build(src, "archway"), -474)], output)
