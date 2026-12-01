export const labsGenerators = `
SYSTEM DEFINITIONS: ARKALON LABS GENERATORS (FACILITY EQUIPMENT)
Generators are the 20-tier passive production backbone of Arkalon Labs. Each unit owned adds its base RP/sec with no clicking mechanic. Costs scale exponentially per purchase (baseCost x growthFactor^owned) using exact BigInt math, and every growth factor has a hard floor of 1.01.
--- EQUIPMENT ROSTER (Tier | Name | Class | Base Cost | Growth | Base RP/sec per unit) ---
01 Research Desk | Computation | 15 RP | 1.15 | 1
02 Server Cluster | Computation | 120 RP | 1.13 | 4
03 Quantum Computer | Computation | 1,000 RP | 1.11 | 32
04 Neural Core | Computation | 12,000 RP | 1.09 | 250
05 Reality Engine | Reality | 150,000 RP | 1.08 | 1,800
06 Singularity Reactor | Energy | 2.00 Million RP | 1.07 | 15,000
07 Arkalon Interface | Arkalon | 35.00 Million RP | 1.06 | 120,000
08 Infinite Simulation | Computation | 500.00 Million RP | 1.05 | 950,000
09 Universal Constructor | Computation | 8.00 Billion RP | 1.05 | 8 Million
10 Existence Compiler | Computation | 150.00 Billion RP | 1.04 | 75 Million
11 Dimensional Folder | Reality | 3.20 Trillion RP | 1.04 | 1.2 Billion
12 Chronos Synchronizer | Reality | 85.00 Trillion RP | 1.04 | 24 Billion
13 Vacuum Fluctuator | Energy | 2.10 Quadrillion RP | 1.03 | 450 Billion
14 Dark Matter Synthesizer | Energy | 54.00 Quadrillion RP | 1.03 | 8.7 Trillion
15 Stellar Harvester | Energy | 1.60 Quintillion RP | 1.03 | 195 Trillion
16 Galactic Engine | Energy | 48.00 Quintillion RP | 1.02 | 4.4 Quadrillion
17 Multiversal Conduit | Reality | 1.50 Sextillion RP | 1.02 | 103 Quadrillion
18 Planck Epoch Projector | Reality | 50.00 Sextillion RP | 1.02 | 2.6 Quintillion
19 Chaos Weaver | Arkalon | 1.80 Septillion RP | 1.02 | 70 Quintillion
20 Absolute Void Compressor | Arkalon | 65.00 Septillion RP | 1.01 | 1.9 Sextillion
--- CLASS GROUPINGS ---
- Computation (7 tiers): Research Desk, Server Cluster, Quantum Computer, Neural Core, Infinite Simulation, Universal Constructor, Existence Compiler.
- Energy (5 tiers): Singularity Reactor, Vacuum Fluctuator, Dark Matter Synthesizer, Stellar Harvester, Galactic Engine.
- Reality (5 tiers): Reality Engine, Dimensional Folder, Chronos Synchronizer, Multiversal Conduit, Planck Epoch Projector.
- Arkalon (3 tiers): Arkalon Interface, Chaos Weaver, Absolute Void Compressor.
Class matters because most research nodes and several relics multiply an entire class at once (for example E4 grants 5x to all Energy generators and C7 grants 1.15x to Computation).
--- QUANTITY MILESTONES ---
- Every 25 units of a generator doubles that generator's output. Milestones are cumulative per tier, not per unit.
- Research Desk uses tighter 10-unit milestones up to 50 units (10/20/30/40/50), then standard 25-unit steps (75/100/125...).
- Milestone scaling is tapered for endless play: the first 8 milestones double (up to 256x), milestones 9-100 multiply by 1.08x each, and beyond 100 the bonus grows linearly at +5% per step.
- Milestones trigger earlier via the AR Milestone Sharpener upgrade (-1 unit per level), the Superrecursive Core relic (-2 per level), and SC8 challenge tiers (-2 per tier), down to a floor of 10 units.
--- CENTURY MUTATIONS ---
Permanent per-generator breakthroughs at high quantities, stacking multiplicatively with each other and with milestones:
- M100 Overclock Synthesis (100 units): 2x base output and -0.005 cost growth factor.
- M250 Sub-harmonic Resonance (250 units): 3x output and +10% to this generator's cross-synergy links.
- M500 Dimensional Singularity (500 units): 5x output and +5% output to every generator of the same class per 500+ unit generator in that class.
- M1000 Trans-Finite Ascendance (1,000 units): 10x output and +0.01 to the global production exponent per Ascendant generator.
At 1,000 units all four mutations apply together for a 300x base multiplier before milestones.
--- COST GROWTH REDUCTIONS ---
Growth factor reductions stack and never push a generator below 1.01:
- Cost Discount module: -0.015 per level.
- M100 mutation: -0.005 at 100+ units owned.
- Node C1: -0.02 on Research Desk. Node C9: -0.015 on tiers 11-20. Node E6: -0.02 on the Energy class.
- SC6 challenge reward: -0.01 per completed tier (3 tiers).
- OS Dimensional Transcendence: -0.05 across all generators.
- Infinite Ledger relic: -0.001 per level on the first 5 generators.
Separate flat cost discounts: Node R1 cuts the first Server Cluster and Quantum Computer purchase by 15%; Node O5 reduces all generator costs by 0.01% per Arkalon Interface owned (max 90%); the Dark Core Extract relic cuts Vacuum Fluctuator and Dark Matter Synthesizer costs by 2% per level (max 90%).
--- BULK BUYING & CONTROLS ---
- Purchase modes: x1, x10, x100, and MAX. MAX computes the exact affordable count with segmented BigInt geometric pricing that stays precise across the discount breakpoints at unit 1 and unit 100.
- MAX ALL buys the maximum affordable units across every generator from the highest tier down. It unlocks with the CF Bulk Procurement upgrade (hotkey M).
- Keyboard: 1-9 and 0 buy generators 1-10; Shift+1-0 buy generators 11-20; B cycles the bulk purchase mode.
- List sorting: Tier 1-20, Tier 20-1, or Yield% (each generator's live share of total base production, shown on every card).
- Each generator has 6 visual evolution stages at 1/10/25/50/100/250 units owned.
--- VISIBILITY & UNLOCK GATES ---
- The first 5 tiers are always visible. Higher tiers appear once owned, once lifetime RP reaches their base cost, or when within 2 tiers of the highest owned generator.
- The Stasis Chamber panel previews the next hidden generator with its cost and time-to-afford estimate.
- 10 Research Desks unlock the Research Matrix; 10 Server Clusters unlock Generator Modules; 25 Server Clusters plus 10 Quantum Computers unlock Excavation probe assembly.
--- CHALLENGE INTERACTIONS ---
- SC1 Manual Labor: only tiers 1-3 available. Reward doubles tier 1-3 base output per tier (compounding) plus +5% global RP per tier.
- SC6 Asset Cap: maximum 30 units of any generator during the run.
- AC4 Depth Restriction: only tiers 1-5 available. Reward triples tier 1-5 base output per tier (compounding).
- AC6 Relic Dependency: base generator output is replaced by 2% per equipped relic level, with zero output if no relics are equipped.
- EC1 Void Protocol: tiers above 10 disabled. EC2 Singularity Paradox: only one generator type produces at a time, switching to whichever tier you purchase.
- SC8 Unstable Constants: milestones and Century Mutations are disabled during the run.
Q: What should a new Director buy first?
A: Research Desks at 15 RP each producing 1 RP/sec. Reaching 10 desks unlocks Research and 10 Server Clusters unlock Modules, so early breadth matters more than hoarding a single tier.
Q: Do generators reset on prestige?
A: Quantities reset on every prestige tier, which also resets milestone and Century Mutation progress. Installed module levels persist through all prestiges, and prestige starter perks begin later runs with free units.
Q: Is there a maximum generator quantity?
A: No cap exists outside the SC6 challenge's 30-unit limit. BigInt math keeps costs and output exact all the way to the 10^1000 RP ceiling.
Q: Why is my Yield% small on an expensive generator?
A: Yield% is the share of total base production before global multipliers. A single high-tier unit can be dwarfed by hundreds of milestone-boosted low-tier units until its own milestones and modules come online.
`
