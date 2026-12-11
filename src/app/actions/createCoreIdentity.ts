'use server'

import { validateOwnership } from '@/lib/identity/validateOwnership'
import { getCoreIdCookie, setCoreIdCookie, setSessionCookie } from '@/lib/identity/cookie'
import {
  createCoreIdentity,
  findIdentityById,
  updateIdentityLocation,
  updateLastSeen
} from '@/lib/identity/coreId'
import {
  generateRecoveryCode,
  signSessionToken,
  hashSessionToken
} from '@/lib/identity/recoveryCode'
import { generateNickname, generateShortId } from '@/lib/identity/nicknames'
import { checkRateLimit } from '@/lib/identity/rateLimit'
import { getCoarseLocation } from '@/lib/geo'
import { headers } from 'next/headers'
import pool from '@/lib/db'
import type { CreateIdentityResult } from '@/types/identity'
import { hasLiveSession, issueSession } from '@/lib/identity/session'
import { validateUuid } from '@/lib/internalAuth'

export type { CreateIdentityResult }

export async function createCoreIdentityAction(): Promise<CreateIdentityResult> {
  try {
    const headerList = await headers()
    const ip =
      headerList.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1'

    const ownership = await validateOwnership()
    if (ownership.valid) {
      await updateLastSeen(ownership.coreId)
      const identity = await findIdentityById(ownership.coreId)
      if (identity) {
        if (!identity.signup_town && !identity.signup_country) {
          const { town, country } = getCoarseLocation(ip)
          if (town || country) {
            updateIdentityLocation(identity.id, town, country).catch(() => {})
          }
        }
        return {
          status: 'existing',
          coreId: identity.id,
          shortId: identity.short_id || identity.id.slice(0, 10),
          nickname: identity.nickname || 'Unknown Player',
          recoveryCode: identity.recovery_code
        }
      }
    }

    // A known cookie id is never replaced with a new identity
    const cookieCoreId = validateUuid(await getCoreIdCookie())
    const cookieIdentity = cookieCoreId
      ? await findIdentityById(cookieCoreId)
      : null
    if (cookieIdentity) {
      // A live session elsewhere means this device must restore with the recovery code
      if (await hasLiveSession(cookieIdentity.id)) {
        return {
          status: 'error',
          message:
            'Session expired on this device. Restore with your recovery code.'
        }
      }

      // Reattach a returning player whose session lapsed
      const sessionToken = await issueSession(cookieIdentity.id)
      await setCoreIdCookie(cookieIdentity.id)
      await setSessionCookie(sessionToken)
      await updateLastSeen(cookieIdentity.id)
      return {
        status: 'existing',
        coreId: cookieIdentity.id,
        shortId: cookieIdentity.short_id || cookieIdentity.id.slice(0, 10),
        nickname: cookieIdentity.nickname || 'Unknown Player',
        recoveryCode: cookieIdentity.recovery_code
      }
    }

    const allowed = checkRateLimit(ip, 'identity_creation', 5, 60 * 60 * 1000)
    if (!allowed) {
      return { status: 'rate_limited' }
    }

    // Site-wide cap against scripted account creation
    const globalAllowed = checkRateLimit(
      'global',
      'identity_creation',
      300,
      60 * 60 * 1000
    )
    if (!globalAllowed) {
      return { status: 'rate_limited' }
    }

    const recoveryCode = generateRecoveryCode()
    const nickname = generateNickname()
    const shortId = generateShortId()

    const { town, country } = getCoarseLocation(ip)

    const coreId = await createCoreIdentity(
      recoveryCode,
      nickname,
      shortId,
      town,
      country,
      'network'
    )

    // Store only the token hash server-side while keeping the signed token client-side
    const sessionToken = signSessionToken(coreId)
    const sessionTokenHash = hashSessionToken(sessionToken)
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

    await pool.query(
      `INSERT INTO validated_sessions (id, core_id, session_token, created_at, expires_at)
        VALUES (gen_random_uuid(), $1, $2, now(), $3)`,
      [coreId, sessionTokenHash, expiresAt]
    )

    await setCoreIdCookie(coreId)
    await setSessionCookie(sessionToken)

    return {
      status: 'created',
      coreId,
      shortId,
      nickname,
      recoveryCode
    }
  } catch (err) {
    console.error('[createCoreIdentityAction]', err)
    return {
      status: 'error',
      message: 'Identity creation failed. Please try again.'
    }
  }
}
