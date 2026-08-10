export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface RateLimiter {
  consume(key: string): Promise<RateLimitResult>;
}

interface Bucket {
  count: number;
  resetAt: number;
}

const WINDOW_MS = 60_000;
const REQUESTS_PER_WINDOW = 8;
const buckets = new Map<string, Bucket>();

/**
 * Small public example only. Production serverless deployments should inject
 * a distributed implementation backed by a durable rate-limit service.
 */
export const rateLimiter: RateLimiter = {
  async consume(key) {
    const now = Date.now();
    const current = buckets.get(key);
    const bucket =
      !current || current.resetAt <= now
        ? { count: 0, resetAt: now + WINDOW_MS }
        : current;

    bucket.count += 1;
    buckets.set(key, bucket);

    return {
      allowed: bucket.count <= REQUESTS_PER_WINDOW,
      remaining: Math.max(REQUESTS_PER_WINDOW - bucket.count, 0),
      retryAfterSeconds: Math.max(
        Math.ceil((bucket.resetAt - now) / 1_000),
        1,
      ),
    };
  },
};

