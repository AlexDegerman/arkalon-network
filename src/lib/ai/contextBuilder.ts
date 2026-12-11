import 'server-only'
import { PUBLIC_APPS } from '@/lib/registry/apps'
import { retrieveRelevantChunks } from './rag/retriever'
import { futureContent } from './knowledge/general/futureContent';
import { securityResponses } from './knowledge/general/securityResponses';

const APP_DISPLAY_NAMES: Record<string, string> = {
  rps: 'RPS League',
  network: 'Arkalon Core',
  daily: 'Arkalon Daily',
  labs: 'Arkalon Labs'
}

export async function buildContext(
  query: string,
  turnCount: number = 1,
  priorQuery = ''
): Promise<{ context: string; source: string }> {
  const liveApps = PUBLIC_APPS.filter((app) => app.status === 'online')
  const inDevApps = PUBLIC_APPS.filter((app) => app.status === 'development')
  const upcomingApps = PUBLIC_APPS.filter((app) => app.status === 'coming_soon')
  const relevantChunks = retrieveRelevantChunks(query, 3, priorQuery)

  const primaryChunk = relevantChunks[0]
  const source = primaryChunk
    ? (APP_DISPLAY_NAMES[primaryChunk.appSlug] ?? 'Arkalon Codex')
    : 'Arkalon Telemetry'

  // Prevent follow-up questions after the final consultation turn
  const turnGuidance =
    turnCount >= 3
      ? `<turn_guidance status="FINAL_TURN">
      This is Turn 3 of 3 (FINAL TURN OF CONSULTATION). Answer the latest message. If it is only thanks or a farewell, accept it briefly and add nothing else.
      CRITICAL HARD RULE: DO NOT ask any follow-up questions, do NOT ask the user what they want to analyze, and do NOT prompt for more input. The consultation sequence terminates after this message.
      </turn_guidance>`
      : `<turn_guidance status="ACTIVE_TURN">
          This is Turn ${turnCount} of 3. Answer the query completely, then stop. Ask a question ONLY if the query cannot be answered without missing information, and never ask about the player's plans or preferences.
          </turn_guidance>`

  const context = `
      ${turnGuidance}

      <ecosystem_overview>
        <live_applications note="deployed and playable — the only apps that may be linked">
        ${liveApps.map((app) => `<app slug="${app.slug}" name="${app.name}" status="${app.status}" url="${app.route}">${app.shortDescription}</app>`).join('\n')}
        </live_applications>
        <in_development note="actively being built but NOT live — no public URL exists, never link">
        ${inDevApps.map((app) => `<app slug="${app.slug}" name="${app.name}" status="${app.status}">${app.shortDescription}</app>`).join('\n')}
        </in_development>
        <upcoming_applications note="design/experimental phase only — NOT in active development, no public URL, never link">
        ${upcomingApps.map((app) => `<app slug="${app.slug}" name="${app.name}" status="${app.status}">${app.shortDescription}</app>`).join('\n')}
      </upcoming_applications>
        <system_routes>
          <route name="Hub Directory" url="https://network.rpsleague.fi" path="/" />
          <route name="Feedback &amp; Bug Reports" url="https://network.rpsleague.fi/feedback" path="/feedback" />
          <route name="News &amp; Transmissions" url="https://network.rpsleague.fi/news" path="/news" />
          <route name="Settings &amp; Identity" url="https://network.rpsleague.fi/settings" path="/settings" />
          <route name="Ecosystem Showcase" url="https://network.rpsleague.fi/showcase" path="/showcase" />
          <route name="Arkalon AI" url="https://network.rpsleague.fi/ai" path="/ai" />
          <route name="Privacy Policy" url="https://network.rpsleague.fi/privacy" path="/privacy" />
          <route name="Terms of Use" url="https://network.rpsleague.fi/terms" path="/terms" />
        </system_routes>
      </ecosystem_overview>

      <security_protocols>
      ${securityResponses}
      </security_protocols>

      <live_service_policy>
      ${futureContent}
      </live_service_policy>

      <retrieved_knowledge>
      ${relevantChunks
        .map(
          (chunk) => `
      <knowledge_section id="${chunk.id}" title="${chunk.title}">
      ${chunk.content}
      </knowledge_section>`
        )
        .join('\n')}
      </retrieved_knowledge>
        `.trim()

  return { context, source }
}
