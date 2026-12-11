import { ecosystemInfo } from './ecosystem'
import { identitySystem } from './identity'
import { networkFaq } from './faq'
import { friendsInfo } from './friends'

export const NETWORK_KNOWLEDGE = `
NETWORK ECOSYSTEM:
${ecosystemInfo}

ARKALON CORE IDENTITY SYSTEM:
${identitySystem}

NETWORK FAQ:
${networkFaq}

ARKALON FRIENDS:
${friendsInfo}
`.trim()
