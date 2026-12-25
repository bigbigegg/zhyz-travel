"""Collect the ZJU-LAPUTA campus layers without its avatars, sound or gameplay.

python3 maps/zju/pack.py /path/to/zju-laputa-campus (73a3a4e)
Run node maps/build.mjs after packing. The object store archive contains data
and unmodified GLB/texture bytes. JavaScript is bundled statically by esbuild.
"""
import gzip
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

root = Path(sys.argv[1])
here = Path(__file__).resolve().parent
out = here.parents[1] / 'site/maps'
data, payload = {}, bytearray()
scripts = []
layers = re.findall(r'<script src="([^"?]+)', (root/'index.html').read_text())
layers = layers[layers.index('data/campus-osm.js'):layers.index('js/roofdetail.js')+1] + [
    name for name in layers[layers.index('js/roofdetail.js')+1:]
    if name in ('js/lux3d_hero.js', 'js/lux3d_props.js', 'js/water.js', 'js/campus_library_signs.js',
                'data/campus-library-signs.js', 'js/campus_gate_details.js',
                'data/campus-photo-site-details.js', 'js/campus_photo_site_details.js')
]


layers.insert(layers.index('js/utils.js')+1, 'js/perf.js')


def add(key, blob):
    data[key] = [len(payload), len(blob)]
    payload.extend(blob)


for name in layers:
    text = (root/name).read_text().replace("typeof module==='object'",'false')
    if name == 'js/lux3d_hero.js':
        text = text.replace('ZJU.LibraryEastSigns','global.ZJU.LibraryEastSigns')
    if name == 'js/campus_glazing.js':
        # Three.js r180 stores filtered reflection probes in CubeUV atlases.
        text = text.replace('samplerCube zjuGlassProbe','sampler2D zjuGlassProbe').replace(
            'textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) )',
            'textureCubeUV( envMap, envMapRotation * reflectVec, roughness )').replace(
            'textureLod(zjuGlassProbe,reflectVec,roughnessToMip(roughness))','textureCubeUV(zjuGlassProbe,reflectVec,roughness)').replace(
            'textureLod(envMap,envMapRotation*reflectVec,roughnessToMip(roughness))','textureCubeUV(envMap,envMapRotation*reflectVec,roughness)')
    if name == 'js/layout.js':
        # Include only the upstream terrain and camera landmarks.
        text = ('(function(global){var L={};' +
                text[text.index('L.CAMPUS_WATER='):text.index('L.FORMS =')] +
                'global.ZJU.LAYOUT=L;})(window);')
    if name.startswith('data/'):
        match = re.search(r'window\.[\w.]+\s*=\s*(?=\{)', text)
        if match:
            try:
                _, size = json.JSONDecoder().raw_decode(text[match.end():])
            except ValueError:
                pass
            else:
                start, end = match.end(), match.end()+size
                add(name, text[start:end].encode())
                text = text[:start] + 'read("' + name + '")' + text[end:]
    scripts.append(text)
for directory in ('pbr', 'vegetation', 'reflections', 'lux3d_hero', 'lux3d_props', 'branding'):
    for p in sorted((root/'assets'/directory).iterdir()):
        if p.is_file() and not p.name.startswith('.'):
            add(p.relative_to(root).as_posix(), p.read_bytes())
for name in ['assets/hero_manifest.json','assets/lux3d_web/qiushi_ding_site.glb',
             'assets/lux3d_web/qiushi_ding.glb', 'assets/lux3d_web/east_gate.glb',
             'assets/field-earth-pbr-manifest.json', 'assets/soil-pbr-manifest.json',
             'vendor/libs/draco/gltf/draco_decoder.wasm', 'vendor/libs/draco/gltf/draco_wasm_wrapper.js']:
    add(name, (root/name).read_bytes())
meta = json.dumps(data, separators=(',',':')).encode()
archive = gzip.compress(len(meta).to_bytes(4, 'little') + meta + payload, mtime=0)
filename = 'zju-' + hashlib.sha256(archive).hexdigest()[:16] + '.bin'
(out/filename).write_bytes(archive)
source = ('/*! Campus layers from ZJU-LAPUTA/zju-laputa-campus 73a3a4e. OSM © OpenStreetMap contributors, ODbL. */\n'
          'export const bundle="/maps/'+filename+'";\n'
          'export function load(window, read){const {fetch,Image,THREE}=window,globalThis=window;\n' +
          '\n;\n'.join(scripts) + '\n}')
compiled = subprocess.run([str(here.parent/'node_modules/.bin/esbuild'), '--format=esm','--minify','--charset=utf8',
                ], input=source.encode(), check=True, stdout=subprocess.PIPE)
(here/'campus.js').write_bytes(compiled.stdout)
print(filename,len(archive),len(layers),len(data))
