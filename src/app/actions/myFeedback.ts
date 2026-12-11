'use server'

import { validateOwnership } from '@/lib/identity/validateOwnership'
import { findIdentityById } from '@/lib/identity/coreId'
import { isBanned } from '@/lib/bans'
import { sendDiscordWebhook } from '@/lib/discord'
import { buildFeedbackEmbed } from '@/lib/feedbackDiscord'
import {
  addPlayerMessage,
  cleanFeedbackBody,
  closeThread,
  getThread,
  getUnreadCount,
  isFeedbackRateLimited,
  listThreads,
  markThreadRead
} from '@/lib/feedback'
import type {
  FeedbackActionResult,
  FeedbackThread,
  FeedbackThreadSummary
} from '@/types/feedback'

const SIGNED_OUT = 'Not signed in.'
const INVALID_REQUEST = 'Invalid request.'
const NOT_FOUND = 'Feedback not found.'
const CLOSED = 'This thread is closed.'
const NETWORK_ERROR = 'Could not reach the network. Try again.'

function isThreadNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

async function currentCoreId(): Promise<string | null> {
  const ownership = await validateOwnership()
  return ownership.valid ? ownership.coreId : null
}

export async function getMyFeedbackAction(): Promise<FeedbackThreadSummary[]> {
  try {
    const coreId = await currentCoreId()
    if (!coreId) return []
    return await listThreads(coreId)
  } catch (err) {
    console.error('[getMyFeedbackAction]', err)
    return []
  }
}

export async function getMyThreadAction(
  number: number
): Promise<FeedbackThread | null> {
  try {
    if (!isThreadNumber(number)) return null
    const coreId = await currentCoreId()
    if (!coreId) return null
    const thread = await getThread(number, coreId)
    if (thread) await markThreadRead(coreId, number)
    return thread
  } catch (err) {
    console.error('[getMyThreadAction]', err)
    return null
  }
}

export async function sendFollowUpAction(
  number: number,
  body: string
): Promise<FeedbackActionResult> {
  try {
    const clean = cleanFeedbackBody(body)
    if (!isThreadNumber(number) || !clean) {
      return { success: false, error: INVALID_REQUEST }
    }
    const coreId = await currentCoreId()
    if (!coreId) return { success: false, error: SIGNED_OUT }

    if (await isBanned(coreId, 'feedback')) {
      return {
        success: false,
        error: 'Your identity has been restricted from submitting feedback.'
      }
    }
    if (await isFeedbackRateLimited(coreId)) {
      return {
        success: false,
        error: 'Too much feedback in a short time. Try again later.'
      }
    }

    const webhookUrl = process.env.DISCORD_FEEDBACK_WEBHOOK_URL
    if (!webhookUrl) {
      console.error(
        '[sendFollowUpAction] DISCORD_FEEDBACK_WEBHOOK_URL is not set'
      )
      return { success: false, error: 'Server configuration error.' }
    }

    const thread = await addPlayerMessage(coreId, number, clean)
    if (!thread) {
      const existing = await getThread(number, coreId)
      return {
        success: false,
        error: existing?.status === 'closed' ? CLOSED : NOT_FOUND
      }
    }

    const identity = await findIdentityById(coreId)
    const embed = buildFeedbackEmbed({
      appSlug: thread.appSlug,
      category: thread.category,
      body: clean,
      nickname: identity?.nickname ?? 'Anonymous',
      shortId: identity?.short_id || 'n/a',
      coreId,
      number,
      followUp: true
    })

    // The follow-up is already saved in the thread, so a webhook failure is only logged
    const sent = await sendDiscordWebhook({
      webhookUrl,
      payload: { embeds: [embed] }
    })
    if (!sent) console.error('[sendFollowUpAction] Discord webhook failed')

    return { success: true }
  } catch (err) {
    console.error('[sendFollowUpAction]', err)
    return { success: false, error: NETWORK_ERROR }
  }
}

export async function closeMyThreadAction(
  number: number
): Promise<FeedbackActionResult> {
  try {
    if (!isThreadNumber(number)) {
      return { success: false, error: INVALID_REQUEST }
    }
    const coreId = await currentCoreId()
    if (!coreId) return { success: false, error: SIGNED_OUT }
    const closed = await closeThread(number, coreId)
    return closed ? { success: true } : { success: false, error: NOT_FOUND }
  } catch (err) {
    console.error('[closeMyThreadAction]', err)
    return { success: false, error: NETWORK_ERROR }
  }
}

export async function getFeedbackUnreadAction(): Promise<number> {
  try {
    const coreId = await currentCoreId()
    if (!coreId) return 0
    return await getUnreadCount(coreId)
  } catch (err) {
    console.error('[getFeedbackUnreadAction]', err)
    return 0
  }
}
