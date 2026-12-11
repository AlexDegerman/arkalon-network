export const labsRelics = `
SYSTEM DEFINITIONS: ARKALON LABS RELICS & ARTIFACTS
Relics are 20 permanent collectible modifiers spanning five rarities and four operational classes. The vault unlocks after resolving your first anomaly or completing Node O1 (Synaptic Resonance), which also auto-awards Relic 1 at Level 1. Only socketed relics produce effects; owning one in the archive does nothing until it is equipped.
--- SOCKETS & RARITY BANDS ---
- 3 active sockets at base, +1 per completed SC11 (Relic Vacuum) tier, up to 6 sockets.
- Equipping and unequipping are instant and free with no swap cooldown.
- Rarity by ID: 1-4 Common, 5-8 Rare, 9-12 Epic, 13-16 Legendary, 17-20 Mythical.
- Classes: Computation, Energy, Reality, Arkalon. Class matters for resonance and for which generators a relic boosts.
--- RELIC CATALOGUE (ID | Name | Class | Base Dust | Discovery | Effect per Level) ---
01 Arkalon's Left Eye | Arkalon | 10 | Auto-awarded when the vault unlocks | +2% Arkalon branch research speed
02 Fractured Chrono-Hourglass | Reality | 15 | Complete 10 standard research nodes | +0.5s anomaly duration (capped at +50s)
03 Zero-Point Dynamo | Energy | 25 | Perform a Tier III Singular Synthesis | +5% Energy-class output
04 Infinite Ledger | Computation | 30 | 1% per completed research node, guaranteed by the 25th | -0.001 cost growth on generators 1-5
05 Entropic Anchor | Reality | 40 | Accumulate 50 total offline hours | +1% offline RP efficiency (total capped at 100%)
06 Quantum Die | Computation | 50 | Resolve 10 anomalies | -1s anomaly spawn interval (floor 120s)
07 Sierpinski Gasket Node | Computation | 75 | Spend 50 total Arkalon Resonance | +10% Computation-class output
08 Tachyon Prism | Reality | 100 | Perform your first Timeline Severance | +0.02 global production exponent
09 Void Compass | Arkalon | 125 | Risk-sector probe scans (see pity below) | +3% AR awarded on Reality Recalibration
10 Singularity Lens | Energy | 150 | Own 50 Singularity Reactors | +15% Singularity Reactor output
11 Superrecursive Core | Computation | 200 | Buy the 500th unit of any generator | Milestones trigger 2 units earlier (floor 10)
12 Dyson Siphon | Energy | 250 | Own 50 Stellar Harvesters | +0.5% Energy-class RP per Stellar Harvester owned
13 Matter-Data Bridge | Computation | 300 | Acquire 3 Anomalous Operation artifacts | +5% cross-generator synergy coefficients
14 Paradoxical Coil | Reality | 400 | Complete any node with 24h+ base study time | -1.5% research RP costs (max -90%)
15 Planck Shell | Reality | 500 | Own 250 Reality Engines | +10% Reality Engine output
16 Arkalon's Monolith | Arkalon | 600 | Complete Node O8 (Dimensional Convergence) | +2% Arkalon Interface RP per other owned generator tier
17 Dark Core Extract | Energy | 800 | Own 100 Dark Matter Synthesizers | -2% Vacuum Fluctuator and Dark Matter Synthesizer cost (max -90%)
18 Galactic Hub | Energy | 1,000 | Spend 10 total Omni-Spars | Galactic Engines boost Stellar Harvesters +1% per Engine
19 Dimensional Map | Reality | 1,200 | Reach 10^63 (Vigintillion) RP in a single run | -3% Reality branch research costs (max -90%)
20 Omega Catalyst | Arkalon | 1,500 | Own 10 Absolute Void Compressors | +50% Absolute Void Compressor output (max level 20)
--- CLASS RESONANCE ---
Equipping multiple relics of the same class activates resonance for those relics:
- 2 matching equipped relics: 1.15x effect strength (+15%).
- 3 or more matching: 1.35x effect strength (+35%) plus 1.10x base output to every generator of that class.
Resonance counts equipped sockets only, and the class output bonus is applied per generator class, not per relic.
--- EFFECT SCALING ---
Every numeric relic effect is multiplied by three separate factors before it is applied:
- Relic Resonance (AR upgrade): +5% per level, 10 levels, itself amplified +20% per completed AC2 tier.
- Relic Preservation (CF upgrade, 30 CF): flat +25% to all equipped relic effects.
- Class Resonance: 1.15x or 1.35x as above.
This means a Level 10 Tachyon Prism can deliver far more than its listed +0.20 exponent once resonance and preservation are online.
--- ARTIFACT DUST & UPGRADES ---
- Upgrade cost = ceil(baseDustCost x 1.08^currentLevel). Level cap is 100 for relics 1-19 and 20 for Omega Catalyst.
- Bulk controls: +1, +10, and MAX, each quoting the exact level count and total Dust before purchase.
- Dust comes from Synthesizers (Condensers, Dredgers, Crucibles) and probe scans, scaled by +50% per run Era, +25% per Dyson Swarm level, and +15% from the Relic Master achievement.
- Auto-Upgrade Relics (CF, 35 CF) buys the cheapest eligible level every second below your target cap (1-100, default 20) while preserving your Dust reserve (default 25).
--- VOID COMPASS PITY & DUPLICATE SALVAGE ---
Relic 9 is excavation-exclusive. Each completed non-safe scan rolls its sector's drop rate: Unstable Rifts 5%, Void Depths 15%, Singularity Rift 20%, Omega Horizon 30%. Deep-Core Siphon adds a flat +5%.
- Deterministic pity guarantees Relic 9 by your 8th risk-sector scan; the counter is shown in the vault and Excavation bay.
- Once owned, further Relic 9 rolls convert into bonus Dust: 75 (Unstable), 200 (Void), 500 (Singularity), 1,200 (Omega), scaled by probe speed overflow.
- Relic 4 pity is tracked separately: 1% per completed research node, guaranteed on the 25th.
--- LOADOUT PRESETS ---
Three memory banks appear once 4 or more relics are discovered: P1 Speedrun, P2 Deep Idle, P3 Surge Hunter. Saving stores your current socket order; loading re-equips it in one click, skipping any relic you no longer have and never duplicating one across slots. Presets swap whole configurations in one click for speedrun, idle, or surge builds.
--- PERSISTENCE & CHALLENGES ---
- Unlocked relics, levels, equipped sockets, presets, and Artifact Dust survive Tier I, Tier II, and Tier III prestiges.
- No prestige tier empties your sockets; Tier II and Tier III keep the equipped loadout exactly as it was.
- SC11 (Relic Vacuum) and EC4 (The Final Observation) disable relics: sockets cannot be changed and all relic effects are inactive for the run.
- AC6 (Relic Dependency) replaces base generator output with 2% per equipped relic level, so an empty loadout produces zero RP. Each AC6 completion grants +1 free level to every unlocked relic and unlocks Auto-Equip Relic.
- AC2 and EC1 disable prestige upgrades, which removes the Relic Resonance and Relic Preservation scaling but not the relics themselves.
--- ARCHIVE UI & ACHIEVEMENTS ---
- The vault toggles between Full Archive (20 slots) and Recovered Only. Undiscovered relics appear as classified dossiers showing rarity, class, and a recovery clue, plus live pity progress for Relics 4 and 9.
- Achievements: Arkalon Bonded (equip your first relic), Collector (5 discovered), Relic Master (all 20, +15% Artifact Dust), Perfect Form (any relic at level 100).
Q: Do relics in my archive give bonuses without equipping?
A: No. Every effect reads your active sockets, so an unequipped relic contributes nothing except toward collection achievements.
Q: Which relics should a new Director socket first?
A: Arkalon's Left Eye is free and accelerates the Arkalon branch, and Infinite Ledger cheapens your first five generators permanently. Fill all three sockets early, since even a Level 1 relic beats an empty slot.
Q: Is stacking one class worth it?
A: Three matching relics give +35% effect strength and +10% output to that generator class, which usually beats three unrelated relics. Two matching is a good midpoint while your collection is small.
Q: Do my equipped relics survive prestige?
A: Yes. Sockets, levels, presets, and Dust persist through all three tiers, and loadout presets still let you swap full configurations in one click.
Q: How do I farm Artifact Dust for upgrades?
A: Buy Dust Condensers in the Synthesizers tab (the second tab beside Generators in Facility Equipment) as soon as the vault unlocks, add Sub-Space Dredgers with Excavation, and push your run Era for the +50%-per-Era multiplier. Omega Horizon probes pay the largest single Dust sums.
`
