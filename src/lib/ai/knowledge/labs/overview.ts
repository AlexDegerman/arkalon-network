export const labsOverview = `
SYSTEM DEFINITIONS: ARKALON LABS OVERVIEW
Arkalon Labs (Arkalon Laboratories, https://labs.rpsleague.fi) is a sci-fi research facility idle incremental game in the Arkalon ecosystem. The player is the facility Director, growing Research Points through automated equipment, research, relics, and three nested prestige layers.
--- CORE LOOP ---
- Primary currency: Research Points (RP). New facilities start with 35 RP.
- No clicking mechanic: all RP comes from passive equipment production running on a 100ms simulation tick.
- 20 equipment tiers from Research Desk to Absolute Void Compressor, grouped into four classes: Computation, Energy, Reality, and Arkalon.
- Exact BigInt mathematics with zero precision loss up to a hard ceiling of 10^1000. Named number tiers run from Thousand to Trequinquagintillion (10^162); scientific notation is available in Settings.
- Offline progress is simulated for up to 24 hours (8h base, 12h with the Chronos Loom artifact, 24h with Research Node R9) at 50% base efficiency, raised by Energy research, SC9 challenge tiers, and the Entropic Anchor relic.
--- SYSTEM MAP ---
- Research Matrix: 44 nodes (40 standard across the Computation, Energy, Reality, and Arkalon branches plus 4 Infinite nodes). Unlocks at 10 Research Desks.
- Generator Modules: per-generator Output Boost, Cost Discount, and Cross-Boost tracks with 10 cross-generator synergy links.
- Prestige: Tier I Reality Recalibration (AR), Tier II Timeline Severance (CF), Tier III Singular Synthesis (OS), with 31 permanent shop upgrades and 11 automation systems. AR is granted only by Tier I prestiges; no passive AR source exists.
- Relics: 20 collectible relics across five rarities with class resonance and loadout presets.
- Excavation: up to 8 sub-space probes scanning five sectors for Artifact Dust and relics.
- Anomalies: temporary facility-wide boost events, plus the Particle Collider for on-demand ignition using Artifact Dust.
- Synthesizers: 4 secondary buildings generating Artifact Dust and Operation Points.
- Megaprojects: Chronos Array, Arkalon Matrix Mirror, Omega Singularity Sphere, and the repeatable Arkalon Dyson Swarm.
- Anomalous Operations: rotating 3-day (72-hour) cosmic epochs with permanent artifacts and cosmic sinks.
- Challenges: 24 restricted-run challenges plus a custom Mutator Sandbox.
- Achievements: 33 milestones, each granting +1% permanent global RP output.
--- PROGRESSION & VICTORY ---
- 7 Progression Eras pace the journey; 11 facility systems unlock progressively through gameplay milestones rather than being available from the start.
- Omega Convergence victory fires at 10^162 lifetime RP with Node O10 complete. Endless Mode continues afterward toward 10^1000 through Dyson Swarm levels and remaining challenge tiers.
--- PLATFORM ---
- Free to play with no ads, purchases, or subscriptions. All points are strictly virtual with zero monetary value.
- Identity is shared Arkalon Core SSO: the same UUID, nickname, and recovery code as the rest of the network, managed on the Network Settings page.
- The header Friends button opens Arkalon Friends, the ecosystem-wide friend list with presence and private chat; game hotkeys pause while the drawer is open.
- Progress autosaves locally every 5 seconds and syncs to the cloud every 60 seconds; manual export/import save strings are available in Settings.
- Installable PWA; a single-tab guard prevents duplicate sessions from desynchronizing saves.
Q: How is Labs different from RPS League?
A: Labs is a passive idle simulation driven by equipment production and prestige planning, while RPS League is an active prediction arena. Both share Arkalon Core identity but have fully separate economies.
Q: Do I need to keep the tab open to progress?
A: No. Offline simulation credits up to your offline window (8h, 12h, or 24h) when you return, stepping through research completions, anomalies, probe scans, and megaproject progress.
`