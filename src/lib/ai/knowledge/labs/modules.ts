export const labsModules = `
SYSTEM DEFINITIONS: ARKALON LABS GENERATOR MODULES
Generator Modules are permanent per-generator upgrades installed on equipment the Director already owns. The system unlocks at 10 Server Clusters. Every generator has three independent module tracks, and module costs are derived from the generator's base cost, never its current inflated price.
--- THE THREE TRACKS ---
- Output Boost: multiplies that generator's output by 1.25 per level, compounding (Lv5 = 3.05x, Lv10 = 9.31x). Cost multiplier base x10 per level.
- Cost Discount: reduces that generator's cost growth factor by 0.015 per level, stacking with research and prestige reductions down to a hard floor of 1.01. Cost multiplier base x15 per level.
- Cross-Boost: powers this generator's outgoing synergy link, boosting a different generator. Cost multiplier base x25 per level.
--- COST CURVE ---
Module prices use exact BigInt exponentiation in three segments so they stay precise at Overdrive depths:
- Levels 1-25: baseCost x trackMultiplier^level.
- Levels 26-100: the Lv25 price multiplied by 100 for each further level.
- Levels 101+: the Lv100 price multiplied by 1,000 for each further level.
Example: Research Desk (15 RP base) Output Boost costs 150 RP at Lv1, 1,500 RP at Lv2, and 15,000 RP at Lv3.
SC4 challenge tiers reduce all module upgrade costs by 10% per completed tier (3 tiers, -30%).
--- LEVEL CAPS & OVERDRIVE ---
- Core cap is Level 5, raised by +1 per completed AC5 tier to a maximum of Level 8.
- Cost Discount always stops at the core cap on every generator.
- Output Boost, and Cross-Boost on tiers 1-10, expand into Overdrive caps as the facility progresses: Lv15 after Tier I prestige or 10^18 peak RP, Lv30 after Tier II or 10^35, Lv75 after Tier III or 10^85, and Lv250 after Node O10 or 10^140.
- Cross-Boost on tiers 11-20 stays at the core cap because those generators have no outgoing link; the track exists purely to complete the set bonus.
- The Modules header always displays the current cap and the next cap requirement.
--- MAXED SET (OVERCLOCKED CHASSIS) ---
Maxing all three tracks on one generator at the core cap grants a 2x output bonus to that generator and +25% strength to its outgoing Cross-Boost links. The set check uses the core cap, not the Overdrive cap, so a generator is flagged 2x MAXED at 5/5/5 while its Output Boost can still climb toward Lv250.
--- CROSS-GENERATOR SYNERGY LINKS (10) ---
Source | Target | Link Name | Bonus per source unit per Cross-Boost level
Research Desk -> Existence Compiler | Historic Validation | +0.01%
Server Cluster -> Singularity Reactor | Grid Management | +0.05%
Quantum Computer -> Server Cluster | Superposition Link | +0.08%
Neural Core -> Arkalon Interface | Synaptic Overdrive | +0.10%
Reality Engine -> Singularity Reactor | Metric Stability | +0.12%
Singularity Reactor -> Infinite Simulation | Entropic Inflow | +0.15%
Arkalon Interface -> Universal Constructor | Direct Pipeline | +0.18%
Infinite Simulation -> Existence Compiler | Simulated Runtimes | +0.20%
Universal Constructor -> Reality Engine | Atomic Printing | +0.25%
Existence Compiler -> Research Desk | Matter Coding | +0.30%
Singularity Reactor and Existence Compiler each receive two incoming links; all bonuses on a target are additive.
--- SYNERGY MATH ---
Link bonus = source units owned x link coefficient x source Cross-Boost level, then scaled by:
- Matter-Data Bridge relic: +5% per relic level to all synergy coefficients.
- M250 Sub-harmonic Resonance mutation: +10% when the source owns 250+ units.
- Maxed Set on the source: +25%.
A link only flows when the source has Cross-Boost Lv1 or higher and the target generator is actually owned. Example: 100 Existence Compilers at Cross-Boost Lv5 give Research Desks +150% output (2.5x).
--- BULK CONTROLS & AUTOMATION ---
- Each track has its own x1 / MAX toggle; MAX quotes and buys every affordable level up to that track's cap in one action.
- Upgrade All buys across every owned generator and all three tracks in repeated passes until nothing is affordable, showing the purchase count, total RP cost, next cheapest upgrade, and remaining RP to fully max the facility. It requires the CF Bulk Procurement upgrade.
- Auto-Module Buyer (CF upgrade, 50 CF) buys the single cheapest affordable module upgrade every second, skipping Cross-Boost tracks whose link target is not owned.
--- WORKSPACE CONTROLS ---
- Filters: All, Affordable (only generators with a upgrade you can pay for right now), and Unmaxed.
- Sorting: by generator tier or by lowest next upgrade cost.
- Synergy Links panel lists all ten links with live bonus percentages and inactive reasons.
- Fully maxed generators collapse into a single 2x MAXED row with a Details toggle to keep the list short in Endless Mode.
--- PERSISTENCE & CHALLENGES ---
- Installed module levels survive every prestige tier and are restored exactly after challenge runs.
- SC4 Isolation Chamber, EC1 Void Protocol, and EC4 The Final Observation disable modules for the duration of the run.
- AC5 Module Overload doubles the effective level of every installed module during the run while generator costs are multiplied by 10.
Q: Which track should I buy first?
A: Output Boost on your highest-yield generator is the strongest early purchase, since 1.25x compounding applies immediately. Cost Discount pays off on tiers you intend to push past hundreds of units.
Q: Why is Cross-Boost useless on my Absolute Void Compressor?
A: Tiers 11-20 have no outgoing link. Their Cross-Boost track only exists to complete the Maxed Set for the 2x chassis bonus.
Q: Do modules reset on prestige?
A: No. Module levels are permanent across Tier I, Tier II, and Tier III resets, which is why module investment compounds across every run.
Q: Is it worth maxing a cheap generator?
A: Yes. A Research Desk set costs very little relative to late-game income, and its Historic Validation link feeds Existence Compiler while Matter Coding feeds back into the Desks themselves.
`
