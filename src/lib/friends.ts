import 'server-only'
import pool from '@/lib/db'
import { checkFriendsRateLimit } from '@/lib/friends/rateLimit'
import { checkFriendLimit, MAX_FRIENDS } from '@/lib/friendLimit'

type Friend = { coreId: string; shortId: string; nickname: string }

type FriendRequest = {
  id: string
  from: Friend
  to: Friend
  initiatedBy: string
  createdAt: string
}

function isShortId(query: string): boolean {
  return /^[2-9A-HJ-NP-Za-km-z]{10}$/.test(query)
}

function isNickname(query: string): boolean {
  return /^[a-zA-Z]{3,40}$/.test(query)
}

function buildFriend(row: {
  id: string
  short_id: string
  nickname: string
}): Friend {
  return { coreId: row.id, shortId: row.short_id, nickname: row.nickname }
}

export async function getFriends(coreId: string): Promise<Friend[]> {
  const result = await pool.query(
    `SELECT ci.id, ci.short_id, ci.nickname
      FROM friendships f
      JOIN core_identities ci
        ON ci.id = CASE WHEN f.user_a = $1 THEN f.user_b ELSE f.user_a END
      WHERE (f.user_a = $1 OR f.user_b = $1)
        AND f.status = 'accepted'
      ORDER BY ci.nickname ASC`,
    [coreId]
  )
  return result.rows.map(buildFriend)
}

export async function getPending(
  coreId: string
): Promise<{ incoming: FriendRequest[]; outgoing: FriendRequest[] }> {
  const result = await pool.query(
    `SELECT
        f.id AS request_id,
        f.initiated_by,
        f.created_at,
        f.user_a,
        f.user_b,
        a.id AS a_id, a.short_id AS a_short_id, a.nickname AS a_nickname,
        b.id AS b_id, b.short_id AS b_short_id, b.nickname AS b_nickname
      FROM friendships f
      JOIN core_identities a ON a.id = f.user_a
      JOIN core_identities b ON b.id = f.user_b
      WHERE (f.user_a = $1 OR f.user_b = $1)
        AND f.status = 'pending'
      ORDER BY f.created_at DESC`,
    [coreId]
  )

  const incoming: FriendRequest[] = []
  const outgoing: FriendRequest[] = []

  for (const row of result.rows) {
    const fromFriend =
      row.initiated_by === row.a_id
        ? {
            coreId: row.a_id,
            shortId: row.a_short_id,
            nickname: row.a_nickname
          }
        : {
            coreId: row.b_id,
            shortId: row.b_short_id,
            nickname: row.b_nickname
          }
    const toFriend =
      row.initiated_by === row.a_id
        ? {
            coreId: row.b_id,
            shortId: row.b_short_id,
            nickname: row.b_nickname
          }
        : {
            coreId: row.a_id,
            shortId: row.a_short_id,
            nickname: row.a_nickname
          }

    const req: FriendRequest = {
      id: row.request_id,
      from: fromFriend,
      to: toFriend,
      initiatedBy: row.initiated_by,
      createdAt: new Date(row.created_at).toISOString()
    }

    if (row.initiated_by === coreId) {
      outgoing.push(req)
    } else {
      incoming.push(req)
    }
  }

  return { incoming, outgoing }
}

