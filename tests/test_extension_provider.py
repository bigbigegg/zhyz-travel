"""Offline checks for the local DeepSeek integration. Use temporary credentials only."""
import json
import os
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import MagicMock, patch

from server.extensions import bridge, builder, provider


class ProviderTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.path = Path(tmp.name) / "test-key"
        self.path.write_text("sk-test-only-1234\n", encoding="utf-8")
        env = patch.dict(os.environ, WORLD_AGENT_KEY_FILE=str(self.path), WORLD_AGENT_REMOTE_ADMIN="",
                         WORLD_AGENT_URL="", WORLD_AGENT_MODEL="", WORLD_AGENT_KEY="")
        env.start()
        self.addCleanup(env.stop)

    def test_direct_local_requests(self):
        request = SimpleNamespace(host="localhost:4173", remote="127.0.0.1", scheme="http",
                                  headers={"Origin": "http://localhost:4173"})
        self.assertTrue(bridge.local_client(request))
        for override in [dict(remote="192.168.1.10"), dict(host="example.org", headers={}),
                         dict(headers={"Origin": "https://example.org"}),
                         dict(headers={"X-Forwarded-For": "127.0.0.1"})]:
            with self.subTest(override=override):
                self.assertFalse(bridge.local_client(SimpleNamespace(**{**vars(request), **override})))
        self.assertIsNone(provider.configured(False))
        self.assertEqual(provider.configured(True).model, "deepseek-flash")
        with patch.dict(os.environ, WORLD_AGENT_REMOTE_ADMIN="1"):
            self.assertEqual(provider.configured(False).model, "deepseek-flash")
            with patch.dict(os.environ, WORLD_AGENT_KEY_FILE=""):
                self.assertIsNone(provider.configured(False))
        self.path.unlink()
        self.assertIsNone(provider.configured(True))

    def test_endpoint_isolation(self):
        with patch.dict(os.environ, WORLD_AGENT_URL="https://example.org/chat"):
            self.assertIsNone(provider.configured(True))
            with patch.dict(os.environ, WORLD_AGENT_MODEL="other"):
                self.assertIsNone(provider.configured(True).key_file)

    async def test_file_never_used_for_other_endpoints(self):
        invalid = provider.Provider("https://example.org/chat", provider.FLASH, self.path)
        with patch.object(provider, "_read_key") as read, self.assertRaises(ValueError):
            await provider.complete(invalid, [])
        read.assert_not_called()

    async def test_flash_contract_and_errors(self):
        async def stream(limit):
            script = builder.exploration("27", 1, 5, 3)
            yield json.dumps(dict(choices=[dict(message=dict(content=json.dumps(script)))])).encode()

        req = dict(text="五名幸存者", building="27", floor=1, model=True)
        response = MagicMock(status=200)
        response.content.iter_chunked = stream
        with patch.object(provider.aiohttp, "ClientSession") as session:
            post = MagicMock()
            session.return_value.__aenter__.return_value.post = post
            post.return_value.__aenter__.return_value = response
            with self.assertRaisesRegex(ValueError, "未启用"):
                await builder.preview(req, None, local_client=False)
            post.assert_not_called()
            plan, _ = await builder.preview(req, None, local_client=True)
            self.assertEqual(plan.count, 5)
            self.assertEqual(post.call_args.args[0], "https://api.deepseek.com/chat/completions")
            options = post.call_args.kwargs
            self.assertFalse(options["allow_redirects"])
            self.assertEqual(options["headers"]["Authorization"], "Bearer sk-test-only-1234")
            payload = options["json"]
            self.assertNotIn("sk-test-only", json.dumps(payload))
            self.assertEqual(payload["thinking"], {"type": "disabled"})
            self.assertEqual(payload["response_format"], {"type": "json_object"})
            self.assertEqual(payload["model"], "deepseek-flash")
            async def duplicate(limit):
                text = '{"script":{"count":5,"count":10}}'
                yield json.dumps(dict(choices=[dict(message=dict(content=text))])).encode()

            response.content.iter_chunked = duplicate
            with self.assertRaisesRegex(ValueError, "响应格式错误"):
                await builder.preview(req, None, local_client=True)
            for code, error in [(401, "鉴权失败"), (402, "余额不足"), (429, "请求频繁"), (302, "不可用")]:
                response.status = code
                with self.assertRaisesRegex(ValueError, error):
                    await builder.preview(req, None, local_client=True)
            self.path.write_text("bad file", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "文件格式"):
                await builder.preview(req, None, local_client=True)
