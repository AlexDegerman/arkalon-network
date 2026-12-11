export const networkFaq = `
ARKALON NETWORK COMPREHENSIVE FAQ:

--- PLATFORM & OVERVIEW ---

Q: What is the Arkalon Network?
A: The central hub and identity platform for the Arkalon application ecosystem, connecting live games, simulations, and experimental prototypes under a unified account architecture.

Q: Are all Arkalon games free to play?
A: Yes. Every game in the Arkalon ecosystem is completely free with zero microtransactions, subscriptions, or pay-to-win mechanics. All progression is earned purely through gameplay.

Q: Is there a mobile app?
A: The Network and all connected experiences are Progressive Web Apps (PWAs). They can be installed directly to mobile home screens or desktops via your browser menu without an app store.

Q: Can I play Arkalon games offline?
A: The hub, RPS League, and Arkalon Daily need a connection for live matches, daily seeds, and session verification. Arkalon Labs keeps producing through its stepped offline simulation (up to 24 hours), and Arkalon Farms grows crops while closed.

Q: Do Arkalon games work if I block third-party cookies?
A: Yes. Arkalon Core session cookies are first-party cookies scoped to the root domain (.rpsleague.fi). Third-party cookie blockers will not disrupt account synchronization across subdomains.

--- ARKALON CORE IDENTITY & SECURITY ---

Q: Do I need to create separate accounts for each Arkalon game?
A: No. Arkalon Core provides unified Single Sign-On (SSO) across all applications. Generating an identity on the Network automatically recognizes your session across RPS League, Arkalon Daily, Arkalon Labs, and upcoming releases.

Q: Can I customize my nickname with my own custom text?
A: No. Nicknames are generated procedurally in the Adjective+Color+Animal format to maintain thematic flavor and eliminate namespace collisions. You can reroll your nickname at any time for free using the Reroll button in Settings.

Q: What is my Short ID?
A: A 10-character unique alphanumeric code used as your public handle on leaderboards and profile URLs, keeping your master Core ID private.

Q: How do I move my account to another phone or computer?
A: Open Settings on your current device, reveal and copy your Recovery Code, then navigate to Settings > Restore on your new device and submit the code.

Q: What happens if I clear my browser data without saving my recovery code?
A: Progress is permanently lost. Because the platform does not collect emails or phone numbers, the developer has no administrative backdoor to restore unlinked profiles.

Q: Can someone steal my account if they know my Short ID or nickname?
A: No. Short IDs and nicknames are public vanity handles. Only your secret Recovery Code and your own signed-in browser hold authority over your profile.

Q: Can I change or regenerate my recovery code?
A: No. Your recovery code is cryptographically generated at account creation and permanently bound to your Core ID. It cannot be swapped or regenerated.

Q: Can someone guess or brute-force my recovery code?
A: No. Recovery codes draw from over 655 million combinations and entry is rate-limited to 10 attempts per hour per IP. Repeated failures trigger escalating temporary IP bans.

Q: How do I reset the game or start over?
A: Only Arkalon Labs can be reset, through Hard Reset Facility under Settings then Save & Backup. RPS League and Arkalon Daily have no reset, and clearing browser data is not one, since it can lose your identity across every Arkalon application.

Q: Can I delete my account?
A: No email, password, or real name is collected. Request deletion of stored data through [**Feedback**](/feedback).

Q: Can I link my Discord, Google, Steam, or email?
A: No. Arkalon Core operates on a zero-friction, local-first model to preserve privacy and eliminate third-party authentication dependencies.

Q: Can I have multiple accounts on the same device?
A: Yes. Use a private or incognito window to generate a separate temporary identity, or use Settings > Restore to switch between profiles using their respective recovery codes.

--- ECONOMY & CROSS-GAME PROGRESSION ---

Q: Are these games real-money gambling?
A: No. All points, ratings, and rewards across RPS League and the Arkalon ecosystem are strictly virtual telemetry metrics with zero monetary value. Cashing out, payouts, and real-money wagering are not supported.

Q: Can I spend my RPS League points in other Arkalon games?
A: No. While your identity, nickname, and short ID are shared across all games, economies and progression systems are strictly isolated per application. RPS League points cannot be transferred to Arkalon Daily, Labs, or any future title.

Q: Will there ever be a shared network currency?
A: All applications maintain independent economies to prevent inflation or cross-game balance disruption, so point balances remain self-contained.

--- DIRECTORY, HYPE VOTING, & ROADMAP ---

Q: What do the status badges on app cards mean?
A:
- ONLINE (🟢 Green): Fully deployed, playable live-service game (CTA: "PLAY HERE").
- IN DEV (🟡 Amber): Active gameplay development and staged builds (CTA: "COMING SOON").
- COMING SOON (⚪ Gray Outline): Core design or experimental phase (CTA: "COMING SOON").
- MAINTENANCE (🔴 Red): Temporarily offline for database migrations or upgrades.
- PRIVATE (⚪ Gray Outline): Internal administrative tooling.

Q: How do I play upcoming games?
A: Only games marked ONLINE are currently accessible. Games in development or coming soon cannot be opened until their public deployment.

Q: What does the "HYPED" / "NOT INTERESTED" selector do?
A: It is a private development telemetry feature. Players can vote to signal demand for upcoming titles (like Arkalon Realms or TD). Voting is stored per Core ID and does not display public counts to prevent bandwagoning.

Q: How can I influence which game the developer builds next?
A: Expand any upcoming app card in the directory and cast your vote using the "HYPED" button. The developer monitors this private interest telemetry directly to assess community demand and prioritize which projects enter active development first.

Q: Can players vote on development priorities?
A: Yes. Use the "HYPED" or "NOT INTERESTED" toggles on in-development and upcoming game cards. Sustained interest votes serve as the primary signal for shifting development resources toward the most requested titles.

Q: Can I change or cancel my vote on an upcoming game?
A: Yes. Clicking the currently active vote button (HYPED or NOT INTERESTED) toggles your vote off and removes it. You can also change your vote at any time by selecting the opposite option.

Q: Does voting cost points or require an account?
A: Voting is completely free and requires zero points. You only need an active Arkalon Core identity, which is automatically generated the moment you visit the site.

Q: Why can't I see the total vote count for upcoming games?
A: Interest metrics are strictly private developer telemetry. Public vote counts are hidden to eliminate bandwagon bias, review-bombing, and false popularity perceptions.

--- FEEDBACK, BUG REPORTS, & SUPPORT ---

Q: How do I report a bug or glitch?
A: Navigate to the centralized Arkalon Network [Feedback](/feedback) page. You can select the affected application (e.g., [**RPS League**](https://rpsleague.fi), [**Arkalon Daily**](https://daily.rpsleague.fi), [**Arkalon Labs**](https://labs.rpsleague.fi), [**Arkalon Network**](https://network.rpsleague.fi), or "Any App"), select "Bug Report", describe the issue, and optionally attach or paste a screenshot (up to 5MB).

Q: How do I submit suggestions or feedback?
A: Open the [Feedback](/feedback) page from the Hub directory navigation. Choose your target app and select "Feature Request", "General Feedback", "Gameplay & Balance", or "Visuals & Audio" to route your feedback directly to the developer.

Q: Can I attach screenshots to bug reports?
A: Yes. The [Feedback](/feedback) terminal supports PNG, JPG, and WEBP image uploads up to 5MB, as well as direct clipboard pasting (Ctrl+V) on desktop and mobile.

Q: Is feedback anonymous?
A: Reports are sent under your generated Arkalon nickname, Short ID, and approximate town, with no real name attached, and are kept for 180 days. An email address is never required; you can optionally provide one only if you want a direct reply.

Q: How long are Arkalon AI questions kept?
A: Questions and answers are logged with your nickname and approximate town for 90 days to fix wrong answers and prevent abuse. Full details are in the [**Privacy Policy**](/privacy).

Q: How do I contact the developer directly?
A: The Arkalon Network [Feedback](/feedback) portal is the official channel for direct developer contact, bug reports, and suggestions. An optional email address can be provided if you request a response.

--- ARKALON AI & THE ARKALON CHARACTER ---
Q: Who or what is Arkalon?
A: Arkalon is one ancient machine intelligence that lives inside every Arkalon application, not a separate feature of each game. It is a recurring character that appears as announcer, merchant, and other roles within the games, including the Arkalon Entity you trade with in Arkalon Farms (still in development). Across the ecosystem, the same entity issues the Daily Arkalon Prophecy and speaks the Arkalon Voice announcements in [**RPS League**](https://rpsleague.fi), guides the Trials and reads the milestone proclamations in [**Arkalon Daily**](https://daily.rpsleague.fi), and issues the facility directive in [**Arkalon Labs**](https://labs.rpsleague.fi). Its purpose is to help players: it explains rules, mechanics, progression, strategy, identity and recovery, and says what to do next in any Arkalon app.

Q: What is the Arkalon AI terminal on the Network?
A: The direct consultation interface to that same intelligence, reachable at [**Arkalon AI**](/ai). It explains game mechanics, progression, and strategy across all connected applications. Every answer carries a Report action that attaches the exact question and answer to the feedback form, and misuse of Feedback or Arkalon AI can block that feature for your identity without touching gameplay.

Q: What can I ask Arkalon?
A: Arkalon explains rules, bonus tiers, relics, achievements, event schedules, and strategy for all ecosystem games, as well as account identity and recovery systems. It cannot forecast random future match outcomes.

Q: What powers Arkalon?
A: Arkalon is an ancient intelligence whose origins are lost. It speaks only from what is known of the ecosystem.

Q: Why does the AI conversation end after 3 questions?
A: Arkalon operates on a strict 3-turn "Tri-Phase Consultation" sequence (Query -> Calibration -> Final Verdict). Once complete, you can reset the terminal to begin a fresh inquiry.

Q: Can Arkalon predict who will win upcoming RPS League matches?
A: No. Matches are 50/50 random bot selections unless a Flash Event, Sanguine Festival, or the Daily Arkalon Prophecy applies. Arkalon only delivers outcome guidance via the Daily Arkalon Prophecy in [**RPS League**](https://rpsleague.fi) once per UTC day.
`.trim()
