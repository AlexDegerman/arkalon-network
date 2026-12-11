import type { Metadata } from 'next'
import {
  LegalPage,
  LegalSection,
  LegalSubheading,
  LegalText,
  LegalList,
  LegalTable,
  LegalLink
} from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy Policy | Arkalon Network',
  description: 'How Arkalon apps handle your data.'
}

const CONTACT_EMAIL = 'alex.degerman.dev@gmail.com'

const COOKIES = [
  ['arkalon_core_id', 'Identifies your account', '1 year'],
  ['arkalon_session', 'Keeps your sign-in secure', '30 days']
]

const PROCESSORS = [
  ['Hetzner', 'Hosts our servers and databases', 'EU'],
  ['Backblaze B2', 'Stores encrypted database backups', 'EU'],
  [
    'Discord',
    'Receives feedback, Arkalon AI logs and error alerts in a private channel',
    'United States'
  ],
  ['Mistral AI', 'Generates Arkalon AI answers', 'EU']
]

const RETENTION = [
  ['Account and game progress', 'Until you ask for deletion'],
  ['Arkalon AI logs', '90 days'],
  [
    'Error reports',
    '90 days after the error last occurs, once fixed or dismissed'
  ],
  ['Feedback and replies', '180 days after the last message'],
  [
    'Chat messages',
    '12 months, and deleted when either player removes the friendship'
  ],
  ['Player reports', '12 months'],
  ['Campaign visits', '12 months'],
  ['Expired sign-in sessions', '30 days after they expire'],
  ['Bans', 'While active'],
  ['Database backups', '14 days on our server, 30 days in offsite storage']
]

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="11 December 2026">
      <LegalSection title="Overview">
        <LegalText>
          This policy covers every Arkalon app: Arkalon Network, RPS League,
          Arkalon Daily, Arkalon Laboratories and Arkalon Nexus. Arkalon is
          built and run by one person, so this page is written plainly.
        </LegalText>
        <LegalList
          items={[
            'No email, password or real name is needed to play.',
            'Full IP addresses are never stored.',
            'No ads, no third-party analytics, no tracking cookies, and your data is never sold.',
            'Arkalon Nexus is anonymous: it shows totals only and sets no cookies.'
          ]}
        />
      </LegalSection>

      <LegalSection title="Who is responsible">
        <LegalText>
          Alex Degerman, Helsinki, Finland, is the data controller. Contact:{' '}
          <LegalLink href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </LegalLink>
        </LegalText>
      </LegalSection>

      <LegalSection title="What we store and why">
        <LegalSubheading>Your Arkalon account</LegalSubheading>
        <LegalText>
          When you first open any Arkalon app, Arkalon Network creates an
          account for you. It stores:
        </LegalText>
        <LegalList
          items={[
            'a permanent account ID, a public Short ID and a generated nickname',
            'your recovery code, so you can move your account to another device',
            'your approximate town and country (see below)',
            'when the account was created, when it was last used, and which app you started in',
            'which campaign link brought you, if any (for example utm_source=linkedin), and the referring website'
          ]}
        />
        <LegalText>
          We use this to give you one account across every app, to let you
          recover it, and to understand which apps and links bring players.
          Legal basis: providing the service you use (GDPR Art. 6(1)(b)) and our
          legitimate interest in running and improving it (Art. 6(1)(f)).
        </LegalText>

        <LegalSubheading>Approximate location</LegalSubheading>
        <LegalText>
          When your account is created, your IP address is shortened (the last
          part is removed) and looked up in an offline database on our own
          server to find your town and country. No outside service sees your IP
          address, and the address itself is never stored. It is used briefly in
          memory to limit abuse, such as too many requests, and then discarded.
        </LegalText>

        <LegalSubheading>Game progress</LegalSubheading>
        <LegalText>
          Each app stores your progress: points, scores, streaks, achievements,
          saves and settings. RPS League also stores the town, country and
          campaign source you arrived with, and an optional link you choose to
          add to your profile (for example LinkedIn), which is shown publicly.
        </LegalText>

        <LegalSubheading>Leaderboards and public profiles</LegalSubheading>
        <LegalText>
          RPS League and Arkalon Daily show your nickname, Short ID and scores
          on public leaderboards and profiles. Your nickname is generated, so it
          does not identify you unless you tell someone it is yours.
        </LegalText>

        <LegalSubheading>Arkalon Friends</LegalSubheading>
        <LegalText>
          If you use the friend list, we store your friendships and requests,
          chat messages (up to 500 characters each), private notes you write
          about friends, blocks, reports you file, and which Arkalon app you are
          currently using, which your friends can see.
        </LegalText>

        <LegalSubheading>Arkalon AI</LegalSubheading>
        <LegalText>
          Arkalon AI is an AI assistant, not a person. Your question is sent to
          Mistral AI to generate the answer. The question and answer are also
          sent to a private Discord channel, together with your nickname and
          approximate town and country, so we can fix wrong answers and stop
          abuse.
        </LegalText>

        <LegalSubheading>Feedback</LegalSubheading>
        <LegalText>
          When you send feedback while signed in, your message, the app and
          category you chose, and whether you attached a screenshot are stored
          with your account on Arkalon Network. This lets you read replies from
          the developer and answer them under My feedback. Your message,
          nickname, Short ID, approximate town and country and any screenshot
          are also sent to a private Discord channel. Screenshots are kept only
          in Discord. No email address is collected.
        </LegalText>

        <LegalSubheading>Error reports</LegalSubheading>
        <LegalText>
          When something breaks, our own error tracker records technical details
          such as the error message, the page address and the app version, with
          IP addresses, cookies and recovery codes removed. A report can still
          contain a public Short ID or nickname if it was part of the error. An
          alert goes to the same private Discord.
        </LegalText>

        <LegalSubheading>Bans</LegalSubheading>
        <LegalText>
          If you misuse feedback or Arkalon AI, your account may be blocked from
          that feature. We keep a record of the block while it is active.
        </LegalText>
      </LegalSection>

      <LegalSection title="Cookies and browser storage">
        <LegalText>
          Arkalon sets two cookies, both strictly necessary to keep you signed
          in across Arkalon apps:
        </LegalText>
        <LegalTable head={['Cookie', 'Purpose', 'Lasts']} rows={COOKIES} />
        <LegalText>
          They can only be read by Arkalon servers. Because there are no
          tracking or advertising cookies, there is no cookie banner.
        </LegalText>
        <LegalText>
          The apps also save settings and game state in the local storage of
          your browser (for example sound settings, welcome screens seen, Labs
          saves and the campaign link you arrived with). This stays on your
          device, and clearing your browser data removes it.
        </LegalText>
      </LegalSection>

      <LegalSection title="Who else handles data">
        <LegalTable
          head={['Service', 'What it does', 'Location']}
          rows={PROCESSORS}
        />
        <LegalText>
          Discord is the only service outside the EU. Transfers to it rely on
          the EU-US Data Privacy Framework or Standard Contractual Clauses.
          Mistral AI does not use Arkalon AI questions to train its models.
        </LegalText>
      </LegalSection>

      <LegalSection title="How long we keep data">
        <LegalTable head={['Data', 'Kept for']} rows={RETENTION} />
      </LegalSection>

      <LegalSection title="Your rights">
        <LegalText>
          You can ask to see, correct, export or delete your data, or object to
          how it is used. To delete your account, send an Account Deletion
          request from Feedback while signed in, so we know the request comes
          from you. We confirm in that feedback thread before deleting, and the
          thread is removed together with your account. Deletion removes your
          account and data from every Arkalon app. Copies in backups disappear
          within 30 days.
        </LegalText>
        <LegalText>
          You can also complain to the Finnish Data Protection Ombudsman (
          <LegalLink href="https://tietosuoja.fi/en">tietosuoja.fi</LegalLink>).
        </LegalText>
      </LegalSection>

      <LegalSection title="Children">
        <LegalText>Arkalon is not intended for children under 13.</LegalText>
      </LegalSection>

      <LegalSection title="Changes">
        <LegalText>
          If this policy changes, the date at the top changes too. Important
          changes are announced in the apps.
        </LegalText>
      </LegalSection>
    </LegalPage>
  )
}
