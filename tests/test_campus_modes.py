"""Run every campus through the real room sockets, then advance its game clock."""
import random
import time
import unittest

from server import defense as df, escape

if __package__:
    from . import test_rooms
else:
    import test_rooms


class CampusModeTests(unittest.IsolatedAsyncioTestCase):
    # Reuse the in-memory HTTP fixture without inheriting the other test methods.
    asyncSetUp = test_rooms.RoomTests.asyncSetUp
    connect = test_rooms.RoomTests.connect
    rooms = test_rooms.RoomTests.rooms
    read_until = test_rooms.RoomTests.read_until

    async def exercise(self, campus, survival):
        self.addCleanup(random.setstate, random.getstate())
        random.seed(17)
        host, peer = await self.connect(), await self.connect()
        suffix = ['escape'] if survival else []
        await host.send_json(['room_create', '联机测试', 'defense', True, 'classic', campus, *suffix])
        result = await host.receive_json(timeout=2)
        rid = result[1]
        # Classic defense on the first campus retains its shorter legacy packet.
        selection = ['classic', campus, *suffix] if survival or campus != 'zhyz' else []
        self.assertEqual(result, ['room_created', rid, '联机测试', *selection])
        listing = (await self.rooms())[rid]
        self.assertEqual((listing['campus'], listing['escape']), (campus, survival))
        await peer.send_json(['room_join', rid])
        self.assertEqual(await peer.receive_json(timeout=2), ['room_hint', rid, *selection])

        arena = df.FIELDS[campus]
        room = self.hub.rooms[rid]
        for ws, name in ((host, '房主'), (peer, '队友')):
            await ws.send_json(['join', name, 1, rid])
            messages = await self.read_until(ws, 'gas_state')
            cfg, state = next(m[1:3] for m in messages if m[0] == 'df_init')
            self.assertEqual((cfg['campus'], cfg.get('escape', False)), (campus, survival))
            self.assertEqual(cfg['depot'], list(arena.depot))
            self.assertEqual(cfg['roads'][0][-1], list(arena.home))
            self.assertEqual(state['phase'], 'ready')
            for items in (cfg['posts'], cfg['barriers'], state['routes']):
                self.assertEqual(bool(items), not survival)
            await ws.send_json(['move', *(round(v*50) for v in arena.depot), 0, 0])

        players = self.hub._room_players(rid)
        owner = next(p for p in players if p.id == room.owner_id)
        stats = owner.mode_stats
        gun = stats['gun']
        stats['reserve'][gun] = 0
        await host.send_json(['df_resupply'])
        await self.read_until(host, 'df_resupplied')
        self.assertEqual(stats['reserve'][gun], df.RESERVE[gun])
        await host.send_json(['df_start'])
        # A joining teammate also sends a state update in survival.
        for _ in range(3):
            if (await self.read_until(host, 'df_state'))[-1][1]['phase'] == 'countdown':
                break
        self.assertEqual(room.mode_state['phase'], 'countdown')
        async with self.hub.lock:
            mode = self.hub.modes['defense']
            now = time.monotonic()

            async def advance(seconds):
                nonlocal now
                now += seconds
                await mode.tick(self.hub, room, now, seconds)

            await advance(df.COUNTDOWN_SECONDS)
            state = room.mode_state
            self.assertEqual((state['phase'], state['wave']), ('fight', 1))
            self.assertTrue(room.zombies)
            if survival:
                self.assertEqual(state['wait'], 300)
                hit = ['hit', room.zombies[0]['id'], owner.id, 100]
                await escape.health(self.hub, room, players, [hit])
                self.assertEqual(df.status(room)['eliminated'], [owner.id])
                await advance(299.9)
                self.assertEqual((state['phase'], df.status(room)['alive']), ('fight', 1))
                await advance(.1)
                self.assertEqual((owner.hp, df.status(room)['alive']), (100, 2))
            else:
                # Fast-forward to the last group so no live wave waits on a real timer.
                state['left'] = 0
                for mob in room.zombies:
                    await df.hit(self.hub, room, mob, mob['hp'], owner.id)
                await advance(.1)
            self.assertEqual(state['phase'], 'break')
            self.assertFalse(room.zombies)
            await advance(df.BREAK_SECONDS)
            self.assertEqual((state['phase'], state['wave']), ('fight', 2))


def campus_case(campus, survival):
    async def test(self):
        await self.exercise(campus, survival)
    return test


for campus in df.CAMPUSES:
    for variant in ('defense', 'escape'):
        setattr(CampusModeTests, f'test_{campus}_{variant}', campus_case(campus, variant == 'escape'))
