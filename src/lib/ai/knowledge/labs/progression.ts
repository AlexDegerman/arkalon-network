export const labsProgression = `
ARKALON LABS PROGRESSION, ERAS & PRESTIGE SCALING:

================================================================================
1. THE SEVEN ERAS & PROGRESSIVE UNLOCKS
================================================================================
Lifetime Research Points (RP) define seven named eras. Current-run Era
scales Artifact Dust income (+50% per Era above 1) and resets with
lifetime RP on prestige, while your peak Era visual tier and unlocked
systems persist permanently.

ERA 1 — FOUNDATIONAL RESEARCH  (0 RP starting state)
ERA 2 — QUANTUM RESONANCE      (1.00 Billion RP, 10^9)
ERA 3 — DIMENSIONAL BREACH     (1.00 Quintillion RP, 10^18)
ERA 4 — COSMIC EXPANSION       (1.00 Decillion RP, 10^35)
ERA 5 — SINGULARITY THRESHOLD  (1.00 Novemdecillion RP, 10^60)
ERA 6 — OMEGA CONVERGENCE      (1.00 Septenvigintillion RP, 10^85)
ERA 7 — THE FINAL OBSERVATION  (1.00 Quinquadragintillion RP, 10^140)

The 11 facility systems unlock sequentially via milestones:
- Research Matrix: 10 Research Desks
- Statistics: 5,000 lifetime RP
- Generator Modules: 10 Server Clusters
- Achievements: 3 achievements earned or 5 minutes session playtime
- Laboratory Anomalies: Onboarding complete + 2 standard research nodes
- Relics & Artifacts: 1 anomaly resolved or Node O1 complete
- Excavation: 25 Server Clusters + 10 Quantum Computers
- Prestige: 1.00 Billion (10^9) lifetime RP
- Megaprojects: 1.00 Trillion (10^12) lifetime RP + 10 Reality Engines
- Anomalous Operations & Challenges: First Tier I Prestige reset

Above 10^308 RP/s the facility enters Endless Mode softcap territory
(described in section 8). The hard cap for all values in the engine is
10^1000 — beyond this, no further RP can be accumulated.

================================================================================
2. THE THREE NESTED PRESTIGE TIERS
================================================================================
Arkalon Labs uses a three-tier nested prestige system. Each tier resets
more state but grants a permanent currency and unlocks deeper shops.

TIER I — REALITY RECALIBRATION (AR — Arkalon Resonance)
- Gate: 1.00 Billion (10^9) lifetime RP.
- Grants: Arkalon Resonance (AR), a permanent prestige currency.
- Passive effect: Each counted AR grants +10% global RP production
  (phi-tuned base efficiency). AR is softcapped by the Resonance Cap.
- Resets: Current RP balance, generator quantities, active megaproject
  progress, active anomaly buff. Keeps: research, modules, synthesizers,
  AR shop upgrades, relics, excavation probes, achievements, operations,
  statistics.

TIER II — TIMELINE SEVERANCE (CF — Chronal Fractures)
- Gate: Chronos Array megaproject complete + 10^35 lifetime RP.
- Grants: Chronal Fractures (CF).
- Resets: Everything Tier I resets, plus AR balance, infinite research
  levels, synthesizers, and equipped relics (relics remain unlocked).
- Keeps: Standard research (C1-O10), AR/CF shop upgrades, Resonance
  Memory AR floor, completed megaprojects, relics, operations.

TIER III — SINGULAR SYNTHESIS (OS — Omni-Spars)
- Gate: Omega Singularity Sphere megaproject complete + 10^85 lifetime RP.
- Grants: Omni-Spars (OS).
- Resets: Everything Tier II resets, plus CF balance, economic AR/CF
  upgrades, and Deep Research Slots.
- Keeps: Standard research, QoL automation upgrades, OS shop upgrades,
  Resonance Memory AR floor, completed megaprojects, relics, operations,
  achievements.

================================================================================
3. RESONANCE MEMORY (AR FLOOR)
================================================================================
On Tier II and Tier III prestiges, the player's pre-reset counted AR is
recorded as a permanent Resonance Memory floor. Future AR calculations
always use max(currentAR, resonanceMemoryAR) as the baseline, preventing
hard resets from collapsing AR efficiency below its historical peak.

================================================================================
4. AR PRODUCTION CAP
================================================================================
Counted AR is softcapped:
- Base cap: 500 AR
- Each level of the Harmonic Resonance Cap AR upgrade adds +500 AR
- 10 levels available → maximum cap 5,500 AR
- AR beyond the cap still counts toward Resonance Memory but does not
  increase the passive +X% RP production multiplier.

================================================================================
5. MODULE LEVEL CAPS (EXPANDING BY PRESTIGE & ERA)
================================================================================
Output Boost, Cost Discount, and Cross-Boost modules start with a base
cap of Lv5. The cap expands permanently as the player crosses prestige
and era thresholds:

- Base cap:                Lv 5
- Tier I or 10^18 RP:      Lv 15
- Tier II or 10^35 RP:     Lv 30
- Tier III or 10^85 RP:    Lv 75
- Node O10 or 10^140 RP:   Lv 250

Cost Discount and Tier 11-20 Cross-Boost tracks stay at the core cap.
Output Boost and Tier 1-10 Cross-Boost tracks expand to Lv250 in the
deep endgame, creating a long-tail optimization surface.

================================================================================
6. DYSON SWARM & OMEGA CONVERGENCE
================================================================================
The Arkalon Dyson Swarm megaproject provides temporary phased output
bonuses while under construction and permanent stacking bonuses per
completed level:

- Active Phase 1 (25%): 1.025x global RP
- Active Phase 2 (50%): 1.05x global RP
- Active Phase 3 (75%): 1.075x global RP

Upon each completion, Dyson Swarm grants +10% compounding global RP
(1.1^level), +25% Artifact Dust, and an asymptotic production exponent
bonus approaching +0.50, with no level cap. Reaching 10^162 lifetime RP
with Node O10 complete triggers Omega Convergence victory and opens
Endless Mode toward 10^1000.

================================================================================
7. ACHIEVEMENTS & PERMANENT CHALLENGE MULTIPLIERS
================================================================================
There are 33 permanent achievements across 7 categories (Generators,
Research, Prestige, Anomalies, Relics, RP Milestones, Challenges). Every
unlocked achievement grants +1% global RP output (+33% total), and 7
capstone achievements grant extra permanent perks:
- Megafacility (1,000 total generators): +10% global RP
- Omniscient (all 40 standard research nodes): -10% research study times
- Dimensional Veteran (50 Tier I prestiges): +10% AR awarded on prestige
- Reality Warden (50 anomalies resolved): +10s anomaly duration
- Relic Master (all 20 relics unlocked): +15% Artifact Dust
- Standard Bearer (all 12 SC Tier 1 complete): +25% global RP
- The Final Watcher (EC4 complete): +0.02 master production exponent

Completing challenge tiers also grants permanent buffs that persist
across all prestiges:
- SC1 tiers: 2x compounding base output to Tiers 1-3 + 5% global RP
- SC4 tiers: -10% module upgrade cost per tier (down to 50% floor)
- SC6 tiers: -0.01 generator cost growth factor per tier
- SC8 tiers: Milestones trigger 2 units earlier per tier
- SC9 tiers: +10% offline efficiency per tier
- SC11 tiers: +1 relic socket per tier (up to 6 total)
- SC12 Tier 3: Unlocks Auto-Launch Probe automation
- AC2 tiers: +20% AR upgrade effectiveness per tier
- AC4 tiers: 3x Tiers 1-5 generator base output per tier

================================================================================
8. ENDLESS MODE SOFTCAP (ABOVE 10^308 RP/S)
================================================================================
JavaScript native Number overflows around 1.79 x 10^308. Arkalon Labs
uses native BigInt for balances and hex-sliced base-10 logarithms for
exponent calculations, enabling exact arithmetic to 10^1000.

Above 10^308 RP/s production, a softcap engages:
- Post-308 log output scales as (log10 - 308)^0.88
- Hard-bounded below MAX_RP_HARD_CAP (10^1000)
- Display formatting switches to full scientific notation above Tier 7

The 10^1000 hard cap is absolute: no generator, prestige, or challenge
reward can push values beyond it.

================================================================================
9. OFFLINE PROGRESSION CAP EVOLUTION
================================================================================
Offline simulation scales with progression:
- Base cap:                 8 hours
- Chronos Loom artifact:   12 hours
- Node R9 research:        24 hours (hard cap)

Offline RP efficiency starts at 50% and can reach 100% through:
- E1 research (+15%)
- E2 research (+20%)
- Relic 5 offline bonus
- SC9 challenge tiers (+10% each)

Offline simulation advances through research completions, anomaly
expirations, and megaproject milestones — it does not assume a static
PPS rate across the entire away window.

================================================================================
10. STRATEGIC NOTES FOR ARKALON
================================================================================
- Players asking about "endgame", "post-10^308", or "what's after Era 7"
  should be directed to Endless Mode softcap mechanics and the 10^1000
  hard cap.
- The module cap expansion to Lv250 is the single longest optimization
  surface in the game — only reachable after Node O10 or 10^140 RP.
- Resonance Memory is a hidden safety net: players worried about
  prestige losses should be reassured that their AR floor is preserved.
- Dyson Swarm is the only uncapped multiplicative progression system
  in the entire facility — it dominates late-Endless scaling.
`.trim()
