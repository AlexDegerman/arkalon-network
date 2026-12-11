'use server'

import { z } from 'zod'
import { headers } from 'next/headers'
import { createHash } from 'crypto'
import { checkRateLimit, checkDailyBudget, rateLimitKey, consumeBudgetAlert } from './rateLimiter'
import { buildContext } from './contextBuilder'
import { generateWithFallback } from './fallbackModel'
import { getCached, setCache } from './cache'
import { ArkalonQueryResult, ChatMessage } from '@/types/ai'
import { alertBudgetExhausted, logQueryToDiscord } from './discordWebhook'
import { validateOwnership } from '@/lib/identity/validateOwnership'
import { findIdentityById, updateIdentityLocation } from '@/lib/identity/coreId'
import { isBanned } from '@/lib/bans'
import { getCoarseLocation } from '../geo'
import { incrementNexusCounter } from '@/lib/nexusCounters'

// Answers are 2 to 3 sentences, so longer assistant turns can only be forged
const MessageSchema = z.discriminatedUnion('role', [
  z.object({ role: z.literal('user'), content: z.string().min(1).max(500) }),
  z.object({
    role: z.literal('assistant'),
    content: z.string().min(1).max(1200)
  })
])

// Three player turns at most: user, assistant, user, assistant, user
const ConversationSchema = z.array(MessageSchema).min(1).max(5)

const REAL_MONEY_PATTERNS = [
  /\bcash(ing)?[\s-]?out\b/,
  /\bpaypal\b/,
  /\bbank (transfer|account)\b/,
  /\breal[\s-](money|cash)\b/,
  /\b(for|into|to) (real )?cash\b/,
  /\b(buy|buying|purchase|purchasing) (more )?points\b/,
  /\bwithdraw(al|ing)?\b.*\b(money|cash|points|funds|winnings)\b/
]

const REAL_MONEY_OVERRIDE =
  'Points are strictly virtual and hold zero value in your world. They exist only for rank and for the colors they earn, and no real money passes through any Arkalon construct.'

function hasRealMoneyIntent(query: string): boolean {
  const q = query.toLowerCase()
  return REAL_MONEY_PATTERNS.some((pattern) => pattern.test(q))
}

export async function queryArkalonAction(
  messages: ChatMessage[]
): Promise<ArkalonQueryResult> {
  try {
    const parsed = ConversationSchema.safeParse(messages)
    if (!parsed.success) {
      return { status: 'error', message: 'Invalid query format.' }
    }

    const userTurns = parsed.data.filter((m) => m.role === 'user').length
    const lastMessage = parsed.data[parsed.data.length - 1]
    if (userTurns > 3 || lastMessage.role !== 'user') {
      return { status: 'error', message: 'Invalid query format.' }
    }

    const latestMessage = lastMessage.content.trim()

    if (hasRealMoneyIntent(latestMessage)) {
      incrementNexusCounter('ai_queries')
      return {
        status: 'success',
        response: REAL_MONEY_OVERRIDE,
        source: 'Arkalon Network'
      }
    }

    const headerList = await headers()
    const ip =
      headerList.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '127.0.0.1'

    const limitKey = rateLimitKey(ip)
    const rateResult = checkRateLimit(limitKey)
    if (!rateResult.allowed) {
      return { status: 'rate_limited' }
    }

    let nickname: string | undefined
    let coreId: string | undefined
    let location: string | undefined
    let authReason: string | undefined
    try {
      const ownership = await validateOwnership()
      if (!ownership.valid) {
        authReason = ownership.reason
      }
      if (ownership.valid) {
        coreId = ownership.coreId
        const banned = await isBanned(ownership.coreId, 'ai')
        if (banned) {
          return {
            status: 'error',
            message: 'Your Arkalon AI access has been restricted.'
          }
        }
        const identity = await findIdentityById(ownership.coreId)
        if (identity) {
          nickname = identity.nickname
          let town = identity.signup_town
          let country = identity.signup_country
          if (!town && !country) {
            const geo = getCoarseLocation(ip)
            town = geo.town
            country = geo.country
            if (town || country) {
              updateIdentityLocation(ownership.coreId, town, country).catch(
                () => {}
              )
            }
          }
          location = [town, country].filter(Boolean).join(', ') || undefined
        }
      }
    } catch (err) {
      console.error('[queryArkalonAction:identity]', err)
      authReason = 'error'
    }

    const userTurnCount = parsed.data.filter((m) => m.role === 'user').length

    // Cache first-turn queries without conversation context
    const isFirstTurn = parsed.data.length === 1
    const cacheKey = createHash('sha256')
      .update(latestMessage.toLowerCase().trim())
      .digest('hex')

    if (isFirstTurn) {
      const cached = getCached(cacheKey)
      if (cached) {
        logQueryToDiscord({
          userPrompt: latestMessage,
          aiResponse: cached.response,
          source: cached.source,
          turnCount: userTurnCount,
          nickname,
          coreId,
          location,
          authReason
        }).catch(() => {})

        incrementNexusCounter('ai_queries')
        return {
          status: 'success',
          response: cached.response,
          source: cached.source
        }
      }
    }
    // Daily caps protect the paid AI budget; cached answers stay free
    if (!checkDailyBudget(limitKey)) {
      if (consumeBudgetAlert()) {
        alertBudgetExhausted().catch(() => {})
      }
      return { status: 'rate_limited' }
    }

    const priorQuery = parsed.data
      .slice(0, -1)
      .filter((m) => m.role === 'user')
      .map((m) => m.content.toLowerCase())
      .join(' ')
    const { context, source: fallbackSource } = await buildContext(
      latestMessage,
      userTurnCount,
      priorQuery
    )
    const rawResponse = await generateWithFallback(parsed.data, context)

    const sourceMatch = rawResponse.match(/\[SOURCE:\s*([^\]]+)\]/i)
    const source = sourceMatch ? sourceMatch[1].trim() : fallbackSource
    const response = rawResponse.replace(/\[SOURCE:\s*[^\]]+\]/i, '').trim()

    if (isFirstTurn) {
      setCache(cacheKey, response, source)
    }

    ;(async () => {
      await logQueryToDiscord({
        userPrompt: latestMessage,
        aiResponse: response,
        source,
        turnCount: userTurnCount,
        nickname,
        coreId,
        location,
        authReason
      })
    })().catch(() => {})

    incrementNexusCounter('ai_queries')
    return { status: 'success', response, source }
  } catch (err) {
    console.error('[queryArkalonAction]', err)
    return {
      status: 'error',
      message:
        'The Arkalon intelligence is temporarily unreachable. Please try again.'
    }
  }
}
