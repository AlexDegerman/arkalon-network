export const labsAutomation = `
SYSTEM DEFINITIONS: ARKALON LABS AUTOMATION SUITE
Automation is a set of 12 independent toggles managed in the Automation panel inside the Prestige workspace (Tier I tab). The panel appears after your first Reality Recalibration; each system stays locked until its specific prestige upgrade or challenge reward is earned. Every toggle runs on its own interval inside the 100ms simulation tick.
--- THE 12 SYSTEMS (Name | Interval | Unlock | Behavior) ---
Auto-Buy (Basic) | 5s | AR Auto-Buy (Basic), 75 AR | Buys 1 unit of the cheapest affordable generator, respecting active challenge tier, type, and quantity limits.
Auto-Buy (Optimal) | 2s | SC6 Asset Cap Tier 3 | Buys the generator with the highest marginal RP/sec per RP spent, limited by your RP reserve percentage.
Auto-Buy Synthesizers | 5s | CF Auto-Buy Synthesizers, 20 CF | Buys 1 unit of the cheapest affordable unlocked Synthesizer.
Auto-Research Queue | 1s | AR Auto-Research Queue, 100 AR | Starts the next queued node when a slot frees up, the branch is different from other active slots, and the RP cost is affordable.
Auto-Module Buyer | 1s | CF Auto-Module Buyer, 50 CF | Buys the single cheapest affordable module upgrade below its cap, skipping Cross-Boost tracks whose synergy target is not owned.
Auto-Equip Relic | 1s | Any AC6 Relic Dependency tier | Sockets the highest-level unequipped relic into an empty slot.
Auto-Upgrade Relics | 1s | CF Auto-Upgrade Relics, 35 CF | Upgrades the cheapest unlocked relic below your target level while preserving your Dust reserve.
Auto-Launch Probe (Safe) | 1s | SC12 Total Isolation Tier 3 | Launches every idle probe to your selected sector, preserving each probe's installed subsystem.
Auto-Dyson Swarm | 1s | OS Auto-Dyson Swarm, 12 OS | Starts Arkalon Dyson Swarm construction whenever the megaproject bay is idle.
Auto-Prestige Tier I | 1s | OS The Automated Lab, 8 OS | Executes Tier I resets according to your Smart Auto-Prestige calibration.
Auto-Prestige Tier II | 1s | OS Automated Timeline Severance, 20 OS | Executes Timeline Severance once the projected CF gain reaches your target (default 10 CF).
Auto-Prestige Tier III | 1s | OS Automated Singular Synthesis, 30 OS | Executes Singular Synthesis once the projected OS gain reaches your target (default 10 OS).
--- SMART AUTO-PRESTIGE CALIBRATION ---
Three selectable Tier I trigger modes, configured in the Automation panel:
- Fixed AR: fires when the projected AR gain reaches your target (1 to 10,000,000, default 1,000).
- Multiplier (default): fires when the projected gain reaches your ratio multiplied by a baseline of max(current AR, 25% of Resonance Memory). Ratio range 1-100 in 0.5 steps, default 2x, with a floor of 25 AR and a ceiling of 1.5 Billion AR.
- PPS Stall: fires after 45 seconds of run time when RP/sec growth stalls at 1% or less across a rolling 15-second window.
Tier II and Tier III use simple target-yield inputs (1 to 1,000,000, default 10 each). When several tiers qualify simultaneously the highest tier executes first: III, then II, then I.
--- SAFETY GUARDS ---
- Minimum run length: no auto-prestige fires before 15 seconds of run time, preventing instant reset loops with Chronal Anchor.
- Cancelable countdown: every trigger opens a 3-second countdown banner with a Cancel & Pause button that switches the responsible automation toggle off.
- Anomaly grace: while an anomaly has more than 10 seconds remaining, the countdown is held so a reset never destroys an active buff.
- One-time megaprojects: an active Chronos Array, Matrix Mirror, or Omega Sphere with allocation or absorbed RP always pauses auto-prestige.
- Dyson Swarm hold: HOLD always pauses auto-prestige while the Swarm is building; SMART (default) only holds when the Swarm can finish within 5 minutes at the current allocation.
- Hold Tier II: with Tier III automation armed, the HOLD T2 toggle (default on) suppresses Tier II resets so the run climbs straight to Singular Synthesis.
--- RESERVES & CAPS ---
Shown once Auto-Buy (Optimal) or Auto-Upgrade Relics is unlocked:
- Optimal RP Reserve: 0-90% in 5% steps, default 25%. Auto-Buy Optimal only spends the remainder, keeping a liquid buffer for manual purchases.
- Relic Auto-Upgrade Cap: level 1-100, default 20. Relics are never auto-upgraded past this level or past their own max level.
- Relic Dust Reserve: default 25 Dust (up to 1,000,000). Auto-upgrades only spend Dust above this floor, leaving fuel for the Particle Collider.
--- AUTO-LAUNCH TARGETING ---
Once SC12 Tier 3 is complete, the Excavation bay shows an Auto-Launch Target selector listing every unlocked sector. The chosen sector persists, falls back to Safe Sectors if the target is locked, and each probe keeps its own subsystem (Aegis Shielding, Tachyon Thrusters, or Deep-Core Siphon) on every automatic launch.
--- PERSISTENCE & CHALLENGES ---
- All 12 toggles and every calibration value survive Tier I, Tier II, and Tier III prestiges and are stored in your save.
- Tier III wipes economic upgrades but preserves the six quality-of-life unlocks, so Auto-Buy (Basic), Auto-Research Queue, Auto-Module Buyer, Auto-Buy Synthesizers, and Auto-Upgrade Relics keep working after a Singular Synthesis.
- Challenge-earned automations (Auto-Buy Optimal, Auto-Equip Relic, Auto-Launch Probe) never depend on prestige upgrades and stay available in every run.
- AC2 Closed System and EC1 Void Protocol suspend all shop-driven automations for the duration of the run.
- Auto-prestige is blocked inside every challenge. EC3 Recursive Collapse instead force-resets the run every 5 minutes regardless of your automation settings.
--- OFFLINE BEHAVIOR ---
Purchases, relic upgrades, relic equipping, and module buying do not execute during offline simulation. Two systems are simulated offline: the research queue auto-advances through completed and newly affordable nodes, and idle probes relaunch to your selected sector when Auto-Launch Probe is unlocked.
Q: Why is my Automation panel empty?
A: The panel needs your first Reality Recalibration plus at least one unlock. Auto-Buy (Basic) at 75 AR is the cheapest entry point, and challenge rewards such as SC6 Tier 3 add systems without spending currency.
Q: Which auto-prestige mode should I use?
A: Multiplier is the safest default because it scales with your existing AR and Resonance Memory. Fixed AR suits targeted farming runs, and PPS Stall suits long idle sessions where growth has flattened.
Q: Will auto-prestige destroy my megaproject progress?
A: No. Active one-time megaprojects always pause it, and Dyson Swarm is protected by the HOLD or SMART setting. The 3-second countdown also lets you cancel any pending reset.
Q: Does automation keep running when I close the tab?
A: Only the research queue and probe relaunches are simulated offline. Auto-buy, auto-upgrade, and auto-prestige resume when you return, after offline progress is credited.
`
