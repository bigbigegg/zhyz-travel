"""Exercise room preview, repair, release and rollback with only local synthetic replies."""
import asyncio
import json
import unittest
from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock, patch

from server.extensions import bridge, runtime


A = dict(label="甲", point=[8, 1, 0], npc=None, terrain=None)
B = dict(label="乙", point=[15, 0, 20], npc=None, terrain=None)
LAMP = dict(type="object.create", id="摆件1", name="莲花灯", origin="target", kind="model", height=3,
            parts=[dict(shape="sphere", at=[0, 1, 0], size=[2, 1, 2], color="#ffcc44")])
KITE = dict(LAMP, id="摆件2", name="星光风筝",
            parts=[dict(shape="diamond", at=[0, 1, 0], size=[2, 3, .5], color="#44ccff")])
DECK = dict(type="terrain.create", id="石台", shape="bridge", material="stone",
            origin="target", direction="forward", length=15, width=4, rise=0)


def reply(*actions):
    script = dict(sdk="2", title="灯会", vars={}, rules=[dict(when="room.start", actions=list(actions))])
    return dict(answer="请确认草稿。", suggestions=[], script=script,
                show=[a["id"] for a in actions if a["type"] == "object.create"])


def positions(snapshot):
    return {a["name"]: [a[k] for k in "xyz"] for a in snapshot["props"]}


class PropPlacementTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.pos = (0, 0, 0)
        self.rt = runtime.RoomRuntime()
        ws = Mock(closed=False)
        self.player = SimpleNamespace(id=1, joined=True, room_id=1, local_client=False, ws=ws, hp=100,
                                      guest="owner", admin_session_key=None, yaw=0, position=lambda: self.pos)
        self.room = SimpleNamespace(id=1, mode_id="dream", runtime=self.rt, mode_state={}, zombies=[],
                                    extension_npcs=[], owner_id=1, owner_guest="owner")
        self.hub = SimpleNamespace(lock=asyncio.Lock(), clients={ws: self.player}, rooms={1: self.room},
                                   _ai_access=lambda k: True, _room_players=lambda room: [self.player],
                                   _send_text=AsyncMock())
        for obj, key, value in [(bridge.provider, "configured", object()), (bridge.speech, "configured", False),
                                (bridge, "archive", None)]:
            mock = patch.object(obj, key, return_value=value)
            mock.start()
            self.addCleanup(mock.stop)

    async def preview(self, text, hit, *responses, event="ext_preview"):
        request = dict(text=text)
        if hit:
            request.update(target=hit)
        with patch.object(bridge.provider, "complete", side_effect=responses) as model:
            await bridge.prepare(self.hub, self.player, self.room, self.rt.revision, request, True,
                                 epoch=self.rt.editor_epoch)
        message = json.loads(self.hub._send_text.await_args.args[1])
        self.assertEqual(message[0], event, message)
        self.assertEqual(model.await_count, len(responses))
        return message

    async def commit(self, cmd="ext_publish"):
        self.rt.next_change = 0
        token = self.rt.draft[1] if cmd == "ext_publish" else None
        await bridge.command(self.hub, self.player, [cmd, self.rt.instance, self.rt.revision, token])
        self.assertIsNotNone(self.rt.change)
        await bridge.tick(self.hub, self.room)
        await asyncio.gather(*self.hub.extension_tasks)
        return self.rt.snapshot()

    async def test_real_wand_point_and_walking_pig_can_coexist_with_second_creation(self):
        self.pos = (-109.86, 2.184, -217.05)
        right = dict(A, point=[-111.84, 2.18, -211.62])
        left = dict(B, point=[-104.88, 2.18, -214.24])
        pig_action = dict(LAMP, id="小猪", name="粉红小猪", height=1, motion="walk", parts="pig")
        draft = await self.preview("在这里生成一只粉红小猪，让它走来走去。", right, reply(pig_action))
        pig = draft[5]["rules"][0]["actions"][0]
        self.assertEqual((pig["origin"], pig["motion"]), ("target", "walk"))
        first = (await self.commit())["props"][0]
        self.assertEqual([first["walk"]["x"], first["y"], first["walk"]["z"]], right["point"])
        draft = await self.preview("在这个位置再生成一盏两米高的金色莲花灯，保留会散步的小猪和原来的路线。",
                                   left, reply(dict(pig, parts="keep"), dict(LAMP, height=2)))
        self.assertEqual(draft[4]["keptOrigins"], [[pig["id"], "target"]])
        self.assertEqual(draft[4]["changedProps"], [LAMP["id"]])
        second = await self.commit()
        self.assertEqual(positions(second)["莲花灯"], left["point"])
        self.assertEqual(len(second["props"]), 2)
        walking = next(p["walk"] for p in second["props"] if p["id"] == pig["id"])
        self.assertEqual((walking["x"], walking["z"]), (first["walk"]["x"], first["walk"]["z"]))

    async def test_new_point_repair_cannot_overwrite_previous_id(self):
        await self.preview("在这里生成一盏莲花灯", A, reply(LAMP))
        first = await self.commit()
        reuse = reply(dict(KITE, id=LAMP["id"]))
        with self.assertLogs("campus") as log:
            await self.preview("在这里生成一只星光风筝", B, reuse, reply(dict(LAMP, parts="keep"), KITE))
        event = json.loads(log.records[-1].getMessage().removeprefix("dream_debug "))
        self.assertEqual(event["bindings"], dict(new=1, kept=1, moved=0))
        for secret in ("星光风筝", "摆件1", str(B["point"])):
            self.assertNotIn(secret, json.dumps(event, ensure_ascii=False))
        self.assertEqual(positions(await self.commit()), {"莲花灯": A["point"], "星光风筝": B["point"]})
        self.assertEqual((await self.commit("ext_rollback"))["props"], first["props"])

    async def test_second_failure_keeps_prior_draft_and_does_not_hide_old_piece(self):
        await self.preview("做一盏莲花灯", A, reply(LAMP))
        saved = self.rt.draft
        await self.preview("在此再加一只星光风筝", B, reply(KITE),
                           reply(LAMP, KITE, dict(type="object.remove", id=LAMP["id"])), event="ext_error")
        self.assertIs(self.rt.draft, saved)
        await self.preview("在此再加一只星光风筝", B, reply(LAMP, KITE))
        self.assertEqual(positions(await self.commit()), {"莲花灯": A["point"], "星光风筝": B["point"]})

    async def test_hit_on_existing_bridge_moves_only_selected_prop_and_preserves_terrain(self):
        await self.preview("做一盏莲花灯和石台", A, reply(DECK, LAMP))
        first = await self.commit()
        hit = dict(A, terrain="石台", point=[14, 1, 0])
        await self.preview("在这里再做一只星光风筝", hit, reply(DECK, LAMP, KITE))
        before = await self.commit()
        self.assertEqual(positions(before), {"莲花灯": A["point"], "星光风筝": hit["point"]})
        draft = await self.preview("把莲花灯移到这里", B, reply(DECK, LAMP, KITE))
        self.assertFalse(draft[4]["preserve"])
        after = await self.commit()
        self.assertEqual(positions(after), {"莲花灯": B["point"], "星光风筝": hit["point"]})
        self.assertEqual(after["terrain"], first["terrain"])
        self.assertEqual((await self.commit("ext_rollback"))["props"], before["props"])

    async def test_replacement_rebinds_but_selected_surface_edit_preserves_origin(self):
        await self.preview("做一盏莲花灯", A, reply(LAMP))
        await self.commit()
        replacement = dict(KITE, id=LAMP["id"])
        await self.preview("在这里用星光风筝替换莲花灯", B, reply(replacement))
        self.assertEqual(positions(await self.commit()), {"星光风筝": B["point"]})
        hit = dict(B, object=LAMP["id"], point=[15, 1, 20])
        draft = await self.preview("把它改成五米高", hit, reply(dict(replacement, height=5)))
        self.assertTrue(draft[4]["preserve"])
        self.assertEqual(positions(await self.commit()), {"星光风筝": B["point"]})

    async def test_ambiguous_move_asks_before_touching_either_creation(self):
        await self.preview("做一盏莲花灯和一只星光风筝", A, reply(LAMP, dict(KITE, offset=[6, 0, 0])))
        saved = await self.commit()
        question = await self.preview("把它移到这里", B, reply(LAMP, KITE), event="ext_reply")
        self.assertIs(question[5], True)
        self.assertIsNone(self.rt.draft)
        self.assertEqual(self.rt.snapshot()["props"], saved["props"])

    async def test_wrong_origin_offset_and_dropped_terrain_need_repair(self):
        await self.preview("做一盏莲花灯和石台", A, reply(DECK, LAMP))
        old = await self.commit()
        await self.preview("在此再生成一只星光风筝", B, reply(DECK, LAMP, dict(KITE, origin="here")),
                           reply(DECK, LAMP, dict(KITE, offset=[30, 0, 0])), event="ext_error")
        await self.preview("在此再生成一只星光风筝", B, reply(LAMP, KITE), reply(DECK, LAMP, KITE))
        after = await self.commit()
        self.assertEqual(after["terrain"], old["terrain"])
        self.assertEqual(positions(after), {"莲花灯": A["point"], "星光风筝": B["point"]})

    async def test_here_binds_request_pose_for_new_piece_and_same_id_move(self):
        lamp = dict(LAMP, origin="here")
        await self.preview("我面前放一盏莲花灯", None, reply(lamp))
        self.pos = (20, 1, 10)
        self.assertEqual(positions(await self.commit()), {"莲花灯": [0, 0, 8]})
        await self.preview("把莲花灯移到我面前", None, reply(lamp))
        self.pos = (25, 2, 10)
        self.assertEqual(positions(await self.commit()), {"莲花灯": [20, 1, 18]})
