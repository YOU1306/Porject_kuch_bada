import { Redis } from '@upstash/redis'

/**
 * Singleton Redis client setup
 */
const createRedisClient = () => {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    return new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  }
  return null
}

const globalForRedis = globalThis as unknown as {
  redis: ReturnType<typeof createRedisClient> | undefined
}

export const redis = globalForRedis.redis ?? createRedisClient()

if (process.env.NODE_ENV !== 'production') globalForRedis.redis = redis

/**
 * Helper to fetch from cache, fallback to callback if missing or if Redis is unavailable.
 */
export async function fetchWithCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlSeconds: number = 3600
): Promise<T> {
  // If Redis is not configured, just return the data directly
  if (!redis) {
    return fetcher()
  }

  try {
    const cached = await redis.get<T>(key)
    if (cached) return cached

    const data = await fetcher()
    await redis.set(key, data, { ex: ttlSeconds })
    return data
  } catch (error) {
    console.error(`[Redis] Error fetching ${key}:`, error)
    // Fallback gracefully on cache error
    return fetcher()
  }
}
