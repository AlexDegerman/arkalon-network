export const labsExcavation = `
SYSTEM DEFINITIONS: ARKALON LABS EXCAVATION (SUB-SPACE PROBES)
Excavation is the sub-space probe fleet that recovers Artifact Dust, Operation Points, and the excavation-exclusive Void Compass relic. The bay unlocks at 25 Server Clusters and 10 Quantum Computers, which is also the gate for assembling your first probe. Probes run autonomous timed expeditions across five sectors and never consume RP after construction.
--- FLEET CAPACITY ---
- 5 probes at base, 6 after your first Timeline Severance or 10^35 peak RP, 7 after your first Singular Synthesis or 10^85 peak RP, and 8 after Node O10 or 10^140 peak RP.
- Probe IDs are permanent and increment from the highest existing ID, so veteran ranks stay attached to the same drone.
--- PROBE ASSEMBLY COSTS (RP) ---
Probe 1: 25,000 | Probe 2: 250,000 | Probe 3: 5.00 Million | Probe 4: 100.00 Million | Probe 5: 2.50 Billion | Probe 6: 10^36 | Probe 7: 10^86 | Probe 8: 10^142.
--- SECTOR CATALOGUE (Sector | Unlock Gate | Base Success | Scan Time | Dust | PTS | Repair on Failure) ---
Safe Sectors | Always available | 100% | 5m | 8-16 | none | none
Unstable Rifts | Always available | 75% | 20m | 45-90 | 2-6 | 3m
Void Depths | Tier I prestige or 10.00 Million peak RP | 60% | 2h | 300-600 | 20-45 | 12m
Singularity Rift | Tier II prestige or 10^35 peak RP | 50% | 8h | 1,600-3,200 | 80-160 | 30m
Omega Horizon | Tier III prestige or 10^85 peak RP | 45% | 24h | 6,000-12,000 | 250-500 | 60m
Sector extras:
- Relic 9 drop chance: 5% Unstable, 15% Void, 20% Singularity, 30% Omega. Safe Sectors never drop relics.
- Research time cut on success: Void -5%, Singularity -10%, Omega -25% of remaining study time on every active slot. Multiple probes completing together cap at -75%.
- Omega Horizon has a 25% chance to ignite an immediate anomaly on a successful scan.
- Operation Point yields only flow once Anomalous Operations is unlocked.
--- SCAN SPEED & THE 60-SECOND FLOOR ---
- Tachyon Thrusters multiply scan duration by 0.65 (-35%).
- Each Sub-Space Dredger adds +5% scan speed, dividing duration by (1 + 0.05 x Dredgers).
- Scan timers floor at 60 seconds. Any raw duration below that floor converts into a yield multiplier of 60 / rawDuration, applied to Dust, Operation Points, and duplicate-relic Dust. A raw 30-second scan therefore pays 2x rewards instead of wasting the speed.
- Safe Sectors reach the floor fastest, which is why heavy Dredger investment turns short cycles into multiplied payouts.
--- MODULAR SUBSYSTEMS (one per probe, chosen before launch) ---
- Standard: baseline telemetry with no specialized hardware.
- Aegis Shielding: -50% repair time on failed scans (1.5m Unstable, 6m Void, 15m Singularity, 30m Omega).
- Tachyon Thrusters: -35% scan duration across all sectors.
- Deep-Core Siphon: +50% Artifact Dust yield and +5% flat relic drop chance.
The installed subsystem persists on the probe between expeditions and is preserved by auto-launch.
--- VETERAN RANKS (Rank | Title | Expeditions | Success Bonus | Dust Multiplier) ---
0 Rookie | 0 | +0% | 1.0x
1 Explorer | 1 | +5% | 1.1x
2 Pathfinder | 3 | +10% | 1.2x
3 Vanguard | 6 | +15% | 1.3x
4 Voidwalker | 10 | +20% | 1.4x
5 Apex Drone | 15 | +25% | 1.5x
Only successful expeditions count toward rank. Effective success chance is the sector base rate plus the rank bonus, hard-capped at 95%, so risk sectors always retain a failure chance.
--- YIELD MULTIPLIERS ---
Probe Dust = sector roll x veteran rank multiplier x Siphon (1.5 if installed) x Era bonus x Dyson Swarm bonus x Relic Master bonus x speed overflow x Stellar Cartograph (1.1 if owned).
- Era bonus: +50% per current run Era above Era 1 (Era 7 = 4x). Resets with your run on prestige.
- Dyson Swarm: +25% per Swarm level, permanent.
- Relic Master achievement (all 20 relics): +15%.
Probe Operation Points = sector roll x veteran rank multiplier x Harmonic Seals (+5% per Seal) x Epoch Anchor (1.15 if owned) x Stellar Cartograph (1.1 if owned). Era, Swarm, speed overflow, and the Entropic Crucible amplifier do not apply to probe Operation Points.
--- FAILURE, SALVAGE & REPAIR ---
A failed scan pays salvage Dust instead of the full yield: 0 in Safe Sectors and Unstable Rifts, 40 in Void Depths, 150 in Singularity Rift, and 600 in Omega Horizon, scaled by Era, Dyson Swarm, and speed overflow. The probe then enters its repair cycle and cannot launch until it completes. Aegis Shielding halves that downtime, which is the standard subsystem for Omega Horizon farming.
--- VOID COMPASS PITY & DUPLICATE SALVAGE ---
- Relic 9 (Void Compass) is excavation-exclusive and never drops from research or anomalies.
- Deterministic pity guarantees it by your 8th completed non-safe scan; the counter is displayed in both the Excavation bay and the relic vault.
- Once owned, further Relic 9 rolls convert into bonus Dust: 75 (Unstable), 200 (Void), 500 (Singularity), 1,200 (Omega), scaled by speed overflow.
--- BULK CONTROLS & AUTOMATION ---
- Batch Deploy launches every idle probe to one selected sector with one selected subsystem, and asks for confirmation before committing the fleet to Void, Singularity, or Omega.
- Recall Probe aborts an active scan and returns the drone to idle, forfeiting all rewards from that expedition.
- Auto-Launch Probe (Safe) unlocks at SC12 Tier 3 and relaunches idle probes every second to your chosen Auto-Launch Target sector, falling back to Safe Sectors if the target is locked and preserving each probe's subsystem.
- The bay header shows active versus idle counts, and the sector starmap shows live probe counts per sector.
--- PERSISTENCE, CHALLENGES & OFFLINE ---
- Probe fleet, subsystems, veteran ranks, and expedition counts survive Tier I, Tier II, and Tier III prestiges.
- Challenge runs start with zero probes; your pre-challenge fleet restores exactly on completion or abandonment.
- EC4 (The Final Observation) disables Excavation entirely, and because it also disables Relics, Synthesizers go offline with it.
- Offline simulation steps each probe through scan completion, repair, and relaunch cycles, crediting Dust and Operation Points at your offline efficiency and applying research cuts and anomaly ignitions along the way.
Q: Which sector should I farm?
A: Safe Sectors for steady 5-minute Dust while you are actively playing, Unstable Rifts for 20-minute cycles with relic rolls, and Omega Horizon for the largest single payout on a daily check-in. Match the scan length to how often you actually open the facility.
Q: Which subsystem is best?
A: Deep-Core Siphon for Dust and relic farming, Tachyon Thrusters for short cycles that overflow into yield multipliers, and Aegis Shielding for Omega Horizon where a failed scan otherwise costs a full hour of downtime.
Q: Do probes cost RP to run?
A: No. RP is only spent on assembly. Every expedition is free, and failures cost time rather than resources.
Q: Why did my probe yield drop after prestige?
A: The Era multiplier is tied to current-run lifetime RP and resets with it. Dyson Swarm levels, veteran ranks, and the Relic Master bonus are permanent and rebuild your yield as the new run climbs Eras.
Q: How do I guarantee the Void Compass?
A: Run eight completed risk-sector scans. Pity counts every non-safe expedition, so Unstable Rifts at 20 minutes each is the fastest guaranteed route.
`
