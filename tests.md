# 🧪 Test Suite

Unit and integration tests covering Arkalon Network identity flows, session security, directory state management, RAG retrieval, Arkalon AI telemetry, and feedback threads with developer replies.

## 🛡️ Server Actions Test Coverage

- **Identity Actions**: Validates core identity creation, existing session detection, recovery code restoration, nickname rerolling, and rate limit enforcement for creation and recovery endpoints.
- **Session Validation**: Verifies HMAC token verification, cookie matching, database session lookup, and expiration handling.
- **Interest Telemetry**: Tests private vote submission, upsert logic, vote removal, and retrieval of user interest states.
- **AI Actions**: Validates AI query submission, multi-turn schema parsing, real-money trigger overrides, IP sliding-window rate limiting, daily budget caps that skip cached answers, server-side rejection of conversations beyond three player turns or not ending with a player message, rejection of oversized player messages and forged assistant turns, a one-time Discord alert when the site-wide budget is exhausted, response caching, and Discord webhook dispatch.
- **Rate Limit Keys**: Validates that IPv4 addresses pass through unchanged, IPv6 addresses group by /64 block, compressed addresses expand before grouping, different blocks stay apart, and IPv4-mapped addresses unwrap.
- **Friends Actions**: Validates session-bound caller identity, signed-out defaults, getter error rethrowing, mutation error mapping and domain failure passthrough, invalid UUID and cursor rejection, `beforeId` forwarding, and presence reporting.
- **Feedback Submission**: Validates empty message and unknown category rejection, thread creation with its number and Reply link in the Discord embed, that no email is ever sent, app slug fallback, one-way signed-out feedback, the signed-in requirement for account deletion, bans, the hourly limit, screenshot validation before any write, and thread rollback when the webhook fails.
- **My Feedback Actions**: Validates signed-out defaults, owner-scoped listing, read marking only for found threads, follow-up validation, bans and the hourly limit, the closed-thread rejection, follow-up embeds, success when only the webhook fails, owner-scoped closing, and unread counts that fall back to 0.
- **Feedback Admin Actions**: Validates key login with the denied redirect, cookie-gated replies and closes, empty reply rejection, page revalidation, and the stock thanks reply on close.
- **Security Utilities**: Validates recovery code generation format, session token signing, constant-time verification, and sliding-window rate limiting.

## 🤖 AI & RAG Intelligence Test Coverage

- **RAG Semantic Retriever**: Tests query keyword scoring, multi-game trigger detection, and fallback default matching across the 17 ecosystem titles, including Arkalon Farms cozy/casual discovery and offline-progression retrieval.
- **Model Fallback Chain**: Validates failover across `mistral-small-latest`, `ministral-8b-latest`, and `ministral-3b-latest` on HTTP 404, 429, and 500 errors, network failures, and empty answers, the system prompt and conversation sent to the API, and that a missing API key never triggers a request.
- **Context Builder**: Tests dynamic XML context assembly, hardcoded security boundaries, and turn-aware guidance injection for final turns.

## 🖥️ Frontend Test Coverage

- **App Directory**: Verifies rendering of public apps, featured hero placement for Arkalon Labs vs. the directory grid, top navigation links, and ecosystem stats counters.
- **App Card**: Tests rendering of app metadata, featured badge and extended description, development and coming-soon states, opening/closing the full-video trailer modal from both the `WATCH FULL` button and preview area clicks, and the app logo before the title with and without `logoUrl`.
- **Hype Selector**: Tests optimistic UI updates, active state toggling (hyped vs not_interested vs null), and loading state placeholders during server action submission.
- **Status Badge**: Tests correct color coding and text rendering for 'online', 'development', and 'coming_soon' statuses.
- **Feedback Form**: Tests form rendering with no email field, the Send and My feedback tabs, dynamic category visibility, the Account Deletion category for signed-in players only, contextual placeholders, the anonymous identity strip and its Anonymous fallback, app-agnostic quick starters, AI report handoff (Arkalon Network routing, attached transcript, reasons sent exactly once), the thread link after a signed-in submission, send-another reset, server action submission, status transitions, and pending submission states.
- **My Feedback Pages**: Tests the empty state, thread rows with status, app and unread replies, both sides of a thread with the screenshot note, the not-found state, sending a follow-up that clears and reloads, failed sends that keep the text, closing, and the locked view of closed threads with a link to new feedback.
- **Feedback Admin Page**: Tests invalid and missing thread numbers, the key form without a thread read when signed out, the wrong-key notice, the reply and close forms on open threads, and locked replies on closed threads.
- **Feedback Tabs**: Tests the active tab, the unread badge and its `9+` cap, and refreshes after reading a thread and on tab focus.
- **Welcome Modal**: Tests conditional rendering, session validation, nickname provisioning, reroll interactions, dismissal flow, and recovery code information.
- **News Modal**: Tests transmission log rendering, item count display, news content output, close actions, and backdrop dismissal behavior.
- **Settings Panel**: Validates panel open/close state, tab switching (identity vs restore), focus trap/Escape key dismissal behavior, procedural nickname rerolls, and recovery code reveal/copy functionality.
- **Arkalon AI Terminal**: Verifies suggestion pill execution, adaptive view height, 3-turn sequence enforcement, response rendering, terminal reset functionality, and the per-answer Report action from turn 1 that hands the exact question and answer to the feedback form.
- **Recovery Code Entry**: Tests input formatting (auto-lowercase), validation feedback, and submission trigger.
- **Header**: Tests rendering of the settings toggle button, automatic on-arrival identity provisioning, and navigation elements.
- **Directory Nav**: Tests friends badge visibility at zero, combined request and unread message counts with accessible labels, the `9+` cap at 10 or more, and the feedback reply badge with its label and cap.
- **UI Store**: Tests popup queue management and settings panel state transitions.

