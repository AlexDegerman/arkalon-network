import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { generateWithFallback } from '@/lib/ai/fallbackModel'

const messages = [{ role: 'user' as const, content: 'What is Arkalon?' }]

function okResponse(text: string) {
  return new Response(
    JSON.stringify({ choices: [{ message: { content: text } }] }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  )
}

function errorResponse(status: number) {
  return new Response('error', { status })
}

function modelOfCall(fetchMock: ReturnType<typeof vi.fn>, index: number) {
  const init = fetchMock.mock.calls[index][1] as RequestInit
  return JSON.parse(init.body as string).model as string
}

describe('generateWithFallback', () => {
  const fetchMock = vi.fn()

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
    vi.stubEnv('MISTRAL_API_KEY', 'test-key')
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  it('returns the first model answer and sends the system prompt with the conversation', async () => {
    fetchMock.mockResolvedValueOnce(okResponse('I am Arkalon.'))

    const result = await generateWithFallback(messages, '<ctx />')

    expect(result).toBe('I am Arkalon.')
    expect(fetchMock).toHaveBeenCalledTimes(1)

    const init = fetchMock.mock.calls[0][1] as RequestInit
    const body = JSON.parse(init.body as string)
    expect(body.model).toBe('mistral-small-latest')
    expect(body.messages[0].role).toBe('system')
    expect(body.messages[0].content).toContain('<ctx />')
    expect(body.messages[1]).toEqual(messages[0])
    expect((init.headers as Record<string, string>).Authorization).toBe(
      'Bearer test-key'
    )
  })

  it('falls back to the next model on HTTP 429', async () => {
    fetchMock
      .mockResolvedValueOnce(errorResponse(429))
      .mockResolvedValueOnce(okResponse('Second node.'))

    const result = await generateWithFallback(messages, '')

    expect(result).toBe('Second node.')
    expect(modelOfCall(fetchMock, 1)).toBe('ministral-8b-latest')
  })

  it('falls back through HTTP 404 and 500 to the last model', async () => {
    fetchMock
      .mockResolvedValueOnce(errorResponse(404))
      .mockResolvedValueOnce(errorResponse(500))
      .mockResolvedValueOnce(okResponse('Last node.'))

    const result = await generateWithFallback(messages, '')

    expect(result).toBe('Last node.')
    expect(modelOfCall(fetchMock, 2)).toBe('ministral-3b-latest')
  })

  it('falls back on network failures', async () => {
    fetchMock
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValueOnce(okResponse('Recovered.'))

    await expect(generateWithFallback(messages, '')).resolves.toBe('Recovered.')
  })

  it('falls back on empty answers', async () => {
    fetchMock
      .mockResolvedValueOnce(okResponse('   '))
      .mockResolvedValueOnce(okResponse('Real answer.'))

    await expect(generateWithFallback(messages, '')).resolves.toBe(
      'Real answer.'
    )
  })

  it('throws when every model fails', async () => {
    fetchMock.mockResolvedValue(errorResponse(500))

    await expect(generateWithFallback(messages, '')).rejects.toThrow(
      'All Arkalon nodes are currently unresponsive.'
    )
    expect(fetchMock).toHaveBeenCalledTimes(3)
  })

  it('throws without calling the API when the key is missing', async () => {
    vi.stubEnv('MISTRAL_API_KEY', '')

    await expect(generateWithFallback(messages, '')).rejects.toThrow(
      'MISTRAL_API_KEY is not set'
    )
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
