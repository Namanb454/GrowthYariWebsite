/** Counts tries per key (a visitor's IP) in a time window. False once a key is over the limit. */
export function createLimit(max: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return (key: string, now = Date.now()): boolean => {
    const hit = hits.get(key);
    if (!hit || hit.resetAt <= now) {
      if (hits.size > 10_000) hits.clear(); // bounded memory
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    hit.count++;
    return hit.count <= max;
  };
}
