"""Chinese NPC dialogue. Only the fixed Token Plan endpoint receives credentials."""
from __future__ import annotations

import asyncio
from collections import OrderedDict
from functools import lru_cache
import io
import json
import os
from pathlib import Path
import re
import ssl
import wave

import aiohttp
from yarl import URL

ENDPOINT = "https://token-plan.cn-beijing.maas.aliyuncs.com/api/v1/services/audio/tts/SpeechSynthesizer"
MODEL = "qwen-audio-3.0-tts-plus"
VOICES = {
    "young": ("longanlufeng", "请用充满活力的年轻男生语气说普通话，轻松明快。"),
    "female": ("longanlingxin", "请用自然温柔的成年女性语气说普通话，语速适中。"),
    "male": ("longanlufeng", "请用沉稳干练的成年男性语气说普通话，清晰坚定。"),
    "elder": ("longanlufeng", "请用慈祥年长的男性语气说普通话，声音低沉，语速稍慢。"),
    "child": ("longanlingxin", "请用天真好奇的小朋友语气说普通话，音调稍高，活泼轻快。"),
}
HOSTS = {"dashscope-result-bj.oss-cn-beijing.aliyuncs.com"}
RATE = 24000
MAX_WAV = RATE * 2 * 30 + 4096
TLS_ERRORS = (ssl.SSLError, aiohttp.ClientSSLError, aiohttp.ServerFingerprintMismatch)
CONNECT_ERRORS = (aiohttp.ClientConnectorError,)
if hasattr(aiohttp, "ConnectionTimeoutError"):
    # Older aiohttp versions don't distinguish connect from response timeouts.
    CONNECT_ERRORS += (aiohttp.ConnectionTimeoutError,)


def _key_file(local_client):
    filename = os.environ.get("WORLD_VOICE_KEY_FILE", "").strip()
    if local_client is not True and (not filename or os.environ.get("WORLD_AGENT_REMOTE_ADMIN") != "1"):
        return None
    return Path(filename).expanduser() if filename else Path.home() / "ai-project" / "bailianyuyin-sk"


def configured(local_client: bool) -> bool:
    try:
        path = _key_file(local_client)
        return bool(path and path.is_file() and os.access(path, os.R_OK))
    except (OSError, RuntimeError, ValueError):
        return False


def _authorization(path):
    with path.open("rb") as stream:
        raw = stream.read(1025)
    if len(raw) > 1024:
        raise ValueError
    # Accept a single opaque token, optionally preceded by a key label.
    token = raw.decode("utf-8-sig").strip()
    match = re.fullmatch(r"""(?:[^\s=:：]{1,50}\s*[=:：]\s*)?["']?([\w.+=/-]{12,256})["']?""",
                         token, re.ASCII)
    if not match:
        raise ValueError
    return "Bearer " + match[1]


async def _read(response, limit):
    if response.status != 200 or (response.content_length or 0) > limit:
        raise ValueError
    result = bytearray()
    async for chunk in response.content.iter_chunked(16384):
        if len(result) + len(chunk) > limit:
            raise ValueError
        result.extend(chunk)
    return bytes(result)


def _location(value):
    if type(value) is not str or len(value) > 4096 or not value.isascii() or not value.isprintable():
        raise ValueError
    url = URL(value, encoded=True)
    if url.scheme not in ("https", "http") or url.raw_authority not in HOSTS or url.fragment:
        raise ValueError
    # Token Plan may label signed OSS links as HTTP. Never use cleartext transport.
    return url.with_scheme("https")


