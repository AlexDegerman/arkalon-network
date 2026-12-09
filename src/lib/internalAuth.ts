import 'server-only'
import { timingSafeEqual } from 'crypto'

const SECRET = () => process.env.INTERNAL_SERVICE_SECRET ?? ''

export function checkInternalSecret(req: Request): boolean {
  const header = req.headers.get('x-internal-secret') ?? ''
  const secret = SECRET()
  if (!secret || !header) return false
  if (header.length !== secret.length) return false
  return timingSafeEqual(Buffer.from(header), Buffer.from(secret))
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/

export const APP_SLUG_RE = /^[a-z0-9-]{1,32}$/

export function validateUuid(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const lower = value.toLowerCase()
  return UUID_RE.test(lower) ? lower : null
}
