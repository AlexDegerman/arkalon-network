import { RateLimitResult } from '@/types/ai'
import 'server-only'

const RATE_LIMIT = 5 // 5 requests per minute
const VIOLATION_WINDOW_MS = 2 * 60 * 60 * 1000 // 2 hours

interface RateLimitState {
  requestTimestamps: number[]
  cooldownUntil: number
  violations: number[]
}

const rateLimitMap = new Map<string, RateLimitState>()

// IPv6 users hold a whole /64 block, so limits key on the block, not the address
export function rateLimitKey(ip: string): string {
  if (!ip.includes(':')) return ip

  // IPv4-mapped IPv6 such as ::ffff:1.2.3.4
  if (ip.includes('.')) return ip.slice(ip.lastIndexOf(':') + 1)

  const [head, tail = ''] = ip.split('::')
  const headParts = head ? head.split(':') : []
  const tailParts = tail ? tail.split(':') : []
  const missing = Math.max(0, 8 - headParts.length - tailParts.length)
  const parts = [
    ...headParts,
    ...Array<string>(missing).fill('0'),
    ...tailParts
  ]
  return `${parts.slice(0, 4).join(':').toLowerCase()}::/64`
}

export function checkRateLimit(ip: string): RateLimitResult {
  const now = Date.now()

  const userState: RateLimitState = rateLimitMap.get(ip) ?? {
    requestTimestamps: [],
    cooldownUntil: 0,
    violations: []
  }

  if (now < userState.cooldownUntil) {
    return { allowed: false, error: 'RATE_LIMITED' }
  }

  userState.requestTimestamps = userState.requestTimestamps.filter(
    (t) => now - t < 60 * 1000
  )

  if (userState.requestTimestamps.length >= RATE_LIMIT) {
    userState.violations = userState.violations.filter(
      (t) => now - t < VIOLATION_WINDOW_MS
    )
    userState.violations.push(now)
    const violationCount = userState.violations.length

    const cooldownDuration =
      violationCount === 1
        ? 1 * 60 * 1000
        : violationCount === 2
          ? 5 * 60 * 1000
          : violationCount === 3
            ? 15 * 60 * 1000
            : 60 * 60 * 1000

    userState.cooldownUntil = now + cooldownDuration
    userState.requestTimestamps = []
    rateLimitMap.set(ip, userState)
    return { allowed: false, error: 'RATE_LIMITED' }
  }

  userState.requestTimestamps.push(now)
  rateLimitMap.set(ip, userState)
  return { allowed: true }
}

// Daily caps keep the paid AI budget safe from scripted draining
// 80 answers at the largest possible request stay under the monthly cap
const DAILY_LIMIT_PER_IP = 15
const GLOBAL_DAILY_LIMIT = 80

interface DailyCount {
  day: string
  count: number
}

const dailyMap = new Map<string, DailyCount>()
let globalDaily: DailyCount = { day: '', count: 0 }

function utcDay(): string {
  return new Date().toISOString().slice(0, 10)
}

// Counts only generated answers, so cached and canned replies cost nothing
export function checkDailyBudget(ip: string): boolean {
  const day = utcDay()
  if (globalDaily.day !== day) {
    globalDaily = { day, count: 0 }
  }
  if (globalDaily.count >= GLOBAL_DAILY_LIMIT) {
    return false
  }

  const entry = dailyMap.get(ip)
  const ipCount = entry && entry.day === day ? entry.count : 0
  if (ipCount >= DAILY_LIMIT_PER_IP) {
    return false
  }

  dailyMap.set(ip, { day, count: ipCount + 1 })
  globalDaily.count++
  return true
}

let budgetAlertDay = ''

// True once per UTC day after the site-wide cap is reached, so the alert fires only once
export function consumeBudgetAlert(): boolean {
  const day = utcDay()
  if (globalDaily.day !== day || globalDaily.count < GLOBAL_DAILY_LIMIT) {
    return false
  }
  if (budgetAlertDay === day) return false
  budgetAlertDay = day
  return true
}

export function pruneRateLimiter(): void {
  const now = Date.now()
  for (const [ip, state] of rateLimitMap.entries()) {
    state.requestTimestamps = state.requestTimestamps.filter(
      (t) => now - t < 60 * 1000
    )
    state.violations = state.violations.filter(
      (t) => now - t < VIOLATION_WINDOW_MS
    )
    const isActive =
      now < state.cooldownUntil ||
      state.requestTimestamps.length > 0 ||
      state.violations.length > 0
    if (!isActive) rateLimitMap.delete(ip)
  }
  if (rateLimitMap.size > 1000) rateLimitMap.clear()

  const day = utcDay()
  for (const [ip, entry] of dailyMap.entries()) {
    if (entry.day !== day) dailyMap.delete(ip)
  }
}

if (process.env.NODE_ENV !== 'test') {
  const timer = setInterval(pruneRateLimiter, 1000 * 60 * 60)
  timer.unref()
}
