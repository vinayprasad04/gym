// Simple in-memory, fixed-window rate limiter.
//
// Note: memory is per server instance, so on Vercel each lambda instance
// counts separately. That still stops bursts and dumb bots, which is the
// realistic threat for this site. For hard guarantees you would need a
// shared store (Redis/Upstash).

const buckets = new Map<string, { count: number; resetAt: number }>();

/** Returns true if this call is allowed, false if the key is over its limit. */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();

  // Opportunistic cleanup so the map cannot grow without bound.
  if (buckets.size > 2000) {
    buckets.forEach((b, k) => {
      if (b.resetAt < now) buckets.delete(k);
    });
  }

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  bucket.count += 1;
  return bucket.count <= limit;
}

/** Best-effort client IP (Vercel/proxies set x-forwarded-for). */
export function clientIp(req: { headers: { get(name: string): string | null } }): string {
  const fwd = req.headers.get('x-forwarded-for');
  return (fwd ? fwd.split(',')[0].trim() : '') || req.headers.get('x-real-ip') || 'unknown';
}
