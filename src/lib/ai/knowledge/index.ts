import 'server-only'
import { NETWORK_KNOWLEDGE } from './network'
import { RPS_LEAGUE_KNOWLEDGE } from './rpsleague'
import { DAILY_KNOWLEDGE } from './daily'
import { LABS_KNOWLEDGE } from './labs'
import { GENERAL_KNOWLEDGE } from './general'

export const COMBINED_KNOWLEDGE = `
${GENERAL_KNOWLEDGE}

${NETWORK_KNOWLEDGE}

${DAILY_KNOWLEDGE}

${LABS_KNOWLEDGE}

${RPS_LEAGUE_KNOWLEDGE}
`.trim()
