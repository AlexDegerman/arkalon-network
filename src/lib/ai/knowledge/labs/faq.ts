export const labsFaq = `
SYSTEM DEFINITIONS: ARKALON LABS FREQUENTLY ASKED QUESTIONS
--- GENERAL & PLATFORM ---
Q: Is Arkalon Labs free to play?
A: Yes. Completely free with no ads, purchases, subscriptions, or microtransactions. All Research Points, prestige currencies, and rewards are strictly virtual with zero monetary value and cannot be cashed out, traded, or withdrawn.
Q: Do I need to create an account?
A: No email, password, or registration is required. Your Arkalon Core identity is provisioned automatically on first visit: a permanent UUID, a procedural nickname, and a recovery code. The same identity is shared with Arkalon Network, RPS League, and Arkalon Daily.
Q: Can I play on my phone?
A: Yes. The interface is fully responsive with a dedicated mobile layout and bottom tab navigation, and the game is an installable PWA. Use your browser's Add to Home Screen option to install it as a standalone app.
Q: How is Labs different from RPS League?
A: Labs is a passive idle simulation driven by equipment production, research, and prestige planning. RPS League is an active prediction arena. Both share Arkalon Core identity but have fully separate economies, and points never transfer between applications.
Q: Is there PvP, trading, or multiplayer?
A: No. Arkalon Labs is a single-player experience. There is no trading, gifting, or transferring of points, relics, or progress between players.
--- ACCOUNT & IDENTITY ---
Q: How do I change my nickname?
A: Open Settings, then Arkalon Core Identity, and click REROLL. The nickname is procedural and shared across all Arkalon apps. Rerolls are free and instant.
Q: How do I move my progress to another device?
A: Two options: restore via your Arkalon Core recovery code using Settings then Restore Account, which opens the Network Hub restore page, or export a save string from Settings then Save & Backup and import it on the other device.
Q: What happens if I clear my browser data?
A: Your local save is permanently deleted. If cloud sync was active, the next visit restores from the cloud backup. Your identity, nickname, and recovery code are managed separately by Arkalon Network and survive. Always export a backup before clearing browser data.
--- SAVING, BACKUP & RESTORE ---
Q: How often does the game save?
A: Automatically to your browser every 5 seconds. Cloud sync runs every 60 seconds with a 30-second rate limit per player. You can also trigger manual local saves and cloud syncs from Settings.
Q: How do I export or import my save?
A: Settings then Save & Backup. Export Save copies a base64 string to your clipboard. Import Save accepts a pasted string. Download saves a timestamped text file, and Upload File restores from one. Imports fully replace current progress.
Q: How do I completely reset my progress?
A: Settings then Save & Backup then Hard Reset Facility. This requires three confirmation steps, including typing the word RESET. It deletes both local and cloud save data permanently and cannot be undone. Your Arkalon Core identity is preserved.
Q: What if the cloud database is offline?
A: The game continues to function normally from local storage. The sync button shows Cloud Offline and cloud saves resume once connectivity returns.
--- OFFLINE PROGRESS ---
Q: Do I keep earning while away?
A: Yes. When you return after more than 60 seconds away, offline simulation credits accumulated Research Points, Artifact Dust, Operation Points, completed research, probe expeditions, and megaproject progress, then shows a reintegration summary.
Q: How long is the offline window?
A: 8 hours by default, extended to 12 hours by the Chronos Loom operation artifact and to 24 hours by Research Node R9. Time away beyond the window is not credited.
Q: Is offline progress as fast as active play?
A: No. Offline runs at a 50% base efficiency, raised by Energy research E1 and E2, SC9 challenge tiers, the Entropic Anchor relic, and Omega Sphere Phase 3, up to a 100% cap.
Q: Does offline progress trigger achievements and relic drops?
A: Yes. Research completions, probe expeditions, and megaproject completions resolved during offline simulation trigger their associated achievements, relic unlocks, and unlock notifications on return.
--- GETTING STARTED ---
Q: What should I do first?
A: Buy Research Desks at 15 RP each. They produce 1 RP per second and every 10 units doubles their output early on. At 10 Research Desks the Research Matrix unlocks, and at 10 Server Clusters Generator Modules unlock.
Q: Why is my production slow early on?
A: Early growth is intentionally gradual. Focus on Research Desks and Server Clusters, complete cheap research nodes such as C1, C2, R1, R2, and O1, and reach your first prestige at 1 Billion lifetime RP for a permanent Arkalon Resonance multiplier.
Q: What does Yield% mean on generator cards?
A: Each generator's live share of total base production before global multipliers. It helps identify which tiers are currently pulling the most weight in your facility.
Q: What are milestones?
A: Every 25 units of a generator, or every 10 up to 50 for Research Desks, multiplies that generator's output. Milestones are cumulative and can trigger earlier via the Milestone Sharpener upgrade, the Superrecursive Core relic, and SC8 challenge tiers.
--- PRESTIGE ---
Q: What are lifetime Research Points and how do I earn them?
A: Lifetime Research Points are the cumulative total of every RP your facility has ever generated across all time. They never decrease, never reset on any prestige tier, and include RP spent on generators, modules, research, and megaprojects. You earn them the same way you earn regular RP (through your 20 generator tiers), but while your current RP balance resets on prestige and is spent upgrading the laboratory, your lifetime RP keeps climbing permanently. Lifetime RP is the gate for all three prestige tiers (10^9 for Tier I, 10^35 for Tier II, 10^85 for Tier III), all seven Progression Eras, megaproject unlocks, and many achievements.
Q: How do I get AR (Arkalon Resonance)?
A: AR is granted only by performing a Tier I Reality Recalibration prestige at 10^9 lifetime RP; there is no passive or alternative AR source. Artifact Dust is separate and comes from Synthesizers and excavation probes, not from prestige or generator loops.
Q: When should I prestige for the first time?
A: At 1 Billion lifetime RP you earn roughly 5 Arkalon Resonance and unlock Anomalous Operations and Challenges. The first reset is low-cost because research, modules, and Synthesizers all survive it.
Q: What resets and what is kept on prestige?
A: Tier I resets RP, generator quantities, and active megaproject construction while keeping research, modules, Synthesizers, relics, AR upgrades, and achievements. Tier II additionally resets your AR balance, Synthesizers, and infinite research while banking a Resonance Memory floor. Tier III additionally resets your CF balance and economic AR and CF upgrades while keeping six quality-of-life automation unlocks.
Q: Why is my AR multiplier still high after Tier II zeroed my AR?
A: Resonance Memory. Before Tier II or Tier III resets your counted AR, it is banked as a permanent floor for the passive Arkalon Resonance multiplier, still subject to the Harmonic Resonance Cap.
Q: Do spent AR upgrades weaken my multiplier?
A: No. Counted AR includes both unspent and already-spent AR, so buying upgrades never reduces the passive bonus.
--- CHALLENGES ---
Q: Do challenges wipe my progress?
A: No. Challenges are isolated side runs using lossless snapshots. Your main run is paused and restored exactly when you complete or abandon the challenge.
Q: What carries into challenges?
A: Permanent module levels, prestige upgrades, unlocked relics, achievements, past challenge rewards, and completed megaprojects, except where the specific challenge disables that system. Prestige starter bonuses and retained research are suppressed inside challenge runs.
Q: What is the Mutator Sandbox?
A: Unlocked by completing EC4, it lets you compose custom restriction sets from Manual Labor, Blind Research, Relic Vacuum, Chronal Freeze, and Stable Reality with a custom RP goal from 10^20 to 10^155. Sandbox runs record completions and best RP but grant no permanent facility rewards.
--- RELICS, DUST & EXCAVATION ---
Q: Do relics reset on prestige?
A: No. Unlocked relics, levels, presets, and Artifact Dust persist through all three prestige tiers. Tier II and Tier III empty your sockets but keep the collection, so use Loadout Presets to re-equip in one click.
Q: How do I farm Artifact Dust?
A: Buy Dust Condensers (10,000 RP each, +1 Dust/min) in the Synthesizers tab, the second tab beside Generators in the Facility Equipment panel. The tab appears once Relics & Artifacts unlocks, which requires resolving your first anomaly or completing Node O1. Dust income scales with run Era, Dyson Swarm levels, and the Relic Master achievement; Sub-Space Dredgers and Excavation probe scans add more. Dust upgrades relics and powers the Particle Collider.
Q: How do I get the Void Compass relic?
A: It is excavation-exclusive, dropping from Unstable Rifts, Void Depths, Singularity Rift, and Omega Horizon scans, with deterministic pity guaranteeing it by your 8th completed risk-sector scan. Duplicate rolls convert to bonus Dust.
Q: Which probes should I run?
A: Match scan duration to how often you check in: Safe Sectors for frequent play, Unstable Rifts for relic rolls, Omega Horizon for the largest daily payout. Pair with Aegis Shielding for Omega, Deep-Core Siphon for Dust, and Tachyon Thrusters for speed.
--- ENDGAME ---
Q: What is the victory condition?
A: Omega Convergence fires at 10^162 lifetime Research Points with Node O10 complete. It opens Endless Mode.
Q: What is there to do after victory?
A: Endless Mode scales toward the 10^1000 hard ceiling via Arkalon Dyson Swarm levels, each adding +10% compounding global RP and an asymptotic exponent bonus, plus remaining challenge tiers and custom sandbox builds.
Q: Is there a production cap?
A: The hard ceiling is 10^1000 RP. Above 10^308 RP per second, an endless softcap applies where post-308 logarithmic output scales at (log10 - 308)^0.88. BigInt math keeps all values exact with zero precision loss.
--- INTERFACE & CONTROLS ---
Q: What keyboard shortcuts are available?
A: 1-9 and 0 buy generators 1-10, Shift+1-0 buy generators 11-20, B cycles the bulk amount, M runs MAX ALL, R opens Research, P opens Prestige, comma opens Settings, question mark opens the Keybinds modal, and Escape closes any modal. Hotkeys are suppressed while typing in inputs.
Q: How do I change number formatting?
A: Settings then Number Format toggles between Suffix notation such as 1.50M and 3.40T and Scientific notation such as 1.50e6 and 3.40e12. This affects display only, and the underlying BigInt values are identical.
Q: How do I unlock more interface themes?
A: Electric Cyan is the default. Matrix Green unlocks at first Tier I prestige, Vaporwave at 10 anomalies resolved, Solar Amber at first Tier II prestige, and Absolute Void at first Tier III prestige. Themes are purely cosmetic.
Q: Do automation systems run offline?
A: Only the research queue auto-advance and probe auto-relaunch are simulated offline. Auto-buy, auto-upgrade, and auto-prestige execute only while the game is open.
--- TROUBLESHOOTING ---
Q: Why does a second tab block the game?
A: Arkalon Labs enforces a single active tab via a BroadcastChannel heartbeat to prevent save conflicts and double-counted production. Closing the primary tab promotes the duplicate automatically after an 8-second timeout.
Q: Why is the game asking me to reload?
A: Live build detection polls the server build ID every 60 seconds and on tab focus. When a newer build is detected, a mandatory modal counts down 10 seconds, saves your progress, and reloads. This prevents server action desync across deployments and cannot be dismissed.
Q: The game feels slow on my device. What can I disable?
A: In Settings, disable the Neon Bloom filter and CRT Scanlines layer, and enable Reduced Motion to suppress animations. These changes help most on low-end hardware.
Q: Where do I report bugs or send feedback?
A: Use the Arkalon Network Feedback portal at network.rpsleague.fi/feedback. You can target Arkalon Labs specifically, attach screenshots, and optionally provide an email for follow-up.
Q: Can Arkalon AI predict my next anomaly?
A: No. Arkalon analyzes documented mechanics and telemetry but cannot forecast random events. Node O3, Predictive Synchronization, is the in-game feature that shows a live countdown to the next anomaly.
`
