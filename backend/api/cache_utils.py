import time
from typing import Callable, TypeVar
from django.core.cache import cache

T = TypeVar("T")

REVIEWS_CACHE_KEY = "ssgi:reviews:approved:v1"
SERVICES_CACHE_KEY = "ssgi:services:overview:v1"


def get_or_set_cache_aside(key: str, ttl_seconds: int, loader: Callable[[], T]) -> tuple[T, bool]:
    """
    Cache-Aside pattern with mutex lock to mitigate cache stampedes on cold misses.
    Returns (value, cache_hit).
    """
    cached = cache.get(key)
    if cached is not None:
        return cached, True

    lock_key = f"{key}:lock"
    acquired = cache.add(lock_key, "1", timeout=5)
    if not acquired:
        # Brief wait for concurrent worker populating the key
        time.sleep(0.05)
        cached = cache.get(key)
        if cached is not None:
            return cached, True

    try:
        value = loader()
        cache.set(key, value, timeout=ttl_seconds)
        return value, False
    finally:
        if acquired:
            cache.delete(lock_key)


def invalidate_reviews_cache():
    cache.delete(REVIEWS_CACHE_KEY)


def invalidate_services_cache():
    cache.delete(SERVICES_CACHE_KEY)
