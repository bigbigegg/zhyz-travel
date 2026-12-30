"""Static navigation and wave routing contracts for the defense map."""

import gzip
import hashlib
import json
import math
from pathlib import Path
import re
import tempfile
import unittest

from server import app, defense as df
from server.defense_routes import ROADS, active_routes


class RouteTests(unittest.TestCase):
    def test_public_game_asset_config(self):
        with tempfile.TemporaryDirectory() as root:
            path = Path(root) / "assets.json"
            self.assertEqual(app.load_asset_urls(path), {})
            entries = {"/maps/demo.bin": "https://example.org/models/demo.bin"}
            path.write_text(json.dumps(entries))
            self.assertEqual(app.load_asset_urls(path), entries)
            for invalid in ("http://example.org/file", "https://example.org/file?token=x"):
                path.write_text(json.dumps({"/maps/demo.bin": invalid}))
                with self.assertRaises(ValueError):
                    app.load_asset_urls(path)

    def test_campus_reviews(self):
        for key, meta in df.CAMPUSES.items():
            self.assertTrue(8 <= meta["score"] <= 10, key)
            self.assertTrue(meta["review"].strip(), key)
            self.assertTrue((app.SITE_DIR / meta["preview"].lstrip("/")).is_file(), key)

    def test_defense_pack_is_optional_and_sizes_match_published_files(self):
        site = app.SITE_DIR
        entry = (site / "index.html").read_text(encoding="utf-8")
        self.assertNotRegex(entry, r'(?:src=|url\()["\']/?defense')
        self.assertNotIn("loadGuns", (site / "action-audio.js").read_text(encoding="utf-8"))
        bundle = app.defense_bundle()
        files = list(site.glob("defense*.js"))
        self.assertEqual(len(files), len(app.DEFENSE_MODULES))
        for path in files:
            self.assertEqual(bundle.count(path.read_bytes()), 1, path.name)
        assets = app.game_assets()
        second = (site / "maps" / "zh2z.js").read_bytes()
        self.assertEqual(assets["maps"]["zh2z"], {"bytes": len(second), "digest": hashlib.sha256(second).hexdigest()[:16]})
        self.assertNotIn(second, bundle)
        self.assertEqual(assets["digest"], hashlib.sha256(bundle).hexdigest()[:16])
        audio = site / "audio"
        sysu = (site / "maps/sysu.js").read_bytes()
        radio = audio / "zhuhai-0188a8ae73077bd6.m4a"
        self.assertNotIn(sysu, bundle)
        self.assertEqual(assets["maps"]["sysu"], {
            "bytes": len(sysu) + 10967756 + radio.stat().st_size,
            "modelBytes": 10967756, "digest": hashlib.sha256(sysu).hexdigest()[:16],
        })
        extra = [site / "defense-portraits.webp", *(site / f for f in {m["preview"].lstrip("/") for m in df.CAMPUSES.values()}),
                 *audio.glob("survival-*.m4a"),
                 *audio.glob("turrets-*.wav"), *audio.glob("defense-*.wav"),
                 audio / "dispatch-74cd2bb43a350f51.m4a", audio / "riftwind-51a2ea01ec582911.m4a"]
        self.assertEqual(assets["extra"], len(bundle) + sum(p.stat().st_size for p in extra))
        shared = [site / "index.html", site / "maps/awakening-blue-v3.webp", site / "mob-marker.svg",
                  *site.glob("large/*.glb"), *audio.glob("action-*.wav"), *audio.glob("jianyue-*.m4a")]
        # Dream scripts are lazy-loaded by their own lobby, outside both downloads.
        dream = set(site.glob("dream-*.js"))
        lobby = (site / "mode-lobby.js").read_text(encoding="utf-8")
        self.assertTrue(dream)
        self.assertEqual(dream, {site / (name + ".js") for name in re.findall(r'"(dream-[a-z]+)"', lobby)})
        self.assertNotRegex(entry, r'src=["\x27]/?dream-')
        shared.extend(p for p in site.glob("*.js") if not p.name.startswith("defense") and p not in dream)
        shared.remove(site / "rescue-art.js")
        self.assertEqual(assets["rescue"], (site / "rescue-art.js").stat().st_size)
        self.assertEqual(assets["base"], sum(p.stat().st_size for p in shared))

    def test_zhyz_model_matches_preallocated_buffer_and_snapshot(self):
        entry = (app.SITE_DIR / "index.html").read_text(encoding="utf-8")
        name, decoded = re.search(r'data-model="/local-assets/(campus-[0-9a-f]+\.glb)" data-bytes="([0-9]+)"', entry).groups()
        model = app.SITE_DIR / "large" / name
        self.assertEqual(model.stat().st_size, app.game_assets()["models"]["campus"])
        digest = hashlib.sha256()
        with gzip.open(model, "rb") as f:
            while chunk := f.read(1024 * 1024):
                digest.update(chunk)
            self.assertEqual(f.tell(), int(decoded))
        self.assertEqual(digest.hexdigest(), "fffea98764ad63f8b68f1e5270525ed65a61f56f92fcf68517fa3dfd8ed9e90a")
        self.assertEqual(name, f"campus-{digest.hexdigest()[:16]}.glb")

    def test_radio_covers_wave_plans_and_countdown(self):
        site = Path(__file__).resolve().parents[1] / "site"
        script = (site / "defense-brief.js").read_text(encoding="utf-8")
        cues = json.loads(re.search(r"const regions\s*=\s*(\{.*?\});", script, re.S)[1])
        filename = re.search(r"/audio/(dispatch-([0-9a-f]{16})\.m4a)", script)
        audio = (site / "audio" / filename[1]).read_bytes()
        self.assertEqual(hashlib.sha256(audio).hexdigest()[:16], filename[2])

        plans = {"".join(map(str, active_routes(wave))) for wave in range(1, 102)}
        digits = {f"count{n}" for n in range(1, 11)}
        self.assertEqual(set(cues), plans | {"p"+key for key in plans} | digits | {"brief", "plaza"})
        for campus, stem, prefix in (("university", "zhuhai", "u"), ("east", "east", "e"),
                                     ("zju", "zju", "zju"), ("scut", "scut", "scut"), ("gzhu", "gzhu", "gzhu")):
            with self.subTest(campus=campus):
                table = json.loads(re.search(r"const "+campus+r"Cues\s*=\s*(\{.*?\});", script, re.S)[1])
                filename = re.search(r"/audio/("+stem+r"-([0-9a-f]{16})\.m4a)", script)
                audio = (site / "audio" / filename[1]).read_bytes()
                self.assertEqual(hashlib.sha256(audio).hexdigest()[:16], filename[2])
                self.assertEqual(set(table), {prefix + key for key in plans} | {campus})
                end = 0
                for key, (offset, duration) in sorted(table.items(), key=lambda item: item[1][0]):
                    self.assertGreaterEqual(offset, end, key)
                    self.assertGreater(duration, 0, key)
                    if key != campus:
                        self.assertLess(duration, 4.55, key)
                    end = offset + duration
        end = 0
        for key, (offset, duration) in sorted(cues.items(), key=lambda item: item[1][0]):
            self.assertGreaterEqual(offset, end, key)
            self.assertGreater(duration, 0, key)
            if key not in ("brief", "plaza"):
                # Leave headroom before the next second or the ten-second countdown.
                self.assertLess(duration, 0.85 if key in digits else 4.55, key)
            end = offset + duration

    def test_nav_clearance(self):
        self.assertIsNotNone(app._NAV_GRID)
        self.assertEqual(len(ROADS), 6)
        for lane, road in enumerate(ROADS):
            self.assertEqual(road[0], ROADS[lane % 3][0])
            self.assertEqual(road[-3:], ROADS[0][-3:])
            # The baked nav grid is outdoors only, ending at the foot of the arch steps.
            radius = 0.45 if lane < 3 else 0.8
            for a, b in zip(road, road[1:-2]):
                steps = math.ceil(math.dist(a, b) * 10)
                self.assertGreater(steps, 0)
                for j in range(steps + 1):
                    x, _, z = (round(u + (v - u) * j / steps, 2) for u, v in zip(a, b))
                    for dx, dz in ((0, 0), (radius, 0), (-radius, 0), (0, radius), (0, -radius)):
                        self.assertTrue(app._nav_walkable(x + dx, z + dz), (lane, x + dx, z + dz))

    def test_wave_preview_matches_spawn(self):
        self.assertEqual(active_routes(0), (0, 1, 2))
        self.assertEqual(active_routes(1), (0, 1, 2))
        self.assertEqual(df.WAVES, (165, 24, 30, 36, 44))
        previous = set()
        for wave in range(1, 32):
            count = df.wave_size(wave)
            seen = set()
            for i in range(count):
                boss = not wave % 5 and i == count - 1
                if boss or i < 3:
                    gate = 0
                elif i >= count // 2 and i % 3 == 0:
                    gate = 1
                else:
                    gate = 2 if i % 2 else 0
                kind, lane = df.wave_entry(wave, i, i)
                self.assertEqual(kind == "brood", boss)
                if i in df.rift_schedule(wave):
                    self.assertIn(lane, active_routes(wave))
                    continue
                self.assertEqual(lane % 3, gate)
                if wave == 1 and i < 3:
                    self.assertEqual(lane, 0)
                if boss:
                    self.assertEqual(lane, active_routes(wave)[0])
                seen.add(lane)
            self.assertEqual(seen, set(active_routes(wave)))
            self.assertNotEqual(seen, previous)
            previous = seen
