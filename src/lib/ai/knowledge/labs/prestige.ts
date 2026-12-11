export const labsPrestige = `
SYSTEM DEFINITIONS: ARKALON LABS PRESTIGE (THREE NESTED TIERS)
Prestige resets a run in exchange for permanent currency and shop upgrades. The Prestige workspace unlocks at 10^9 lifetime RP (hotkey P) and contains an Overview map plus one tab per tier. Each tier nests inside the previous one, so a higher reset also performs every lower reset.
--- TIER GATES & CURRENCIES ---
Lifetime RP is the total Research Points earned in the current prestige cycle and is the gate for prestige eligibility, era transitions, and megaproject construction. It resets on prestige. All-Time RP is a separate counter that never resets.
Tier I Reality Recalibration -> Arkalon Resonance (AR). Requires 1.00 Billion (10^9) lifetime RP.
Tier II Timeline Severance -> Chronal Fractures (CF). Requires the Chronos Array megaproject complete plus 100.00 Decillion (10^35) lifetime RP.
Tier III Singular Synthesis -> Omni-Spars (OS). Requires the Omega Singularity Sphere megaproject complete plus 10.00 Septenvigintillion (10^85) lifetime RP.
Prestige is blocked entirely while a challenge run is active. EC3 Recursive Collapse instead force-resets the run every 5 minutes without awarding any currency.
--- GAIN FORMULAS ---
AR is granted only by performing a Tier I Reality Recalibration prestige; no passive, generator, research, anomaly, or offline source produces AR.
AR = floor(5 x sqrt(lifetimeRP / 10^9)): 5 AR at the first threshold, about 50 AR at 10^11.
CF = floor(10 x (lifetimeRP / 10^35)^0.2): 10 CF at the Tier II threshold.
OS = floor(10 x (lifetimeRP / 10^85)^0.1): 10 OS at the Tier III threshold.
Node R8 (Timeline Collapse Protocol) amplifies all three gains by 1 + 4 x (log10(lifetimeRP) / 162)^2, reaching 5x as lifetime RP approaches 10^162.
Additional AR multipliers: Void Compass relic (+3% per level), CF Resonance Amplification (x1.5 per CF held, minimum 1.5x), EC3 completion (+25%), and the Dimensional Veteran achievement for 50 Tier I resets (+10%).
Projected AR above 500,000 softcaps: extra magnitude scales at ^0.25 in log space, and all three currency gains hard-cap at 2,000,000,000.
--- TIER I RESET & RETAIN ---
Resets: Research Points and lifetime RP back to the 35 RP start (plus starter perks), all generator quantities and their milestone/Century Mutation progress, active megaproject construction and allocation, the active anomaly buff, and the current-run Era. Operation epoch rotation continues uninterrupted.
Retains: every research node (standard and Infinite), active study timers and the queue, all installed module levels, all Synthesizers, AR/CF/OS shop upgrades, CF and OS balances, relics with levels, sockets and Artifact Dust, achievements, Anomalous Operations progress, completed megaprojects, Dyson Swarm levels, feature unlocks, automation toggles, and challenge records.
Your first Tier I reset also unlocks Anomalous Operations and Facility Challenges.
--- TIER II RESET & RETAIN ---
Performs the full Tier I reset, then additionally zeroes your AR balance, resets all Synthesizer counts, clears Infinite research levels, and refreshes the O6 prerequisite bypass charge. Equipped relic sockets persist exactly as they were.
Retains: standard research (C1-O10) with active timers and queue, AR and CF upgrades, completed megaprojects, the full relic collection with levels, sockets, presets and Dust, Omni-Spars, Operations progress, achievements, and the Resonance Memory floor.
The first Timeline Severance awards Relic 8 (Tachyon Prism).
--- TIER III RESET & RETAIN ---
Performs the full Tier II reset, then additionally zeroes your CF balance and wipes economic AR and CF upgrades.
QoL upgrades survive: Auto-Buy (Basic), Auto-Research Queue, Bulk Procurement, Auto-Module Buyer, Auto-Buy Synthesizers, and Auto-Upgrade Relics, along with every automation toggle.
Deep Research Slots is an economic CF upgrade, so the 3rd research slot is removed. Any study running in that slot returns to the front of the queue with its remaining time prepaid, so restarting it costs no RP.
Retains: Omni-Spar upgrades, standard research with timers and queue, Resonance Memory, relics and Dust, completed megaprojects, Dyson Swarm levels, Operations progress, and achievements.
The first Singular Synthesis awards Relic 3 (Zero-Point Dynamo).
--- RESONANCE MEMORY ---
Tier II and Tier III zero your AR balance but first bank your counted AR (unspent + spent) as a permanent Resonance Memory floor. The passive Arkalon Resonance multiplier never drops below that floor again, and the memory only ever increases across resets. The confirmation screen displays the exact floor being kept.
--- PASSIVE ARKALON RESONANCE ENGINE ---
- Counted AR = unspent AR + AR already spent on upgrades, floored by Resonance Memory, then capped. Spending AR never weakens the bonus.
- Held AR is only your unspent balance, and shop purchases reduce it. The Arkalon Matrix Mirror gate reads held AR (200 unspent at activation), so spending below 200 locks the Mirror even though the passive bonus is unchanged.
- Base cap is 500 counted AR, raised by +500 per Harmonic Resonance Cap level (10 levels, maximum 5,500).
- Each counted AR grants +10% global RP output. Super-Symmetry adds another +10% per counted AR and Node E5 adds +0.5% per counted AR.
- Strength scaling: O_INF adds +5% per level, Node O7 adds +1% per prestige completed across all three tiers, and AC2 challenge tiers add +20% each to AR upgrade effectiveness.
- The Matrix Inversion operation anomaly doubles the AR-derived portion of the multiplier, and completing EC4 permanently doubles the entire Arkalon multiplier.
- AC2 and EC1 disable prestige upgrades, which suspends the passive AR bonus for the duration of those runs.
--- STARTER PERKS & POST-PRESTIGE EFFECTS ---
- Chronal Anchor (10 AR): begin each run with 35 RP plus one second of your best recorded RP/sec as flat RP.
- Dimensional Blueprinting (15 AR): begin each Tier I run with 5 free units of generators 1-3.
- After your first Tier II: generators 1-3 start at a minimum of 25 units. After your first Tier III: generators 1-5 start at a minimum of 50 units.
- Node R7 gives Reality Engines 10x output for the first 5 minutes after every prestige.
- The anomaly spawn countdown carries through prestige with a 30-second minimum, so a reset never wipes an imminent anomaly.
- Starter perks and retained research are suppressed inside challenge runs, which always begin from a clean slate.
--- CONFIRMATION & TELEMETRY ---
The confirm panel lists exactly what resets and what is retained, the projected currency gain, your AR multiplier before and after, the Resonance Memory floor for Tier II/III, and explicit warnings if an active megaproject or anomaly buff would be lost. The Tier I tab also shows an AR-per-hour estimate for the current run.
Q: When should I perform my first Reality Recalibration?
A: At 10^9 lifetime RP you earn 5 AR (roughly +50% output) and unlock Operations and Challenges. Waiting until 10^11 yields about 50 AR, but the first reset is cheap because research, modules and Synthesizers all survive it.
Q: Do I lose my research tree on prestige?
A: No. Standard nodes, active study timers and the queue persist through all three tiers. Only Infinite node levels reset, and only on Tier II.
Q: Why is my AR multiplier still high after Tier II zeroed my AR?
A: Resonance Memory banked your counted AR before the reset and acts as a permanent floor for the passive bonus, still subject to the Harmonic Resonance Cap.
Q: Should I rush Tier II and Tier III?
A: They are gated behind the Chronos Array and Omega Singularity Sphere megaprojects, and each one resets more of your economy. The payoff is access to the CF and OS shops, which carry the strongest permanent multipliers and automation in the game.
Q: Does prestige erase my Dyson Swarm or megaprojects?
A: Completed megaprojects and Dyson Swarm levels are permanent. Only the megaproject currently under construction loses its absorbed RP.
Q: How do I get Arkalon Resonance (AR)?
A: Only by performing a Tier I Reality Recalibration prestige at 10^9 lifetime RP; generators, research, anomalies, and offline progress never produce AR. Tier II grants CF and Tier III grants OS, neither of which converts into AR.
`