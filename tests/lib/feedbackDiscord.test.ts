import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

vi.mock('server-only', () => ({}))
vi.mock('@/lib/bans', () => ({
  getBanUrl: vi.fn(
    (coreId: string, feature: string) => `https://ban/${feature}/${coreId}`
  )
}))

import { buildFeedbackEmbed, getFeedbackReplyUrl } from '@/lib/feedbackDiscord'

type EmbedField = { name: string; value: string }

function fields(embed: Record<string, unknown>): EmbedField[] {
  return embed.fields as EmbedField[]
}

const base = {
  appSlug: 'rps',
  category: 'bug',
  body: 'It breaks',
  nickname: 'SwiftCrimsonHawk',
  shortId: 'Hqo7qUSe38'
}

describe('feedback Discord embeds', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://network.test')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('builds the admin reply URL from the site URL', () => {
    expect(getFeedbackReplyUrl(42)).toBe(
      'https://network.test/admin/feedback/42'
    )
  })

  it('titles a thread with its number, app and category', () => {
    const embed = buildFeedbackEmbed({ ...base, coreId: 'core-1', number: 42 })

    expect(embed.title).toBe('#42 [RPS League] 🐛 Bug Report')
    expect(embed.description).toBe('It breaks')
    expect(embed.color).toBe(0xe74c3c)
  })

  it('marks a follow-up in the title', () => {
    const embed = buildFeedbackEmbed({
      ...base,
      appSlug: 'any',
      number: 42,
      followUp: true
    })

    expect(embed.title).toBe('#42 Follow-up 🐛 Bug Report')
  })

  it('carries Reply and Ban User links for a signed-in thread', () => {
    const embed = buildFeedbackEmbed({ ...base, coreId: 'core-1', number: 42 })
    const admin = fields(embed).find((f) => f.name.includes('Admin'))

    expect(admin?.value).toBe(
      '[Reply](https://network.test/admin/feedback/42) | [Ban User](https://ban/feedback/core-1)'
    )
  })

  it('omits the admin field and the number for signed-out feedback', () => {
    const embed = buildFeedbackEmbed(base)

    expect(embed.title).toBe('[RPS League] 🐛 Bug Report')
    expect(fields(embed).some((f) => f.name.includes('Admin'))).toBe(false)
  })

  it('shows the player without an email and adds location when known', () => {
    const embed = buildFeedbackEmbed({ ...base, location: 'Helsinki, FI' })
    const player = fields(embed).find((f) => f.name.includes('Player'))

    expect(player?.value).toBe('**SwiftCrimsonHawk**\n`Hqo7qUSe38`')
    expect(fields(embed)).toContainEqual(
      expect.objectContaining({ value: '`Helsinki, FI`' })
    )
  })

  it('falls back to an uncategorized label and grey color', () => {
    const embed = buildFeedbackEmbed({ ...base, category: 'unknown' })

    expect(embed.title).toBe('[RPS League] ❔ Uncategorized')
    expect(embed.color).toBe(0x95a5a6)
  })
})
