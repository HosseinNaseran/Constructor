const memory = new Map();
const inflight = new Map();

export function cached(key, ttlMs, fetcher) {
  const hit = memory.get(key);
  if (hit && hit.expires > Date.now()) return Promise.resolve(hit.value);

  try {
    const raw = sessionStorage.getItem(`cache:${key}`);
    if (raw) {
      const entry = JSON.parse(raw);
      if (entry.expires > Date.now()) {
        memory.set(key, entry);
        return Promise.resolve(entry.value);
      }
    }
  } catch {
    /* storage unavailable or corrupted: ignore */
  }

  if (inflight.has(key)) return inflight.get(key);

  const promise = fetcher()
    .then((value) => {
      const entry = { expires: Date.now() + ttlMs, value };
      memory.set(key, entry);
      try {
        sessionStorage.setItem(`cache:${key}`, JSON.stringify(entry));
      } catch {
        /* quota exceeded: memory cache is enough */
      }
      return value;
    })
    .finally(() => inflight.delete(key));

  inflight.set(key, promise);
  return promise; 
}