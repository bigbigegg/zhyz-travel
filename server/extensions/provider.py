"""Model transport. The local DeepSeek file is used only with its official endpoint."""
from __future__ import annotations

import asyncio
import json
import os
import re
from dataclasses import dataclass
from pathlib import Path

import aiohttp

DEEPSEEK_URL = "https://api.deepseek.com/chat/completions"
FLASH = "deepseek-flash"
DEFAULT_KEY_FILE = Path.home() / "ai-project" / "ai-game-ds-sk"


@dataclass(frozen=True)
class Provider:
    url: str
    model: str
    key_file: Path | None = None


def configured(local_client=False):
    # Explicit compatible endpoints never inherit a workstation credential.
    url, model = os.getenv("WORLD_AGENT_URL"), os.getenv("WORLD_AGENT_MODEL")
    if url or model or os.getenv("WORLD_AGENT_KEY"):
        return Provider(url, model) if url and model else None
    if not local_client and not (os.getenv("WORLD_AGENT_REMOTE_ADMIN") == "1"
                                 and os.getenv("WORLD_AGENT_KEY_FILE")):
        return None
    path = Path(os.getenv("WORLD_AGENT_KEY_FILE", str(DEFAULT_KEY_FILE)))
    if path.is_file():
        return Provider(DEEPSEEK_URL, FLASH, path)
    return None


def _read_key(path):
    try:
        with path.open("r", encoding="utf-8-sig") as stream:
            key = stream.read(513).strip()
    except (OSError, UnicodeError):
        raise ValueError("无法读取 DeepSeek 密钥文件，请检查服务端配置") from None
    if not re.fullmatch(r"sk-[a-zA-Z0-9_-]{8,500}", key):
        raise ValueError("DeepSeek 密钥文件格式错误，请检查服务端配置")
    return key


def _unique_fields(pairs):
    obj = dict(pairs)
    if len(obj) != len(pairs):
        raise ValueError("模型响应含重复 JSON 字段")
    return obj


async def complete(config, messages):
    payload = dict(model=config.model, max_tokens=4200, messages=messages)
    if config.key_file is not None:
        if config.url != DEEPSEEK_URL:
            raise ValueError("DeepSeek 接口配置不匹配")
        key = await asyncio.to_thread(_read_key, config.key_file)
    else:
        key = os.getenv("WORLD_AGENT_KEY")
    if config.url == DEEPSEEK_URL and config.model == FLASH:
        payload.update(max_tokens=8192, thinking={"type": "disabled"}, response_format={"type": "json_object"},
                       temperature=0.1, stream=False)
    headers = {"Authorization": "Bearer " + key} if key else {}
    try:
        async with aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=40, connect=8)) as client:
            async with client.post(config.url, json=payload, headers=headers, allow_redirects=False) as response:
                if response.status != 200:
                    reason = {401: "模型鉴权失败，请检查服务端配置", 402: "模型账户余额不足",
                              403: "模型访问被拒绝", 429: "模型请求频繁，请稍后再试"}.get(
                        response.status, "模型服务暂不可用，请稍后重试")
                    raise ModelError(reason)
                raw = bytearray()
                async for chunk in response.content.iter_chunked(8192):
                    raw.extend(chunk)
                    if len(raw) > 65536:
                        raise ValueError()
        choice = json.loads(raw, object_pairs_hook=_unique_fields)["choices"][0]
        if choice.get("finish_reason") not in (None, "stop"):
            raise ModelError("模型未完整生成脚本，请简化描述后重试")
        script = json.loads(choice["message"]["content"], object_pairs_hook=_unique_fields)
    except ModelError:
        raise
    except asyncio.TimeoutError:
        raise ValueError("模型响应超时，请重试或切换至本地模板") from None
    except (aiohttp.ClientError, ValueError, KeyError, IndexError, TypeError, AttributeError, RecursionError):
        raise ValueError("模型服务不可用或响应格式错误，请重试或切换至本地模板") from None
    return script


class ModelError(ValueError):
    """Only fixed, user-facing messages. Never forward HTTP bodies or headers."""