## 🤝 Friends, Messages & Moderation Test Coverage
- **Friend Graph**: Tests incoming/outgoing request split by initiator, short ID fallback lookup, self-add and self-block rejection, ambiguous nickname handling, blocked-pair privacy, mutual request auto-accept, friend limit enforcement on mutual and accepted requests, skipping limit checks on declines, unavailable-request and non-friend removal errors, foreign-key handling on block, and the unique-constraint race on simultaneous requests.
- **Request Ownership**: Verifies a player cannot accept their own outgoing request and can only remove blocks they created.
- **Direct Messages**: Tests the friendship gate on history and sending for both cursor directions, cursor pagination with `afterId` and `beforeId`, empty and oversized body rejection, the 20-per-minute database send limit, and body trimming on insert.
- **Friends Summary & Mutual Apps**: Tests incoming request and unread message count aggregation with accepted-friendship filtering, empty-row zero fallbacks, and mutual app discovery excluding `'network'`.
- **Abuse Reports**: Tests self-report and invalid reason rejection, unknown target handling, the 5-per-hour report limit, detail truncation to 500 characters, and source sanitization.
- **Internal Service Auth**: Tests constant-time internal secret matching, missing header and unset secret rejection, and UUID normalization for every friends and messages route.
- **Friends & Messages API Routes**: Tests `x-internal-secret` enforcement, malformed `requestId` and dual-cursor 400 responses, domain failures returned on HTTP 200, enriched vs. plain friend list responses, heartbeat app slug validation, and 500 error handling.

## 💬 Feedback Threads Test Coverage

- **Thread Store**: Tests body trimming and the length cap, the 10-per-hour player message limit, single-query thread creation, summary mapping, owner-scoped and developer reads, read marking, follow-ups and developer replies with the closed-thread lock on both, owner-scoped and developer closing, and unread counts.
- **Admin Auth**: Tests constant-time key checks, the host-only HttpOnly cookie scoped to `/admin`, the HMAC token derived from the key, rejection of the raw key and tampered tokens, and lockout when no key is configured.
- **Discord Embeds**: Tests thread numbers and follow-up titles, Reply and Ban User links, signed-out embeds without admin links, the player field without email, location, and the uncategorized fallback.

## 📊 Coverage Summary

- **Server Actions**: 9 test files covering identity, session, interest, friends, feedback submission, My feedback, and feedback admin operations
- **AI & RAG Utilities**: 4 test files covering retriever scoring, knowledge chunk mapping, AI query operations, rate limit keys, and the model fallback chain
- **Lib Utilities**: 5 test files covering cookie, coreId, rateLimit, recoveryCode, and validateOwnership
- **Feedback Threads**: 3 test files covering the thread store, admin auth, and Discord embeds
- **Registry**: 1 test file covering app registry fields, public filtering, and a logo on every online app
- **Components**: 12 test files covering directory, navigation, feedback tabs, settings, layout, modals, and Arkalon AI components
- **Feedback Pages**: 3 test files covering the form, account deletion visibility, the thread link, quick starters, AI report handoff, the My feedback list and thread, and the admin thread page
- **State Management**: 1 test file for UI store
- **Friends & Messaging**: 5 test files covering the friend graph, friend summary, mutual apps, direct message gating, and abuse report validation
- **Friends API Routes**: 1 test file covering internal friends and messages POST routes
- **Internal Auth**: 1 test file covering the internal service secret and UUID validation