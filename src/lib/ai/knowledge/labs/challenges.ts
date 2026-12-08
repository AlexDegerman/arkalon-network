export const labsChallenges = `
SYSTEM DEFINITIONS: ARKALON LABS CHALLENGES & MUTATOR SANDBOX
Arkalon Laboratories features 24 restricted-run challenges across three tiers, plus a post-EC4 Custom Mutator Sandbox. Challenges run as isolated side simulations: entering snapshots your main run (RP, generators, Synthesizers, probes, completed/active/queued/infinite research, O6 bypass, megaproject progress, and anomaly timers) and resets into a restricted run. Completing or abandoning restores the exact main-run snapshot.
--- UNLOCK GATES & RULES ---
- Standard Challenges (SC1-SC12): 12 challenges (3 tiers each), unlocked after Tier I Prestige.
- Advanced Challenges (AC1-AC8): 8 challenges (AC1-AC7 have 3 tiers, AC8 has 1 tier), unlocked after Tier II Prestige.
- Extreme Challenges (EC1-EC4): 4 challenges (EC1 has 5 tiers, EC2-EC4 have 1 tier), unlocked after Tier III Prestige.
- Multi-tier challenges scale their lifetime RP target by 10x per tier.
- Persistent Carry-Over: Permanent module levels, AR/CF/OS upgrades (unless disabled), unlocked relics (unless disabled), achievements, and past challenge rewards remain active. Prestige starter perks and retained research are suppressed inside challenges, and megaproject construction is suspended.
- Challenge Accelerant (AR upgrade, 250 AR): Reduces challenge RP targets by 25% (suspended in AC2 and EC1, where prestige upgrades are disabled).
- Readiness Benchmarks: Cards compare your peak lifetime RP against the next target (weighted for heavy restrictions) to show TRIVIAL, READY, DOABLE, BRUTAL, or IMPOSSIBLE, alongside fastest completion time.
- Starting Capital: Every challenge run begins with 35 RP multiplied by the run's generator cost multiplier, so cost-inflated challenges stay playable from the first purchase. AC5 (10x costs) therefore starts with 350 RP, covering the first two Research Desks at 150 and 173 RP.
- Research-Gated Capital: AC1 and AC8 start with 200 RP instead, or 6,000 RP once SC2 Tier 1 is complete, so a study can be funded before any generator output exists.
- AC1 and AC8 include a free 30-second Telemetry Calibration study so research-gated production never softlocks.
--- STANDARD CHALLENGES (SC1-SC12) ---
- SC1 Manual Labor (3 tiers, base 1M RP): No generators above Tier 3. Reward: 2x compounding base output to Tiers 1-3 and +5% global RP per tier.
- SC2 Blind Research (3 tiers, base 5M RP): Research disabled. Reward: Tier-1 nodes instant (0s) inside challenges, -10% all study times, and +10% global RP per tier.
- SC3 Silence Protocol (3 tiers, base 10M RP): Arkalon Branch research locked. Reward: +15% Arkalon Branch research speed per tier.
- SC4 Isolation Chamber (3 tiers, base 20M RP): Generator modules disabled. Reward: Module upgrade costs -10% per tier.
- SC5 Stable Reality (3 tiers, base 50M RP): No anomalies spawn. Reward: +10% anomaly buff power and +3s anomaly duration per tier.
- SC6 Asset Cap (3 tiers, base 50M RP): Max 30 units of any generator owned. Reward: Cost growth factors -0.01 per tier; Tier 3 unlocks Auto-Buy (Optimal).
- SC7 Branch Specialization (3 tiers, base 100M RP): Only one research branch permitted for the run. Reward: -15% research study time per tier (multiplicative).
- SC8 Unstable Constants (3 tiers, base 200M RP): Milestone multipliers and Century Mutations disabled. Reward: Milestones trigger 2 units earlier per tier (floor 10).
- SC9 Energy Crisis (3 tiers, base 500M RP): Energy Branch research locked. Reward: +10% offline efficiency per tier.
- SC10 Dimensional Lock (3 tiers, base 1B RP): Single research slot only. Reward: Research queue expanded by +1 slot per tier.
- SC11 Relic Vacuum (3 tiers, base 2B RP): Relics disabled (cannot equip and effects inactive). Reward: +1 active relic slot per tier (max 6 total).
- SC12 Total Isolation (3 tiers, base 1B RP): SC1 + SC2 + SC5 combined. Reward: +3% global RP per tier; Tier 3 unlocks Auto-Launch Probe.
--- ADVANCED CHALLENGES (AC1-AC8) ---
- AC1 Telemetry Starvation (3 tiers, base 10^15 RP): Generators only produce RP while active research is running. Reward: +0.005 global production exponent per tier.
- AC2 Closed System (3 tiers, base 10^12 RP): Prestige upgrades disabled. Reward: AR upgrade effectiveness +20% per tier.
- AC3 Chronal Freeze (3 tiers, base 10^10 RP): Research timers only tick while an anomaly is active (at 5x speed). Reward: -20% all research study times per tier.
- AC4 Depth Restriction (3 tiers, base 10^18 RP): Only generators 1-5 available. Reward: Generators 1-5 base output tripled per tier.
- AC5 Module Overload (3 tiers, base 10^20 RP): Installed module levels are doubled and generator costs are 10x. Modules stay unlocked and purchasable for the whole run; only SC4, EC1, and EC4 disable them. Reward: Core module cap raised by +1 per tier (max Level 8).
- AC6 Relic Dependency (3 tiers, base 10^16 RP): Base generator output replaced by 2% per equipped relic level (0 without relics). Reward: +1 free relic level to all unlocked relics per completion and unlocks Auto-Equip Relic.
- AC7 Anomaly Storm (3 tiers, base 10^14 RP): Anomalies spawn every 60s and last 10s. Reward: +15% anomaly buff power per tier.
- AC8 Combined Entropy (1 tier, 10^22 RP): AC1 + AC3 combined. Reward: +1 research queue slot and +0.1 global production exponent.
--- EXTREME CHALLENGES (EC1-EC4) ---
Each unique Extreme Challenge completed also adds +2% global RP production.
- EC1 Void Protocol (5 tiers, base 10^100 RP): Generators above Tier 10 disabled, prestige upgrades disabled, modules disabled. Reward: 1.25x compounding global RP and +0.01 production exponent per tier.
- EC2 Singularity Paradox (1 tier, 10^120 RP): Only one generator type produces at a time (switches when buying another tier). Reward: +0.05 master production exponent.
- EC3 Recursive Collapse (1 tier, 10^140 RP): Run resets every 5 minutes automatically. Reward: +25% bonus AR on prestiges.
- EC4 The Final Observation (1 tier, 10^155 RP): Only generators and Arkalon active; Tech Matrix, Modules, Relics, Anomalies, Excavation, and Synthesizers disabled. Reward: Arkalon global multiplier permanently doubled (2x) and unlocks the Mutator Sandbox (achievement grants +0.02 exponent).
--- CUSTOM MUTATOR SANDBOX ---
Unlocked permanently after completing EC4. Lets you compose custom runs using up to five mutators (Manual Labor / Max Gen Tier 3, Blind Research / Tech Disabled, Relic Vacuum / Relics Disabled, Chronal Freeze / Timers Frozen, Stable Reality / No Anomalies) with a configurable RP goal from 10^20 to 10^155 in 10^5 steps. Incompatible combinations (Chronal Freeze + Stable Reality without Blind Research) are blocked to prevent softlocks. Tracks total completions and best RP using the same lossless snapshot restore, with no permanent facility bonuses.
`
