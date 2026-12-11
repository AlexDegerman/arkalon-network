import 'server-only'
import { KNOWLEDGE_REGISTRY } from './knowledgeStore'
import { KnowledgeChunk } from '@/types/ai'

const APP_TRIGGERS: Record<string, string[]> = {
  rps: [
    'rps',
    'rock',
    'paper',
    'scissors',
    'predict',
    'bet',
    'relic',
    'boss',
    'festival',
    'flash event',
    'streak',
    'lap',
    'ascend',
    'neon paradise',
    'rigged',
    'rng'
  ],
  network: [
    'network',
    'core',
    'account',
    'identity',
    'recovery',
    'code',
    'nickname',
    'reroll',
    'sso',
    'cookie',
    'restore',
    'portal',
    'ecosystem',
    'hub',
    'feedback',
    'bug',
    'bugs',
    'report',
    'reporting',
    'issue',
    'issues',
    'suggestion',
    'contact',
    'farms',
    'arkalon farms',
    'farming',
    'farm',
    'cozy',
    'casual',
    'crops',
    'silo',
    'sanctuary',
    'friend',
    'friends',
    'chat',
    'message',
    'messages',
    'block',
    'blocked',
    'unblock',
    'unfriend',
    'presence',
    'unread'
  ],
  daily: [
    'daily',
    'puzzle',
    'seed',
    'attempt',
    'recall',
    'surge',
    'cipher',
    'strike',
    'depths',
    'arkalon vision',
    'surge frenzy',
    'wild prediction',
    'sniper challenge',
    'crystal mine',
    'glyph',
    'reticle',
    'nonogram',
    'sonar',
    'trial',
    'briefing'
  ],
  labs: [
    'labs',
    'arkalon labs',
    'arkalon laboratories',
    'idle',
    'facility',
    'research',
    'passive',
    'research points',
    'rp',
    'research desk',
    'prestige',
    'tier i',
    'tier ii',
    'tier iii',
    'reality recalibration',
    'timeline severance',
    'singular synthesis',
    'arkalon resonance',
    'chronal fractures',
    'omni-spars',
    'omni spars',
    'resonance memory',
    'relic',
    'void compass',
    'anomaly',
    'anomalies',
    'excavation',
    'probe',
    'probes',
    'megaproject',
    'megaprojects',
    'chronos array',
    'matrix mirror',
    'omega sphere',
    'singularity sphere',
    'dyson swarm',
    'dyson',
    'research matrix',
    'research node',
    'research nodes',
    'research queue',
    'study time',
    'infinite node',
    'infinite nodes',
    'module',
    'modules',
    'synergy',
    'synthesizer',
    'synthesizers',
    'dust condenser',
    'sub-space dredger',
    'telemetry array',
    'entropic crucible',
    'artifact dust',
    'anomalous operations',
    'operation points',
    'cosmic retuning',
    'cosmic sink',
    'automation',
    'auto-prestige',
    'auto prestige',
    'offline progress',
    'milestone',
    'milestones',
    'century mutation',
    'loadout',
    'particle collider',
    'collider',
    'omega convergence',
    'endless mode',
    'era',
    'eras',
    'achievements',
    'trequinquagintillion',
    'notation',
    'themes',
    'hotkeys',
    'generator',
    'generators',
    'equipment',
    'bulk buy',
    'max all',
    'standard challenge',
    'advanced challenge',
    'extreme challenge',
    'sc1',
    'ac1',
    'ac5',
    'ec1',
    'ec4',
    'o10',
    'mutator sandbox',
    'sandbox',
    'dust',
    'synthesize',
    'condenser',
    'dredger',
    'crucible',
    'get ar',
    'earn ar',
    'farm ar',
    'gain ar',
    ' ar ',
    'ar from',
    'ar?',
    'lifetime rp',
    'lifetime research points',
    'lifetime research',
    'lifetime points',
    'total rp earned',
    'cumulative rp'
  ],
  'tower-defense': ['tower', 'defense', 'td', 'path', 'turret'],
  realms: ['realms', 'roguelike', 'rpg', 'dungeon', 'realtime'],
  'chaos-racing': ['racing', 'chaos', 'physics', 'stunt', 'car'],
  market: ['market', 'economy', 'trading', 'commodity'],
  dungeons: ['dungeons', 'dungeon crawler', 'permadeath'],
  nexus: ['nexus', 'stats', 'analytics', 'telemetry hub'],
  arena: ['arena', '1v1', 'duel', 'grid'],
  raids: ['raids', 'boss raid', 'co-op combat'],
  auction: ['auction', 'bidding', 'lots', 'valuation'],
  dispatch: ['dispatch', 'squad', 'expedition', 'injury'],
  party: ['party', 'minigame', 'physics party'],
  colony: ['colony', 'city builder', 'settlement']
}

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'are',
  'you',
  'can',
  'how',
  'what',
  'with',
  'this',
  'that',
  'from',
  'have',
  'your',
  'about',
  'there',
  'does'
])

// Whole-word match with plural tolerance in both directions; tokens of 3
// characters or fewer are never stemmed, so "rps" cannot collapse into "rp"
function matchesTerm(text: string, term: string): boolean {
  const cleaned = term.trim()
  const escaped = cleaned.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  if (new RegExp(`(?<![a-z0-9])${escaped}s?(?![a-z0-9])`).test(text)) {
    return true
  }
  if (cleaned.endsWith('s') && cleaned.length > 3) {
    const stem = cleaned.slice(0, -1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`(?<![a-z0-9])${stem}(?![a-z0-9])`).test(text)
  }
  return false
}

export function retrieveRelevantChunks(
  query: string,
  maxResults = 3,
  priorQuery = ''
): KnowledgeChunk[] {
  const q = query.toLowerCase()
  const prior = priorQuery.toLowerCase()
  const words = q.split(/\W+/).filter((w) => w.length > 2 && !STOP_WORDS.has(w))
  const detectedApps = new Set<string>()
  const carriedApps = new Set<string>()
  for (const [appSlug, triggers] of Object.entries(APP_TRIGGERS)) {
    if (triggers.some((trigger) => matchesTerm(q, trigger))) {
      detectedApps.add(appSlug)
    } else if (triggers.some((trigger) => matchesTerm(prior, trigger))) {
      carriedApps.add(appSlug)
    }
  }
  const scored = KNOWLEDGE_REGISTRY.map((chunk) => {
    let score = 0
    if (detectedApps.has(chunk.appSlug)) {
      score += 15
    } else if (carriedApps.has(chunk.appSlug)) {
      score += 8
    }
    if (q.includes(chunk.title.toLowerCase())) {
      score += 20
    }
    for (const kw of chunk.keywords) {
      if (matchesTerm(q, kw)) {
        score += 8
      } else if (prior && matchesTerm(prior, kw)) {
        // Follow-ups keep the prior topic's chunks in context at half weight
        score += 4
      }
    }
    for (const word of words) {
      if (chunk.content.toLowerCase().includes(word)) {
        score += 1
      }
    }
    return { chunk, score }
  })

  scored.sort((a, b) => b.score - a.score)

  const topHits = scored.filter((item) => item.score > 0)
  if (topHits.length === 0) {
    return KNOWLEDGE_REGISTRY.filter(
      (c) => c.id === 'network:ecosystem' || c.id === 'network:faq'
    ).slice(0, maxResults)
  }

  return topHits.slice(0, maxResults).map((item) => item.chunk)
}
