export const labsMegaprojects = `
SYSTEM DEFINITIONS: ARKALON LABS MEGAPROJECTS
Megaprojects are giant structures built by diverting a share of passive Research Point income into a construction core instead of your spendable balance. The bay unlocks at 10^12 lifetime RP and 10 Reality Engines. There are three one-time milestone structures (Chronos Array, Arkalon Matrix Mirror, Omega Singularity Sphere) plus the infinitely repeatable Arkalon Dyson Swarm.
--- CONSTRUCTION MECHANICS ---
- Only one megaproject can be under construction at a time, and construction is suspended entirely during challenge runs.
- Activating a structure opens an allocation slider from 0% to 100% in 5% steps. It defaults to 10% and remembers your last non-zero allocation for the next activation.
- The slider allocates only Research Points income, never prestige currency. It exists only while a structure is actively building; before activation the card lists unmet requirements instead, and a finished one-time structure never shows a slider.
- Allocated RP is siphoned out of your income before it reaches your balance; the surplus still accrues normally. Generator cards and the Stasis Chamber show time-to-afford against this net spendable rate.
- Progress is measured as absorbed RP against the construction cost, with a live percentage bar and an ETA readout (shown as > 1y beyond a year).
- Deactivating a structure forfeits all absorbed RP and requires a confirmation step. Completed structures can never be lost.
- CF Megaproject Efficiency reduces construction costs by 10% per level (3 levels, -30%). It is suspended during AC2 and EC1, where prestige upgrades are disabled.
--- STRUCTURE ROSTER (Name | Cost | Requirements | Completion Reward) ---
Chronos Array | 5 x 10^25 RP | 100 Quantum Computers, 50 Reality Engines, 10^24 lifetime RP | Unlocks Tier II Timeline Severance at 10^35 RP and grants a permanent 1.5x global RP multiplier.
Arkalon Matrix Mirror | 5 x 10^46 RP | Chronos Array complete, 200 Arkalon Resonance held unspent, 100 Infinite Simulations, 10^45 lifetime RP | Permanently reduces all research study times by 30%, on top of its Phase 1-3 perks.
Omega Singularity Sphere | 10^82 RP | Matrix Mirror complete, 50 Stellar Harvesters, 25 Galactic Engines, 10^80 lifetime RP | Unlocks Tier III Singular Synthesis at 10^85 RP and adds +0.25 to the master production exponent.
Arkalon Dyson Swarm | 10^85 RP, multiplied by 10^5 per level | Omega Sphere complete and 10^85 lifetime RP | Repeatable endless structure: +10% compounding global RP and an asymptotic production exponent bonus per level.
The Matrix Mirror's 200 AR requirement is a held-balance gate, not a payment: hold at least 200 unspent Arkalon Resonance when you press Activate Construction, and nothing ever consumes, converts, or allocates that AR. Spending AR in the Resonance shop lowers your held balance and can lock the Mirror until you prestige for more, so keep 200 AR unspent until the build starts. The gate is checked only at activation, so once construction is running you can spend AR freely, but re-activating a deactivated structure must meet every requirement again.
No research node, Synthesizer, relic, or Artifact Dust purchase ever gates a megaproject; the roster requirements above are the only gates. If the Mirror stays locked after the Chronos Array, the missing gate is held AR below 200 (earn more through Tier I Reality Recalibration), fewer than 100 Infinite Simulations, or lifetime RP below 10^45.
--- PHASED CONSTRUCTION PERKS ---
Every structure grants perks at 25%, 50%, 75%, and 100% absorption. Perks activate mid-build and remain permanently once the structure is complete.
Chronos Array:
- 25% Chronal Dilation: -10% Reality branch study time.
- 50% Tachyon Condenser: +15% output to Quantum Computers and Reality Engines.
- 75% Spacetime Siphon: +20% megaproject absorption, applied to every future structure including the Dyson Swarm.
- 100% Array Operational: Tier II prestige access plus 1.5x global RP.
Arkalon Matrix Mirror:
- 25% Optical Alignment: +25% Arkalon Interface output.
- 50% Quantum Reflection: -10% RP cost on all research nodes.
- 75% Harmonic Synthesis: +5 seconds to all anomaly durations.
- 100% Deep Sync Active: -30% all research study times.
Omega Singularity Sphere:
- 25% Horizon Containment: +50% Singularity Reactor output.
- 50% Gravitational Lens: +0.05 production exponent.
- 75% Hawking Radiator: +15% offline efficiency.
- 100% Synthesis Operational: Tier III prestige access plus +0.25 production exponent, stacking with Phase 2 for +0.30 total.
Arkalon Dyson Swarm (per level under construction):
- 25% Array Launch: +2.5% global RP.
- 50% Solar Concentrator: +5% global RP.
- 75% Microwave Relay: +7.5% global RP.
- 100% Array Integrated: the permanent per-level bonus. Only the highest reached phase applies while building, so these construction bonuses replace rather than stack with each other.
--- SPACETIME SIPHON ABSORPTION ---
Once the Chronos Array reaches 75%, every megaproject receives 1.2x the RP you actually allocate. Allocating 10% of a 1 Trillion RP/sec income sends 100 Billion RP/sec out of your balance and 120 Billion RP/sec into the construction core, so late builds finish faster than the raw allocation suggests.
--- ARKALON DYSON SWARM (ENDLESS MODE) ---
- Each completed level adds +10% compounding global RP output (1.1^level) and +25% Artifact Dust from Synthesizers and probes.
- The production exponent bonus is asymptotic: 0.5 x (1 - e^(-0.04 x level)), starting near +0.02 at Level 1 and approaching a hard +0.50 cap deep into Endless Mode.
- Level cost scales by 10^5 each time: 10^85, 10^90, 10^95, and onward with no level cap.
- Completing a level resets absorbed RP to zero and immediately continues construction on the next satellite array at the same allocation.
- Auto-Dyson Swarm (OS upgrade, 12 OS) reactivates the Swarm every second whenever the megaproject bay is idle.
- Dyson Swarm levels are permanent and survive all three prestige tiers, making the Swarm the primary endless progression track after the Omega Convergence victory.
--- AUTOMATION SAFETY GUARDS ---
- An active one-time megaproject with any allocation or absorbed RP always pauses auto-prestige, so a reset can never destroy a Chronos Array, Matrix Mirror, or Omega Sphere build.
- The Dyson Swarm is governed by a separate toggle: HOLD always pauses auto-prestige while it builds, while SMART (default) only holds when the current level can finish within 5 minutes at the effective allocation rate.
- The confirmation panel warns explicitly when a prestige would discard active construction progress.
--- PERSISTENCE, PRESTIGE & CHALLENGES ---
- Completed megaprojects and Dyson Swarm levels are retained through Tier I, Tier II, and Tier III prestiges.
- Every prestige clears the structure currently under construction: its absorbed RP, allocation, and active state are lost.
- Challenge runs cannot activate or fund megaprojects. Your active structure, allocation percentage, and absorbed RP are captured in the pre-challenge snapshot and restored exactly on completion or abandonment.
--- OFFLINE SIMULATION ---
Offline progress steps through megaproject absorption, crediting allocated RP at your offline efficiency and completing structures mid-window. A completed one-time structure is reported in the reintegration summary, and Dyson Swarm levels gained offline are applied directly to your save.
Q: Which megaproject should I build first?
A: The Chronos Array, since it is the cheapest and gates Tier II prestige. Its 75% Spacetime Siphon perk then accelerates every later structure by 20%.
Q: How much allocation should I use?
A: Whatever leaves enough surplus to keep buying generators and modules. 100% funds the structure fastest but freezes your economy entirely, so most Directors run a partial allocation and raise it once purchases stall.
Q: Does deactivating refund the absorbed RP?
A: No. Deactivation discards all construction progress, which is why it requires a confirmation. Pause by lowering the allocation to 0% instead if you want to keep the progress.
Q: Why is my Dyson Swarm cost jumping so hard?
A: Each level multiplies the cost by 100,000. The payoff scales too: +10% compounding global RP, +25% Dust, and a growing exponent bonus per level, which is what carries progress toward the 10^1000 ceiling.
Q: Do megaproject perks disappear after prestige?
A: Completed structures and all their phase perks are permanent. Only the structure you are actively building loses its absorbed RP.
Q: How do I allocate Arkalon Resonance to the Arkalon Matrix Mirror?
A: You cannot allocate AR anywhere; the allocation slider only diverts Research Points income. Hold 200 unspent AR with Chronos Array complete, 100 Infinite Simulations, and 10^45 lifetime RP, then press Activate Construction and the RP slider appears.
Q: Why does my Matrix Mirror card show requirements instead of an allocation slider?
A: The slider exists only while a structure is actively under construction, and a finished structure like the Chronos Array never shows one. Until every requirement is met and you press Activate Construction the card lists what is missing, and only one structure can build at a time.
Q: Does activating the Matrix Mirror spend my 200 AR?
A: No. The 200 AR is a held-balance gate checked at activation and is never deducted, converted, or consumed.
Q: I completed the Chronos Array, so why is the Arkalon Matrix Mirror still locked?
A: The Chronos Array is only one of four gates; the card also needs 200 unspent AR held, 100 Infinite Simulations, and 10^45 lifetime RP. Nothing in the Research Matrix or Synthesizers tab unlocks a megaproject, so if AR is short, run Tier I Reality Recalibration prestiges until you hold 200.
`