"""Offline checks for the local DeepSeek integration. Use temporary credentials only."""
import asyncio
import json
import os
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import MagicMock, patch

from server.extensions import bridge, builder, provider


def envelope(text, finish="stop"):
    return json.dumps(dict(choices=[dict(message=dict(content=text), finish_reason=finish)])).encode()


class ProviderResponseTests(unittest.IsolatedAsyncioTestCase):
    def assert_failure(self, raw, code, error=provider.ModelError):
        with self.assertRaises(error) as caught:
            provider._parse_response(raw)
        self.assertIs(type(caught.exception), error)
        self.assertEqual(caught.exception.code, code)
        self.assertNotIn("private-marker", str(caught.exception))

    def test_accept_exactly_one_json_object_with_optional_outer_fence(self):
        script = dict(answer="文案中有 } 和 ```", suggestions=[], script=None)
        body = json.dumps(script, ensure_ascii=False)
        for content in (body, f" \n```json\n{body}\n``` \n", f"```\r\n{body}\r\n```"):
            with self.subTest(content=content):
                self.assertEqual(provider._parse_response(envelope(content)), script)

    def test_reject_explanations_other_fences_concatenated_and_nonstandard_json(self):
        for content in ("private-marker {}", "{} extra", "private-marker ```json\n{}\n```",
                        "```json\n{}\n``` extra", "```js\n{}\n```", "```json\n{}\n",
                        "```\n{}\n```\n```\n{}\n```", "{} {}", '{"a":NaN}', '{"a":1e999}',
                        '{"text":"\\ud800"}', "[" * 1500 + "]" * 1500):
            with self.subTest(content=content[:40]):
                self.assert_failure(envelope(content), "output_json", provider.OutputError)

    def test_generated_content_categories(self):
        for content in (None, "", " \r\n", "```json\n  \n```"):
            self.assert_failure(envelope(content), "output_empty", provider.OutputError)
        for content in ("null", '["private-marker"]', '"private-marker"', "1"):
            self.assert_failure(envelope(content), "output_type", provider.OutputError)
        repeated = '{"script":{"private-marker":1,"private-marker":2}}'
        self.assert_failure(envelope(repeated), "output_duplicate", provider.OutputError)
        self.assert_failure(envelope(f"```json\n{repeated}\n```"), "output_duplicate", provider.OutputError)

    def test_provider_envelope_failures_do_not_request_regeneration(self):
        for raw in (b"", b"private-marker", b"\xff\xff", b'{"choices":NaN}'):
            self.assert_failure(raw, "response_json")
        for raw in (b"null", b"[]", b'{"choices":[]}', b'{"choices":[{}]}',
                    b'{"choices":[{"message":{}}]}', envelope({"private-marker": 1})):
            self.assert_failure(raw, "response_schema")
        self.assert_failure(b'{"error":{"message":"private-marker"}}', "response_error")
        self.assert_failure(b'{"choices":[],"choices":["private-marker"]}', "response_duplicate")
        for reason in ("length", "content_filter", "private-marker"):
            self.assert_failure(envelope("", reason), "incomplete")

    def test_observer_selects_only_literal_generated_content_and_known_finish_reason(self):
        content = ' \n```json\n{"answer":\n``` '
        for reason in ("stop", "length", "private-marker", ["private-marker"], None):
            raw = json.dumps(dict(
                provider_metadata="private-marker",
                choices=[dict(message=dict(content=content, reasoning_content="private-marker"),
                              finish_reason=reason),
                         dict(message=dict(content="private-marker"))])).encode()
            trace = {}
            with provider.observe_output(trace.update), self.assertRaises(provider.ModelError):
                provider._parse_response(raw)
            safe = reason if reason in ("stop", "length") else "unknown"
            self.assertEqual(trace, dict(content=content, finish_reason=safe))
        trace = {}
        with provider.observe_output(trace.update):
            self.assert_failure(envelope({"private-marker": 1}), "response_schema")
            self.assert_failure(b'{"error":"private-marker"}', "response_error")
            self.assert_failure(b"private-marker", "response_json")
        self.assertEqual(trace, {"finish_reason": "stop"})

    async def test_observers_are_task_local_nested_and_reset_on_failure(self):
        async def capture(value):
            seen = {}
            with provider.observe_output(seen.update):
                await asyncio.sleep(0)
                provider._parse_response(envelope(value))
            return seen

        outer, nested = {}, {}
        with provider.observe_output(outer.update):
            left, right = await asyncio.gather(capture('{"a":1}'), capture('{"b":2}'))
            with self.assertRaises(provider.OutputError), provider.observe_output(nested.update):
                provider._parse_response(envelope(""))
            provider._parse_response(envelope("{}"))
        provider._parse_response(envelope('{"outside":true}'))
        self.assertEqual(left["content"], '{"a":1}')
        self.assertEqual(right["content"], '{"b":2}')
        self.assertEqual(nested["content"], "")
        self.assertEqual(outer["content"], "{}")
        with provider.observe_output(MagicMock(side_effect=RuntimeError("private-marker"))):
            self.assertEqual(provider._parse_response(envelope("{}")), {})
            self.assert_failure(envelope(""), "output_empty", provider.OutputError)

    async def test_transport_errors_and_byte_limit_are_distinct(self):
        client = provider.Provider("https://example.org/chat", "test-model")
        raw = envelope('{"valid":true}').ljust(provider.MAX_RESPONSE_BYTES)

        async def request(result, status=200):
            async def stream(limit):
                if isinstance(result, Exception):
                    raise result
                for i in range(0, len(result), limit):
                    yield result[i:i+limit]

            with patch.object(provider.aiohttp, "ClientSession") as session, patch.dict(os.environ, WORLD_AGENT_KEY=""):
                post = MagicMock()
                session.return_value.__aenter__.return_value.post = post
                response = post.return_value.__aenter__.return_value
                response.status = status
                response.content.iter_chunked = stream
                return await provider.complete(client, [])

        trace = {}
        with provider.observe_output(trace.update):
            self.assertEqual(await request(raw), {"valid": True})
        self.assertEqual(trace, dict(status=200, response_bytes=len(raw),
                                     finish_reason="stop", content='{"valid":true}'))
        for body, status, code in [(raw + b"x", 200, "response_too_large"),
                                   (asyncio.TimeoutError("private-marker"), 200, "timeout"),
                                   (provider.aiohttp.ClientError("private-marker"), 200, "network"),
                                   (OSError("private-marker"), 200, "network"),
                                   (b"private-marker", 401, "http_401"),
                                   (b"private-marker", 429, "http_429"),
                                   (b"private-marker", 503, "http_error")]:
            trace = {}
            with self.subTest(code=code), provider.observe_output(trace.update), self.assertRaises(provider.ModelError) as caught:
                await request(body, status)
            self.assertIs(type(caught.exception), provider.ModelError)
            self.assertEqual(caught.exception.code, code)
            self.assertNotIn("private-marker", str(caught.exception))
            expected = {"status": status}
            if status == 200:
                expected["response_bytes"] = len(body) if isinstance(body, bytes) else 0
            self.assertEqual(trace, expected)
        trace = {}
        with provider.observe_output(trace.update), self.assertRaises(provider.ModelError):
            await request(b"private-marker", "private-marker")
        self.assertEqual(trace, {})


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
            action = dict(type="npc.spawn", group="幸存者", building="27", floor=1, count=5)
            draft = dict(sdk="2", title="救援", vars={}, rules=[dict(when="room.start", actions=[action])])
            result = dict(answer="请确认发布", suggestions=[], script=draft)
            yield json.dumps(dict(choices=[dict(message=dict(content=json.dumps(result)))])).encode()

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
