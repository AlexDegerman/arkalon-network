export const labsSynthesizers = `
SYSTEM DEFINITIONS: ARKALON LABS SYNTHESIZERS
Synthesizers are 4 secondary buildings purchased with Research Points that generate Artifact Dust and Operation Points instead of RP. They live in the Synthesizers tab, the second tab beside Generators at the top of the Facility Equipment panel (the generator list on desktop, the Lab screen on mobile). The tab is completely hidden until Relics & Artifacts unlocks, then appears with a NEW badge until you own your first Synthesizer. Purchases share the x1 / x10 / x100 / MAX bulk selector with generators. Synthesizers never add RP/sec; they convert RP investment into the facility's secondary economy. The four buildings in the roster below are the only Synthesizers that exist; there is no Arkalon Resonance Synthesizer or Reality Synthesizer, and no Synthesizer produces Arkalon Resonance or gates a megaproject.
--- BUILDING ROSTER (Name | Unlock Gate | Base Cost | Growth | Output per Unit) ---
Dust Condenser | Relics unlocked | 10,000 RP | 1.35 | +1.0 Artifact Dust/min
Sub-Space Dredger | Excavation unlocked | 50,000 RP | 1.35 | +4 Artifact Dust/min and +5% probe scan speed
Cosmic Telemetry Array | Anomalous Operations unlocked | 25.00 Million RP | 1.45 | +0.8 Operation Points/min
Entropic Crucible | Megaprojects unlocked | 1.00 Trillion RP (10^12) | 1.55 | +35 Dust/min, +3 Operation Points/min, and a tapered +25% output boost to all Synthesizers
--- TAB VISIBILITY & UNLOCK LADDER ---
- The Synthesizers tab does not exist until Relics & Artifacts unlocks. If a player cannot find Synthesizers anywhere in the interface, they have not unlocked Relics yet.
- Relics & Artifacts (shows the tab and unlocks the Dust Condenser): resolve your first anomaly OR complete Node O1 (Synaptic Resonance, 2,000 RP, 30s study). O1 is the fastest deterministic route.
- Excavation (unlocks the Sub-Space Dredger): own 25 Server Clusters and 10 Quantum Computers.
- Anomalous Operations (unlocks the Cosmic Telemetry Array): perform your first Tier I prestige.
- Megaprojects (unlocks the Entropic Crucible): reach 10^12 lifetime RP and own 10 Reality Engines.
- Locked buildings show a card stating their exact unlock requirement instead of a buy button.
- Fastest first Dust: complete Node O1, open the Synthesizers tab beside Generators, and buy a Dust Condenser for 10,000 RP (+1 Artifact Dust/min per unit). Excavation probe scans are the second Dust source.
--- ARTIFACT DUST ECONOMY ---
- Dust is spent on relic upgrades (cost scales 1.08x per relic level) and on Particle Collider anomaly ignition. Excavation probe scans add Dust to the same balance.
- Total Dust/min = (Condensers x1 + Dredgers x4 + Crucibles x35) x Crucible amplifier x global Dust multiplier.
- Global Dust multiplier = Era bonus x Dyson Swarm bonus x Relic Master bonus, multiplied together:
* Era bonus: +50% per current run Era above Era 1 (Era 2 = 1.5x, Era 3 = 2x, Era 4 = 2.5x, Era 5 = 3x, Era 6 = 3.5x, Era 7 = 4x).
* Dyson Swarm: +25% per Swarm level (additive: 1 + 0.25 x level).
* Relic Master achievement (all 20 relics discovered): +15%.
- The Era bonus is tied to current-run lifetime RP, so it resets on every prestige tier and rebuilds as the new run climbs Eras. Dyson Swarm levels and the Relic Master achievement persist.
--- OPERATION POINTS ECONOMY ---
- Operation Points (PTS) only accrue once Anomalous Operations is unlocked, and buy the 10 permanent Operation Artifacts, the 2 repeatable Cosmic Sinks, and Cosmic Titles.
- Total PTS/min = (effective Array units x0.8 x anomaly multiplier + effective Crucible units x3) x Crucible amplifier x global PTS multipliers (Harmonic Seals, Epoch Anchor). Array units count at 100% up to 25, 50% for 26-50, and 25% for 51+; Crucible units count at 100% up to 10, 50% for 11-25, and 25% for 26+. The Crucible's own PTS output is not anomaly-boosted.
- While any Operation Anomaly is active (Chrono-Freeze Flux, Solar Flare Overload, Gravity Sink Collapse, or Matrix Inversion), Cosmic Telemetry Arrays run 2x faster. Standard and Fused anomalies do not trigger this boost.
--- ENTROPIC CRUCIBLE AMPLIFIER ---
Each of the first 10 Crucibles adds +25% to ALL Synthesizer output (both Dust and PTS), stacking additively: 4 Crucibles = 2x, 10 Crucibles = 3.5x. Units 11-30 add +5% each and units 31+ add +1% each. The amplifier applies on top of the raw building rates and, for Dust, compounds with the Era/Swarm/Relic Master multipliers.
--- PROBE SCAN SPEED ---
- Each Sub-Space Dredger divides probe scan duration by an additional +5% (10 Dredgers = 1.5x speed).
- Scan timers have a 60-second floor; any speed beyond that floor converts into a yield multiplier instead (a raw 30s scan pays 2x Dust and PTS), so Dredgers and Tachyon Thrusters never waste throughput.
--- COSTS & BULK BUYING ---
- Synthesizer prices scale as baseCost x growthFactor^owned with exact BigInt math. No research, module, or prestige effect reduces Synthesizer growth factors.
- MAX buys every affordable unit up to a hard cap of 500 units per purchase action; repeat the purchase to go deeper.
- The Synthesizers tab shows a NEW badge until you own your first unit, and a live rate banner displaying Dust/min with the current Era multiplier plus PTS/min when Operations is online.
--- AUTOMATION ---
Auto-Buy Synthesizers (CF upgrade, 20 CF) purchases 1 unit of the cheapest affordable unlocked Synthesizer every 5 seconds. It is suspended during challenges that disable prestige upgrades (AC2, EC1).
--- PERSISTENCE, CHALLENGES & OFFLINE ---
- Synthesizer counts persist through Tier I Reality Recalibration and EC3 recursive collapses.
- Tier II Timeline Severance and Tier III Singular Synthesis reset all Synthesizer counts to zero.
- Challenge runs start with zero Synthesizers (unlocks are retained so you can rebuild them mid-run); your pre-challenge counts restore exactly on completion or abandonment.
- Synthesizers go fully offline only when a challenge disables both Relics and Excavation together (EC4 The Final Observation). SC11 Relic Vacuum alone leaves them running.
- Offline simulation accrues Dust and PTS at the same efficiency as offline RP (50% base, raised by Energy research, SC9 tiers, and the Entropic Anchor relic).
--- PARTICLE COLLIDER ---
The Collider ignites an anomaly on demand for max(25, 10 minutes of your current Dust income) Artifact Dust, priced from live Dust/sec including all multipliers. It is unavailable while an anomaly is already active.
Q: How do I synthesize dust? Where do I find the Synthesizers?
A: Switch to the Synthesizers tab, the second tab beside Generators at the top of the Facility Equipment panel, and buy a Dust Condenser for 10,000 RP; each one produces +1 Artifact Dust per minute automatically. The tab stays hidden until Relics & Artifacts unlocks, so if you cannot see it, complete Node O1 (2,000 RP) or resolve your first anomaly. Excavation probe scans also award Dust directly.
Q: Which Synthesizer should I buy first?
A: Dust Condensers as soon as Relics unlock, since Dust gates all relic upgrades. Add Dredgers when Excavation comes online for the combined Dust and probe-speed value.
Q: Why did my Dust income drop after prestige?
A: The Era multiplier is run-based and reset with your lifetime RP. Tier II and III also zero your Synthesizer counts, so both the buildings and the Era bonus rebuild together.
Q: Are Cosmic Telemetry Arrays worth it before Operations?
A: They stay locked until your first Tier I prestige, and their PTS output only flows while Anomalous Operations is unlocked, which arrives at the same milestone.
Q: Do Entropic Crucibles boost probe Dust?
A: No. The Crucible amplifier only multiplies Synthesizer output. Probe yields scale with Era, Dyson Swarm, veteran ranks, and subsystems instead.
Q: Which Synthesizer produces Arkalon Resonance?
A: None; Synthesizers only produce Artifact Dust and Operation Points. AR is granted solely by Tier I Reality Recalibration prestige, and the Matrix Mirror needs 200 AR held unspent, never a Synthesizer.
`
