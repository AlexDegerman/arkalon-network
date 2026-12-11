# 🧪 Test Suite

Unit and integration tests covering Arkalon Network identity flows, session security, directory state management, RAG retrieval, Arkalon AI telemetry, and anonymous feedback reporting.

## 🛡️ Server Actions Test Coverage

- **Identity Actions**: Validates core identity creation, existing session detection, recovery code restoration, nickname rerolling, and rate limit enforcement for creation and recovery endpoints.
- **Session Validation**: Verifies HMAC token verification, cookie matching, database session lookup, and expiration handling.
- **Interest Telemetry**: Tests private vote submission, upsert logic, vote removal, and retrieval of user interest states.
- **AI Actions**: Validates AI query submission, multi-turn schema parsing, real-money trigger overrides, IP sliding-window rate limiting, daily budget caps that skip cached answers, server-side rejection of conversations beyond three player turns or not ending with a player message, rejection of oversized player messages and forged assistant turns, a one-time Discord alert when the site-wide budget is exhausted, response caching, and Discord webhook dispatch.
- **Rate Limit Keys**: Validates that IPv4 addresses pass through unchanged, IPv6 addresses group by /64 block, compressed addresses expand before grouping, different blocks stay apart, and IPv4-mapped addresses unwrap.
- **Friends Actions**: Validates session-bound caller identity, signed-out defaults, getter error rethrowing, mutation error mapping and domain failure passthrough, invalid UUID and cursor rejection, `beforeId` forwarding, and presence reporting.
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
- **Feedback Form**: Tests form rendering, dynamic category visibility, contextual placeholders, the anonymous identity strip and its Anonymous fallback, the opt-in email disclosure that clears on close, app-agnostic quick starters, AI report handoff (Arkalon Network routing, attached transcript, reasons sent exactly once), send-another reset, server action submission, status transitions, and pending submission states.
- **Welcome Modal**: Tests conditional rendering, session validation, nickname provisioning, reroll interactions, dismissal flow, and recovery code information.
- **News Modal**: Tests transmission log rendering, item count display, news content output, close actions, and backdrop dismissal behavior.
- **Settings Panel**: Validates panel open/close state, tab switching (identity vs restore), focus trap/Escape key dismissal behavior, procedural nickname rerolls, and recovery code reveal/copy functionality.
- **Arkalon AI Terminal**: Verifies suggestion pill execution, adaptive view height, 3-turn sequence enforcement, response rendering, terminal reset functionality, and the per-answer Report action from turn 1 that hands the exact question and answer to the feedback form.
- **Recovery Code Entry**: Tests input formatting (auto-lowercase), validation feedback, and submission trigger.
- **Header**: Tests rendering of the settings toggle button, automatic on-arrival identity provisioning, and navigation elements.
- **Directory Nav**: Tests friends badge visibility at zero, combined request and unread message counts with accessible labels, and the `9+` cap at 10 or more.
- **UI Store**: Tests popup queue management and settings panel state transitions.

## 🤝 Friends, Messages & Moderation Test Coverage
- **Friend Graph**: Tests incoming/outgoing request split by initiator, short ID fallback lookup, self-add and self-block rejection, ambiguous nickname handling, blocked-pair privacy, mutual request auto-accept, friend limit enforcement on mutual and accepted requests, skipping limit checks on declines, unavailable-request and non-friend removal errors, foreign-key handling on block, and the unique-constraint race on simultaneous requests.
- **Request Ownership**: Verifies a player cannot accept their own outgoing request and can only remove blocks they created.
- **Direct Messages**: Tests the friendship gate on history and sending for both cursor directions, cursor pagination with `afterId` and `beforeId`, empty and oversized body rejection, the 20-per-minute database send limit, and body trimming on insert.
- **Friends Summary & Mutual Apps**: Tests incoming request and unread message count aggregation with accepted-friendship filtering, empty-row zero fallbacks, and mutual app discovery excluding `'network'`.
- **Abuse Reports**: Tests self-report and invalid reason rejection, unknown target handling, the 5-per-hour report limit, detail truncation to 500 characters, and source sanitization.
- **Internal Service Auth**: Tests constant-time internal secret matching, missing header and unset secret rejection, and UUID normalization for every friends and messages route.
- **Friends & Messages API Routes**: Tests `x-internal-secret` enforcement, malformed `requestId` and dual-cursor 400 responses, domain failures returned on HTTP 200, enriched vs. plain friend list responses, heartbeat app slug validation, and 500 error handling.

## 📊 Coverage Summary

- **Server Actions**: 6 test files covering identity, session, interest, and friends operations
- **AI & RAG Utilities**: 4 test files covering retriever scoring, knowledge chunk mapping, AI query operations, rate limit keys, and the model fallback chain
- **Lib Utilities**: 5 test files covering cookie, coreId, rateLimit, recoveryCode, and validateOwnership
- **Registry**: 1 test file covering app registry fields, public filtering, and a logo on every online app
- **Components**: 11 test files covering directory, navigation, settings, layout, modals, and Arkalon AI components
- **Feedback Page**: 1 test file covering the anonymous form, email disclosure, quick starters, and AI report handoff
- **State Management**: 1 test file for UI store
- **Friends & Messaging**: 5 test files covering the friend graph, friend summary, mutual apps, direct message gating, and abuse report validation
- **Friends API Routes**: 1 test file covering internal friends and messages POST routes
- **Internal Auth**: 1 test file covering the internal service secret and UUID validation