export async function sendRequest(
  coreId: string,
  query: string,
  shortIdFallback?: string
): Promise<{ success: boolean; error?: string }> {
  // Rate limit
  if (!checkFriendsRateLimit(coreId, 'friend_request', 10, 60_000)) {
    return { success: false, error: 'Too many requests, try again soon' }
  }

  const rawQuery = query?.trim()
  const rawFallback = shortIdFallback?.trim()
  const trimmed =
    rawQuery && rawQuery.length > 0 ? rawQuery : (rawFallback ?? '')
  if (!trimmed || trimmed.length < 1 || trimmed.length > 40) {
    return { success: false, error: 'Player not found' }
  }

  // Find target player
  let targetRows: { id: string; short_id: string; nickname: string }[]

  if (isShortId(trimmed)) {
    const result = await pool.query(
      `SELECT id, short_id, nickname FROM core_identities WHERE short_id = $1`,
      [trimmed]
    )
    targetRows = result.rows
  } else if (isNickname(trimmed)) {
    const result = await pool.query(
      `SELECT id, short_id, nickname FROM core_identities WHERE lower(nickname) = lower($1)`,
      [trimmed]
    )
    targetRows = result.rows
  } else {
    return { success: false, error: 'Player not found' }
  }

  if (targetRows.length === 0) {
    return { success: false, error: 'Player not found' }
  }
  if (targetRows.length > 1) {
    return {
      success: false,
      error: 'Several players use that nickname, use their Short ID'
    }
  }

  const targetId = targetRows[0].id

  // Self check
  if (targetId === coreId) {
    return { success: false, error: 'You cannot add yourself' }
  }

  // Check existing relationship
  const existing = await pool.query(
    `SELECT id, status, initiated_by
      FROM friendships
      WHERE user_a = LEAST($1::uuid, $2::uuid)
        AND user_b = GREATEST($1::uuid, $2::uuid)`,
    [coreId, targetId]
  )

  if (existing.rows.length > 0) {
    const row = existing.rows[0]
    if (row.status === 'accepted') {
      return { success: false, error: 'Already friends' }
    }
    if (row.status === 'blocked') {
      return { success: false, error: 'Could not send request' }
    }
    if (row.status === 'pending') {
      if (row.initiated_by === coreId) {
        return { success: false, error: 'Request already sent' }
      }
      // Mutual request -- auto-accept if both under friend limit
      if (!(await checkFriendLimit(coreId))) {
        return {
          success: false,
          error: `You have reached the friend limit (${MAX_FRIENDS}).`
        }
      }
      if (!(await checkFriendLimit(targetId))) {
        return {
          success: false,
          error: 'This player has reached their friend limit.'
        }
      }
      const accepted = await pool.query(
        `UPDATE friendships
          SET status = 'accepted', accepted_at = NOW()
          WHERE id = $1
            AND status = 'pending'`,
        [row.id]
      )
      if ((accepted.rowCount ?? 0) === 0) {
        return { success: false, error: 'Could not send request' }
      }
      return { success: true }
    }
  }

  if (!(await checkFriendLimit(coreId))) {
    return {
      success: false,
      error: `You have reached the friend limit (${MAX_FRIENDS}).`
    }
  }
  if (!(await checkFriendLimit(targetId))) {
    return {
      success: false,
      error: 'This player has reached their friend limit.'
    }
  }

  // Insert new pending request
  try {
    await pool.query(
      `INSERT INTO friendships (id, user_a, user_b, status, initiated_by, created_at)
        VALUES (gen_random_uuid(), LEAST($1::uuid, $2::uuid), GREATEST($1::uuid, $2::uuid), 'pending', $1, NOW())`,
      [coreId, targetId]
    )
  } catch (err: unknown) {
    // Handle unique constraint race (two simultaneous inserts)
    if (
      err &&
      typeof err === 'object' &&
      'code' in err &&
      (err as { code: string }).code === '23505'
    ) {
      return { success: false, error: 'Request already sent' }
    }
    throw err
  }

  return { success: true }
}

export async function respondToRequest(
  coreId: string,
  requestId: string,
  accept: boolean
): Promise<{ success: boolean; error?: string }> {
  if (accept) {
    const pendingReq = await pool.query<{ user_a: string; user_b: string }>(
      `SELECT user_a, user_b
      FROM friendships
      WHERE id = $1::uuid
        AND status = 'pending'
        AND initiated_by != $2::uuid
        AND (user_a = $2::uuid OR user_b = $2::uuid)`,
      [requestId, coreId]
    )
    if (pendingReq.rows.length === 0) {
      return { success: false, error: 'This request is no longer available' }
    }
    const otherId =
      pendingReq.rows[0].user_a === coreId
        ? pendingReq.rows[0].user_b
        : pendingReq.rows[0].user_a

    if (!(await checkFriendLimit(coreId))) {
      return {
        success: false,
        error: `You have reached the friend limit (${MAX_FRIENDS}).`
      }
    }
    if (!(await checkFriendLimit(otherId))) {
      return {
        success: false,
        error: 'This player has reached their friend limit.'
      }
    }

    const result = await pool.query(
      `UPDATE friendships
        SET status = 'accepted', accepted_at = NOW()
        WHERE id = $1
          AND status = 'pending'
          AND initiated_by != $2
          AND (user_a = $2 OR user_b = $2)
        RETURNING id`,
      [requestId, coreId]
    )
    if ((result.rowCount ?? 0) === 0) {
      return { success: false, error: 'This request is no longer available' }
    }
    return { success: true }
  } else {
    const result = await pool.query(
      `DELETE FROM friendships
        WHERE id = $1
          AND status = 'pending'
          AND initiated_by != $2
          AND (user_a = $2 OR user_b = $2)
        RETURNING id`,
      [requestId, coreId]
    )
    if ((result.rowCount ?? 0) === 0) {
      return { success: false, error: 'This request is no longer available' }
    }
    return { success: true }
  }
}

