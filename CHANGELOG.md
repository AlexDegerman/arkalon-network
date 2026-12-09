# Changelog

All notable changes to Arkalon Network are documented here, newest first.

## 1.2.0 - 2026-12-09

### Added

- Friends: friend list, requests, blocking and reporting, with the hub as the single source of truth for friend data. The interface comes from the shared `@alexdegerman/arkalonfriends` package and is available from every hub page as a slide-in drawer.
- Private chat: friends-only messaging with unread counts, day separators, grouped messages and paging of older messages. Live updates use adaptive polling that speeds up during active conversations and pauses while the tab is hidden.
- Presence: online, away and offline per friend with the app they are currently in, plus per-app history that powers mutual-app badges. Presence writes are throttled.
- Friend notes: private per-friend notes shown under the nickname.
- Navigation badge: shared count of pending requests and unread messages, kept in sync across the page.
- Friend limit enforced server-side when sending, auto-accepting and accepting requests.
- Friend interfaces for satellite apps are private to the ecosystem and rate limited per identity.

### Security

- Upgraded Next.js to address published security advisories.
- Client IP length is validated before the offline geolocation lookup.

## 1.1.0 - 2026-12-06

### Added

- Arkalon Farms listed as In Development.
- One-click reporting of any Arkalon AI answer into anonymous feedback.

### Changed

- App directory redesigned as a portal: a featured spotlight card for Arkalon Laboratories above a two-column grid with muted live gameplay previews.
- Previews and WATCH FULL open full-screen trailers that autoplay and pause background music while playing.

## 1.0.0 - 2026-09-19

### Added

- Core Identity: zero-friction provisioning with deterministic three-word nicknames and mnemonic recovery phrases.
- Ecosystem directory with live status and anonymous hype voting.
- Arkalon AI: in-memory retrieval-augmented answers across the ecosystem.
- Cross-app SSO through root-domain session persistence.