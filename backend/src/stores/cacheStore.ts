export interface CacheEntry<T> {
  data: T
  createdAt: number
  expiresAt: number
}

export interface CacheStore<T> {
  get(key: string): T | undefined
  set(key: string, data: T): void
  deleteExpired(): void
}

export function startCacheCleanup<T>(store: CacheStore<T>, intervalMs: number): () => void {
  const timer = setInterval(() => store.deleteExpired(), intervalMs)
  timer.unref()

  return () => clearInterval(timer)
}

export function createCacheStore<T>(ttlMs: number, now: () => number = Date.now): CacheStore<T> {
  const cache: Record<string, CacheEntry<T>> = {}

  function deleteExpired(): void {
    const currentTime = now()
    Object.keys(cache).forEach(key => {
      if (cache[key].expiresAt <= currentTime) delete cache[key]
    })
  }

  return {
    get(key) {
      const entry = cache[key]
      if (entry === undefined) return undefined
      if (entry.expiresAt <= now()) {
        delete cache[key]
        return undefined
      }

      return entry.data
    },
    set(key, data) {
      const createdAt = now()
      cache[key] = {
        data,
        createdAt,
        expiresAt: createdAt + ttlMs,
      }
    },
    deleteExpired,
  }
}
