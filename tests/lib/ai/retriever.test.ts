import { describe, it, expect, vi } from 'vitest'
vi.mock('server-only', () => ({}))
import { retrieveRelevantChunks } from '@/lib/ai/rag/retriever'

describe('retrieveRelevantChunks (RAG Retriever)', () => {
  it('retrieves RPS League knowledge chunks for RPS gameplay queries', () => {
    const query = 'How do relics and world bosses work in RPS League?'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const appSlugs = hits.map((h) => h.appSlug)
    expect(appSlugs).toContain('rps')
    const ids = hits.map((h) => h.id)
    expect(
      ids.some((id) => id.includes('relics') || id.includes('world-bosses'))
    ).toBe(true)
  })

  it('retrieves Network Identity chunks for account and recovery queries', () => {
    const query = 'How do recovery codes and cookies work on this network?'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const ids = hits.map((h) => h.id)
    expect(ids).toContain('network:identity')
  })

  it('retrieves Roadmap and Ecosystem chunks when asked about development priorities', () => {
    const query = 'What game is the developer prioritizing next?'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const ids = hits.map((h) => h.id)
    expect(
      ids.some((id) => id === 'network:faq' || id === 'network:ecosystem')
    ).toBe(true)
  })

  it('retrieves Labs generator and module chunks for equipment queries', () => {
    const query = 'How do generators and modules work in Arkalon Labs?'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const appSlugs = hits.map((h) => h.appSlug)
    expect(appSlugs).toContain('labs')
    const ids = hits.map((h) => h.id)
    expect(
      ids.some((id) => id.includes('generators') || id.includes('modules'))
    ).toBe(true)
  })

  it('retrieves Labs prestige chunks for AR and CF upgrade queries', () => {
    const query = 'What are the Arkalon Resonance upgrades in Labs?'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const appSlugs = hits.map((h) => h.appSlug)
    expect(appSlugs).toContain('labs')
    const ids = hits.map((h) => h.id)
    expect(
      ids.some(
        (id) => id.includes('prestige') || id.includes('prestigeUpgrades')
      )
    ).toBe(true)
  })

  it('retrieves Labs anomaly chunks for spatial anomaly queries', () => {
    const query = 'Tell me about spatial anomalies in Labs'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const appSlugs = hits.map((h) => h.appSlug)
    expect(appSlugs).toContain('labs')
    const ids = hits.map((h) => h.id)
    expect(ids.some((id) => id.includes('anomalies'))).toBe(true)
  })

  it('retrieves Labs excavation chunks for probe and dust queries', () => {
    const query = 'How do probes and artifact dust work in Labs?'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const appSlugs = hits.map((h) => h.appSlug)
    expect(appSlugs).toContain('labs')
    const ids = hits.map((h) => h.id)
    expect(ids.some((id) => id.includes('excavation'))).toBe(true)
  })

  it('retrieves Labs megaproject chunks for chronos array queries', () => {
    const query = 'What megaprojects are available in Labs?'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const appSlugs = hits.map((h) => h.appSlug)
    expect(appSlugs).toContain('labs')
    const ids = hits.map((h) => h.id)
    expect(ids.some((id) => id.includes('megaprojects'))).toBe(true)
  })

  it('retrieves Labs research chunks for node and branch queries', () => {
    const query = 'What research branches exist in Arkalon Labs?'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const appSlugs = hits.map((h) => h.appSlug)
    expect(appSlugs).toContain('labs')
    const ids = hits.map((h) => h.id)
    expect(ids.some((id) => id.includes('research'))).toBe(true)
  })

  it('retrieves Labs relics chunks for ancient artifact queries', () => {
    const query = 'What relics can I unlock in Labs?'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const appSlugs = hits.map((h) => h.appSlug)
    expect(appSlugs).toContain('labs')
    const ids = hits.map((h) => h.id)
    expect(ids.some((id) => id.includes('relics'))).toBe(true)
  })

  it('retrieves Labs challenges chunks for challenge mode queries', () => {
    const query = 'What challenges are available in Arkalon Labs?'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const appSlugs = hits.map((h) => h.appSlug)
    expect(appSlugs).toContain('labs')
    const ids = hits.map((h) => h.id)
    expect(ids.some((id) => id.includes('challenges'))).toBe(true)
  })

  it('retrieves Labs progression chunks for achievements and milestones', () => {
    const query = 'What achievements exist in Labs?'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const appSlugs = hits.map((h) => h.appSlug)
    expect(appSlugs).toContain('labs')
    const ids = hits.map((h) => h.id)
    expect(ids.some((id) => id.includes('progression'))).toBe(true)
  })

  it('defaults to ecosystem overview and FAQ when query has no matching keywords', () => {
    const query = 'zzzjkl qwertyuiop 998877'
    const hits = retrieveRelevantChunks(query, 2)
    expect(hits.length).toBe(2)
    const ids = hits.map((h) => h.id)
    expect(ids).toContain('network:ecosystem')
    expect(ids).toContain('network:faq')
  })

  it('respects the maxResults limiter', () => {
    const query = 'relics bosses events'
    const hits = retrieveRelevantChunks(query, 2)
    expect(hits.length).toBe(2)
  })
  it('surfaces the ecosystem chunk for cozy/casual game discovery queries', () => {
    const query =
      'Is the developer thinking of making any cozy or casual games? Everything here looks pretty intense.'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const ids = hits.map((h) => h.id)
    expect(ids).toContain('network:ecosystem')
  })
  it('surfaces the ecosystem chunk for Arkalon Farms offline progression queries', () => {
    const query = 'How does offline progress work in Arkalon Farms?'
    const hits = retrieveRelevantChunks(query, 3)
    expect(hits.length).toBeGreaterThan(0)
    const ids = hits.map((h) => h.id)
    expect(ids).toContain('network:ecosystem')
  })
})