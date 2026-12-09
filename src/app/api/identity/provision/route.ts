import { NextResponse } from 'next/server'
import { createCoreIdentity } from '@/lib/identity/coreId'
import {
  generateRecoveryCode,
  signSessionToken,
  hashSessionToken
} from '@/lib/identity/recoveryCode'
import { generateNickname, generateShortId } from '@/lib/identity/nicknames'
import pool from '@/lib/db'
import { hasLiveSession, issueSession } from '@/lib/identity/session'
import { validateUuid } from '@/lib/internalAuth'

export async function POST(req: Request) {
  const authHeader = req.headers.get('x-internal-secret')
  if (authHeader !== process.env.INTERNAL_SERVICE_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string; sourceApp?: string } = {}
    try {
      body = await req.json()
    } catch {}

    const knownCoreId = validateUuid(body.coreId)
    if (knownCoreId) {
      const existing = await pool.query(
        `SELECT id, nickname, short_id FROM core_identities WHERE id = $1`,
        [knownCoreId]
      )
      if (existing.rows.length > 0) {
        const row = existing.rows[0]
        // Reattach a returning player whose session lapsed, never while a session is live
        const sessionToken = (await hasLiveSession(row.id))
          ? undefined
          : await issueSession(row.id)
        return NextResponse.json({
          success: true,
          coreId: row.id,
          nickname: row.nickname,
          shortId: row.short_id,
          ...(sessionToken ? { sessionToken } : {})
        })
      }
    }

    const recoveryCode = generateRecoveryCode()
    const nickname = generateNickname()
    const shortId = generateShortId()
    const sourceApp =
      typeof body.sourceApp === 'string' ? body.sourceApp.slice(0, 32) : null
    const coreId = await createCoreIdentity(
      recoveryCode,
      nickname,
      shortId,
      null,
      null,
      sourceApp
    )

    const sessionToken = signSessionToken(coreId)
    const sessionTokenHash = hashSessionToken(sessionToken)
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

    await pool.query(
      `INSERT INTO validated_sessions (id, core_id, session_token, created_at, expires_at)
        VALUES (gen_random_uuid(), $1, $2, now(), $3)`,
      [coreId, sessionTokenHash, expiresAt]
    )

    return NextResponse.json({
      success: true,
      coreId,
      sessionToken,
      nickname,
      shortId,
      recoveryCode
    })
  } catch (err) {
    console.error('[API /identity/provision]', err)
    return NextResponse.json({ error: 'Provisioning failed' }, { status: 500 })
  }
}
