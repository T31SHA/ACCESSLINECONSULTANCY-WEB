import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const limiter =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Ratelimit({
        redis: Redis.fromEnv(),
        limiter: Ratelimit.slidingWindow(5, "10 m"),
        prefix: "alc:rl",
        analytics: false,
      })
    : null;

/** 5 submissions / 10 min per IP + route. Production fails closed without Upstash. */
export async function rateLimit(key: string) {
  if (!limiter) return { success: process.env.NODE_ENV !== "production" || (process.env.EMAIL_DRY_RUN === "1" && process.env.ALLOW_EMAIL_DRY_RUN === "1") };
  return limiter.limit(key);
}
