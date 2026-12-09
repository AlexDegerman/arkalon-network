import { NextResponse } from 'next/server'
import pool from '@/lib/db'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import {
  verifySessionToken,
  hashSessionToken
} from '@/lib/identity/recoveryCode'

const MAX_TOKEN_LENGTH = 512

// Lets satellites confirm a session cookie before acting for a player
export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string; sessionToken?: string } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    const sessionToken =
      typeof body.sessionToken === 'string' ? body.sessionToken : ''
    if (!coreId || !sessionToken || sessionToken.length > MAX_TOKEN_LENGTH) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const tokenPayload = verifySessionToken(sessionToken)
    if (
      !tokenPayload ||
      tokenPayload.coreId.toLowerCase() !== coreId.toLowerCase()
    ) {
      return NextResponse.json({ valid: false })
    }

    const result = await pool.query(
      `SELECT 1
      FROM validated_sessions
      WHERE core_id = $1::uuid
        AND session_token = $2
        AND expires_at > now()
      LIMIT 1`,
      [coreId, hashSessionToken(sessionToken)]
    )

    return NextResponse.json({ valid: result.rows.length > 0 })
  } catch (err) {
    console.error('[API /identity/verify]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
