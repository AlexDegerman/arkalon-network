import 'server-only'

import { KnowledgeChunk } from '@/types/ai'
// Network Knowledge
import { ecosystemInfo } from '../knowledge/network/ecosystem'
import { identitySystem } from '../knowledge/network/identity'
import { networkFaq } from '../knowledge/network/faq'
import { friendsInfo } from '../knowledge/network/friends'

// RPS League Knowledge
import { matchResolution } from '../knowledge/rpsleague/matchResolution'
import { relics } from '../knowledge/rpsleague/relics'
import { worldBosses } from '../knowledge/rpsleague/worldBosses'
import { neonParadise } from '../knowledge/rpsleague/neonParadise'
import { festivals } from '../knowledge/rpsleague/festivals'
import { flashEvents } from '../knowledge/rpsleague/flashEvents'
import { globalEvents } from '../knowledge/rpsleague/globalEvents'
import { progression } from '../knowledge/rpsleague/progression'
import { achievements } from '../knowledge/rpsleague/achievements'
import { strategy } from '../knowledge/rpsleague/strategy'
import { controls } from '../knowledge/rpsleague/controls'
import { pwaAndIdentity } from '../knowledge/rpsleague/pwaAndIdentity'
import { faq as rpsFaq } from '../knowledge/rpsleague/faq'

// Daily Knowledge
import { dailyInfo } from '../knowledge/daily/daily'
import { labsOverview } from '../knowledge/labs/overview'
import { labsGenerators } from '../knowledge/labs/generators'
import { labsModules } from '../knowledge/labs/modules'
import { labsSynthesizers } from '../knowledge/labs/synthesizers'
import { labsResearch } from '../knowledge/labs/research'
import { labsPrestige } from '../knowledge/labs/prestige'
import { labsPrestigeUpgrades } from '../knowledge/labs/prestigeUpgrades'
import { labsAutomation } from '../knowledge/labs/automation'
import { labsRelics } from '../knowledge/labs/relics'
import { labsAnomalies } from '../knowledge/labs/anomalies'
import { labsExcavation } from '../knowledge/labs/excavation'
import { labsMegaprojects } from '../knowledge/labs/megaprojects'
import { labsOperations } from '../knowledge/labs/operations'
import { labsChallenges } from '../knowledge/labs/challenges'
import { labsProgression } from '../knowledge/labs/progression'
import { labsSettings } from '../knowledge/labs/settings'
import { labsFaq } from '../knowledge/labs/faq'

