"""Model transport. The local DeepSeek file is used only with its official endpoint."""
from __future__ import annotations

import asyncio
import json
import os
import re
from contextlib import contextmanager
from contextvars import ContextVar
from dataclasses import dataclass
from pathlib import Path

import aiohttp

DEEPSEEK_URL = "https://api.deepseek.com/chat/completions"
FLASH = "deepseek-flash"
DEFAULT_KEY_FILE = Path.home() / "ai-project" / "ai-game-ds-sk"
MAX_RESPONSE_BYTES = 65536
_FINISH_REASONS = ("stop", "length", "content_filter", "tool_calls", "function_call",
                   "insufficient_system_resource")
_output_observer = ContextVar("world_agent_output_observer", default=None)


@contextmanager
def observe_output(callback):
    """Scope a synchronous observer to this task. Redact content before storing it."""
    token = _output_observer.set(callback)
    try:
        yield
    finally:
        _output_observer.reset(token)


def _observe(**metrics):
    callback = _output_observer.get()
    if callback is not None:
        try:
            callback(**metrics)
        except Exception:
            # Diagnostics must not change a successful result or mask a failure.
            pass


class ModelError(ValueError):
    """Only fixed messages and log categories. Never forward provider data."""

    def __init__(self, message, *, code="provider"):
        super().__init__(message)
        self.code = code


class OutputError(ModelError):
    """Only malformed model-generated content can benefit from regeneration."""

    def __init__(self, message, *, code="output_json"):
        super().__init__(message, code=code)


class _DuplicateField(ValueError):
    pass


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
        raise ModelError("无法读取 DeepSeek 密钥文件，请检查服务端配置", code="config") from None
    if not re.fullmatch(r"sk-[a-zA-Z0-9_-]{8,500}", key):
        raise ModelError("DeepSeek 密钥文件格式错误，请检查服务端配置", code="config")
    return key


def _unique_fields(pairs):
    obj = dict(pairs)
    if len(obj) != len(pairs):
        raise _DuplicateField()
    return obj


def _decode_json(text, *, output=False):
    try:
        value = json.loads(text, object_pairs_hook=_unique_fields)
        # Python's decoder also accepts non-finite numbers and lone surrogate
        # escapes. Neither can be safely sent as UTF-8 JSON to the room.
        json.dumps(value, allow_nan=False, ensure_ascii=False).encode("utf-8")
    except _DuplicateField:
        if output:
            raise OutputError("模型响应格式错误，生成的 JSON 中有重复字段", code="output_duplicate") from None
        raise ModelError("模型服务返回的响应中有重复字段，请稍后重试", code="response_duplicate") from None
    except (ValueError, RecursionError):
        if output:
            raise OutputError("模型响应格式错误，生成的内容不是完整的 JSON") from None
        raise ModelError("模型服务返回的响应不是有效 JSON，请稍后重试", code="response_json") from None
    return value


def _parse_response(raw):
    response = _decode_json(raw)
    if isinstance(response, dict) and response.get("error") is not None:
        raise ModelError("模型服务返回错误，请稍后重试", code="response_error")
    choices = response.get("choices") if isinstance(response, dict) else None
    choice = choices[0] if isinstance(choices, list) and choices else None
    message = choice.get("message") if isinstance(choice, dict) else None
    if isinstance(choice, dict):
        reason = choice.get("finish_reason")
        content = message.get("content") if isinstance(message, dict) else None
        _observe(finish_reason=reason if reason in _FINISH_REASONS else "unknown")
        if isinstance(content, str):
            _observe(content=content)
        if reason not in (None, "stop"):
            raise ModelError("模型未完整生成脚本，请简化描述后重试", code="incomplete")
    if not isinstance(message, dict) or "content" not in message:
        raise ModelError("模型服务响应缺少消息内容，请检查接口配置", code="response_schema")
    content = message["content"]
    if content is not None and not isinstance(content, str):
        raise ModelError("模型服务返回了不支持的消息类型，请检查接口配置", code="response_schema")
    content = (content or "").strip(" \t\r\n")
    # Accept only one entire fenced block. Never extract a script from prose,
    # multiple replies, or arbitrary text between the first and last brace.
    fence = re.fullmatch(r"```(?:json)?[ \t]*\r?\n(.*?)\r?\n[ \t]*```", content, re.I | re.S)
    if fence:
        content = fence[1].strip(" \t\r\n")
    if not content:
        raise OutputError("模型未生成任何内容，请重试", code="output_empty")
    result = _decode_json(content, output=True)
    if not isinstance(result, dict):
        raise OutputError("模型响应格式错误，生成的 JSON 必须是单个对象", code="output_type")
    return result


async def complete(config, messages):
    payload = dict(model=config.model, max_tokens=4200, messages=messages)
    if config.key_file is not None:
        if config.url != DEEPSEEK_URL:
            raise ModelError("DeepSeek 接口配置不匹配", code="config")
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
                if type(response.status) is int:
                    _observe(status=response.status)
                if response.status != 200:
                    code, reason = {401: ("http_401", "模型鉴权失败，请检查服务端配置"),
                                    402: ("http_402", "模型账户余额不足"),
                                    403: ("http_403", "模型访问被拒绝"),
                                    429: ("http_429", "模型请求频繁，请稍后再试")}.get(
                        response.status, ("http_error", "模型服务暂不可用，请稍后重试"))
                    raise ModelError(reason, code=code)
                raw = bytearray()
                received = 0
                try:
                    async for chunk in response.content.iter_chunked(8192):
                        received += len(chunk)
                        if received > MAX_RESPONSE_BYTES:
                            raise ModelError("模型服务响应超过 64 KiB，请简化描述后重试", code="response_too_large")
                        raw.extend(chunk)
                finally:
                    _observe(response_bytes=received)
    except ModelError:
        raise
    except asyncio.TimeoutError:
        raise ModelError("模型响应超时，请重试或切换至本地模板", code="timeout") from None
    except (aiohttp.ClientError, OSError, ValueError):
        raise ModelError("无法连接模型服务，请检查网络或稍后重试", code="network") from None
    return _parse_response(raw)
