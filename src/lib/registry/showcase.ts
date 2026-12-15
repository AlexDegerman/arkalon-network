import { REGISTRY } from '@/lib/registry/apps'
import type { ShowcaseApp } from '@/types/registry'

// Media, logo, status and live URL stay defined in the app registry
function fromRegistry(slug: string) {
  const app = REGISTRY.find((a) => a.slug === slug)
  if (!app) throw new Error(`Unknown registry slug: ${slug}`)

  return {
    name: app.name,
    logoUrl: app.logoUrl,
    previewMediaUrl: app.previewMediaUrl,
    fullVideoUrl: app.fullVideoUrl,
    screenshotUrl: app.screenshotUrl,
    previewOrientation: app.previewOrientation,
    status: app.status,
    liveUrl: app.route
  }
}

export const SHOWCASE_APPS: ShowcaseApp[] = [
  {
    slug: 'network',
    name: 'Arkalon Network',
    logoUrl: '/brand/arkalon-emblem-mono-white.svg',
    previewMediaUrl: '/network-short.mp4',
    fullVideoUrl: '/network-long.mp4',
    screenshotUrl: '/network-poster.jpg',
    status: 'online',
    titleClass: 'g-dqgs',
    category: 'SSO Hub & AI Assistant',
    techDescription:
      'Identity hub issuing cryptographic mnemonic recovery codes, 3-word handles and dual-cookie root SSO for every app. Hosts Arkalon AI, an in-universe assistant that answers questions about any live Arkalon app from a curated RAG knowledge base, with a three-model Mistral fallback chain, response caching and per-IP budgets.',
    stack: ['Next.js 16', 'HMAC SSO', 'Mistral RAG', 'PostgreSQL'],
    liveUrl: 'https://network.rpsleague.fi',
    repoUrl: 'https://github.com/AlexDegerman/arkalon-network',
    wide: true
  },
  {
    slug: 'labs',
    ...fromRegistry('labs'),
    titleClass: 'title-labs',
    category: 'BigInt Idle Engine',
    techDescription:
      'Research facility simulation with 20 equipment tiers, 44 research nodes, three nested prestige layers, and stepped offline progression.',
    stack: ['Next.js 16', 'BigInt', 'Offline Sim', 'PostgreSQL'],
    repoUrl: 'https://github.com/AlexDegerman/arkalon-labs',
    wide: true
  },
  {
    slug: 'rps',
    ...fromRegistry('rps'),
    titleClass: 'title-rps',
    category: 'Real-Time Arena',
    techDescription:
      '5-second prediction cycles with SSE event broadcasts, astronomical BigInt multiplier scaling, and synchronized World Boss raids. 4M+ matches processed.',
    stack: ['Express', 'SSE', 'BigInt', 'PostgreSQL'],
    repoUrl: 'https://github.com/AlexDegerman/rps-league-app'
  },
  {
    slug: 'daily',
    ...fromRegistry('daily'),
    titleClass: 'title-daily',
    category: 'Deterministic Puzzle Platform',
    techDescription:
      'Five daily logic challenges generated from deterministic HMAC-SHA256 seeds with server-authoritative scoring and leaderboards.',
    stack: ['Next.js 16', 'HMAC-SHA256', 'Canvas', 'PostgreSQL'],
    repoUrl: 'https://github.com/AlexDegerman/arkalon-daily'
  },
  {
    slug: 'nexus',
    ...fromRegistry('nexus'),
    titleClass: 'title-nexus',
    category: 'Public Stats Dashboard',
    techDescription:
      'Anonymous, aggregate-only stats for the whole ecosystem, pulled every five minutes through one versioned contract, with small-group masking and no leaderboards.',
    stack: ['Next.js 16', 'zod', 'SVG Charts', 'PostgreSQL'],
    repoUrl: 'https://github.com/AlexDegerman/arkalon-nexus',
    wide: true
  }
]

export const SHOWCASE_INFRA: ShowcaseApp[] = [
  {
    slug: 'engine',
    name: 'Arkalon Engine',
    previewMediaUrl: '/engine-short.mp4',
    fullVideoUrl: '/engine-long.mp4',
    screenshotUrl: '/engine-poster.jpg',
    status: 'online',
    titleClass: 'text-white',
    category: '2.5D Game Engine',
    techDescription:
      'The shared 2.5D runtime behind the upcoming Arkalon Farms, Tower Defense and Realms. Isometric and top-down projection, a fixed-step simulation clock with interpolation, camera, input, pooled effects and fog of war in one versioned package, with a renderer-free headless core for deterministic server-side replay. The live demo runs up to 500 enemies at once.',
    stack: ['TypeScript', 'PixiJS v8', 'React 19', 'npm Package'],
    liveUrl: 'https://engine.rpsleague.fi',
    repoUrl: 'https://github.com/AlexDegerman/arkalon-engine-showcase',
    wide: true
  },
  {
    slug: 'sentinel',
    name: 'Arkalon Sentinel',
    previewMediaUrl: '/sentinel-showcase.mp4',
    screenshotUrl: '/sentinel-poster.jpg',
    status: 'private',
    titleClass: 'text-white',
    category: 'Error Tracking & Alerting',
    techDescription:
      'Self-hosted error tracker for every app, container and host job. Deterministic fingerprinting, scrubbing before storage, atomic alert claims in SQL and Discord alerts. Replaced Sentry, so the ecosystem runs without a third-party monitoring SDK.',
    stack: ['Next.js 16', 'zod', 'Discord Webhooks', 'PostgreSQL'],
    repoUrl: 'https://github.com/AlexDegerman/arkalon-sentinel'
  },
  {
    slug: 'friends',
    name: 'Arkalon Friends',
    previewMediaUrl: '/friends-short.mp4',
    fullVideoUrl: '/friends-long.mp4',
    screenshotUrl: '/friends-poster.jpg',
    status: 'package',
    titleClass: 'text-white',
    category: 'Shared UI Package',
    techDescription:
      "One friend list, block list, moderation queue and friends-only chat shared across all four apps as @alexdegerman/arkalonfriends, backed by the Network hub's secret-protected internal APIs.",
    stack: ['React', 'TypeScript', 'Internal APIs', 'PostgreSQL'],
    repoUrl: 'https://github.com/AlexDegerman/arkalon-friends'
  }
]
