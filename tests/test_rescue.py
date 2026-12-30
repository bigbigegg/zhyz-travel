import time
import unittest
from types import SimpleNamespace
from server import rescue as r
if __package__:
    from . import test_rooms
else:
    import test_rooms


class RescueSockets(unittest.IsolatedAsyncioTestCase):
    asyncSetUp = test_rooms.RoomTests.asyncSetUp
    connect = test_rooms.RoomTests.connect
    read_until = test_rooms.RoomTests.read_until

    async def test_room(self):
        crew = []
        room = self.hub.rooms[r.ROOM]
        for i in range(6):
            ws = await self.connect()
            await ws.send_json(["join", f"队员{i}", 1, r.ROOM])
            await self.read_until(ws, "incident")
            crew.append(ws)
        other = await self.connect()
        await other.send_json(["join", "候补", 1, r.ROOM])
        self.assertEqual((await self.read_until(other, "error"))[-1][1], "full")
        await crew[0].send_json(["rescue", "start"])
        await crew[0].send_json(["move", 1700, 14, 9950, 0, 0])
        await crew[0].send_json(["rescue", "truck"])
        await crew[0].send_json(["room_list"])
        await self.read_until(crew[0], "room_list")
        await self.hub.modes["rescue"].tick(self.hub, room, time.monotonic(), .1)
        packet = (await self.read_until(crew[1], "rescue"))[-1][1]
        self.assertTrue(packet["driver"])
        self.assertEqual(len(packet["team"]), 6)
        for ws in crew:
            await ws.send_json(["leave"])
            await ws.send_json(["room_list"])
            await self.read_until(ws, "room_list")
            self.assertEqual(room.mode_state["driver"], 0)
        self.assertEqual(room.mode_state["phase"], "ready")



