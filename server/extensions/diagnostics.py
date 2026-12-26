"""Opt-in private failure reports for the test server. No HTTP reader or public log payload."""
import asyncio
import json
import logging
import os
from pathlib import Path
import re
import secrets
import stat
import time

from . import redact

DIRECTORY = Path(__file__).resolve().parents[1] / "extensions.sqlite3.diagnostics"
MAX_REPORTS = 128
MAX_BYTES = 512 * 1024
# Hourly maintenance still deletes an idle report within the seven-day window.
TTL = 7 * 86400 - 3600
LOG = logging.getLogger("campus")


def enabled(environment):
    if environment != "test":
        return False
    try:
        info = DIRECTORY.lstat()
        return (stat.S_ISDIR(info.st_mode) and info.st_uid == os.geteuid()
                and stat.S_IMODE(info.st_mode) == 0o700)
    except (OSError, AttributeError):
        return False


def _prune():
    cutoff = time.time() - TTL
    reports = []
    for path in DIRECTORY.iterdir():
        if re.fullmatch(r"failure-[0-9a-f]{16}\.json", path.name):
            try:
                reports.append((path.lstat().st_mtime, path))
            except FileNotFoundError:
                continue
    for index, (created, path) in enumerate(sorted(reports, reverse=True)):
        if created < cutoff or index >= MAX_REPORTS:
            path.unlink(missing_ok=True)


async def cleanup():
    try:
        if enabled("test"):
            await asyncio.to_thread(_prune)
    except OSError:
        LOG.warning("dream_diagnostics cleanup_failed")


class Report:
    """One in-memory attempt chain per owner request. Persist only on failure."""

    def __init__(self, **context):
        self.started = time.monotonic()
        self.data = dict(created=time.time(), **context, attempts=[])
        self.attempts = self.data["attempts"]

    def stage(self, stage):
        ms = round((time.monotonic() - self.started) * 1000)
        if stage in ("request", "repair", "regenerate"):
            self.attempts.append(dict(stage=stage, start_ms=ms))
        elif self.attempts:
            self.attempts[-1]["received_ms"] = ms

    def observe(self, **values):
        if self.attempts:
            self.attempts[-1].update({k: values[k] for k in
                                      ("status", "response_bytes", "finish_reason", "content") if k in values})

    def rejected(self, exc):
        from .provider import ModelError
        if self.attempts:
            attempt = self.attempts[-1]
            attempt["error"] = exc.code if isinstance(exc, ModelError) else "validation"
            if isinstance(exc, ValueError):
                attempt["detail"] = str(exc)[:500]

    def _write(self):
        if not enabled("test"):
            return None
        # Opaque correlation id, independent of player identity and all session tokens.
        ident = secrets.token_hex(8)
        data = redact.clean(self.data)
        payload = json.dumps(data, ensure_ascii=False, allow_nan=False).encode("utf-8")
        if len(payload) > MAX_BYTES:
            for attempt in data["attempts"]:
                if "content" in attempt:
                    attempt["content"] = attempt["content"][:4096]
            data.update(truncated=True)
            payload = json.dumps(data, ensure_ascii=False, allow_nan=False).encode("utf-8")
        if len(payload) > MAX_BYTES:
            return None
        path = DIRECTORY / f"failure-{ident}.json"
        fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
        try:
            with os.fdopen(fd, "wb") as stream:
                stream.write(payload)
        except OSError:
            path.unlink(missing_ok=True)
            raise
        _prune()
        return ident

    async def save(self, phase, exc):
        if not self.attempts:
            return None
        try:
            self.rejected(exc)
            self.data.update(failure=phase, elapsed_ms=round((time.monotonic() - self.started) * 1000))
            return await asyncio.to_thread(self._write)
        except Exception:
            LOG.warning("dream_diagnostics write_failed")
            return None
