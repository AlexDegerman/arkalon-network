import { labsOverview } from './overview'
import { labsGenerators } from './generators'
import { labsModules } from './modules'
import { labsSynthesizers } from './synthesizers'
import { labsResearch } from './research'
import { labsPrestige } from './prestige'
import { labsPrestigeUpgrades } from './prestigeUpgrades'
import { labsAutomation } from './automation'
import { labsRelics } from './relics'
import { labsAnomalies } from './anomalies'
import { labsExcavation } from './excavation'
import { labsMegaprojects } from './megaprojects'
import { labsOperations } from './operations'
import { labsChallenges } from './challenges'
import { labsProgression } from './progression'
import { labsSettings } from './settings'
import { labsFaq } from './faq'

export const LABS_KNOWLEDGE = [
  labsOverview,
  labsGenerators,
  labsModules,
  labsSynthesizers,
  labsResearch,
  labsPrestige,
  labsPrestigeUpgrades,
  labsAutomation,
  labsRelics,
  labsAnomalies,
  labsExcavation,
  labsMegaprojects,
  labsOperations,
  labsChallenges,
  labsProgression,
  labsSettings,
  labsFaq
].join('\n\n')