export const KNOWLEDGE_REGISTRY: KnowledgeChunk[] = [
  // --- NETWORK ECOSYSTEM & IDENTITY ---
  {
    id: 'network:ecosystem',
    appSlug: 'network',
    title: 'Arkalon Application Ecosystem Overview',
    keywords: [
      'ecosystem',
      'network',
      'portal',
      'directory',
      'hub',
      'all apps',
      'games',
      'development',
      'in dev',
      'roadmap',
      'upcoming',
      'status',
      'routes',
      'links',
      'pages',
      'url',
      'urls',
      'farms',
      'arkalon farms',
      'farming',
      'cozy',
      'casual',
      'farm',
      'crops',
      'silo',
      'harvest silo',
      'offline progress',
      'sanctuary',
      'crop mastery'
    ],
    content: ecosystemInfo
  },
  {
    id: 'network:identity',
    appSlug: 'network',
    title: 'Arkalon Core Identity & SSO Architecture',
    keywords: [
      'core',
      'identity',
      'account',
      'nickname',
      'short id',
      'recovery code',
      'cookie',
      'sso',
      'root domain',
      'persistence',
      'restore',
      'session'
    ],
    content: identitySystem
  },
  {
    id: 'network:faq',
    appSlug: 'network',
    title: 'Arkalon Network Frequently Asked Questions',
    keywords: [
      'faq',
      'reset',
      'restart',
      'start over',
      'questions',
      'reroll',
      'nickname',
      'short id',
      'devices',
      'pwa',
      'lost code',
      'help',
      'priority',
      'priorities',
      'developer',
      'creator',
      'who made this',
      'what game is next',
      'influence',
      'vote',
      'hyped',
      'roadmap',
      'schedule',
      'delete account',
      'change recovery code',
      'shared currency',
      'transfer points',
      'change vote',
      'cancel vote',
      'free to play',
      'offline',
      'discord',
      'google login',
      'switch account',
      'multiple accounts',
      'real money',
      'cashout',
      'third-party cookies',
      'brute force',
      'feedback',
      'bug',
      'bugs',
      'report',
      'reporting',
      'issue',
      'issues',
      'glitch',
      'support',
      'suggestion',
      'suggestions',
      'feature request',
      'screenshot',
      'contact',
      'what is arkalon',
      'who is arkalon',
      'who are you',
      'what are you',
      'about arkalon',
      'tell me about arkalon',
      'arkalon ai',
      'arkalon character',
      'arkalon voice',
      'prophecy',
      'overseer',
      'introduce yourself'
    ],
    content: networkFaq
  },
  {
    id: 'network:friends',
    appSlug: 'network',
    title: 'Arkalon Friends, Chat & Presence',
    keywords: [
      'friends',
      'friend list',
      'add friend',
      'friend request',
      'unfriend',
      'block',
      'blocked',
      'unblock',
      'report player',
      'chat',
      'message',
      'unread',
      'presence',
      'away',
      'mutual apps',
      'friend notes',
      'friend limit',
      'friends drawer'
    ],
    content: friendsInfo
  },
  
  // --- RPS LEAGUE ---
  {
    id: 'rps:match-resolution',
    appSlug: 'rps',
    title: 'RPS League Match Resolution & Bot Rules',
    keywords: [
      'rps',
      'bot',
      'match',
      'resolution',
      'predict',
      'predictor',
      'rock',
      'paper',
      'scissors',
      'rules',
      'timing'
    ],
    content: matchResolution
  },
  {
    id: 'rps:relics',
    appSlug: 'rps',
    title: 'RPS League Relic Vault & Loadouts',
    keywords: [
      'relic',
      'relics',
      'vault',
      'loadout',
      'socket',
      'drop rate',
      'mythical relic',
      'architect',
      'keystone',
      'twin fortune',
      'prism key'
    ],
    content: relics
  },
  {
    id: 'rps:world-bosses',
    appSlug: 'rps',
    title: 'RPS League World Boss Encounters',
    keywords: [
      'world boss',
      'boss',
      'hexurion',
      'orphion',
      'fracturon',
      'apexion',
      'hp',
      'raid',
      'chest',
      'strike'
    ],
    content: worldBosses
  },
  {
    id: 'rps:neon-paradise',
    appSlug: 'rps',
    title: 'RPS League Neon Paradise Bonus Stages',
    keywords: [
      'neon paradise',
      'bonus stage',
      'minigame',
      'treasure vault',
      'double down',
      'wild prediction',
      'surge frenzy',
      'crystal mine',
      'sniper challenge',
      'arkalon vision',
      'treasure vault',
      'rainbow rush',
      "king's vault",
      'jackpot'
    ],
    content: neonParadise
  },
  {
    id: 'rps:festivals',
    appSlug: 'rps',
    title: 'RPS League Player Festivals',
    keywords: [
      'festival',
      'spark',
      'ghost',
      'safeguard',
      'resonance',
      'surge',
      'vault festival',
      'fever',
      'sanguine',
      'cooldown'
    ],
    content: festivals
  },
  {
    id: 'rps:flash-events',
    appSlug: 'rps',
    title: 'RPS League Personal Flash Events',
    keywords: [
      'flash event',
      'moon blessing',
      'electric surge',
      'hellfire',
      'luck in the card',
      'multiplier'
    ],
    content: flashEvents
  },
  {
    id: 'rps:global-events',
    appSlug: 'rps',
    title: 'RPS League Global SSE Events',
    keywords: [
      'global event',
      'tidal surge',
      'cyclone blitz',
      'solar flare',
      'mirage cataclysm',
      'warning phase'
    ],
    content: globalEvents
  },
  {
    id: 'rps:progression',
    appSlug: 'rps',
    title: 'RPS League Progression, Ascension & Leaderboards',
    keywords: [
      'progression',
      'ascension',
      'chrono-lap',
      'lap',
      'prestige',
      'leaderboard',
      'auto-bet',
      'win streak',
      'tqgs',
      'bigint'
    ],
    content: progression
  },
  {
    id: 'rps:achievements',
    appSlug: 'rps',
    title: 'RPS League Achievement Codex',
    keywords: [
      'achievement',
      'achievements',
      'codex',
      'god king',
      'cosmic sovereign',
      'rainbow',
      'badges',
      'showcase'
    ],
    content: achievements
  },
  {
    id: 'rps:strategy',
    appSlug: 'rps',
    title: 'RPS League Strategy & Optimization Guide',
    keywords: [
      'strategy',
      'tips',
      'guide',
      'optimize',
      'best relic',
      'beginner',
      'speedrun',
      'rigged',
      'rng',
      'fair'
    ],
    content: strategy
  },
  {
    id: 'rps:controls',
    appSlug: 'rps',
    title: 'RPS League UI Controls & Audio Settings',
    keywords: ['controls', 'audio', 'auto max', 'voice', 'sound', 'popover'],
    content: controls
  },
  {
    id: 'rps:pwa-identity',
    appSlug: 'rps',
    title: 'RPS League Local Storage & Onboarding',
    keywords: [
      'install',
      'pwa',
      'onboarding',
      'welcome modal',
      'whats new',
      'mobile install'
    ],
    content: pwaAndIdentity
  },
  {
    id: 'rps:faq',
    appSlug: 'rps',
    title: 'RPS League Comprehensive FAQ',
    keywords: [
      'rps faq',
      'reset',
      'reset profile',
      'questions',
      'house edge',
      'pity system',
      '100k floor',
      'ties',
      'payout'
    ],
    content: rpsFaq
  },
  // --- ARKALON DAILY ---
  {
    id: 'daily:comprehensive',
    appSlug: 'daily',
    title: 'Arkalon Daily Comprehensive Mechanics & FAQ',
    keywords: [
      'daily',
      'puzzle',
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
      'directional',
      'hot cold',
      'adjacency',
      'deceptive',
      'staccato',
      'pendulum',
      'erratic',
      'sinusoidal',
      'rule discovery',
      'constrained choice',
      'tri-variable',
      'dual-variable',
      'reverse entry',
      'shuffled',
      'nightmare',
      'decoy',
      'combo',
      'streak',
      'milestone',
      'leaderboard',
      'deterministic',
      'seed',
      'attempt',
      'trial',
      'briefing',
      'yesterday review',
      'utc reset',
      'score tier',
      'shaders'
    ],
    content: dailyInfo
  },
  {
    id: 'labs:overview',
    appSlug: 'labs',
    title: 'Arkalon Labs Overview',
    keywords: [
      'arkalon labs',
      'labs',
      'idle game',
      'incremental game',
      'facility',
      'research points',
      'offline progress',
      'bigint',
      'omega convergence',
      'endless mode',
      'free to play',
      'arkalon core',
      'pwa'
    ],
    content: labsOverview
  },
  {
    id: 'labs:generators',
    appSlug: 'labs',
    title: 'Arkalon Labs Generators',
    keywords: [
      'generators',
      'equipment',
      'research desk',
      'server cluster',
      'quantum computer',
      'neural core',
      'reality engine',
      'singularity reactor',
      'arkalon interface',
      'infinite simulation',
      'universal constructor',
      'existence compiler',
      'dimensional folder',
      'chronos synchronizer',
      'vacuum fluctuator',
      'dark matter synthesizer',
      'stellar harvester',
      'galactic engine',
      'multiversal conduit',
      'planck epoch projector',
      'chaos weaver',
      'absolute void compressor',
      'milestones',
      'century mutations',
      'bulk buy',
      'max all',
      'yield'
    ],
    content: labsGenerators
  },
  {
    id: 'labs:modules',
    appSlug: 'labs',
    title: 'Arkalon Labs Generator Modules',
    keywords: [
      'generator modules',
      'modules',
      'output boost',
      'cost discount',
      'cross-boost',
      'synergy links',
      'overdrive',
      'maxed set',
      'upgrade all',
      'module cap'
    ],
    content: labsModules
  },
  {
    id: 'labs:synthesizers',
    appSlug: 'labs',
    title: 'Arkalon Labs Synthesizers',
    keywords: [
      'synthesizers',
      'dust condenser',
      'sub-space dredger',
      'cosmic telemetry array',
      'entropic crucible',
      'artifact dust',
      'dust',
      'relic dust',
      'synthesize',
      'operation points',
      'particle collider',
      'probe scan speed'
    ],
    content: labsSynthesizers
  },
  {
    id: 'labs:research',
    appSlug: 'labs',
    title: 'Arkalon Labs Research Matrix',
    keywords: [
      'research',
      'research matrix',
      'research nodes',
      'study time',
      'research queue',
      'parallel research',
      'infinite nodes',
      'computation branch',
      'energy branch',
      'reality branch',
      'arkalon branch',
      'o6 bypass',
      'node o10'
    ],
    content: labsResearch
  },
  {
    id: 'labs:prestige',
    appSlug: 'labs',
    title: 'Arkalon Labs Prestige',
    keywords: [
      'prestige',
      'reality recalibration',
      'timeline severance',
      'singular synthesis',
      'arkalon resonance',
      'chronal fractures',
      'omni-spars',
      'resonance memory',
      'prestige reset',
      'ar gain',
      'cf gain',
      'os gain',
      'get ar',
      'earn ar',
      'farm ar',
      'gain ar',
      ' ar ',
      'ar source',
      'first prestige',
      'lifetime rp',
      'lifetime research points',
      'lifetime research',
      'lifetime points',
      'total rp',
      'cumulative rp',
      'all-time rp'
    ],
    content: labsPrestige
  },
  {
    id: 'labs:prestige-upgrades',
    appSlug: 'labs',
    title: 'Arkalon Labs Prestige Upgrades',
    keywords: [
      'prestige upgrades',
      'ar upgrades',
      'cf upgrades',
      'os upgrades',
      'quantum overdrive',
      'harmonic resonance cap',
      'challenge accelerant',
      'bulk procurement',
      'deep research slots',
      'the automated lab'
    ],
    content: labsPrestigeUpgrades
  },
  {
    id: 'labs:automation',
    appSlug: 'labs',
    title: 'Arkalon Labs Automation',
    keywords: [
      'automation',
      'auto-buy',
      'auto-research',
      'auto-module buyer',
      'auto-prestige',
      'auto-dyson swarm',
      'auto-launch probe',
      'smart auto-prestige',
      'pps stall',
      'multiplier mode',
      'fixed ar mode'
    ],
    content: labsAutomation
  },
  {
    id: 'labs:relics',
    appSlug: 'labs',
    title: 'Arkalon Labs Relics',
    keywords: [
      'relics',
      'relic slots',
      'relic levels',
      'artifact dust',
      'void compass',
      'class resonance',
      'loadout presets',
      'relic master',
      'relic pity'
    ],
    content: labsRelics
  },
  {
    id: 'labs:anomalies',
    appSlug: 'labs',
    title: 'Arkalon Labs Anomalies',
    keywords: [
      'anomalies',
      'quantum surge',
      'temporal distortion',
      'containment breach',
      'arkalon resonance anomaly',
      'operation anomalies',
      'fused anomalies',
      'buff power',
      'anomaly duration',
      'particle collider'
    ],
    content: labsAnomalies
  },
  {
    id: 'labs:excavation',
    appSlug: 'labs',
    title: 'Arkalon Labs Excavation',
    keywords: [
      'excavation',
      'probes',
      'safe sectors',
      'unstable rifts',
      'void depths',
      'singularity rift',
      'omega horizon',
      'aegis shielding',
      'tachyon thrusters',
      'deep-core siphon',
      'veteran ranks',
      'probe salvage',
      'dust',
      'artifact dust'
    ],
    content: labsExcavation
  },
  {
    id: 'labs:megaprojects',
    appSlug: 'labs',
    title: 'Arkalon Labs Megaprojects',
    keywords: [
      'megaprojects',
      'chronos array',
      'arkalon matrix mirror',
      'matrix mirror',
      'omega singularity sphere',
      'omega sphere',
      'dyson swarm',
      'allocation',
      'allocation slider',
      'activate construction',
      'ar requirement',
      '200 ar',
      'held ar',
      'resonance gate',
      'construction cost',
      'spacetime siphon'
    ],
    content: labsMegaprojects
  },
  {
    id: 'labs:operations',
    appSlug: 'labs',
    title: 'Arkalon Labs Anomalous Operations',
    keywords: [
      'anomalous operations',
      'operations',
      'operation points',
      'cosmic retuning',
      'chrono-freeze flux',
      'solar flare overload',
      'gravity sink collapse',
      'matrix inversion',
      'operation artifacts',
      'empirical compass',
      'chronos loom',
      'anomalous lens',
      'arkalon core synapse',
      'cosmic sinks',
      'singularity attunement',
      'temporal extension',
      'cosmic titles'
    ],
    content: labsOperations
  },
  {
    id: 'labs:challenges',
    appSlug: 'labs',
    title: 'Arkalon Labs Challenges',
    keywords: [
      'challenge',
      'challenges',
      'standard challenges',
      'advanced challenges',
      'extreme challenges',
      'mutator sandbox',
      'challenge target',
      'challenge snapshot',
      'challenge rewards',
      'challenge accelerant',
      'void protocol',
      'final observation',
      'recursive collapse',
      'manual labor',
      'blind research',
      'telemetry starvation'
    ],
    content: labsChallenges
  },
  {
    id: 'labs:progression',
    appSlug: 'labs',
    title: 'Arkalon Labs Progression',
    keywords: [
      'progression',
      'eras',
      'achievements',
      'number tiers',
      'victory',
      'endless mode',
      'omega convergence',
      'offline progression',
      'lifetime rp',
      'era thresholds',
      'lifetime research points'
    ],
    content: labsProgression
  },
  {
    id: 'labs:settings',
    appSlug: 'labs',
    title: 'Arkalon Labs Settings',
    keywords: [
      'settings',
      'themes',
      'notation',
      'volume',
      'save',
      'export save',
      'import save',
      'hard reset',
      'hotkeys',
      'tab guard',
      'pwa install'
    ],
    content: labsSettings
  },
  {
    id: 'labs:faq',
    appSlug: 'labs',
    title: 'Arkalon Labs FAQ',
    keywords: [
      'labs faq',
      'how to play labs',
      'labs help',
      'restore progress',
      'reset labs',
      'labs nickname',
      'labs offline',
      'labs bugs',
      'labs feedback',
      'get ar',
      ' ar ',
      'lifetime rp',
      'lifetime research points',
      'what is lifetime',
      'how to earn lifetime',
      'lifetime vs current rp'
    ],
    content: labsFaq
  }
  // Future apps (e.g. td, realms) plug directly into this registry
]
