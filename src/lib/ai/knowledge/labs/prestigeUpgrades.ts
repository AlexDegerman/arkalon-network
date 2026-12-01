export const labsPrestigeUpgrades = `
SYSTEM DEFINITIONS: ARKALON LABS PRESTIGE UPGRADE SHOPS
The three prestige tiers each fund a permanent upgrade shop: 15 Arkalon Resonance (AR) upgrades, 11 Chronal Fracture (CF) upgrades, and 6 Omni-Spar (OS) upgrades, for 32 total. Every purchase is permanent within its tier's retention rules and immediately recalculates facility output.
--- COST FORMULA ---
- One-time upgrades (max level 1) cost their flat base price.
- Multi-level upgrades without an exponential factor scale linearly: baseCost x (currentLevel + 1). Level 1 of a 10 AR upgrade costs 10 AR, level 2 costs 20 AR, level 10 costs 100 AR.
- Four AR upgrades scale exponentially: floor(baseCost x scalingFactor^currentLevel), hard-capped at 2,000,000,000 per purchase.
- AR, CF, and OS balances all hard-cap at 2,000,000,000.
- Spending AR never weakens the passive Arkalon Resonance multiplier: counted AR includes both unspent and already-spent AR, subject to the Harmonic Resonance Cap.
--- ARKALON RESONANCE SHOP (15 UPGRADES) ---
Name | Base Cost & Scaling | Max Level | Effect
Generator Priming | 2 AR (x1.6 per level) | 30 | 1.35x compounding output to all generators per level. Level 30 costs about 1.66 Million AR.
Neural Pipeline | 6 AR (linear) | 5 | Anomaly spawn window multiplied by 0.95 per level (about 23% shorter at Lv5).
Chronal Anchor | 10 AR | 1 | Begin each run with 35 RP plus one second of your best recorded RP/sec as flat RP.
Research Accelerant | 10 AR (linear) | 10 | -3% research study time per level, multiplicative (-26.3% total at Lv10).
Dimensional Blueprinting | 15 AR | 1 | Start every Tier I run with 5 free units of generators 1-3.
Anomaly Extender | 15 AR (linear) | 5 | +3 seconds to all anomaly durations per level (+15s at Lv5).
Relic Resonance | 20 AR (linear) | 10 | +5% to all equipped relic effects per level (+50% at Lv10).
Milestone Sharpener | 25 AR (linear) | 5 | Quantity milestones trigger 1 unit earlier per level, down to a floor of 10 units.
Auto-Buy (Basic) | 75 AR | 1 | Unlocks the Auto-Buy (Basic) toggle: buys the cheapest affordable generator every 5 seconds.
Auto-Research Queue | 100 AR | 1 | Unlocks the Study Queue, its sort presets, and auto-starting the next queued node.
Super-Symmetry | 150 AR | 1 | An extra +10% global RP per counted AR, on top of the base +10%, following the Harmonic Resonance Cap.
Challenge Accelerant | 250 AR | 1 | All challenge RP targets reduced by 25%.
Quantum Overdrive | 500 AR (x2.0 per level) | 20 | 2x global RP output per level, compounding to 1,048,576x at Lv20. Level 20 costs 262.14 Million AR.
Harmonic Resonance Cap | 1,500 AR (x3.0 per level) | 10 | Raises the counted AR cap by +500 per level, from 500 up to 5,500.
Resonance Compression | 25,000 AR (x5.0 per level) | 5 | +0.02 to the global production exponent per level (+0.10 at Lv5).
--- CHRONAL FRACTURE SHOP (11 UPGRADES) ---
The CF shop opens after your first Timeline Severance.
Name | Base Cost | Max Level | Effect
Temporal Compression | 10 CF | 1 | All research study times -25% permanently.
Resonance Amplification | 15 CF | 1 | Future AR gains multiplied by 1.5 x your current CF balance (minimum 1.5x).
Auto-Buy Synthesizers | 20 CF | 1 | Buys the cheapest affordable unlocked Synthesizer every 5 seconds.
Generator Transcendence | 20 CF (linear) | 5 | +5% base output to generators Tier 6 and above per level (+25% at Lv5).
Quantum Memory | 25 CF | 1 | All research study times -20% and all research RP costs -10% permanently.
Relic Preservation | 30 CF | 1 | +25% effectiveness to every equipped relic.
Bulk Procurement | 30 CF | 1 | Unlocks MAX ALL (hotkey M) for equipment and the Upgrade All button in Generator Modules.
Auto-Upgrade Relics | 35 CF | 1 | Automatically upgrades unlocked relics with Artifact Dust up to your configured target level.
Megaproject Efficiency | 35 CF (linear) | 3 | Megaproject construction costs -10% per level (-30% at Lv3).
Deep Research Slots | 40 CF | 1 | Unlocks the 3rd parallel research slot, which must study a different branch from the other two.
Auto-Module Buyer | 50 CF | 1 | Buys the single cheapest affordable module upgrade every second.
--- OMNI-SPAR SHOP (6 UPGRADES) ---
The OS shop opens after your first Singular Synthesis. Every OS upgrade survives all future prestiges.
Name | Base Cost | Max Level | Effect
Dimensional Transcendence | 5 OS | 1 | Cost growth factors -0.05 on every generator, down to the 1.01 floor.
The Automated Lab | 8 OS | 1 | Unlocks Smart Auto-Prestige for Tier I with Fixed AR, Multiplier, and PPS Stall trigger modes.
Exponential Catalyst | 10 OS | 1 | Adds +0.15 + 0.08 x log10(1 + total OS earned) to the production exponent, capped at +0.75.
Auto-Dyson Swarm | 12 OS | 1 | Automatically starts Arkalon Dyson Swarm construction whenever the megaproject bay is idle.
Automated Timeline Severance | 20 OS | 1 | Auto-executes Tier II prestiges at your target CF yield. Requires The Automated Lab.
Automated Singular Synthesis | 30 OS | 1 | Auto-executes Tier III prestiges at your target OS yield. Requires Automated Timeline Severance.
--- RETENTION ACROSS PRESTIGE ---
- Tier I keeps every AR, CF, and OS upgrade.
- Tier II zeroes your AR balance but keeps all AR and CF upgrades, banking your counted AR as the permanent Resonance Memory floor first.
- Tier III zeroes your CF balance and wipes economic AR and CF upgrades, but preserves six quality-of-life purchases: Auto-Buy (Basic), Auto-Research Queue, Bulk Procurement, Auto-Module Buyer, Auto-Buy Synthesizers, and Auto-Upgrade Relics.
- Deep Research Slots is an economic CF upgrade, so Tier III removes the 3rd research slot. Any study running in it returns to the front of the queue with its remaining time prepaid.
- All Omni-Spar upgrades are permanent and never reset.
--- CHALLENGE INTERACTIONS ---
- AC2 Closed System and EC1 Void Protocol disable prestige upgrades for the run: shop buttons read Suspended, the passive AR bonus is disabled, and upgrade-driven reductions do not apply.
- Challenge Accelerant is also inert inside any challenge that disables prestige upgrades.
- Each completed AC2 tier permanently adds +20% to AR upgrade effectiveness, boosting Generator Priming, Super-Symmetry, Anomaly Extender duration, and relic effect scaling.
- Challenge runs otherwise carry your full upgrade loadout, which is why deep AR investment makes high-tier challenge targets reachable.
--- RELIC & AUTOMATION HOOKS ---
- Spending 50 total AR awards Relic 7 (Sierpinski Gasket Node). Spending 10 total OS awards Relic 18 (Galactic Hub).
- Six shop purchases unlock automation toggles directly: Auto-Buy (Basic), Auto-Research Queue, Auto-Module Buyer, Auto-Buy Synthesizers, Auto-Upgrade Relics, and Auto-Dyson Swarm.
- The three OS automation upgrades chain in order: The Automated Lab, then Automated Timeline Severance, then Automated Singular Synthesis.
- Node E5 (+0.5% global RP per counted AR) and Super-Symmetry both scale with the Harmonic Resonance Cap, so raising the cap multiplies the value of every AR spent.
Q: What should I buy with my first 5 AR?
A: Two levels of Generator Priming (2 AR then 3 AR) gives 1.82x output immediately, and because spent AR still counts toward the passive bonus you lose nothing by spending it.
Q: Which AR upgrade matters most long term?
A: Harmonic Resonance Cap. Raising the counted AR ceiling from 500 to 5,500 multiplies the base +10% per AR bonus, Super-Symmetry, and Node E5 all at once.
Q: Is Quantum Overdrive worth 262 Million AR for the last level?
A: Each level doubles total output, so the value per level stays constant while the cost doubles too. Buy it when the AR cost is a small fraction of your projected gain per run.
Q: Why did my 3rd research slot disappear?
A: Tier III wipes economic CF upgrades including Deep Research Slots. Rebuy it for 40 CF after your next Timeline Severance; the interrupted study is waiting in your queue at no RP cost.
Q: Do I lose my upgrades when I prestige?
A: Tier I and Tier II keep everything. Only Tier III clears economic AR and CF upgrades, and it deliberately preserves the six automation and bulk-purchase unlocks.
`
