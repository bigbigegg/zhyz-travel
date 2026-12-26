"""Offline Token Plan tests. Temporary configuration and in-memory WAVs only."""
import asyncio
import io
import json
import os
from pathlib import Path
import ssl
import struct
import tempfile
import unittest
from unittest.mock import patch
import wave

import aiohttp

from server.extensions import speech


def wav_bytes(rate=24000):
    output = io.BytesIO()
    with wave.open(output, "wb") as writer:
        writer.setparams((1, 2, rate, 0, "NONE", "not compressed"))
        writer.writeframes(b"\x02\x00" * 320)
    return output.getvalue()


class Response:
    def __init__(self, data, status=200):
        self.data, self.status = data, status
        self.content_length = None
        self.content = self

    async def iter_chunked(self, size):
        for i in range(0, len(self.data), size):
            yield self.data[i:i+size]

    async def __aenter__(self):
        return self

    async def __aexit__(self, *_):
        pass


class BrokenResponse(Response):
    async def iter_chunked(self, size):
        yield self.data
        raise self.failure


class SpeechTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        self.key = root / "ai-project" / "bailianyuyin-sk"
        self.key.parent.mkdir()
        self.key.write_text("TEST_LABEL=offline-test-token", encoding="utf-8")
        for change in (patch.object(Path, "home", return_value=root),
                       patch.dict(os.environ, WORLD_VOICE_KEY_FILE="", WORLD_AGENT_REMOTE_ADMIN="")):
            change.start()
            self.addCleanup(change.stop)
        self.addCleanup(speech._pool.cache_clear)

    async def test_local_discovery_and_two_remote_gates_also_on_cache_hits(self):
        self.assertTrue(speech.configured(True))
        with patch.object(speech, "_generate", return_value=b"cached") as generate:
            self.assertEqual(await speech.audio("child", "你好", local_client=True), b"cached")
            for path, enabled in [("", ""), ("", "1"), (str(self.key), "0")]:
                with patch.dict(os.environ, WORLD_VOICE_KEY_FILE=path, WORLD_AGENT_REMOTE_ADMIN=enabled):
                    self.assertFalse(speech.configured(False))
                    with self.assertRaises(ValueError):
                        await speech.audio("child", "你好", local_client=False)
            with patch.dict(os.environ, WORLD_VOICE_KEY_FILE=str(self.key), WORLD_AGENT_REMOTE_ADMIN="1"):
                self.assertTrue(speech.configured(False))
                self.assertEqual(await speech.audio("child", "你好", local_client=False), b"cached")
            generate.assert_awaited_once()
        self.key.unlink()
        self.assertFalse(speech.configured(True))

    async def test_fixed_endpoint_roles_https_download_and_repaired_stream_header(self):
        data = bytearray(wav_bytes())
        struct.pack_into("<I", data, 4, 0x7fffffff)
        struct.pack_into("<I", data, 40, 0x7fffff9a)
        host = next(iter(speech.HOSTS))
        result = {"output": {"audio": {"url": f"http://{host}/clip.wav?test=a%2Bb"}}}
        styles = set()
        with patch.object(speech.aiohttp, "ClientSession") as session:
            client = session.return_value
            client.__aenter__.return_value = client
            client.post.return_value = Response(json.dumps(result).encode())
            client.get.return_value = Response(data)
            for voice in ("male", "female", "child", "elder", "young"):
                audio = await speech.audio(voice, "好"*80, local_client=True)
                self.assertEqual(audio, wav_bytes())
                args, post = client.post.call_args
                self.assertEqual(args, (speech.ENDPOINT,))
                self.assertTrue(speech.ENDPOINT.startswith("https://token-plan.cn-beijing.maas.aliyuncs.com/"))
                self.assertFalse(post["allow_redirects"])
                self.assertIn("Authorization", post["headers"])
                self.assertNotIn("Authorization", session.call_args.kwargs["headers"])
                self.assertEqual(post["json"]["model"], "qwen-audio-3.0-tts-plus")
                inputs = post["json"]["input"]
                styles.add(inputs["instructions"])
                expected = "longanlingxin" if voice in ("female", "child") else "longanlufeng"
                self.assertEqual((inputs["voice"], inputs["sample_rate"], inputs["format"]), (expected, 24000, "wav"))
                args, download = client.get.call_args
                self.assertEqual((args[0].scheme, args[0].raw_authority), ("https", host))
                self.assertEqual(args[0].raw_query_string, "test=a%2Bb")
                self.assertEqual(download, {"allow_redirects": False})
        self.assertEqual(len(styles), 5)

    async def test_untrusted_text_voice_and_downloads(self):
        with patch.object(speech, "_generate") as synth:
            for voice, text in [([], "好"), ("other", "好"), ("male", 1)] + [
                    ("young", t) for t in ("", "  ", "好"*81, "<speak>好", "{分数}", "一\n二", "https://example.org")]:
                with self.assertRaises(ValueError):
                    await speech.audio(voice, text, local_client=True)
            synth.assert_not_awaited()
        host = next(iter(speech.HOSTS))
        for value in (None, "https://127.0.0.1/file", f"https://{host}.example.org/x",
                      f"https://guest@{host}/x", f"ftp://{host}/x", f"https://{host}:9000/x",
                      f"https://{host}/x#fragment", f"https://{host}/x\n"):
            with self.assertRaises(ValueError):
                speech._location(value)

    async def test_response_bounds_and_wav_shape(self):
        for response in (Response(b"ok", 302), Response(b"x"*32768)):
            with self.assertRaises(ValueError):
                await speech._read(response, 16385)
        for data in (wav_bytes(rate=8000), wav_bytes()[:-2]):
            with self.assertRaises(ValueError):
                speech._verify(data)

    def client(self):
        session = patch.object(speech.aiohttp, "ClientSession")
        client = session.start().return_value
        self.addCleanup(session.stop)
        client.__aenter__.return_value = client
        host = next(iter(speech.HOSTS))
        result = {"output": {"audio": {"url": f"https://{host}/clip.wav?test=a%2Bb"}}}
        client.post.return_value = Response(json.dumps(result).encode())
        client.get.return_value = Response(wav_bytes())
        return client

    async def test_connect_failure_before_post_retries_once_and_shares_result(self):
        client = self.client()
        errors = [aiohttp.ClientConnectorError(None, ConnectionRefusedError())]
        if hasattr(aiohttp, "ConnectionTimeoutError"):
            errors.append(aiohttp.ConnectionTimeoutError())
        for i, failure in enumerate(errors):
            client.reset_mock()
            client.post.side_effect = [failure, client.post.return_value]
            jobs = [speech.audio("elder", f"慢慢走{i}", local_client=True) for _ in range(3)]
            self.assertEqual(await asyncio.gather(*jobs), [wav_bytes()] * 3)
            self.assertEqual(client.post.call_count, 2)
            client.get.assert_called_once()
        client.reset_mock()
        client.post.side_effect = errors[0]
        with self.assertRaisesRegex(ValueError, "配音生成失败"):
            await speech.audio("elder", "连接仍不可用", local_client=True)
        self.assertEqual(client.post.call_count, 2)
        client.get.assert_not_called()

    async def test_no_repeated_synthesis_after_post_or_tls_failure(self):
        client = self.client()
        broken = BrokenResponse(b"{")
        broken.failure = aiohttp.ClientConnectorError(None, ConnectionRefusedError())
        for failure in [aiohttp.ClientConnectorSSLError(None, ssl.SSLError()),
                        aiohttp.ClientConnectorCertificateError(None, ssl.CertificateError()),
                        aiohttp.ServerDisconnectedError(), aiohttp.ServerTimeoutError(),
                        asyncio.TimeoutError(), broken, Response(b"private", 503)]:
            with self.subTest(kind=type(failure).__name__):
                client.reset_mock()
                client.post.side_effect = [failure, client.post.return_value]
                with self.assertRaisesRegex(ValueError, "配音生成失败"):
                    await speech.audio("elder", "回家吧", local_client=True)
                client.post.assert_called_once()
                client.get.assert_not_called()

    async def test_download_reuses_signed_url_without_repeating_synthesis(self):
        client = self.client()
        broken = BrokenResponse(b"partial")
        broken.failure = aiohttp.ClientPayloadError("private detail")
        for i, failure in enumerate([Response(b"", 503), aiohttp.ServerDisconnectedError(),
                                     asyncio.TimeoutError(), broken]):
            client.reset_mock()
            client.get.side_effect = [failure, client.get.return_value]
            audio = await speech.audio("elder", f"欢迎回来{i}", local_client=True)
            self.assertEqual(audio, wav_bytes())
            client.post.assert_called_once()
            self.assertEqual(client.get.call_count, 2)
            self.assertEqual(client.get.call_args_list[0], client.get.call_args_list[1])
            self.assertEqual(client.get.call_args.kwargs, {"allow_redirects": False})

    async def test_download_failures_are_bounded_and_redacted(self):
        client = self.client()
        for failure, attempts in [(Response(b"", 502), 2), (Response(b"", 403), 1),
                                  (Response(b"", 302), 1), (Response(b"private detail"), 1),
                                  (aiohttp.ClientConnectorSSLError(None, ssl.SSLError()), 1)]:
            client.reset_mock()
            client.get.side_effect = [failure, failure, client.get.return_value]
            with self.assertRaisesRegex(ValueError, "^配音生成失败，请稍后再试$"):
                await speech.audio("male", "走这边", local_client=True)
            client.post.assert_called_once()
            self.assertEqual(client.get.call_count, attempts)

    async def test_shared_failure_does_not_leak_or_poison_cache(self):
        with patch.object(speech, "_generate", side_effect=RuntimeError("private detail")) as synth:
            jobs = [speech.audio("elder", "慢慢走。", local_client=True) for _ in range(4)]
            errors = await asyncio.gather(*jobs, return_exceptions=True)
            for error in errors:
                self.assertIsInstance(error, ValueError)
                self.assertNotIn("private", str(error))
            synth.assert_awaited_once()
            synth.side_effect = None
            synth.return_value = b"retry"
            self.assertEqual(await speech.audio("elder", "慢慢走。", local_client=True), b"retry")

    async def test_two_concurrent_generations_and_disconnect(self):
        started, release = asyncio.Event(), asyncio.Event()
        running = peak = calls = 0

        async def delayed(voice, text, path):
            nonlocal running, peak, calls
            running += 1
            calls += 1
            peak = max(peak, running)
            if running == 2:
                started.set()
            await release.wait()
            running -= 1
            return text.encode()

        with patch.object(speech, "_generate", delayed):
            jobs = [asyncio.create_task(speech.audio("male", str(i), local_client=True)) for i in [0, 0, 1, 2, 3]]
            try:
                await asyncio.wait_for(started.wait(), 1)
                jobs[0].cancel()
                with self.assertRaises(asyncio.CancelledError):
                    await jobs[0]
            finally:
                release.set()
            self.assertEqual(await asyncio.gather(*jobs[1:]), [b"0", b"1", b"2", b"3"])
            self.assertEqual((peak, calls), (2, 4))

    async def test_lru_respects_voice_and_evicts_oldest(self):
        with patch.object(speech, "_generate", return_value=b"audio") as synth:
            for i in range(32):
                await speech.audio("young", str(i), local_client=True)
            await speech.audio("young", "0", local_client=True)
            await speech.audio("child", "0", local_client=True)
            await speech.audio("young", "0", local_client=True)
            self.assertEqual(synth.await_count, 33)
            await speech.audio("young", "1", local_client=True)
            self.assertEqual(synth.await_count, 34)
