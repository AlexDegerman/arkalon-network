# Arkalon Network

The central hub of the Arkalon ecosystem, which I designed, directed and operate solo with LLM-generated code. It owns identity for every app and ties the games together as one platform: a zero-friction account system with cross-app single sign-on, an app directory, a RAG-powered in-universe AI assistant, one shared friend list with private chat, and a feedback and moderation channel, at the center of five live apps.

**Explore:** [https://network.rpsleague.fi/](https://network.rpsleague.fi/?utm_source=github) (free, no ads, no email or password)

<p align="center">
  <img src="./assets/network-short.gif" width="640" alt="Arkalon Network preview" />
  <br />
  <a href="https://network.rpsleague.fi/network-long.mp4">Watch the full walkthrough with sound</a>
</p>

## At a glance

| | |
| --- | --- |
| Role | Solo creator: design, direction, testing, deployment and operations. The code is LLM generated. |
| Stack | Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, Zustand 5, PostgreSQL 17, Zod, Mistral API |
| Technical highlights | Root-domain SSO with HMAC-signed sessions, an in-memory RAG retriever (sub-2 ms), a tested multi-model fallback chain, secret-protected identity and social APIs for satellite apps |
| Quality | 373 Vitest tests across 45 test files, CI on every push and pull request (type check, tests, build), CI-gated, health-checked Docker deploys, automated daily off-site backups |
| Role in the ecosystem | Central hub that owns identity for the live production apps: itself, RPS League, Arkalon Daily and Arkalon Laboratories |
| Status | Live in production, with ongoing additions as new apps join the ecosystem |
| AI use | Code, tests, text and graphics are LLM written, described in [How this was built](#how-this-was-built). The Arkalon AI assistant is a separate, user-facing product feature. |

---

## The Network in one minute

A visitor arrives at any Arkalon app and is instantly provisioned a permanent identity: no signup form, no email, no password. The Network owns that identity and shares it across every app on the root domain, then adds the portal around it: a directory of apps, an AI guide, and a place to send feedback.

| System | What it is |
| --- | --- |
| Arkalon Core | Zero-friction accounts: UUID, procedural nickname, recovery phrase, cross-subdomain SSO |
| Arkalon AI | In-universe intelligence at `/ai` that answers questions about the ecosystem using in-memory RAG over Mistral, an EU-based model provider |
| App directory | Featured hero card + grid cards with app logos, autoplaying video previews, NEW and UPDATED badges, a full-video modal player |
| Feedback and moderation | Bug, suggestion and AI-answer reports under your Arkalon nickname, kept as private threads with developer replies, Discord alerts and one-click abuse bans |
| Friends and chat | One friend list for the whole ecosystem: add by Short ID or nickname, requests, blocks, reports, presence, private notes and friends-only private chat, rendered by the shared `@alexdegerman/arkalonfriends` package |
| Onboarding | A welcome modal with free nickname rerolls, and a "What's New" transmission log |
| Hype telemetry | Private HYPED or NOT INTERESTED votes that signal demand for upcoming apps |

---

## Engineering highlights

What the codebase does under the hood. This section describes the result of the LLM-generated build.

**1. Identity without registration**
On first load the hub provisions a UUID, an HMAC session token and encrypted credentials with no forms or clicks. Nicknames are procedurally generated from a fixed three-tier vocabulary (Adjective + Color + Animal, for example `AncientGoldTurtle`), giving 863,200 readable combinations with no free-text input, so there is nothing to moderate. Short 10-character public IDs come from an unambiguous 54-character set, and recovery phrases (for example `SWIFT-CRYSTAL-8214`) are generated server-side from a curated 256-word dictionary.
Evidence: tests cover identity creation, existing session detection, recovery restoration, nickname rerolls, recovery code format and rate limits on creation and recovery.

**2. Dual-cookie root SSO**
Authentication is split across two root-domain (`.rpsleague.fi`) cookies: `arkalon_core_id`, a one-year anchor holding the public UUID, and `arkalon_session`, a 30-day rolling token signed with HMAC SHA-256. Signatures are verified in constant time before any data access, and the master recovery code is never returned to unauthenticated callers.
Evidence: tests cover token signing, constant-time verification, cookie matching, database session lookup and expiry, and ownership validation.

**3. In-memory RAG instead of context stuffing**
Rather than sending the full ecosystem knowledge to the model on every query, an indexed chunk store and a hybrid semantic and keyword retriever (under 2 ms) select the top three relevant sections, which are assembled into an XML context with hardcoded security boundaries. Responses are capped at two to three sentences with a source tag (for example `Ref: Arkalon Core`), and each consultation is a strict three-turn cycle, which keeps answers on topic and API quota predictable.
Evidence: tests cover query keyword scoring, multi-app trigger detection, default fallback matching, dynamic XML context assembly, and turn-aware guidance on the final turn.

**4. A model fallback chain that is tested, not assumed**
Queries cascade through `mistral-small-latest`, then `ministral-8b-latest`, then `ministral-3b-latest` over a plain `fetch` call with a 15-second timeout, recovering from capacity throttles, network spikes and model deprecation. Each model has its own quota, so one throttled model never takes the assistant offline.
Evidence: tests validate failover on HTTP 404, 429 and 500 responses, network failures and empty answers, and that a missing key never reaches the API.

**5. Layered abuse protection**
In-memory sliding-window rate limits guard recovery attempts (10 per hour per address and 30 per hour site-wide, since a guessed code only needs to match any account), identity creation (5 per hour per address, 300 per hour site-wide) and AI queries (5 per minute with escalating cooldowns). IPv6 addresses are limited per /64 block everywhere, so rotating addresses gains nothing. Because the AI is a paid API, generated answers also have daily caps per address and site-wide, and the three-turn limit and message sizes are enforced on the server, so a script cannot drain the monthly budget. Cached answers never count against the caps, and reaching the site-wide cap posts a one-time Discord alert. System-level refusals intercept prompt injection, context extraction, real-money cashout questions and attempts to fish for user data. Feedback arrives with a one-click `[Ban User]` action that flags the user's identity against feedback and AI use without touching their account or gameplay.
Evidence: tests cover sliding-window rate limiting, real-money trigger overrides, per-IP AI limits, daily budget caps and the budget alert, IPv6 block grouping, message size limits, prompt caching and webhook dispatch.

**6. A hub that other apps can depend on**
Satellite apps call secret-protected internal endpoints, so the Network stays the single source of truth for dictionaries, wordbanks and identity persistence. It also carried the zero-downtime migration of 1,500+ legacy RPS League players into the unified identity system. For Arkalon Nexus, the public stats dashboard, the hub serves an aggregate-only stats route with player, friendship and message counts, plus fire-and-forget counters for answered AI questions and nickname rerolls that never affect the request they count.

**7. One friend graph for the whole ecosystem**
Friendships, chat and reports live only in the hub database, so a block or an unfriend applies in every app at once. The rules are enforced server-side: one row per pair, mutual requests auto-accept, a 100-friend limit, blocks are invisible, chat requires an accepted friendship, and send and report limits (20/min, 5/hr) are counted in SQL so they survive restarts. Presence is recorded per app with throttled writes. The internal friend and message endpoints are POST-only, verify a timing-safe secret and every UUID, and are answered with 404 at Caddy for public traffic.

Evidence: tests cover request rules and ownership guards, friendship-gated chat and its send limit, report validation and hourly limits, and internal secret checks.

---

## Features

**Arkalon Core**
- Instant provisioning on first load, free nickname rerolls from Settings, satellite welcome modals or in-game profiles, with ecosystem-wide sync.
- Revealable recovery access: the code stays blurred behind a CSS filter until a verified session asks for it, with one-click copy.
- Offline regional demographics: city and country only, resolved in memory by offline GeoIP lookup, with the client IP discarded immediately.
- A deep-linkable settings route so any app can open identity management for recovery, nickname changes or restoration.

**Arkalon AI**
- Starter prompts in a swipeable carousel (for example "What is Arkalon?" and "Does my account work across all apps?").
- Strict three-turn consultation cycles (`SEQUENCE: X / 3`) that end automatically, to prevent drift and save quota.
- A Report action on every answer from the first turn, plus a feedback link under the terminal, so a suspected bad answer can be flagged with its exact transcript attached.

**App directory**
- Featured hero card alongside a two-column grid with live muted autoplaying preview loops and ecosystem status counts. Live apps show their logo beside the title.
- Status lifecycle per app (`ONLINE`, `IN DEV`, `COMING SOON`, `MAINTENANCE`, `PRIVATE`) with matching call-to-action states and `NEW` / `UPDATED` badges that dismiss once opened.
- Full-video modal (`WATCH FULL` or clicking a preview) with auto-playing video, timeline scrubbing, background music pause/resume while playing, and cross-browser fullscreen with mobile landscape orientation lock.
- Silent hype telemetry: votes are private and counts are never shown publicly, to avoid bandwagon bias.

**Feedback**
- Nickname-based by default: an identity strip shows the procedural Arkalon nickname, Short ID and approximate town each report is sent under, and states that no real name is needed and nothing is posted publicly.
- One form routes to any ecosystem app, with categories, contextual placeholders, and app-agnostic quick starters that prefill the message box.
- AI answer reports arrive with the exact question and answer attached as a collapsible transcript, preselect Arkalon Network and the AI category, and offer toggleable "what looked off" reasons so a report can be sent without typing.
- No email: every signed-in report becomes a private thread under My feedback, where the developer's replies arrive and the player can follow up. A badge on the FEEDBACK button shows waiting replies.
- Optional screenshots by paste or drag and drop (5 MB, PNG, JPG or WEBP).
- Discord stays the inbox: reports land in a private Discord only the developer can open, with the thread number, a Reply link to a key-protected admin page, push notifications and inline images.
- Account deletion requests have their own category, offered only to signed-in players, and are confirmed in the thread.
- 10 feedback messages per hour per identity, counted in SQL.

**Arkalon Friends**
- One list across every app: the hub owns the data, the shared `@alexdegerman/arkalonfriends` package owns the interface, and each app's own tokens theme it through a Tailwind v4 bridge. On the hub it opens as a slide-in drawer from any page.
- Add by Short ID or nickname, up to 100 friends; an ambiguous nickname asks for the Short ID instead of guessing.
- Send, accept, decline and cancel requests, unfriend, block and unblock. A block is silent and ends the friendship and chat.
- Presence: online, away or offline for each friend with the app they are in, plus badges for the apps you both use.
- Private notes per friend, unread counts on the list and a navigation badge for new requests and messages.
- Report a player with a reason and optional details, tagged with the app it came from and reviewed manually.
- Friends-only chat: 500 characters, 20 per minute, pages of 50, older messages on demand, paused in a hidden tab. History is deleted when either player unfriends or blocks, and after 12 months in any case.

**Cross-app beacon**
- A collapsible widget embedded in every satellite app links to the directory, Arkalon AI, the feedback portal and the ecosystem Privacy Policy and Terms, and lights up when an app is new or updated, driving players from beacon to directory to patch notes to play.

**Privacy and terms**
- One Privacy Policy and one set of Terms of Use at `/privacy` and `/terms` cover every Arkalon app, reachable from the Settings panel and every satellite widget.
- The retention periods they state are enforced by nightly jobs: chat after 12 months, reports and campaign visits after 12 months, expired sessions after 30 days, feedback threads 180 days after their last activity, and the private Discord logs after 90 days (AI) and 180 days (feedback).

---

## Architecture

| Layer | Stack | Purpose |
| --- | --- | --- |
| Framework | Next.js 16 (Turbopack, App Router) | Server rendering and a standalone production build |
| Runtime | React 19, TypeScript 5.8 | Strict type contracts |
| Intelligence | Mistral chat completions API (no SDK) | Multi-model fallback RAG engine with response caching and daily budget caps |
| Styling | Tailwind CSS v4 | Hardware-accelerated CSS, custom metallic shaders |
| State | Zustand 5 | Client UI and modal state machines |
| Database | PostgreSQL 17 (`pg` Pool) | Identity, sessions, friendships, messages, reports, feedback threads, hype telemetry |
| Validation | Zod 3 | Runtime schema validation for Server Actions |
| Infrastructure | Docker, Rclone, Backblaze B2 | Containerized deploys and automated off-site database backups |

```mermaid
graph TD
    Browser([Player Browser])
    Hub[Arkalon Network Hub]
    DB[(PostgreSQL 17)]
    Apps[Satellite apps: RPS League, Daily, Labs]
    Mistral[Mistral API]

    Browser -->|Root-domain session cookie| Hub
    Hub <-->|Identity, sessions, friendships, messages, telemetry| DB
    Apps -->|Identity, friends and chat APIs, internal secret| Hub
    Hub -->|Top-3 RAG chunks, fallback chain| Mistral
    Browser --> Apps
```

Design decisions:

- **Server Actions in a single container.** The hub is request and response work, so it needs no separate backend service. Real-time apps such as RPS League have their own Express service.
- **Identity in one place.** Dictionaries, wordbanks and persistence live only on the hub, so every satellite app stays free of emails, passwords and recovery secrets.
- **One friend graph.** Satellites keep no copy of the social graph, so moderation has a single place to look.
- **No free-text nicknames.** A fixed vocabulary preserves the universe flavor and removes profanity moderation.
- **Retrieval before generation.** Only relevant chunks reach the model, which keeps answers grounded and cheap.
- **Discord for alerts, threads on the hub.** Discord gives real-time alerts and one-click moderation, while replies live in two small tables on the hub, so players never need to give an email.

---

## Testing, CI/CD and operations

373 Vitest tests across 45 test files (details in [tests.md](./tests.md)):

| Area | Covers |
| --- | --- |
| Server actions (9 files) | Identity creation and recovery, session validation, interest telemetry, friends actions, feedback submission, My feedback and the feedback admin |
| AI and RAG (4 files) | Retriever scoring, knowledge chunk mapping, AI queries, rate limits, daily budget caps and the exhaustion alert, IPv6 block grouping, server-side turn and message size limits, response caching, model fallback chain |
| Library utilities (5 files) | Cookies, core IDs, rate limiting, recovery codes, ownership validation |
| Feedback threads (3 files) | Thread store and owner scoping, hourly limit, admin cookie auth, Discord embeds |
| Registry (1 file) | App registry fields, public filtering and logos on every live app |
| Components (12 files) | Directory, navigation badges, feedback tabs, app cards and logos, hype selector, welcome and news modals, settings panel, Arkalon AI terminal and per-answer reporting |
| Feedback pages (3 files) | Anonymous identity strip, account deletion visibility, quick starters, AI report handoff, reason toggles, submission states, My feedback list and threads, admin thread page with locked closed threads |
| State (1 file) | UI store and popup queue |
| Friends and messaging (5 files) | Friend graph rules and ownership guards, friend summary, mutual apps, friendship-gated chat, abuse report validation |
| Friends API routes (1 file) | Internal friends and messages POST routes, secret auth, payload validation, and error mapping |
| Internal auth (1 file) | Constant-time internal secret checks and UUID validation |

- **CI** (`ci.yml`): `tsc --noEmit`, the test suite and a production build on pushes to `develop` and pull requests to `main`.
- **Deploy** (`deploy.yml`): on pushes to `main` (documentation-only changes are ignored), CI runs first as a gate. Source syncs to the Hetzner VPS preserving server-managed `.env` files, a Docker image is tagged with the commit SHA, the container is recreated with Docker Compose, health-checked, and old images pruned. A concurrency group queues deploys so two never run at once.
- **Hosting:** the app runs in its own Docker container behind a shared Caddy reverse proxy with automatic HTTPS. The database sits on a private Docker network with no public port.
- **Backups:** daily database backups synced to Backblaze B2 with Rclone, shared across the ecosystem, kept 14 days on the server and 30 days off-site.
- **Privacy by design:** no third-party trackers, data brokers or marketing scripts, and fonts are self-hosted. Campaign attribution (UTM and referrer, once per session) is first-party and stored in PostgreSQL. Session secrets are isolated from frontend code. Nightly jobs enforce the retention periods in the Privacy Policy.

---

## The Arkalon ecosystem

The Network is the central hub of the Arkalon ecosystem, which has five apps in production. It is a hub-and-satellite design: one identity hub and portal, plus independent apps that each run in their own container with their own isolated database.

| App | Link | What it is |
| --- | --- | --- |
| Arkalon Network | [network.rpsleague.fi](https://network.rpsleague.fi) | This hub: identity, directory, Arkalon AI, friends, feedback |
| RPS League | [rpsleague.fi](https://rpsleague.fi/) | Live-service Rock Paper Scissors prediction arena, 4M+ matches processed |
| Arkalon Daily | [daily.rpsleague.fi](https://daily.rpsleague.fi) | Five daily cognitive puzzles with streaks and leaderboards |
| Arkalon Laboratories | [labs.rpsleague.fi](https://labs.rpsleague.fi) | Sci-fi incremental management game with nested prestige and BigInt scaling to 10^1000 |
| Arkalon Nexus | [nexus.rpsleague.fi](https://nexus.rpsleague.fi) | Anonymous live stats for the whole ecosystem, with no leaderboards |

The directory also lists planned experiences marked `COMING SOON`, such as a tower defense game, a browser roguelike and a market simulation.

- **Shared identity:** one permanent UUID, nickname and recovery code per player, shared across apps through first-party root-domain cookies. Recovery codes are stored hashed on the hub and never reach the satellite apps.
- **Shared friends:** one friend list, block list and chat inbox per player, usable from any app.
- **Shared hosting:** all apps run on one VPS behind Caddy. Each app has its own PostgreSQL database and its own GitHub Actions deployment, and everything is covered by the daily off-site backups.

---

## How this was built

Arkalon Network was designed and directed by me, and all of its code is generated by LLMs. It is part of a year of continuous work on the Arkalon ecosystem, with five apps now live in production.

I start with a detailed design, then have LLMs generate the project from it. After that it is an iterative loop: I give the repo to an LLM to audit and fix startup errors, and once it runs I test it, direct the visual design, and tell the LLM what to change. I apply the code it returns, test it by hand, and repeat until I judge the project complete.

AI use, stated plainly:

- **Code:** all of it is LLM generated, including the logo and brand SVGs, the Tailwind and CSS interface and title shaders, and the 373 tests.
- **Text:** the interface copy and the Arkalon lore were written with LLMs.
- **Audio:** sound and music are free Pixabay assets.
- **Product feature:** Arkalon AI calls the Mistral API at runtime. That is a feature of the app and is separate from how its code was written.
- **Tools:** several LLMs were used across the project.

What is mine: the design, the direction of every change, the testing, the deployment and the ongoing operation.

---

## Documentation

| File | Contents |
| --- | --- |
| [CHANGELOG.md](./CHANGELOG.md) | Notable changes by version |
| [tests.md](./tests.md) | The full test suite breakdown |

---

## Status and roadmap

The Network is live and serves as the anchor for the ecosystem. It grows as each new app joins: the shared friend list arriving in each satellite app, shared achievements and profile badges across apps, per-app knowledge for Arkalon AI as more titles launch, and cross-app telemetry through Arkalon Nexus, the public stats dashboard.

---

## Compatibility, privacy and license

- **Supported:** current Chrome, Firefox, Safari and Edge, as a responsive installable PWA for desktop and mobile. The layout holds down to 320 px with no horizontal overflow and uses dynamic viewport height so controls are never hidden by mobile browser bars. Animations fall back to static frames under `prefers-reduced-motion`.
- **Privacy:** client IP addresses are processed transiently in memory only to resolve city and country, and raw or masked IPs are never stored in databases, logs or webhooks. No emails, passwords or real names are required; feedback replies arrive in the player's own private threads, which are deleted 180 days after the last message. Full details are in the [Privacy Policy](https://network.rpsleague.fi/privacy).
- **Disclaimer:** all points, credits, ratings, cosmetics and rewards across the ecosystem are virtual, with no monetary value. No real-money gambling, cash payouts or withdrawable balances are offered anywhere. See the [Terms of Use](https://network.rpsleague.fi/terms).

Copyright (c) 2026 Alex Degerman. All Rights Reserved.

Arkalon Network and all associated source code, assets, systems and files are proprietary. Unauthorized copying, modification, distribution, public hosting, sublicensing, or use of this software, in whole or in part, is strictly prohibited without prior written permission from the copyright holder.

One of five apps in production in the [Arkalon ecosystem](https://network.rpsleague.fi): Arkalon Network, RPS League, Arkalon Daily, Arkalon Laboratories and Arkalon Nexus.