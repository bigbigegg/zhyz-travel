"""Synthetic diagnostic events only, with no network or filesystem dependencies."""
import json
import unittest

from server.extensions.redact import clean

MASK = "[REDACTED]"


class RedactTests(unittest.TestCase):
    def test_nested_copy(self):
        sample = {
            "events": [{"Authorization": "Bearer pretend", "X-API-Key": "fake",
                        "set-cookie": ["fake", "invented"], "refreshToken": {"value": "fake"},
                        "session_id": 42, "client_secret": "fabricated", "signingKey": False},
                       ({"密码": "合成密码", "居民身份证号码": "保密", "联系邮箱": "联系我"}, None)],
            "房主手机号": 123, "avatarUrl": "imaginary", "attempt": 2, "ok": False,
        }
        safe = clean(sample)
        self.assertEqual(set(safe["events"][0].values()), {MASK})
        self.assertEqual(set(safe["events"][1][0].values()), {MASK})
        self.assertEqual((safe["房主手机号"], safe["avatarUrl"]), (MASK, MASK))
        self.assertEqual((safe["attempt"], safe["ok"], safe["events"][1][1]), (2, False, None))
        self.assertEqual(sample["events"][0]["session_id"], 42)
        self.assertIsInstance(safe["events"][1], tuple)
        json.dumps(safe)

    def test_free_text(self):
        for value in (
            "sk-synthetic4x4", "github_pat_synthetic", "AKIASYNTHETICTEST000",
            "Bearer abc.xyz+123==", "Basic RmFrZTpGYWtl", "eyJabc0.fake.abc",
            "https://example.invalid/fake?sig=dummy", "www.example.invalid/path",
            "ws://example.invalid:1010/test", "synthetic+lab@example.invalid",
            "13812345678", "+86 138 0012 3456", "010-12345678", "+1 (555) 123-4567",
            "11010119990101001X", "110101990101001", "-----BEGIN PRIVATE KEY-----",
        ):
            with self.subTest(value=value):
                self.assertEqual(clean(value), MASK)
        self.assertEqual(clean(13812345678), MASK)
        self.assertEqual(clean(110101199901010011), MASK)
        self.assertEqual(clean({"fake@example.invalid": 1}), {MASK: 1})

    def test_chinese_prose_and_headers(self):
        safe = clean("我的密码是合成密码，验证码：000000，电话 138-0012-3456，邮箱 a@example.invalid。"
                     "参考 https://example.invalid/test?token=pretend，继续生成任务")
        self.assertEqual(safe, f"我的密码是{MASK}，验证码：{MASK}，电话 {MASK}，邮箱 {MASK}。"
                               f"参考 {MASK}，继续生成任务")
        for line in ("api key is pretend", "Cookie: sid=pretend; another=pretend",
                     "授权令牌=pretend", "Authorization: Test pretend", "密码：'pretend'"):
            self.assertNotIn("pretend", clean(line))
        self.assertEqual(json.loads(clean('{"note":"密钥是合成","n":1}')), {"note":"密钥是"+MASK, "n":1})

    def test_repeated_and_invalid_members_remain_debuggable(self):
        text = ('结果\n```json\n{ "token":"one", "token" : "two", "身份证号":123,\n'
                '"bad": [,], "credentials":{"arr":["abc}","123"]}, "n":2,}\n```')
        self.assertEqual(clean(text),
                         '结果\n```json\n{ "token":"[REDACTED]", "token" : "[REDACTED]", '
                         '"身份证号":"[REDACTED]",\n"bad": [,], "credentials":"[REDACTED]", "n":2,}\n```')
        self.assertEqual(clean('{"password": "unfinished'), '{"password": "[REDACTED]')
        self.assertEqual(clean("{'token': 'foo', 'n': 5,}"), "{'token': '[REDACTED]', 'n': 5,}")

    def test_encoded_payloads(self):
        inner = '{"token":"pretend","token":"other","ok":true,}'
        safe_inner = '{"token":"[REDACTED]","token":"[REDACTED]","ok":true,}'
        outer = json.dumps({"model": inner, "model2": json.dumps(inner)})
        safe = json.loads(clean(outer))
        self.assertEqual(safe["model"], safe_inner)
        self.assertEqual(json.loads(safe["model2"]), safe_inner)
        for text in (r'{"\u0061pi_key":"pretend"}', r'{\"password\":\"pretend\"}',
                     r'{"note":"https:\/\/example.invalid\/pretend"}',
                     r'{"note":"\u0073k-pretend"}', r'{"token":"abc\"pretend"}'):
            self.assertNotIn("pretend", clean(text))

    def test_json_numbers_and_chinese_quotes(self):
        text = r'{"raw":[13812345678,"a\" 13812345678",110101199901010011],"x":1}'
        self.assertEqual(json.loads(clean(text)), {"raw": [MASK, 'a" ' + MASK, MASK], "x": 1})
        self.assertEqual(clean('“密钥”：“合成，数据”，下一项'), '“密钥”：“[REDACTED]”，下一项')
        self.assertEqual(clean("//example.invalid/test?q=demo"), MASK)
        self.assertNotIn("pretend", clean(r'token=\"pretend\"'))
        clean(r'{"note":"\uD800 \u0073k-pretend"}').encode("utf-8")

    def test_preserves_useful_diagnostic_values(self):
        for sample in ('{"answer":"basic npc behavior", "task-test-demo":5, }',
                       r'{"input":"\u4f60\u597d\n\"NPC\"","task":"explore"}',
                       {"buildings": ["27", "29"], "elapsedMs": 16000, "tokens": 2300,
                        "serverTime": 1700000000000, "value": -1.23, "active": True},
                       "让厚德楼①和图书馆一起起飞", "password" + " " * 8000 + "?",
                       "a" * 24000, "eyJ" * 16000):
            self.assertEqual(clean(sample), sample)