class Incident(unittest.TestCase):
    def setUp(self):
        self.s = r.fresh()
        self.p = SimpleNamespace(id=12, position=lambda: self.pos)
        self.pos = [34, .29, 199]
        r.reset_player(self.p)
        self.now = 10.
        self.act("start")

    def act(self, *args):
        r.command(self.s, [self.p], self.p, args, self.now)

    def tick(self):
        self.now += .1
        r.advance(self.s, [self.p], self.now, .1)

    def test_free_stream_and_cannon(self):
        self.act("spray",-2,34,1,188)
        self.tick()
        self.assertLess(self.p.mode_stats["water"],100)
        self.assertEqual(r.packet(self.s,[self.p])[1]["team"][12][5],[34,1,188])
        self.act("spray",-1)
        self.act("truck")
        water = self.p.mode_stats["water"]
        self.act("spray",-2,35,1.4,159)
        self.tick()
        self.assertEqual(self.s["fires"][0],83)
        self.assertEqual(self.p.mode_stats["water"],water)
        self.act("exit")
        self.tick()
        self.assertEqual(self.s["fires"][0],83)

    def test_fog_covers_adjacent_fires_but_has_shorter_reach(self):
        self.pos=[35,.29,173]
        self.act("spray",-2,35,1.4,159,4)
        self.tick()
        self.assertEqual(self.s["fires"][0],90)
        self.pos=[35,.29,166]
        self.s["fires"][3]=60
        self.act("spray",-2,35,1.4,159,4)
        self.tick()
        self.assertLess(self.s["fires"][0],90)
        self.assertLess(self.s["fires"][3],60)
        self.assertEqual(self.s["fires"][1],90)

    def test_truck_inertia_and_steering(self):
        self.act("truck")
        for step in range(20):
            self.act("drive",1,1,False)
            self.tick()
            if step==0:
                self.assertLess(self.s["speed"],.25)
        self.assertGreater(self.s["speed"],3)
        self.assertLess(self.s["truck_x"],34)
        self.assertGreater(self.s["heading"],0)
        self.act("drive",0,0,False)
        self.tick()
        self.assertGreater(self.s["speed"],3)
        for _ in range(8):
            self.act("drive",0,0,True)
            self.tick()
        self.assertEqual(self.s["speed"],0)
        self.assertEqual(self.s["wheel"],0)
        self.act("drive",-1,0,False)
        self.tick()
        self.assertLess(self.s["speed"],0)
        self.act("exit")
        self.assertEqual(self.s["speed"],0)

    def test_boundary_and_input_timeout(self):
        self.act("truck")
        for _ in range(80):
            self.act("drive",1)
            self.tick()
        self.assertGreaterEqual(self.s["truck"],169.16)
        self.assertEqual(self.s["speed"],0)
        self.act("drive",-1)
        for _ in range(26):
            self.tick()
        self.assertEqual(self.s["speed"],0)

    def test_complete(self):
        self.act("truck")
        for _ in range(52):
            self.act("drive", 1)
            self.tick()
        self.assertTrue(self.s["arrived"])
        self.assertEqual(self.s["driver"],12)
        self.act("exit")
        self.pos = [40, .29, 171]
        for i in range(3):
            for _ in range(32):
                self.act("spray",-2,r.FIRES[i][0],1.4,r.FIRES[i][1])
                self.tick()
            self.assertEqual(self.s["fires"][i], 0)
        self.assertAlmostEqual(self.p.mode_stats["water"], 80.8)
        # The longer approach allows adjacent fuel to ignite before arrival.
        for j in range(3,len(r.FIRES)):
            if self.s["fires"][j]:
                for _ in range(15):
                    self.act("spray",-2,r.FIRES[j][0],1.4,r.FIRES[j][1])
                    self.tick()
        self.pos = [34, .29, self.s["truck"]]
        self.act("refill")
        self.assertEqual(self.p.mode_stats["water"], 100)
        for i, (x, z) in enumerate(r.SEATS):
            self.pos = [x, .29, z+2]
            if i < 2:
                self.act("carry", i)
                self.assertFalse(self.s["victims"][i])
                self.act("gate", i)
            self.act("carry", i)
            self.assertEqual(self.s["victims"][i], 12)
            self.pos = [41, .29, 174]
            self.act("deliver")
            self.tick()
        self.assertEqual(self.s["grade"], "S")
        self.now += 4
        self.act("start")
        self.assertEqual(self.s["victims"], [0]*3)

    def test_spread_depends_on_intensity_and_water(self):
        self.s["fires"] = [100,0,0,0,0,0,0]
        self.s["wet"][3] = self.now+30
        r.spread(self.s,self.now+25)
        self.assertEqual(self.s["fires"][3],0)
        self.assertGreater(self.s["fires"][5],0)
        self.assertEqual(self.s["fires"][6],0)
        self.s["fires"] = [10,0,0,0,0,0,0]
        r.spread(self.s,self.now+50)
        self.assertEqual(self.s["fires"][3],0)

    def test_free_jet_passes_above_fire(self):
        self.pos=[35,.29,167]
        self.act("spray",-2,35,1.4,149)
        self.tick()
        self.assertEqual(self.s["fires"][0],90)
        self.act("spray",-2,35,1.4,159)
        self.tick()
        self.assertLess(self.s["fires"][0],90)

    def test_no_snap_to_nearby_fire(self):
        self.pos=[35,.29,167]
        self.act("spray",0)
        self.tick()
        self.assertEqual(self.s["fires"][0],90)
        self.act("spray",-2,36.5,1.4,159)
        self.tick()
        self.assertEqual(self.s["fires"][0],90)

    def test_distance_fire_and_timeout(self):
        self.act("spray",-2,45,1.4,159)
        self.tick()
        self.assertEqual(self.s["fires"][1], 90)
        self.now += 21
        self.tick()
        self.assertGreater(self.s["fires"][3], 0)
        self.pos = [35, .29, 159]
        for _ in range(58):
            self.tick()
        self.assertEqual(self.p.mode_stats["recall"], 1)
        self.now += 300
        self.tick()
        self.assertEqual(self.s["phase"], "lost")
