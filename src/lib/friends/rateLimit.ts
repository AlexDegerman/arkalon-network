import 'server-only'

type Entry = {
  count: number
  windowStart: number
}

type FriendsRateLimitStore = {
  map: Map<string, Entry>
  checksSinceCleanup: number
}

const MAX_ENTRIES = 10_000
const CLEANUP_INTERVAL = 100
const MAX_WINDOW_MS = 60 * 60 * 1000

const g = globalThis as unknown as {
  __friendsRateLimit?: FriendsRateLimitStore
}

function getStore(): FriendsRateLimitStore {
  if (!g.__friendsRateLimit) {
    g.__friendsRateLimit = { map: new Map(), checksSinceCleanup: 0 }
  }
  return g.__friendsRateLimit
}

function cleanup(store: FriendsRateLimitStore): void {
  const now = Date.now()
  for (const [key, entry] of store.map) {
    if (now - entry.windowStart >= MAX_WINDOW_MS) {
      store.map.delete(key)
    }
  }
}

export function checkFriendsRateLimit(
  coreId: string,
  action: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const store = getStore()

  store.checksSinceCleanup++
  if (store.checksSinceCleanup >= CLEANUP_INTERVAL) {
    store.checksSinceCleanup = 0
    cleanup(store)
  }

  const key = `${action}:${coreId}`
  const now = Date.now()
  const entry = store.map.get(key)

  if (!entry || now - entry.windowStart >= windowMs) {
    store.map.set(key, { count: 1, windowStart: now })
    if (store.map.size > MAX_ENTRIES) {
      const oldest = store.map.keys().next().value
      if (oldest) store.map.delete(oldest)
    }
    return true
  }

  if (entry.count >= maxRequests) {
    return false
  }

  store.map.set(key, { count: entry.count + 1, windowStart: entry.windowStart })
  return true
}
