const CACHE_KEY = Symbol.for("odisha.tourism.weather.cache");

function getStore() {
  if (!globalThis[CACHE_KEY]) {
    globalThis[CACHE_KEY] = new Map();
  }
  return globalThis[CACHE_KEY];
}

export function getCached(key) {
  const store = getStore();
  const entry = store.get(key);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    store.delete(key);
    return null;
  }
  return entry.value;
}

export function setCached(key, value, ttlMs) {
  const store = getStore();
  // Keep the process-local cache bounded. Weather points are few, but this
  // protects long-running servers from unbounded growth.
  if (store.size > 500) {
    const now = Date.now();
    for (const [entryKey, entry] of store) {
      if (entry.expiresAt <= now) store.delete(entryKey);
    }
    if (store.size > 500) {
      const oldestKey = store.keys().next().value;
      store.delete(oldestKey);
    }
  }
  store.set(key, { value, expiresAt: Date.now() + ttlMs });
}

export function clearCache() {
  getStore().clear();
}
