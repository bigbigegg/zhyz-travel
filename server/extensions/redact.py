"""Sanitize private failure diagnostics without parsing or reformatting model JSON."""
import json
import re

_MASK = "[REDACTED]"
# Keep key matching independent of case, camelCase, underscores and header separators.
_FIELD = re.compile(
    r"(?:password(?:hash)?|passwd|passphrase|pwd|secret|secretkey|apikey|accesskey(?:id)?|"
    r"privatekey|signingkey|credentials?|token|authorization|cookies?|session(?:id)?|"
    r"signature|email(?:address)?|phone(?:number)?|telephone|mobile|idcard(?:no|number)?|"
    r"identitynumber|nationalid|ssn|url|uri|webhook|"
    r"密码|口令|密钥|秘钥|令牌|凭证|验证码|邮箱|邮件地址|手机号(?:码)?|手机|电话(?:号码)?|"
    r"联系方式|身份证(?:号码?)?|证件号码?|网址|链接)$", re.I)
_LABEL = re.compile(
    r"(?<![a-zA-Z0-9_])(?:api key|access token|private key|secret key|phone number|[a-zA-Z][a-zA-Z0-9_.-]{0,80})"
    r"|密码|口令|密钥|秘钥|令牌|凭证|验证码|邮箱|邮件地址|手机号码?|手机|电话号码?|电话|"
    r"联系方式|身份证(?:号码?)?|证件号码?|网址|链接", re.I)
_SEP = re.compile(r"""\s*(?:["'”’]\s*)?(?:[:=：＝]|为|是|is\b)\s*""", re.I)
_END = re.compile(r"""[,}\]\n，。；"'”’]""")
_CLOSE = {'"': '"', "'": "'", '“': '”', '‘': '’'}
_QUOTES = re.compile(r'\\.|"')
# No unbounded search for a domain, ID or digit sequence from each position.
_PLAIN = re.compile(
    r"""(?:[a-z][a-z0-9+.\-]{0,15}://|//[\w.-]+\.|www\.|mailto:|data:[a-z]+/)[^\s"'<>，。；、）】”’]+"""
    r"""|(?<![a-z0-9])(?:bearer\s+[a-z0-9._+/=~\-]+|basic\s+[a-z0-9+/=]{8,})"""
    r"""|(?<![a-z0-9])(?:sk[-_]|gh[pousr]_|github_pat_|xox[baprs]-|AKIA|ASIA)[a-z0-9._\-]{4,}"""
    r"""|(?<![a-z0-9_\-])eyJ[a-z0-9_\-]+\.[a-z0-9_\-]+\.[a-z0-9_\-]+"""
    r"""|(?<![a-z0-9._+%\-])[a-z0-9._+%\-]{1,128}@[a-z0-9.\-]{1,253}\.[a-z]{2,63}"""
    r"""|(?<!\d)(?:\d{17}[0-9x]|\d{6}\d{2}(?:0[1-9]|1[012])(?:0[1-9]|[12]\d|3[01])\d{3})(?!\d)"""
    r"""|(?<!\d)(?:\+?86[ -]?)?1[3-9]\d[ -]?\d{4}[ -]?\d{4}(?!\d)"""
    r"""|(?<!\d)(?:\+\d[ ().\-]{0,3}|0\d{2,3}-)(?:\d[ ().\-]{0,3}){6,13}\d(?!\d)""",
    re.I)
_ESCAPE = re.compile(r'\\(?:u[\da-fA-F]{4}|["\\/nrtbf])')


def _sensitive(key):
    key = re.sub(r"[\s_.-]", "", key)
    return key.lower() in {"key", "auth", "pin", "jwt", "sk"} or _FIELD.search(key) is not None


def _quote_end(text, start):
    quote = _CLOSE[text[start]]
    i = start + 1
    while i < len(text):
        if text[i] == quote:
            return i + 1
        i += 2 if text[i] == "\\" else 1
    return len(text)


def _value_end(text, start):
    """Skip even an unparseable or repeated sensitive member, not just its first word."""
    if text[start] in _CLOSE:
        return _quote_end(text, start)
    if text[start] not in "[{":
        end = _END.search(text, start)
        return end.start() if end else len(text)
    depth = 0
    i = start
    while i < len(text):
        if text[i] in _CLOSE:
            i = _quote_end(text, i)
            continue
        if text[i] in "[{":
            depth += 1
        elif text[i] in "]}":
            depth -= 1
            if not depth:
                return i + 1
        i += 1
    return i


def _scrub(text):
    # Match assignments in prose and JSON directly. json.loads on an object
    # would discard repeated members, reject trailing commas and alter spacing.
    out = []
    pos = 0
    for label in _LABEL.finditer(text):
        if label.start() < pos or not _sensitive(label.group()):
            continue
        sep = _SEP.match(text, label.end())
        if not sep or sep.end() == len(text):
            continue
        start = sep.end()
        if text[start] == "\\":
            return _MASK  # ambiguous escaped quotes in a truncated assignment
        end = _value_end(text, start)
        out.append(text[pos:start])
        if text[start] in _CLOSE:
            close = _CLOSE[text[start]]
            out.append(text[start] + _MASK + (close if end > start+1 and text[end-1] == close else ""))
        elif sep.group().lstrip().startswith('"'):
            out.append('"' + _MASK + '"')
        else:
            out.append(_MASK)
        pos = end
    out.append(text[pos:])
    text = "".join(out)
    if not text.lstrip().startswith(("{", "[")):
        return _PLAIN.sub(_MASK, text)
    # A raw phone number can be a JSON number or part of a string. Keep
    # the diagnostic parseable in both cases without normalizing the JSON.
    inside, cursor = False, 0

    def replace(match):
        nonlocal inside, cursor
        if match[0].isdigit():
            for token in _QUOTES.finditer(text, cursor, match.start()):
                if token[0] == '"':
                    inside = not inside
            cursor = match.end()
            if not inside:
                return '"' + _MASK + '"'
        return _MASK

    return _PLAIN.sub(replace, text)


def _text(text, depth=0):
    if depth > 5 or len(text) > 512 * 1024 or "PRIVATE KEY-----" in text:
        return _MASK
    # Quoted model responses may themselves contain escaped JSON. Decode
    # strings individually, leaving original escaping untouched if safe.
    if "\\" in text:
        i = pos = 0
        out = []
        while (start := text.find('"', i)) >= 0:
            try:
                decoded, i = json.decoder.scanstring(text, start + 1, False)
            except ValueError:
                break
            if "\\" not in text[start:i]:
                continue
            safe = _text(decoded, depth + 1)
            if safe != decoded or _sensitive(decoded):
                out.extend((text[pos:start], json.dumps(safe, ensure_ascii=False)))
                pos = i
        out.append(text[pos:])
        text = "".join(out)
    text = _scrub(text)
    # Malformed fragments can lack their surrounding quotes. Check escaped
    # spellings too and fail closed if no reliable boundaries remain.
    if "\\" in text:
        decoded = _ESCAPE.sub(lambda m: json.loads('"' + m.group() + '"'), text)
        if decoded != text and _text(decoded, depth+1) != decoded:
            return _MASK
    return text


def clean(value):
    """Return a sanitized copy of a JSON-compatible diagnostic event."""
    if isinstance(value, dict):
        return {clean(k): _MASK if isinstance(k, str) and _sensitive(k) else clean(v)
                for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return type(value)(clean(item) for item in value)
    if isinstance(value, str):
        return _text(value).encode("utf-8", "backslashreplace").decode("utf-8")
    if isinstance(value, int) and _PLAIN.fullmatch(str(value)):
        return _MASK
    return value
