import 'server-only'
import { createHmac, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'

const ADMIN_COOKIE = 'arkalon_feedback_admin'
const THIRTY_DAYS = 60 * 60 * 24 * 30

// Derived from the admin key, so rotating the key signs every admin out
function adminToken(): string | null {
  const key = process.env.FEEDBACK_ADMIN_KEY
  if (!key) return null
  return createHmac('sha256', key).update('feedback-admin').digest('hex')
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  return timingSafeEqual(Buffer.from(a), Buffer.from(b))
}

export function checkAdminKey(key: unknown): boolean {
  const expected = process.env.FEEDBACK_ADMIN_KEY
  if (!expected || typeof key !== 'string') return false
  return safeEqual(key, expected)
}

// Host-only and scoped to /admin, so satellite apps never receive it
export async function setAdminCookie(): Promise<void> {
  const token = adminToken()
  if (!token) return
  const cookieStore = await cookies()
  cookieStore.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'lax',
    path: '/admin',
    maxAge: THIRTY_DAYS
  })
}

export async function isFeedbackAdmin(): Promise<boolean> {
  const token = adminToken()
  if (!token) return false
  const cookieStore = await cookies()
  const value = cookieStore.get(ADMIN_COOKIE)?.value
  return typeof value === 'string' && safeEqual(value, token)
}
