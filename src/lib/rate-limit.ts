import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

import { hasEnv } from "@/lib/env";

/**
 * 5 contact submissions per IP per 10 minutes (sliding window).
 * Without Upstash keys (local dev) limiting is skipped.
 */
const limiter = hasEnv("UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN")
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "rl:contact",
      analytics: false,
    })
  : null;

export async function checkContactRateLimit(ip: string) {
  if (!limiter) return { ok: true as const, skipped: true };
  const { success } = await limiter.limit(ip);
  return { ok: success, skipped: false };
}

/** 5 admin sign-in attempts per IP per 10 minutes, so passwords can't be guessed by brute force. */
const loginLimiter = hasEnv("UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN")
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "rl:admin-login",
      analytics: false,
    })
  : null;

export async function checkLoginRateLimit(ip: string) {
  if (!loginLimiter) return { ok: true as const, skipped: true };
  const { success } = await loginLimiter.limit(ip);
  return { ok: success, skipped: false };
}

/**
 * One small Redis write for the health check. Better Stack calls the health check every few
 * minutes, which keeps a free-plan Upstash database from being archived for inactivity.
 * It must be a real read or write: Upstash does not count a bare PING as traffic, so a PING-only
 * check let the database get an inactivity notice anyway. The key expires after a day.
 * Gives up after 3 seconds so a slow Redis can't hang the check.
 */
export async function touchRedis(): Promise<"ok" | "not configured" | "unreachable"> {
  if (!hasEnv("UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN")) return "not configured";
  try {
    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("timed out after 3s")), 3000),
    );
    const reply = await Promise.race([
      Redis.fromEnv().set("health:heartbeat", new Date().toISOString(), { ex: 60 * 60 * 24 }),
      timeout,
    ]);
    return reply === "OK" ? "ok" : "unreachable";
  } catch (err) {
    console.error("[health] redis check failed:", err instanceof Error ? err.message : err);
    return "unreachable";
  }
}