def _verify(data):
    with wave.open(io.BytesIO(data), "rb") as wav:
        count = wav.getnframes()
        if (wav.getnchannels(), wav.getsampwidth(), wav.getframerate()) != (1, 2, RATE):
            raise ValueError
        pcm = wav.readframes(RATE * 30 + 1)
    # Token Plan's streamed WAV declares a placeholder data length (0x7fffff9a
    # bytes). Repack the bounded PCM into a seekable WAV with the actual length.
    if not pcm or len(pcm) % 2 or len(pcm) > RATE * 60 or count not in (len(pcm) // 2, 0x3fffffcd):
        raise ValueError
    result = io.BytesIO()
    with wave.open(result, "wb") as wav:
        wav.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        wav.writeframes(pcm)
    return result.getvalue()


async def _synthesize(client, payload, headers):
    # A disconnect or timeout after sending the POST may already have incurred
    # a charge. Only retry failures specific to establishing the connection.
    received = False
    for attempt in range(2):
        try:
            async with client.post(ENDPOINT, json=payload, headers=headers, allow_redirects=False) as response:
                received = True
                result = json.loads(await _read(response, 65536))
                return _location(result["output"]["audio"]["url"])
        except TLS_ERRORS:
            raise
        except CONNECT_ERRORS:
            if received or attempt:
                raise
        await asyncio.sleep(.15)


async def _download(client, url):
    # Reuse the signed object URL without the API credential or another synthesis.
    for attempt in range(2):
        try:
            async with client.get(url, allow_redirects=False) as response:
                if attempt or response.status not in (408, 500, 502, 503, 504):
                    return _verify(await _read(response, MAX_WAV))
        except TLS_ERRORS:
            raise
        except (aiohttp.ClientConnectionError, aiohttp.ClientPayloadError, asyncio.TimeoutError):
            if attempt:
                raise
        await asyncio.sleep(.15)


async def _generate(voice, text, path):
    name, style = VOICES[voice]
    payload = {"model": MODEL, "input": {"text": text, "voice": name, "format": "wav",
                                         "sample_rate": RATE, "instructions": style}}
    timeout = aiohttp.ClientTimeout(total=12, connect=6, sock_read=9)
    async with aiohttp.ClientSession(timeout=timeout, trust_env=False, auto_decompress=False,
                                     headers={"Accept-Encoding": "identity"},
                                     cookie_jar=aiohttp.DummyCookieJar()) as client:
        url = await _synthesize(client, payload, {"Authorization": _authorization(path)})
        return await _download(client, url)


class _Pool:
    def __init__(self):
        self.cache = OrderedDict()
        self.pending = {}
        self.slots = asyncio.Semaphore(2)

    async def _run(self, key, path):
        async with self.slots:
            return await _generate(*key, path)

    async def generate(self, key, path):
        try:
            data = await asyncio.wait_for(self._run(key, path), timeout=18)
            self.cache[key] = data
            if len(self.cache) > 32:
                self.cache.popitem(last=False)
            return data
        except Exception:
            # Upstream errors can contain auth, dialogue or signed audio links.
            raise ValueError("配音生成失败，请稍后再试") from None
        finally:
            self.pending.pop(key, None)

    async def get(self, key, path):
        if key in self.cache:
            self.cache.move_to_end(key)
            return self.cache[key]
        if key not in self.pending:
            if len(self.pending) >= 8:
                raise ValueError("配音服务繁忙，请稍后再试")
            task = asyncio.create_task(self.generate(key, path))
            # One player's disconnect must not cancel a shared synthesis.
            task.add_done_callback(lambda t: None if t.cancelled() else t.exception())
            self.pending[key] = task
        return await asyncio.shield(self.pending[key])


@lru_cache(maxsize=1)
def _pool(loop):
    # Create the semaphore on the application event loop, not at module import.
    return _Pool()


async def audio(voice: str, text: str, *, local_client: bool) -> bytes:
    if type(voice) is not str or voice not in VOICES:
        raise ValueError("配音音色无效")
    if (type(text) is not str or not 1 <= len(text) <= 80 or not text.strip()
            or not text.isprintable() or re.search(r"[{}<>]|://", text)):
        raise ValueError("配音需要 1 至 80 字纯台词")
    if not configured(local_client):
        raise ValueError("配音服务未启用")
    return await _pool(asyncio.get_running_loop()).get((voice, text.strip()), _key_file(local_client))
