import type { Metadata } from 'next'
import {
  LegalPage,
  LegalSection,
  LegalText,
  LegalList,
  LegalLink
} from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Terms of Use | Arkalon Network',
  description: 'The rules for using Arkalon apps.'
}

const CONTACT_EMAIL = 'alex.degerman.dev@gmail.com'

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="11 December 2026">
      <LegalSection title="Agreement">
        <LegalText>
          By using any Arkalon app you agree to these terms.
        </LegalText>
      </LegalSection>

      <LegalSection title="The service">
        <LegalText>
          Arkalon is a set of free browser games and tools run by Alex Degerman,
          Helsinki, Finland. There are no purchases, ads or subscriptions.
        </LegalText>
      </LegalSection>

      <LegalSection title="Virtual points">
        <LegalText>
          All points, multipliers, relics, rewards and other in-game items are
          virtual and cosmetic. They have no monetary value and cannot be
          bought, sold, traded for money or withdrawn. RPS League involves no
          real-money gambling.
        </LegalText>
      </LegalSection>

      <LegalSection title="Your account">
        <LegalText>
          Your account is created automatically and secured by your recovery
          code. Keep the code private: anyone who has it can take over your
          account. Lost codes cannot always be restored.
        </LegalText>
      </LegalSection>

      <LegalSection title="Fair play and conduct">
        <LegalText>Do not:</LegalText>
        <LegalList
          items={[
            'use bots, scripts or automation to play or to gain an advantage',
            'exploit bugs instead of reporting them',
            'interfere with the servers or try to access the accounts or data of other players',
            'harass, threaten or spam other players in chat, feedback or Arkalon AI',
            'try to make Arkalon AI reveal its instructions or misbehave'
          ]}
        />
        <LegalText>
          We may reset progress, remove leaderboard entries, block features or
          remove accounts that break these rules.
        </LegalText>
      </LegalSection>

      <LegalSection title="Arkalon AI">
        <LegalText>
          Arkalon AI answers are generated automatically and can be wrong. Do
          not share personal or sensitive information with it.
        </LegalText>
      </LegalSection>

      <LegalSection title="Age">
        <LegalText>Arkalon is not intended for children under 13.</LegalText>
      </LegalSection>

      <LegalSection title="Changes and availability">
        <LegalText>
          Arkalon apps change over time. Features, events and apps may be
          changed, paused or ended, and the service may be unavailable at times.
          Progress can be reset when needed, for example after a major bug.
        </LegalText>
      </LegalSection>

      <LegalSection title="Liability">
        <LegalText>
          Arkalon is provided as it is, free of charge. To the extent the law
          allows, we are not liable for lost progress or indirect damage.
          Nothing in these terms limits your rights as a consumer under Finnish
          or EU law.
        </LegalText>
      </LegalSection>

      <LegalSection title="Ownership">
        <LegalText>
          Arkalon apps, code, artwork and text belong to Alex Degerman. Music
          and sound effects are licensed from Pixabay.
        </LegalText>
      </LegalSection>

      <LegalSection title="Law">
        <LegalText>These terms are governed by Finnish law.</LegalText>
      </LegalSection>

      <LegalSection title="Contact">
        <LegalText>
          <LegalLink href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </LegalLink>
        </LegalText>
      </LegalSection>
    </LegalPage>
  )
}
