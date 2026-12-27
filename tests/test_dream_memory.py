"""Private author context is independent of gameplay and server archives."""
from types import SimpleNamespace
import unittest

from server import app
from server.extensions import logic, memory, runtime


def plan(n):
    return logic.compile_script(dict(sdk="2", title="起点", vars={}, rules=[
        dict(when="room.start",actions=[dict(type="finish",text=f"到达第{n}站")])]))


class MemoryTests(unittest.TestCase):
    def test_hundred_changes_relevance_budget_and_clarification(self):
        history = [dict(role="user",content="替远行的朋友做一场告别仪式"),
                   dict(role="assistant",content="在哪？", suggestions=["山顶","海边"])]
        book = memory.Journal().record(1,"第二个",None,plan(1),history)
        self.assertIn("告别仪式",book.origin.request)
        self.assertIn("第二个",book.origin.request)
        for i in range(2,151):
            text = "保留灯塔，给海鸟留一条归途" if i == 35 else f"更改结局{i}"
            book = book.record(i,text,plan(i-1),plan(i))
        self.assertEqual(len(book.edits),128)
        self.assertEqual(book.edits[0].turn,23)
        selected = book.recall("为什么要保留灯塔？","柔和色彩")
        self.assertEqual(selected["origin"]["turn"],1)
        self.assertEqual([e["turn"] for e in selected["edits"]],[35,148,149,150])
        self.assertLessEqual(len(book.recall("更改结局","")["edits"]),6)
        self.assertIs(book.record(151,"没有改变",plan(150),plan(150)),book)

    def test_erase_across_versions_reconnect_and_transfer(self):
        rt = runtime.RoomRuntime()
        rt.brief = "天空之城"
        for i in (1,2):
            old = rt.active.plan if rt.active else None
            new = plan(i)
            rt.draft_journal = rt.journal().record(i,"星空"+str(i),old,new)
            rt.draft = (1,"token",new,None,{})
            rt.activate(new,[])
            rt.tick()
        rt.replay([])
        rt.tick()
        self.assertEqual(len(rt.journal().edits),1)
        self.assertNotIn("星空",str(rt.snapshot()))
        rt.clear_editor()
        room = SimpleNamespace(owner_id=None,owner_guest="a",owner_deadline=None,runtime=rt)
        member = SimpleNamespace(guest="a",id=5,name="原房主")
        app.CampusHub._update_owner(room,[member])
        self.assertEqual(rt.brief,"天空之城")
        self.assertEqual(len(rt.journal().edits),1)
        room.owner_id, room.owner_deadline = None, 0.
        app.CampusHub._update_owner(room,[SimpleNamespace(guest="b",id=6,name="新房主")])
        self.assertEqual(rt.brief,"")
        self.assertIsNone(rt.journal().origin)
        rt.rollback([])
        self.assertIsNone(rt.journal().origin)
        self.assertTrue(rt.active)

    def test_private_excerpt_limits(self):
        for invalid in (False, {}, "x"*481,"邮箱 abc@example.com","\x00"):
            with self.assertRaises(ValueError):
                memory.brief(invalid)
        self.assertEqual(memory.brief("  风格\n偏好  "),"风格\n偏好")
        book = memory.Journal().record(1,"联系方式 abc@example.com，"+"灯"*800,None,plan(1))
        self.assertNotIn("example.com",book.origin.request)
        self.assertLessEqual(len(book.origin.request),memory.MAX_REQUEST)
