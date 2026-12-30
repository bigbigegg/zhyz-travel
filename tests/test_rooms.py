"""Exercise the public room list and actual multiplayer socket without loading user data."""

import asyncio
import json
from pathlib import Path
import tempfile
import time
import unittest
from unittest.mock import patch

from aiohttp import ClientSession, CookieJar, WSMsgType, web
from aiohttp.test_utils import TestClient, TestServer

from server import app


class RoomDefaultTests(unittest.TestCase):
    def test_room_limit_defaults_by_environment(self):
        for env, limit in (("test", 10), ("prod", 5)):
            with patch.object(app, "_server_env", return_value=env):
                self.assertEqual(app._new_admin_config()["defenseMaxRooms"], limit)


class RoomTests(unittest.IsolatedAsyncioTestCase):
    system_rooms = {0, 1, app.rescue.ROOM, *range(102, 100 + 2*len(app.defense.CAMPUSES))}

    async def asyncSetUp(self):
        hub = self.hub = object.__new__(app.CampusHub)
        hub.clients = {}
        hub.chat_history = []
        hub.fun_listeners = set()
        hub.teams = {}
        hub.rooms = {}
        hub.admin_config = {"sessions": {}, "username": "test", "salt": "test", "passwordHash": "test"}
        hub.admin_cookie = "admin_test"
        hub.admin_fail = {}
        hub.next_id = 1
        hub.lock = asyncio.Lock()
        hub.modes = {m.id: m for m in (app.FreeMode(), app.JiangshiMode(), app.DefenseMode(), app.DreamMode())}
        hub._load_room_state = lambda: None
        hub._init_rooms()
        server = web.Application()
        server.router.add_get("/", app.index)
        server.router.add_get("/campus/ws", hub.handle_ws)
        server.router.add_get("/api/rooms", hub.api_rooms)
        server.router.add_get("/api/admin/players", hub.api_admin_players)
        server.router.add_post("/api/admin/npc", hub.api_admin_npc)
        server.router.add_post("/api/admin/npc-weights", hub.api_admin_npc_weights)
        server.router.add_get("/api/admin/chat", hub.api_admin_chat)
        server.router.add_post("/api/admin/announce", hub.api_admin_announce)
        server.router.add_post("/api/admin/kick", hub.api_admin_kick)
        server.router.add_get("/api/admin/status", hub.api_admin_status)
        server.router.add_post("/api/admin/login", hub.api_admin_login)
        server.router.add_post("/api/admin/logout", hub.api_admin_logout)
        server.router.add_get("/api/admin/online-history", hub.api_admin_online_history)
        server.router.add_post("/api/admin/defense-max-rooms", hub.api_admin_defense_max_rooms)
        self.client = TestClient(TestServer(server))
        await self.client.start_server()
        self.addAsyncCleanup(self.client.close)

    async def test_public_socket_queries(self):
        ws = await self.connect()
        for tag, topic in enumerate(("rooms", "schedule", "teams", "admin"), 1):
            await ws.send_json(["public_query", tag, topic, 0])
            _, reply, value = (await self.read_until(ws, "public_result"))[-1]
            self.assertEqual(reply, tag)
            if topic == "rooms":
                self.assertEqual({r["id"] for r in value["rooms"]}, set(await self.rooms()))
            elif topic == "schedule":
                self.assertIn("periods", value)
            elif topic == "teams":
                self.assertEqual(value["teams"], [])
            else:
                self.assertIsNone(value)
        await ws.close()

    async def rooms(self):
        async with self.client.get("/api/rooms") as response:
            body = await response.json()
            self.assertTrue(body["defenseRoomsEnabled"])
            self.assertFalse(body["roomsEnabled"])
            return {r["id"]: r for r in body["rooms"]}

    async def read_until(self, ws, event):
        replies = []
        while True:
            packet = await ws.receive(timeout=2)
            if packet.type == WSMsgType.BINARY:
                continue
            self.assertEqual(packet.type, WSMsgType.TEXT)
            replies.append(json.loads(packet.data))
            if replies[-1][0] == event:
                return replies

    async def connect(self, *, same_browser=False):
        if same_browser:
            ws = await self.client.ws_connect("/campus/ws")
        else:
            client = ClientSession(cookie_jar=CookieJar(unsafe=True))
            self.addAsyncCleanup(client.close)
            ws = await client.ws_connect(self.client.make_url("/campus/ws"))
            self.addAsyncCleanup(ws.close)
        await self.read_until(ws, "self")
        return ws

    async def create(self, ws, name="", *, public=None):
        command = ["room_create", name, "defense"]
        if public is not None:
            command.append(public)
        await ws.send_json(command)
        _, rid, title = await ws.receive_json(timeout=2)
        self.assertTrue(title)
        self.assertTrue(100000 <= rid <= 999999)
        return rid

    async def join(self, ws, rid):
        await ws.send_json(["join", "测试", 1, rid])
        replies = await self.read_until(ws, "gas_state")
        events = [reply[0] for reply in replies]
        self.assertLess(events.index("df_init"), events.index("list"))
        self.assertNotIn("ext_init", events)
        info = replies[events.index("room_info")]
        self.assertEqual(info[1:5], [rid, "defense", "校园防线 2126", 6])
        self.assertEqual(info[6:], replies[events.index("room_members")][2:4])
        return replies[events.index("df_init")][2]

    async def test_native_rtt_and_heartbeat(self):
        ws = await self.client.ws_connect("/campus/ws", autoping=False)
        await self.read_until(ws, "self")
        await ws.send_json(["ping", 123.4, "ws"])
        frame = await ws.receive(timeout=1)
        self.assertEqual(frame.type, WSMsgType.PING)
        await ws.pong(b"")
        await ws.ping(b"other")
        reply = await ws.receive(timeout=1)
        self.assertEqual((reply.type, reply.data), (WSMsgType.PONG, b"other"))
        await asyncio.sleep(.025)
        await ws.pong(frame.data)
        kind, token, rtt = await ws.receive_json(timeout=1)
        self.assertEqual((kind, token), ("pong", 123.4))
        self.assertGreaterEqual(rtt, 20)
        await ws.close()

    async def test_two_campuses_in_parallel(self):
        host, other, guest = await self.connect(), await self.connect(), await self.connect()
        for theme, campus in (("classic", "other"), ("dusk", "zh2z")):
            await host.send_json(["room_create", "广场", "defense", True, theme, campus])
            self.assertEqual(await host.receive_json(), ["room_error", "invalid_campus"])
        await host.send_json(["room_create", "广场", "defense", True, "classic", "zh2z"])
        _, second, title, theme, campus = await host.receive_json()
        self.assertEqual((title, theme, campus), ("广场", "classic", "zh2z"))
        first = await self.create(other)
        rooms = await self.rooms()
        self.assertEqual([rooms[k]["campus"] for k in (first, second)], ["zhyz", "zh2z"])
        await self.join(host, second)
        await self.join(other, first)
        await guest.send_json(["room_join", second])
        self.assertEqual(await guest.receive_json(), ["room_hint", second, "classic", "zh2z"])
        await guest.send_json(["join", "队友", 1, second])
        cfg = (await self.read_until(guest, "df_init"))[-1][1]
        self.assertEqual(cfg["roads"][0][-1], [15.5, .08, -5.5])
        self.assertEqual(cfg["campus"], "zh2z")
        self.assertEqual(self.hub.rooms[first].mode_state["campus"], "zhyz")

    async def test_theme_fixed_at_creation(self):
        host, guest = await self.connect(), await self.connect()
        await host.send_json(["room_create", "夜战", "defense", True, "invalid"])
        self.assertEqual(await host.receive_json(), ["room_error", "invalid_theme"])
        await host.send_json(["room_create", "夜战", "defense", True, "dusk"])
        kind, rid, title, theme = await host.receive_json()
        self.assertEqual((kind, title, theme), ("room_created", "夜战", "dusk"))
        await self.join(host, rid)
        await guest.send_json(["room_join", rid])
        self.assertEqual(await guest.receive_json(), ["room_hint", rid, "dusk"])
        await self.join(guest, rid)
        await host.send_json(["room_visibility", False])
        await self.read_until(host, "room_members")
        self.assertEqual((await self.rooms())[rid]["theme"], "dusk")

    async def test_appearance_reaches_teammates(self):
        actor, peer = await self.connect(), await self.connect()
        rid = await self.create(actor, public=True)
        await actor.send_json(["join", "换装", 5, rid, "polo"])
        await self.read_until(actor, "gas_state")
        await peer.send_json(["room_join", rid])
        await self.read_until(peer, "room_hint")
        await peer.send_json(["join", "队友", 1, rid])

        async def expect(color, uniform):
            entries = (await self.read_until(peer, "list"))[-1][1]
            entry = next(row for row in entries if row[1] == "换装")
            self.assertEqual((entry[2], *entry[5:]), (color, "player", "empty", uniform))

        await expect(5, "polo")
        for args, expected in (
            ([5, "track"], (5, "track")),
            ([2, "track"], (2, "track")),
            ([2, "zh2z"], (2, "zh2z")),
            ([7, "zh2z"], (7, "zh2z")),
            ([7, "zhongshan"], (7, "zhongshan")),
            ([0, "zhongshan"], (0, "zhongshan")),
            *(([4, kit], (4, kit)) for kit in ("coast", "arch", "lake", "palm", "loop")),
            ([2, ""], (2, "")),
            ([8], (0, "polo")),
            ([9], (0, "track")),
            ([7], (7, "")),
            ([99, ["bad"]], (0, "")),
            ([True, "polo"], (0, "polo")),
        ):
            await actor.send_json(["look", "换装", *args])
            await expect(*expected)

    async def test_defense_only(self):
        self.assertEqual(set(await self.rooms()), self.system_rooms)
        ws = await self.connect()
        for command, reply in (
            (["join", "测试", 1, 2], ["error", "bad_room"]),
            (["room_create", "自由房间"], ["room_error", "disabled"]),
            (["room_create", "a<>", "defense"], ["room_error", "invalid_name"]),
            (["room_create", "测试", "defense", True, "classic", "zhyz", "ai"], ["room_error", "invalid_mode"]),
            (["room_join", 183731], ["room_error", "not_found"]),
        ):
            await ws.send_json(command)
            self.assertEqual(await ws.receive_json(timeout=2), reply)
        rid = await self.create(ws, "南门小队")
        room = (await self.rooms())[rid]
        self.assertEqual((room["name"], room["online"], room["loading"]), ("南门小队", 0, 1))
        self.assertFalse(self.hub.rooms[rid].mode_state)
        await self.join(ws, rid)
        self.assertEqual((await self.rooms())[rid]["loading"], 0)

    async def test_loading_reserves_seats(self):
        sockets = [await self.connect() for _ in range(7)]
        rid = await self.create(sockets[0])
        self.assertEqual((await self.rooms())[rid]["visibility"], "public")
        for ws in sockets[1:6]:
            await ws.send_json(["room_join", rid])
            self.assertEqual(await ws.receive_json(timeout=2), ["room_hint", rid])
        self.assertEqual((await self.rooms())[rid]["loading"], 6)
        await sockets[6].send_json(["room_join", rid])
        self.assertEqual(await sockets[6].receive_json(timeout=2), ["room_error", "full"])
        await sockets[6].send_json(["join", "测试", 1, rid])
        self.assertEqual(await sockets[6].receive_json(timeout=2), ["error", "full"])
        await self.join(sockets[0], rid)
        self.hub._expire_defense_rooms_locked(time.monotonic() + app.DEFENSE_SEAT_S + 1)
        await self.join(sockets[6], rid)
        self.assertEqual((await self.rooms())[rid]["online"], 2)

    async def test_independent_worlds_resume_and_expire(self):
        first, second, friend = await self.connect(), await self.connect(), await self.connect()
        a, b = await self.create(first, public=True), await self.create(second)
        self.assertNotEqual(a, b)
        await self.join(first, a)
        await self.join(second, b)
        await first.send_json(["df_start"])
        state = (await self.read_until(first, "df_state"))[-1][1]
        self.assertEqual((state["phase"], state["wait"], state["wave"]), ("countdown", 10, 0))
        await first.send_json(["df_start"])
        await self.read_until(first, "df_state")
        room = self.hub.rooms[a]
        async with self.hub.lock:
            await self.hub.modes["defense"].tick(self.hub, room, time.monotonic(), 0.1)
        self.assertTrue(room.zombies)
        self.assertFalse(self.hub.rooms[b].zombies)
        self.assertEqual(self.hub.rooms[b].mode_state["phase"], "ready")
        # Other room gets neither a defense event nor a foreign roster.
        await second.send_json(["ping", 42])
        self.assertEqual(await second.receive_json(timeout=2), ["pong", 42])
        self.assertEqual((await self.join(friend, a))["wave"], 1)
        for ws in (first, friend):
            await ws.send_json(["leave"])
            await ws.send_json(["ping", 42])
            await self.read_until(ws, "pong")
        self.assertIsNotNone(room.empty_since)
        self.assertEqual((await self.join(first, a))["phase"], "fight")
        self.assertIsNone(room.empty_since)
        await first.send_json(["leave"])
        await first.send_json(["ping", 42])
        await self.read_until(first, "pong")
        self.hub._expire_defense_rooms_locked(time.monotonic() + app.ROOM_IDLE_DESTROY_S + 1)
        self.assertEqual(set(await self.rooms()), self.system_rooms | {b})

    async def test_join_during_countdown_and_skip(self):
        host, guest = await self.connect(), await self.connect()
        rid = await self.create(host, public=True)
        await self.join(host, rid)
        await host.send_json(["df_start"])
        await self.read_until(host, "df_state")
        room = self.hub.rooms[rid]
        async with self.hub.lock:
            await self.hub.modes["defense"].tick(self.hub, room, time.monotonic(), 3.5)
        state = (await self.read_until(host, "df_state"))[-1][1]
        self.assertEqual((state["phase"], state["wait"], state["wave"]), ("countdown", 7, 0))
        joined = await self.join(guest, rid)
        self.assertEqual(joined, dict(state, towers=[]))
        self.assertFalse(room.zombies)
        await guest.send_json(["df_start"])
        for ws in (host, guest):
            fight = (await self.read_until(ws, "df_state"))[-1][1]
            self.assertEqual((fight["phase"], fight["wait"], fight["wave"]), ("fight", 0, 1))
            self.assertEqual(fight["routes"], state["routes"])
        self.assertGreater(room.mode_state["scale"], 1)

    async def test_team_can_move_and_remove_tower(self):
        host, guest = await self.connect(), await self.connect()
        rid = await self.create(host, public=True)
        state = await self.join(host, rid)
        await self.join(guest, rid)
        pos, moved = [-106.4, 0.08, -183.6], [-108.7, 2.18, -206.1]
        await host.send_json(["df_build", pos, 0, 0])
        await self.read_until(host, "df_state")
        await self.read_until(guest, "df_state")
        await guest.send_json(["df_relocate", 0, 1, pos, moved])
        self.assertEqual((await self.read_until(guest, "df_relocated"))[-1], ["df_relocated", 0])
        for ws in (host, guest):
            update = (await self.read_until(ws, "df_state"))[-1][1]
            self.assertEqual(update["towers"], [[0, 0, 1, moved]])
        await asyncio.sleep(0.18)  # Per-player construction cooldown.
        await host.send_json(["df_remove", 0, 1, pos])
        self.assertEqual((await self.read_until(host, "df_error"))[-1][0], "df_error")
        await guest.send_json(["df_remove", 0, 1, moved])
        self.assertEqual((await self.read_until(guest, "df_removed"))[-1], ["df_removed", 0])
        for ws in (host, guest):
            update = (await self.read_until(ws, "df_state"))[-1][1]
            self.assertEqual(update["towers"], [])
            self.assertEqual(update["cash"], state["cash"])

    async def test_default_supply_and_personal_loadouts(self):
        host, guest = await self.connect(), await self.connect()
        rid = await self.create(host, public=True)
        state = await self.join(host, rid)
        self.assertFalse(state["unlimited"])
        self.assertEqual((state["income"], state["cash"]), (40, 150))
        await host.send_json(["df_buy", 3, 9])
        self.assertIn("基地", (await self.read_until(host, "df_error"))[-1][1])
        joined = await self.join(guest, rid)
        self.assertFalse(joined["unlimited"])
        room = self.hub.rooms[rid]
        room.mode_state["income"] += 200
        for ws in (host, guest):
            await ws.send_json(["move", *(round(v * 50) for v in app.defense.ROAD[-1]), 0, 0])
        await host.send_json(["df_buy", 3, 9])
        self.assertEqual((await self.read_until(host, "df_loadout"))[-1],
                         ["df_loadout", [5, None, None, 9, 3, 4], [5, 7, 9], 95])
        await guest.send_json(["df_buy", 1, 12])
        self.assertEqual((await self.read_until(guest, "df_loadout"))[-1],
                         ["df_loadout", [5, 12, None, 7, 3, 4], [5, 7, 12], 230])
        self.assertEqual(room.mode_state["cash"], state["cash"])

    async def test_private_gate_reservation_and_refresh(self):
        async with self.client.get("/") as response:
            self.assertTrue(any(cookie["httponly"] for cookie in response.cookies.values()))
        host, guest = await self.connect(same_browser=True), await self.connect()
        await host.send_json(["room_create", "", "defense", "false"])
        self.assertEqual(await host.receive_json(), ["room_error", "invalid_visibility"])
        rid = await self.create(host, public=False)
        listing = (await self.rooms())[rid]
        self.assertEqual(listing["visibility"], "private")
        self.assertTrue(listing["isOwner"])
        await guest.send_json(["room_list"])
        lobby = (await guest.receive_json())[1]
        self.assertFalse(next(r for r in lobby if r["id"] == rid)["isOwner"])
        await self.join(host, rid)
        room = self.hub.rooms[rid]
        old_id = room.owner_id
        await guest.send_json(["room_join", rid])
        self.assertEqual(await guest.receive_json(), ["room_error", "private"])
        await guest.send_json(["join", "测试", 1, rid])
        self.assertEqual(await guest.receive_json(), ["error", "private"])
        await host.send_json(["room_visibility", True])
        self.assertEqual((await self.read_until(host, "room_members"))[-1][2:4], ["public", old_id])
        await guest.send_json(["room_join", rid])
        self.assertEqual(await guest.receive_json(), ["room_hint", rid])
        await host.send_json(["room_visibility", False])
        self.assertEqual((await self.read_until(host, "room_members"))[-1][2], "private")
        self.assertFalse(room.reservations)
        await guest.send_json(["join", "测试", 1, rid])
        self.assertEqual(await guest.receive_json(), ["error", "private"])
        await host.close()
        host = await self.connect(same_browser=True)
        await host.send_json(["room_join", rid])
        self.assertEqual(await host.receive_json(), ["room_hint", rid])
        await self.join(host, rid)
        self.assertNotEqual(old_id, room.owner_id)
        self.assertEqual(room.owner_id, self.hub._room_players(rid)[0].id)
        await host.send_json(["room_visibility", True])
        self.assertEqual((await self.read_until(host, "room_members"))[-1][2], "public")

    async def test_host_permissions_kick_and_room_isolation(self):
        host, guest, outsider = [await self.connect() for _ in range(3)]
        rid = await self.create(host, public=True)
        other = await self.create(outsider, public=True)
        await self.join(host, rid)
        await self.join(outsider, other)
        await self.join(guest, rid)
        members = (await self.read_until(host, "room_members"))[-1]
        owner, peer = (item[0] for item in members[4])
        self.assertEqual(members[1:4], [rid, "public", owner])
        for command in (["room_kick", owner], ["room_visibility", False]):
            await guest.send_json(command)
            self.assertEqual(await guest.receive_json(), ["room_error", "not_owner"])
        for target in (owner, True, self.hub.rooms[other].owner_id):
            await host.send_json(["room_kick", target])
            self.assertEqual(await host.receive_json(), ["room_error", "invalid_target"])
        await host.send_json(["room_visibility", 1])
        self.assertEqual(await host.receive_json(), ["room_error", "invalid_visibility"])
        await host.send_json(["room_visibility", False])
        for ws in (host, guest):
            update = (await self.read_until(ws, "room_members"))[-1]
            self.assertEqual((update[2], len(update[4])), ("private", 2))
        await host.send_json(["room_visibility", True])
        await self.read_until(host, "room_members")
        await host.send_json(["room_kick", peer])
        self.assertEqual((await self.read_until(guest, "room_kicked"))[-1], ["room_kicked", rid])
        self.assertEqual((await self.read_until(host, "room_members"))[-1][4], [[owner, "测试"]])
        await guest.send_json(["join", "测试", 1, rid])
        self.assertEqual(await guest.receive_json(), ["error", "kicked"])
        await host.send_json(["df_start"])
        await self.read_until(host, "df_state")
        for ws in (guest, outsider):
            await ws.send_json(["ping", 9])
            self.assertEqual(await ws.receive_json(), ["pong", 9])
        await self.join(guest, other)
        self.assertEqual(len(self.hub._room_players(other)), 2)

    async def test_reconnect_and_owner_handoff(self):
        host = await self.connect(same_browser=True)
        guest = await self.connect()
        rid = await self.create(host, public=True)
        await self.join(host, rid)
        await self.join(guest, rid)
        room = self.hub.rooms[rid]
        owner = room.owner_id
        await host.close()
        update = (await self.read_until(guest, "room_members"))[-1]
        self.assertIsNone(update[3])
        host = await self.connect(same_browser=True)
        await self.join(host, rid)
        self.assertIsNotNone(room.owner_id)
        self.assertNotEqual(room.owner_id, owner)
        await self.read_until(guest, "room_members")
        await host.close()
        await self.read_until(guest, "room_members")
        # Advance just the handoff timer, while keeping the room running.
        room.owner_deadline = time.monotonic() - 1
        loop = asyncio.create_task(self.hub.mode_loop())
        try:
            update = (await self.read_until(guest, "room_members"))[-1]
        finally:
            loop.cancel()
            await asyncio.gather(loop, return_exceptions=True)
        self.assertEqual(update[3], update[4][0][0])
        self.assertFalse((await self.rooms())[rid]["isOwner"])
        await guest.send_json(["room_visibility", False])
        await self.read_until(guest, "room_members")
        host = await self.connect(same_browser=True)
        await host.send_json(["join", "测试", 1, rid])
        self.assertEqual(await host.receive_json(), ["error", "private"])

    async def test_owner_loading_and_full_room_refresh(self):
        host = await self.connect(same_browser=True)
        rid = await self.create(host, public=True)
        room = self.hub.rooms[rid]
        guests = [await self.connect() for _ in range(6)]
        await self.join(guests[0], rid)
        await host.close()
        # Let the server consume the close before checking the reclaimed slot.
        for _ in range(50):
            if room.owner_id is None:
                break
            await asyncio.sleep(.01)
        self.assertIsNone(room.owner_id)
        for guest in guests[1:5]:
            await self.join(guest, rid)
        await guests[5].send_json(["room_join", rid])
        self.assertEqual(await guests[5].receive_json(), ["room_error", "full"])
        host = await self.connect(same_browser=True)
        await host.send_json(["room_join", rid])
        self.assertEqual(await host.receive_json(), ["room_hint", rid])
        self.assertGreater(room.owner_deadline - time.monotonic(), app.DEFENSE_OWNER_GRACE_S)
        await self.join(host, rid)
        self.assertIsNone(room.owner_deadline)
        self.assertEqual(len(self.hub._room_players(rid)), 6)
        await host.send_json(["room_visibility", False])
        self.assertEqual((await self.read_until(host, "room_members"))[-1][2], "private")

    async def test_restart_warns_defense_outside_chat(self):
        defense, free = await self.connect(), await self.connect()
        await self.join(defense, await self.create(defense))
        await free.send_json(["join", "漫游", 1, 0])
        await self.read_until(free, "gas_state")
        with patch.object(self.hub, "_record_chat"):
            task = asyncio.create_task(self.hub.announce_restart(grace_ms=10, announce_lead_ms=100))
            messages = await self.read_until(defense, "restart")
            others = await self.read_until(free, "restart")
            await asyncio.gather(defense.close(), free.close())
            await task
        self.assertFalse(any(event[0] == "system_say" for event in messages))
        lead = [event[1] for event in messages if event[0] == "df_restart"]
        self.assertEqual(len(lead), 1)
        self.assertTrue(0 < lead[0] <= 101)
        self.assertTrue(any(event[0] == "system_say" for event in others))
        self.assertFalse(any(event[0] == "df_restart" for event in others))

    async def test_online_history_player_counts_across_rooms(self):
        url = "/api/admin/online-history"
        async with self.client.get(url) as response:
            self.assertEqual(response.status, 401)
        for rid in [0, 1]:
            ws = await self.connect()
            await ws.send_json(["join", "同学", 1, rid])
            payload = (await self.read_until(ws, "room_info"))[-1]
            if rid:
                self.assertEqual(payload[3], "僵尸模式")
        for name in ["东", "西"]:
            ws = await self.connect()
            await self.join(ws, await self.create(ws, name))
        await self.connect()  # An open lobby socket is not a player.
        self.assertEqual(self.hub._online_counts(), (1, 1, 2))
        history = app.online_history
        with tempfile.TemporaryDirectory() as tmp, patch.object(history, "FILE", Path(tmp) / "stats.sqlite3"), \
                patch.object(self.hub, "_admin_session", return_value={"username": "test"}):
            now = int(time.time())
            t = (now // 7200 - 2) * 7200
            history.record(now - history.RETENTION - 10, (9, 9, 9))
            history.record(t, (3, 1, 0))
            history.record(t + 30, (0, 2, 7))
            history.record(t + 60, (1, 0, 1))
            history.record(now, (1, 1, 2))
            expired = now - history.RETENTION - 10
            self.assertEqual(history.query(expired, expired + 10)["points"], [])
            async with self.client.get(url + "?range=30d") as response:
                self.assertEqual(response.status, 200)
                body = await response.json()
                self.assertEqual(body["points"][0], [t + 30, 0, 2, 7])
                self.assertEqual(body["points"][-1][1:], [1, 1, 2])
            async with self.client.get(f"{url}?range=custom&start={t}&end={t+40}") as response:
                self.assertEqual(len((await response.json())["points"]), 2)
            for query in ("?range=custom&start=0&end=1", "?range=bad", "?range=custom"):
                async with self.client.get(url+query) as response:
                    self.assertEqual(response.status, 400)

    async def test_campus_npc_configuration(self):
        base = "/api/admin/npc"
        self.assertEqual((await self.client.post(base, json={"count": 2})).status, 401)
        hub = self.hub
        hub.admin_config["npcCount"] = 2
        hub._restore_campus_npcs()
        self.assertEqual(len(hub.npcs), 2)
        self.assertEqual(len(hub.rooms[102].npcs), 8)
        self.assertTrue(all(not r.npcs for r in hub.rooms.values() if r.mode_id != "free"))
        a, b = await self.connect(), await self.connect()
        for ws, rid in ((a, 0), (b, 102)):
            await ws.send_json(["join", "同学", 1, rid])
            listing = (await self.read_until(ws, "list"))[-1][1]
            self.assertEqual(len(listing), 1+len(hub.rooms[rid].npcs))
        with tempfile.TemporaryDirectory() as tmp, patch.object(app, "ADMIN_FILE", Path(tmp) / "admin.json"), \
                patch.object(hub, "_admin_session", return_value={"username": "test"}):
            for bad in ({"campus": "wrong", "count": 0}, {"campus": None, "count": 5},
                        {"campus": "zhyz", "count": True}, {"count": 201}, {"count": -1}):
                self.assertEqual((await self.client.post(base, json=bad)).status, 400)
            weights = {k: int(k=="jumper") for k in app.NPC_DEFAULT_WEIGHTS}
            result = await self.client.post(base+"-weights", json={"campus":"zh2z", "weights":weights})
            self.assertEqual(result.status, 200)
            result = await self.client.post(base, json={"campus":"zh2z", "count":10})
            self.assertEqual(result.status, 200)
            new_list = (await self.read_until(b, "list"))[-1][1]
            self.assertEqual(len(new_list), 11)
            self.assertEqual(hub.rooms[102].npcs[-1]["personality"], "jumper")
            self.assertEqual((await self.rooms())[102]["online"], 1)
            self.assertEqual(hub._online_counts(), (2,0,0))
            # A legacy request with no campus still addresses the original school.
            self.assertEqual((await self.client.post(base, json={"count": 3})).status, 200)
            self.assertEqual(len((await self.read_until(a, "list"))[-1][1]), 4)
            hub.admin_config = hub._load_admin_config()
            for r in hub.rooms.values():
                r.npcs.clear()
            hub._restore_campus_npcs()
            self.assertEqual(len(hub.npcs), 3)
            self.assertEqual(len(hub.rooms[102].npcs), 10)
            self.assertTrue(all(n["personality"]=="jumper" for n in hub.rooms[102].npcs))
            self.assertEqual(len(hub.rooms[104].npcs), 8)
            status = await (await self.client.get("/api/admin/status")).json()
            self.assertEqual(set(status["campusNpcs"]), set(app.defense.CAMPUSES))
            self.assertEqual(status["campusNpcs"]["zh2z"]["weights"], weights)
            self.assertEqual((await self.client.post(base, json={"campus":"zh2z","count":0})).status, 200)
            self.assertFalse(hub.rooms[102].npcs)
            self.assertEqual(len(hub.npcs), 3)

    async def test_admin_chat_and_room_actions(self):
        base = "/api/admin/"
        for name in ("players", "chat"):
            self.assertEqual((await self.client.get(base + name)).status, 401)
        for name in ("kick", "announce"):
            self.assertEqual((await self.client.post(base + name, json={})).status, 401)
        a, b = await self.connect(), await self.connect()
        for ws, rid in ((a, 0), (b, 102)):
            await ws.send_json(["join", "班级" + str(rid), 1, rid])
            await self.read_until(ws, "room_info")
        with tempfile.TemporaryDirectory() as tmp, patch.object(app, "CHAT_HISTORY_FILE", Path(tmp) / "chat.jsonl"), \
                patch.object(self.hub, "_admin_session", return_value={"username": "test"}):
            self.hub.admin_config["mustChangePassword"] = True
            self.assertEqual((await self.client.get(base+"players")).status, 403)
            self.hub.admin_config["mustChangePassword"] = False
            data = await (await self.client.get(base+"players")).json()
            self.assertEqual({r["id"] for r in data["rooms"]}, self.system_rooms)
            players = {p["roomId"]: p for p in data["players"]}
            self.assertEqual(set(players), {0, 102})
            self.assertEqual(players[102]["campus"], "zh2z")
            self.assertEqual(players[0]["mode"], "free")
            for audience, status in (({}, 400), ({"campus": ""}, 400), ({"all": True, "roomId": 0}, 400),
                                     ({"roomId": 999999}, 409), ({"campus": "zh2z", "roomId": 0}, 409),
                                     ({"roomId": 1}, 409), ({"roomId": False}, 400)):
                result = await self.client.post(base+"announce", json={"text": "取消", "audience": audience})
                self.assertEqual(result.status, status)
            for audience, ws, title in [({"roomId": 0}, a, "一中"), ({"campus": "zh2z", "mode": "free"}, b, "二中")]:
                result = await self.client.post(base+"announce", json={"text": title, "audience": audience})
                self.assertEqual((await result.json())["delivered"], 1)
                self.assertEqual((await self.read_until(ws, "system_say"))[-1], ["system_say", title])
            self.hub._record_chat("say", "同学", "你好", room=self.hub.rooms[102])
            self.assertEqual(len(self.hub._load_chat_history()), 3)
            for query, expected in (("roomId=0", ["一中"]), ("campus=zh2z&kind=announce", ["二中"]),
                                    ("mode=free&limit=1", ["你好"]), ("campus=zhyz&roomId=102", [])):
                response = await self.client.get(base+"chat?"+query)
                self.assertEqual([m["text"] for m in (await response.json())["messages"]], expected)
            target = {key: players[102][key] for key in ("id", "name", "roomId")}
            for change in ({"roomId": 0}, {"name": "其他人"}):
                result = await self.client.post(base+"kick", json={**target, **change})
                self.assertEqual(result.status, 409)
            self.assertTrue((await (await self.client.post(base+"kick", json=target)).json())["ok"])

    async def test_admin_campus_history_and_legacy_coop(self):
        for rid in (0, 103, app.rescue.ROOM):
            ws = await self.connect()
            await ws.send_json(["join", "测试", 1, rid])
            await self.read_until(ws, "room_info")
        for escape in (True, False):
            ws = await self.connect()
            rid = await self.create(ws)
            await self.join(ws, rid)
            self.hub.rooms[rid].escape = escape
        counts = self.hub._online_by_campus()
        self.assertEqual(counts[""], [1, 1, 1, 1, 1])
        self.assertEqual(counts["zh2z"], [0, 1, 0, 0, 0])
        history = app.online_history
        url = "/api/admin/online-history?range=1h&campus="
        with tempfile.TemporaryDirectory() as tmp, patch.object(history, "FILE", Path(tmp) / "stats.sqlite3"), \
                patch.object(self.hub, "_admin_session", return_value={"username": "test"}):
            now = int(time.time())
            history.record(now - 120, (3, 2, 6))
            history.record(now - 60, (1, 1, 3), counts)
            points = (await (await self.client.get(url)).json())["points"]
            self.assertEqual(points[0][1:], [3, 2, None, None, 0, 6])
            self.assertEqual(points[1][1:], [1, 1, 1, 1, 1, 0])
            self.assertEqual(points[-1][1:], points[1][1:])
            points = (await (await self.client.get(url+"zh2z")).json())["points"]
            self.assertEqual(len(points), 2)
            self.assertEqual(points[0][1:], [0, 1, 0, 0, 0, 0])
            self.assertEqual((await self.client.get(url+"invalid")).status, 400)
            response = await self.client.get("/api/admin/players")
            self.assertEqual({p["mode"] for p in (await response.json())["players"]}, set(history.MODES))

    async def test_admin_room_cap_persists_without_evicting(self):
        endpoint = "/api/admin/defense-max-rooms"
        async with self.client.get("/api/admin/status") as response:
            self.assertEqual((await response.json())["defenseMaxRooms"], 5)
        async with self.client.post(endpoint, json={"defenseMaxRooms": 3}) as response:
            self.assertEqual(response.status, 401)
        clients = [await self.connect() for _ in range(6)]
        ids = [await self.create(ws) for ws in clients[:5]]
        await self.join(clients[0], ids[0])
        await clients[5].send_json(["room_create", "", "defense"])
        self.assertEqual(await clients[5].receive_json(), ["room_error", "limit"])
        with tempfile.TemporaryDirectory() as d, patch.object(app, "ADMIN_FILE", Path(d) / "admin.json"):
            # Isolate authentication, keep real validation, persistence and routes.
            with patch.object(self.hub, "_admin_session", return_value={"username": "test"}):
                for bad in (0, 65, "7", 1.5, True, None):
                    async with self.client.post(endpoint, json={"defenseMaxRooms": bad}) as response:
                        self.assertEqual(response.status, 400)
                for limit in (1, 6):
                    async with self.client.post(endpoint, json={"defenseMaxRooms": limit}) as response:
                        self.assertEqual(await response.json(), {"ok": True, "defenseMaxRooms": limit})
                    self.assertEqual(self.hub._load_admin_config()["defenseMaxRooms"], limit)
                    async with self.client.get("/api/rooms") as response:
                        self.assertEqual((await response.json())["defenseMaxRooms"], limit)
                    self.assertEqual(len(self.hub._room_players(ids[0])), 1)
                    self.assertTrue(all(rid in self.hub.rooms for rid in ids))
                await self.create(clients[5])