export async function removeFriend(
  coreId: string,
  otherCoreId: string
): Promise<{ success: boolean; error?: string }> {
  const result = await pool.query(
    `DELETE FROM friendships
      WHERE user_a = LEAST($1::uuid, $2::uuid)
        AND user_b = GREATEST($1::uuid, $2::uuid)
        AND status = 'accepted'
      RETURNING id`,
    [coreId, otherCoreId]
  )
  if ((result.rowCount ?? 0) === 0) {
    return { success: false, error: 'You are not friends with this player' }
  }
  return { success: true }
}

export async function cancelRequest(
  coreId: string,
  requestId: string
): Promise<{ success: boolean; error?: string }> {
  const result = await pool.query(
    `DELETE FROM friendships
      WHERE id = $1
        AND status = 'pending'
        AND initiated_by = $2
      RETURNING id`,
    [requestId, coreId]
  )
  if ((result.rowCount ?? 0) === 0) {
    return { success: false, error: 'This request is no longer available' }
  }
  return { success: true }
}

export async function blockUser(
  coreId: string,
  otherCoreId: string
): Promise<{ success: boolean; error?: string }> {
  if (coreId === otherCoreId) {
    return { success: false, error: 'You cannot block yourself' }
  }

  try {
    await pool.query(
      `INSERT INTO friendships (id, user_a, user_b, status, initiated_by, created_at)
        VALUES (gen_random_uuid(), LEAST($1::uuid, $2::uuid), GREATEST($1::uuid, $2::uuid), 'blocked', $1, NOW())
        ON CONFLICT (user_a, user_b) DO UPDATE
        SET status = 'blocked',
            initiated_by = $1,
            accepted_at = NULL
        WHERE friendships.status != 'blocked'
          OR friendships.initiated_by = $1`,
      [coreId, otherCoreId]
    )
  } catch (err: unknown) {
    // Unknown player (foreign key violation)
    if (
      err &&
      typeof err === 'object' &&
      'code' in err &&
      (err as { code: string }).code === '23503'
    ) {
      return { success: false, error: 'Player not found' }
    }
    throw err
  }
  return { success: true }
}

export async function unblockUser(
  coreId: string,
  otherCoreId: string
): Promise<{ success: boolean; error?: string }> {
  const result = await pool.query(
    `DELETE FROM friendships
      WHERE user_a = LEAST($1::uuid, $2::uuid)
        AND user_b = GREATEST($1::uuid, $2::uuid)
        AND status = 'blocked'
        AND initiated_by = $1
      RETURNING id`,
    [coreId, otherCoreId]
  )
  if ((result.rowCount ?? 0) === 0) {
    return { success: false, error: 'This player is not blocked' }
  }
  return { success: true }
}

export async function getBlocked(coreId: string): Promise<Friend[]> {
  const result = await pool.query(
    `SELECT ci.id, ci.short_id, ci.nickname
      FROM friendships f
      JOIN core_identities ci
        ON ci.id = CASE WHEN f.user_a = $1 THEN f.user_b ELSE f.user_a END
      WHERE (f.user_a = $1 OR f.user_b = $1)
        AND f.status = 'blocked'
        AND f.initiated_by = $1
      ORDER BY ci.nickname ASC`,
    [coreId]
  )
  return result.rows.map(buildFriend)
}
