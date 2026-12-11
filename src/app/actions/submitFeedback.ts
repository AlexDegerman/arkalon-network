'use server'
import { validateOwnership } from '@/lib/identity/validateOwnership'
import { findIdentityById } from '@/lib/identity/coreId'
import { OwnershipResult } from '@/types/identity'
import { isBanned } from '@/lib/bans'
import { sendDiscordWebhook } from '@/lib/discord'
import { APP_SLUG_RE } from '@/lib/internalAuth'
import { buildFeedbackEmbed } from '@/lib/feedbackDiscord'
import { isFeedbackCategory } from '@/constants/feedback'
import {
  cleanFeedbackBody,
  createThread,
  deleteThread,
  isFeedbackRateLimited,
  purgeExpiredThreads
} from '@/lib/feedback'

export type SubmitFeedbackResult =
  | { status: 'success'; number: number | null }
  | { status: 'banned' }
  | { status: 'error'; message: string }

export async function submitFeedbackAction(
  formData: FormData
): Promise<SubmitFeedbackResult> {
  try {
    const category = formData.get('category')
    const message = cleanFeedbackBody(formData.get('message'))
    const rawSlug = (formData.get('appSlug') as string) || 'any'
    const appSlug = APP_SLUG_RE.test(rawSlug) ? rawSlug : 'any'
    const screenshot = formData.get('screenshot') as File | null
    const hasScreenshot = Boolean(screenshot && screenshot.size > 0)

    if (!message) {
      return { status: 'error', message: 'Message is required.' }
    }
    if (!isFeedbackCategory(category)) {
      return { status: 'error', message: 'Invalid category.' }
    }

    let nickname = 'Anonymous'
    let shortId = 'n/a'
    let location: string | undefined
    let ownership: OwnershipResult | null = null

    try {
      ownership = await validateOwnership()
      if (ownership?.valid) {
        const identity = await findIdentityById(ownership.coreId)
        if (identity) {
          nickname = identity.nickname
          shortId = identity.short_id || 'n/a'
          location =
            [identity.signup_town, identity.signup_country]
              .filter(Boolean)
              .join(', ') || undefined
        }
      }
    } catch {}

    const webhookUrl = process.env.DISCORD_FEEDBACK_WEBHOOK_URL
    if (!webhookUrl) {
      console.error(
        '[submitFeedbackAction] DISCORD_FEEDBACK_WEBHOOK_URL is not set'
      )
      return { status: 'error', message: 'Server configuration error.' }
    }

    if (category === 'deletion' && !ownership?.valid) {
      return {
        status: 'error',
        message: 'Account deletion requests need a signed-in identity.'
      }
    }

    if (ownership?.valid) {
      const banned = await isBanned(ownership.coreId, 'feedback')
      if (banned) {
        return { status: 'banned' }
      }
      if (await isFeedbackRateLimited(ownership.coreId)) {
        return {
          status: 'error',
          message: 'Too much feedback in a short time. Try again later.'
        }
      }
    }

    if (screenshot && hasScreenshot) {
      if (screenshot.size > 5 * 1024 * 1024) {
        return { status: 'error', message: 'Screenshot must be under 5MB.' }
      }
      if (
        !['image/png', 'image/jpeg', 'image/webp'].includes(screenshot.type)
      ) {
        return {
          status: 'error',
          message: 'Only PNG, JPG, and WEBP images are allowed.'
        }
      }
    }

    // Signed-out feedback still reaches Discord, but has no thread to reply in
    const thread = ownership?.valid
      ? await createThread({
          coreId: ownership.coreId,
          appSlug,
          category,
          body: message,
          hasScreenshot
        })
      : null

    const embed = buildFeedbackEmbed({
      appSlug,
      category,
      body: message,
      nickname,
      shortId,
      location,
      coreId: ownership?.valid ? ownership.coreId : undefined,
      number: thread?.number
    })

    const sent = await sendDiscordWebhook({
      webhookUrl,
      payload: { embeds: [embed] },
      file: screenshot
    })

    if (!sent) {
      if (thread) await deleteThread(thread.id)
      return {
        status: 'error',
        message: 'Discord webhook error.'
      }
    }

    purgeExpiredThreads()
    return { status: 'success', number: thread?.number ?? null }
  } catch (err) {
    console.error('[submitFeedbackAction]', err)
    const errorMessage = err instanceof Error ? err.message : 'Unknown error'
    return {
      status: 'error',
      message: `Failed to submit feedback: ${errorMessage}`
    }
  }
}
