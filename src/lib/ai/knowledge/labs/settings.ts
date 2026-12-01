export const labsSettings = `
ARKALON LABS SETTINGS, AUTOMATION & QUALITY-OF-LIFE CONFIGURATION:

================================================================================
1. CLIENT SETTINGS SLICE (Persisted in Save, Survives All Prestiges)
================================================================================
The Settings slice lives at \`gameState.settings\` and is the single source of
truth for every client-side presentation preference. It is preserved across
Tier I, Tier II, and Tier III prestiges.

{
  volumeMusic: number    // 0.0-1.0, BGM track volume
  volumeSFX: number      // 0.0-1.0, UI/purchase sound effect volume
  volumeVoice: number    // 0.0-1.0, Arkalon TTS voice volume (independent)
  voiceEnabled: boolean  // master toggle for Arkalon spoken dialogue
  currentUITheme: UITheme // one of 5 theme IDs (see section 2)
  notationMode: NotationMode // 'suffix' or 'scientific'
  neonBloom: boolean     // CSS filter glow layer (default: true)
  crtScanlines: boolean  // scanline overlay for retro look (default: false)
  reducedMotion: boolean // disables most animations (default: false)
  audioMuted: boolean    // master mute flag
}

================================================================================
2. FACILITY UI THEMES (5 COSMETIC THEMES)
================================================================================
Five full UI themes recolor the border-accent and text-accent CSS variables
across the entire facility. Themes are purely cosmetic — they do not affect
gameplay. Each theme has a distinct unlock requirement; once unlocked, it
remains permanently available.

DEFAULT (Electric Cyan) — Unlocked from start.
  Border: #00f0ff   Text: #00f0ff
  The baseline Arkalon Laboratories aesthetic.

MATRIX (Matrix Green) — Unlocks after completing 1 Tier I prestige.
  Border: #22c55e   Text: #4ade80
  Emerald phosphor homage to early CRT terminal fiction.

VAPORWAVE (Vaporwave) — Unlocks after resolving 10 spatial anomalies.
  Border: #f43f5e   Text: #fb7185
  Magenta/rose palette evoking 80s/90s retrofuturism.

SOLAR (Solar Amber) — Unlocks after completing 1 Tier II prestige.
  Border: #f59e0b   Text: #fbbf24
  Warm amber/gold plasma aesthetic for mid-game players.

VOID (Absolute Void) — Unlocks after completing 1 Tier III prestige.
  Border: #cbd5e1   Text: #f1f5f9
  Desaturated silver/white endgame aesthetic for the final tier.

Theme is applied via the \`data-facility-theme\` attribute on
\`<html>\` and the \`--border-accent\` / \`--text-accent\` CSS custom
properties. When set to DEFAULT, the properties are removed so the
baseline CSS applies.

================================================================================
3. NOTATION MODE (Number Display Format)
================================================================================
Two mutually exclusive notation modes control how every BigInt value in the
facility renders (balances, costs, PPS, milestone thresholds):

SUFFIX (default) — Traditional named tiers up to Trequinquagintillion (60 visual tiers).
  Examples: 1,500,000 → "1.50 Million" ("1.50M" compact),
  10^66 → "1.00 Unvigintillion" ("1.00Uvg" compact),
  10^162 → "1.00 Trequinquagintillion" ("1.00Tqgs" compact).

SCIENTIFIC — IEEE-style exponent notation for every value.
  Examples: 1,500,000 → "1.50e6", 10^66 → "1.00e66",
  10^162 → "1.00e162".

Notation mode is set via \`setNotationMode(mode)\` in \`lib/format.ts\`
and mirrored into the settings slice. Switching is instant and affects
the live ticker, generator cards, prestige shop prices, and the
Statistics workspace.

================================================================================
4. VOLUME & AUDIO ROUTING (3 Independent Channels)
================================================================================
The Arkalon Laboratories audio engine runs 3 independent channels
persisted inside \`gameState.settings\` with a master mute control:

BGM (Background Music) — ambient synth loop, \`volumeMusic\`.
  3 idle tracks in a shuffled bag plus a dedicated anomaly track that
  crossfades in during active spatial anomalies.

SFX (Sound Effects) — purchase pings, prestige fanfares, anomaly
  spawns, relic drops, probe alerts. \`volumeSFX\`.
  Uses Web Audio API polyphony (up to 8 overlapping voices) for rapid
  click/purchase actions and HTML5 audio pools for event cues.

Arkalon Voice — browser-native Web Speech API TTS for Arkalon
  dialogue, tutorial beats, prestige announcements, and anomaly
  warnings. \`volumeVoice\`, \`voiceEnabled\`.
  Pitch 0.3, rate 0.8, synthetic cadence pauses. Can be cancelled
  mid-sentence via \`cancelArkalonSpeech()\`.

The master \`audioMuted\` flag mutes all three channels simultaneously
from both the header mute button and Settings.

================================================================================
5. VISUAL FX TOGGLES (3 Accessibility & Aesthetic Options)
================================================================================
Three independent visual filters applied via HTML data-attributes:

NEON BLOOM (default: ON) — \`data-neon-bloom\`.
  Adds a subtle drop-shadow glow to all \`g-*\` shader text classes
  (era labels, AR/CF/OS displays, generator names). Disabling it
  produces a flatter, more legible look for players with contrast
  sensitivities.

CRT SCANLINES (default: OFF) — \`data-crt-scanlines\`.
  Adds a horizontal scanline overlay across the entire viewport via
  a fixed-position pseudo-element. Purely cosmetic; pairs well with
  the MATRIX theme.

REDUCED MOTION (default: OFF) — \`data-reduced-motion\`.
  Forces \`animation-duration: 0.01ms\` globally via
  \`prefers-reduced-motion\`-style override. Also suppresses the
  Arkalon sphere pulse animation, anomaly ticker scrolling, and
  prestige flash overlays. Recommended for motion-sensitive players.

All three toggles are written to \`<html>\` data-attributes on change
and restored from the save file on boot.

================================================================================
6. KEYBOARD SHORTCUTS & HOTKEYS
================================================================================
The \`useKeyboardShortcuts\` hook binds desktop shortcuts when the tab
is the active owner and no modal or text input is open. Pressing \`?\`
opens the Keybinds & Controls modal from anywhere.

Core hotkeys:
  1-9, 0          — Buy 1 unit of Generators #1-#10
  Shift+1-9, 0    — Buy 1 unit of Generators #11-#20
  M               — Buy Max All across all equipment (requires Bulk Procurement)
  B               — Cycle bulk-buy amount (x1 → x10 → x100 → MAX)
  R               — Open Research workspace
  P               — Open Prestige workspace
  , (comma)       — Open Facility Configuration Settings
  ?               — Toggle Keybinds & Controls modal
  Esc             — Dismiss open modals, drawers, or Settings

================================================================================
7. AUTO-PRESTIGE CALIBRATION (3 Trigger Modes)
================================================================================
Smart Auto-Prestige is an OS-gated automation system that executes
Tier I, II, or III prestiges automatically when configured thresholds
are met. Each tier has an independent toggle in the Automation panel.

TRIGGER MODES (Tier I only):

  TARGET MODE (\`autoPrestigeMode: 'target'\`):
    Triggers when projected AR gain >= \`autoPrestigeTargetAR\` (default 1000).
    Best for players who want a fixed floor per prestige.

  RATIO MODE (\`autoPrestigeMode: 'ratio'\`, default):
    Triggers when projected AR >= max(25, min(1.5B, ratio * baseline)),
    where baseline is max(currentAR, floor(25% of Resonance Memory))
    and default ratio is 2x.

  STALL MODE (\`autoPrestigeMode: 'stall'\`):
    Triggers only when RP/sec growth stalls at <= 1% over a 15-second
    rolling window, after a minimum 45-second run.

SAFETY GUARDS (applied to all 3 tiers):

  MINIMUM RUN DURATION: 15 seconds — prevents prestige spam on boot.
  MEGAPROJECT HOLD: One-time megaprojects with active allocation or
    absorbed RP always pause auto-prestige. For Dyson Swarm, HOLD
    always pauses while building, whereas SMART (default) pauses only
    when the Swarm can finish within 5 minutes.
  ANOMALY GRACE: Active anomalies receive a 10-second grace window
    before auto-prestige can trigger, preventing wasted anomaly buffs.
  COUNTDOWN BANNER: Every triggered prestige shows a 3-second
    cancelable countdown banner in the RP banner. Clicking "Cancel &
    Pause" aborts the prestige and disables the tier's auto-prestige
    toggle.

TIER II / III THRESHOLDS:

  Tier II triggers when projected CF >= \`autoPrestigeTargetCF\` (default 10).
  Tier III triggers when projected OS >= \`autoPrestigeTargetOS\` (default 10).

  \`autoPrestigeWaitForHigher\` (HOLD T2, default: true): While Tier III
  auto-prestige is enabled and unlocked, Tier II auto-prestige is held
  so the run climbs straight to Singular Synthesis.

================================================================================
8. AUTOMATION SUITE (12 Toggleable Systems)
================================================================================
The Automation slice holds 12 boolean toggles. Each automation has a
dedicated interval (1-5 seconds) and only runs when the tab is the
active owner. Shop-driven automations are suspended when
\`prestigeUpgradesDisabled\` is active.

AUTO-BUY (Basic) — 5s interval, AR \`auto_buy_basic\`.
  Buys 1 unit of the cheapest affordable generator.

AUTO-BUY (Optimal) — 2s interval, SC6 Tier 3.
  Buys the generator with highest marginal PPS/RP ratio.
  \`autoBuyOptimalReservePercent\` (0-90%) reserves a portion of
  current RP as a buffer.

AUTO-BUY SYNTHESIZERS — 5s interval, CF \`auto_buy_synthesizers\`.
  Buys the cheapest affordable unlocked Synthesizer (Dust Condenser,
  Sub-Space Dredger, Cosmic Telemetry Array, or Entropic Crucible).

AUTO-RESEARCH QUEUE — 1s interval, AR \`auto_research_queue\`.
  Auto-starts the next branch-compatible queued research node when a
  slot opens. Also unlocks the Study Queue UI and Smart Sort Presets.

AUTO-MODULE BUYER — 1s interval, CF \`auto_module_buyer\`.
  Buys the cheapest affordable module upgrade below the current cap.

AUTO-EQUIP RELIC — 1s interval, AC6 completion.
  Equips the highest-level unequipped relic into any open slot.

AUTO-UPGRADE RELICS — 1s interval, CF \`auto_upgrade_relics\`.
  Upgrades unlocked relics with Dust up to \`autoRelicTargetLevel\`
  (default 20), respecting \`autoRelicDustReserve\` (default 25 flat Dust).

AUTO-LAUNCH PROBE — 1s interval, SC12 Tier 3.
  Launches idle probes to \`autoLaunchZone\` (default 'safe') while
  preserving their equipped subsystem.

AUTO-DYSON SWARM — 1s interval, OS \`auto_dyson_swarm\`.
  Activates the Arkalon Dyson Swarm megaproject whenever the bay is idle.

AUTO-PRESTIGE TIER I / II / III — 1s interval, OS-gated.
  See section 7 for full calibration rules.

================================================================================
9. SAVE, EXPORT, IMPORT & HARD RESET
================================================================================
SAVE MANAGEMENT (Settings Panel > Save & Backup):

  SAVE LOCALLY: Writes current state to localStorage under the
    player's scoped key (\`arkalon_labs_save_{coreId}\`). Immediate.

  SYNC NOW: Pushes current state to Arkalon Labs' isolated PostgreSQL
    database via Next.js Server Actions (\`saveState\`). Rate-limited
    to 1 save per 30 seconds per player. Falls back to local storage
    when offline.

  EXPORT SAVE: Generates a base64-encoded JSON string of the full
    serialized save. Copies to clipboard and includes every BigInt as
    a string alongside research, generator, relic, and timestamp state.

  IMPORT SAVE: Paste a base64 string into the textarea. Validates
    structure, parses BigInt fields, replaces state, and resets
    session caches (unlock watcher, achievement checker, tick session,
    terminal lines, alert queue).

  DOWNLOAD (.txt): Writes the base64 export to a file named
    \`arkalon-labs-save-YYYY-MM-DD.txt\`.

  UPLOAD FILE: Reads a .txt file (< 1MB) and loads its contents into
    the Import textarea.

HARD RESET (3-click + typed confirmation):
  Click 1: Button label changes to "Click again to confirm".
  Click 2: Button label changes to "Are you sure? Click once more".
  Click 3: Opens a typed-input prompt requiring "RESET"
    (case-insensitive). Only then does the system:
      - Clear localStorage save + last save time
      - Call \`resetCloudState\` to delete the cloud save record
      - Re-initialize state via \`makeInitialState()\`
      - Reset all session caches and close Settings

HARD RESET is irreversible. Your Arkalon Core identity is preserved.

================================================================================
10. TAB GUARD & MULTI-TAB PROTECTION
================================================================================
A BroadcastChannel-based tab coordination system runs a 3-second
heartbeat. If two tabs are open simultaneously:

  - Only one tab is the "active owner" and runs the 100ms simulation
    tick, auto-buy loops, and auto-prestige logic.
  - The duplicate tab shows a full-screen "Duplicate Session Detected"
    overlay and suspends all state mutation.
  - If the active owner becomes unresponsive for 8 seconds, the
    duplicate tab automatically assumes ownership via the
    \`useTabGuard\` hook.

This prevents RP double-counting, generator desync, and
auto-prestige race conditions when a player has multiple tabs open.

================================================================================
11. LIVE BUILD DETECTION & STALE-CLIENT PROTECTION
================================================================================
A background check polls \`/api/version\` every 5 minutes (plus 10s
after boot, on tab focus with a 60s throttle, and on failed cloud sync).
When the client's \`NEXT_PUBLIC_BUILD_ID\` no longer matches the
server's build:

  - \`clientUpdateAvailable\` flips to true
  - A mandatory Update Banner appears with a 10-second countdown
  - At countdown end, the system auto-saves to localStorage and
    calls \`window.location.reload()\`

This eliminates Server Action ID desync across deployments — a
common failure mode in Next.js server actions when a deployment
occurs mid-session. The stale client would otherwise POST to an
action signature that no longer exists on the new server image.

`.trim()
