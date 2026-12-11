export const NEWS_ITEMS = [
  {
    id: 'v1.4-feedback-replies',
    date: 'December 11, 2026',
    title: 'Feedback Replies Are Here!',
    notes: [
      'My Feedback: Everything you send from FEEDBACK is now saved in a private thread, so the developer can answer you directly.',
      'Reply Badge: A badge on the FEEDBACK button shows when a reply is waiting, and you can answer back in the same thread.',
      'No Email Needed: The email field is gone. Replies come straight to your Arkalon identity, and account deletion requests now have their own category.'
    ]
  },
  {
    id: 'v1.3-nexus-launch',
    date: 'December 10, 2026',
    title: 'Arkalon Nexus is Live!',
    notes: [
      'Ecosystem Stats: See how many players the Arkalon universe has, how many hours have been played and which game they went to, all on one live page.',
      'Every App at a Glance: Totals, 14-day activity, an hourly pulse of what just happened and community milestones for Network, RPS League, Daily and Laboratories, with a detail page for each app.',
      'Anonymous by Design: No names, no leaderboards and no player lookups. Every number is a community total with a plain-language definition.',
      'Directory Logos: Live apps now show their logo next to the title. Open Nexus from the directory with VIEW STATS.'
    ]
  },
  {
    id: 'v1.2-friends-list',
    date: 'December 9, 2026',
    title: 'Friends List Is Here!',
    notes: [
      'Friends List: Add friends by Short ID or nickname, see who is online and which Arkalon app they are in, and keep a private note on each friend.',
      'Private Chat: Message your friends from the FRIENDS button, with a badge showing new requests and unread messages. Block or report anyone who bothers you.',
      'Coming to More Apps: RPS League, Arkalon Daily and Arkalon Laboratories are getting the same friend list in upcoming updates, so your friends follow you across Arkalon.'
    ]
  },
  {
    id: 'v1.1-directory-redesign',
    date: 'December 6, 2026',
    title: 'App Directory Redesigned!',
    notes: [
      'Visual Portal Layout: Featured spotlight card for Arkalon Labs above a two-column game grid with live muted gameplay previews.',
      'Instant Full Trailers: Click any preview or WATCH FULL to autoplay full-screen trailers while automatically pausing network background music.',
      'New Upcoming Title & Faster AI Reporting: Arkalon Farms is now listed as In Development, and you can report any AI answer directly into anonymous feedback with one click.'
    ]
  },
  {
    id: 'v1.0-labs-launch',
    date: 'November 30, 2026',
    title: 'Arkalon Laboratories is Live!',
    notes: [
      'Sci-fi research facility idle simulator featuring 20 equipment tiers, 44 research nodes, and 3 nested prestige layers.',
      '24 restricted-run challenges, an 8-probe excavation fleet, 20 collectible relics, and endless mode scaling to 10^1000.',
      'Exact BigInt math, stepped 24-hour offline simulation, and cross-app Arkalon Core identity sync.'
    ]
  },
  {
    id: 'v1.0-daily-launch',
    date: 'September 29, 2026',
    title: 'Arkalon Daily is Live!',
    notes: [
      'Five daily cognitive puzzles: Recall, Surge, Cipher, Strike, and Depths, each resetting at midnight UTC.',
      'Deterministic seeds: every player receives the identical challenge each day, with one attempt per puzzle.',
      'Server-authoritative scoring on a 0 to 100 scale with global leaderboards, streaks, and shareable result cards.',
      'Zero friction: anonymous Core Identity on arrival, no accounts, no ads, no payments.'
    ]
  },
  {
    id: 'v1.0-network-launch',
    date: 'September 19, 2026',
    title: 'Arkalon Network is Live!',
    notes: [
      'Unified Core Identity: Instant, zero-friction account provisioning with deterministic 3-word nicknames and mnemonic recovery phrases.',
      'Ecosystem Directory: Centralized hub for all Arkalon applications, featuring live status telemetry and silent hype voting.',
      'Arkalon AI: In-memory RAG intelligence engine providing sub-2ms contextual answers across the entire ecosystem.',
      'Cross-App SSO: Seamless root-domain session persistence across all current and future Arkalon experiences.'
    ]
  }
]

export const LATEST_NEWS = NEWS_ITEMS[0]
export const NEWS_VERSION = LATEST_NEWS.id
