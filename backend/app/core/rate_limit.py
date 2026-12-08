"""Rate limiting utilities.

Phase 10: Hardening and deployment
- Rate-limit login and abuse-prone endpoints
- Uses Redis as the shared backing store when configured
- Falls back to an in-process sliding window so limits still apply when
  Redis is not provisioned (single-instance deployments)
"""

import time
from collections import defaultdict

from app.core.redis import get_redis

# key -> list of monotonic timestamps of accepted requests
_local_windows: dict[str, list[float]] = defaultdict(list)
_MAX_TRACKED_KEYS = 10_000


async def check_rate_limit(
    key: str, max_requests: int, window_seconds: int
) -> tuple[bool, int]:
    """Check if a request is within the rate limit.

    Returns ``(allowed, remaining_requests)``.

    Redis is used when available so limits are shared across processes. When
    it is not configured or unreachable, a per-process sliding window is used,
    which still blocks brute-force attempts against a single instance.
    """
    client = await get_redis()
    if client is not None:
        try:
            current = await client.incr(key)
            if current == 1:
                await client.expire(key, window_seconds)
            if current > max_requests:
                return False, 0
            return True, max_requests - current
        except Exception:
            # Redis error — degrade to the in-process limiter below.
            pass

    now = time.monotonic()
    window_start = now - window_seconds
    hits = [ts for ts in _local_windows[key] if ts > window_start]

    if len(hits) >= max_requests:
        _local_windows[key] = hits
        return False, 0

    hits.append(now)
    _local_windows[key] = hits

    # Keep memory bounded on long-running processes.
    if len(_local_windows) > _MAX_TRACKED_KEYS:
        for old_key in [k for k, v in _local_windows.items() if not v]:
            _local_windows.pop(old_key, None)

    return True, max_requests - len(hits)


def client_ip(request) -> str:
    """Best-effort client IP behind Vercel/Render/Cloudflare proxies."""
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    real_ip = request.headers.get("x-real-ip")
    if real_ip:
        return real_ip.strip()
    if request.client and request.client.host:
        return request.client.host
    return "unknown"
