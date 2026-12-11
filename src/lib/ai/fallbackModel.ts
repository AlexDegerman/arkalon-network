import 'server-only'
import { buildSystemInstruction } from './prompt'
import { ChatMessage } from '@/types/ai'

const MISTRAL_URL = 'https://api.mistral.ai/v1/chat/completions'
const REQUEST_TIMEOUT_MS = 15_000

// Ordered fallback models; free tier limits apply per model
const MODEL_FALLBACK_CHAIN = [
  'mistral-small-latest',
  'ministral-8b-latest',
  'ministral-3b-latest'
] as const

interface MistralResponse {
  choices?: { message?: { content?: string } }[]
}

export async function generateWithFallback(
  messages: ChatMessage[],
  contextString: string
): Promise<string> {
  const apiKey = process.env.MISTRAL_API_KEY
  if (!apiKey) {
    throw new Error('MISTRAL_API_KEY is not set')
  }

  const chatMessages = [
    { role: 'system', content: buildSystemInstruction(contextString) },
    ...messages.map((m) => ({ role: m.role, content: m.content }))
  ]

  let lastError: unknown = null

  for (const modelName of MODEL_FALLBACK_CHAIN) {
    try {
      const res = await fetch(MISTRAL_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: modelName,
          messages: chatMessages,
          temperature: 0.3,
          max_tokens: 400
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        cache: 'no-store'
      })

      if (!res.ok) {
        const detail = (await res.text()).slice(0, 200)
        throw new Error(`HTTP ${res.status}: ${detail}`)
      }

      const data = (await res.json()) as MistralResponse
      const text = data.choices?.[0]?.message?.content?.trim()
      if (!text) {
        throw new Error('Empty response')
      }
      return text
    } catch (err) {
      lastError = err
      const message = err instanceof Error ? err.message : String(err)
      console.warn(
        `[Arkalon AI] Node ${modelName} unavailable, falling back:`,
        message
      )

      // Retry with the next model for unavailable, rate-limited, or overloaded responses
      continue
    }
  }

  console.error('[Arkalon AI] All fallback nodes exhausted:', lastError)
  throw new Error('All Arkalon nodes are currently unresponsive.')
}
