import type { ArkalonApp } from '@/types/registry'

export const REGISTRY: ArkalonApp[] = [
  {
    slug: 'rps',
    previewOrientation: 'portrait',
    name: 'RPS League',
    logoUrl: '/app/rps.png',
    shortDescription:
      'A new Rock Paper Scissors match every 5 seconds. Call the winner, chase streaks, and raid world bosses with everyone online.',
    extendedDescription:
      'Call the winner of a live match every 5 seconds and ride bonus multipliers and win streaks all the way into the vigintillions. Every few minutes the whole server teams up against a World Boss, while Global Events, Festivals and Flash Events keep the arena changing. Collect relics, unlock bonus mini-games, and Ascend into a fresh lap whenever you choose. All points are purely for fun.',
    previewMediaUrl: '/rps-short.mp4',
    fullVideoUrl: '/rps-long.mp4',
    screenshotUrl: '/rps-poster.jpg',
    status: 'online',
    categories: ['prediction', 'competitive', 'arcade', 'events'],
    route: 'https://rpsleague.fi',
    ctaLabel: 'PLAY HERE',
    public: true,
    badge: { type: null, id: 'rps-v4.4' }
  },
  {
    slug: 'daily',
    previewOrientation: 'portrait',
    name: 'Arkalon Daily',
    logoUrl: '/app/daily.svg',
    shortDescription:
      'Five quick puzzles a day, the same for everyone. One shot each, then see how you rank.',
    extendedDescription:
      'Every day at midnight UTC, five new challenges drop: Recall tests your memory, Surge your reflexes, Cipher your pattern spotting, Strike your timing, and Depths your deduction. Everyone gets the exact same puzzles and one attempt each, so the leaderboard is a fair fight. Warm up with a free practice run, build a streak, and share your results. Play one or all five, nothing is mandatory.',
    previewMediaUrl: '/daily-short.mp4',
    fullVideoUrl: '/daily-long.mp4',
    screenshotUrl: '/daily-poster.jpg',
    status: 'online',
    categories: ['puzzle', 'logic', 'daily-challenge'],
    route: 'https://daily.rpsleague.fi',
    ctaLabel: 'PLAY HERE',
    public: true,
    badge: { type: null, id: 'daily-v1.0' }
  },
  {
    slug: 'labs',
    name: 'Arkalon Labs',
    logoUrl: '/app/labs.svg',
    shortDescription:
      'Sci-fi incremental management game with nested prestige, research, challenges, and 10^1000 scaling.',
    extendedDescription:
      'Build and run a sci-fi research facility. Climb through 20 tiers of equipment, unlock 44 research nodes, collect relics, and send probes to dig for rare finds. Prestige three times over and take on 24 challenges as your numbers grow beyond imagination.',
    previewMediaUrl: '/labs-short.mp4',
    fullVideoUrl: '/labs-long.mp4',
    screenshotUrl: '/labs-poster.jpg',
    status: 'online',
    categories: ['incremental', 'idle', 'simulation', 'strategy'],
    route: 'https://labs.rpsleague.fi',
    ctaLabel: 'PLAY HERE',
    public: true,
    badge: { type: 'new', id: 'labs-v1.0' }
  },
  {
    slug: 'nexus',
    name: 'Arkalon Nexus',
    logoUrl: '/app/nexus.svg',
    previewMediaUrl: '/nexus-showcase.mp4',
    screenshotUrl: '/nexus-poster.jpg',
    shortDescription:
      'Live ecosystem stats: players, hours played and milestones across Arkalon apps.',
    extendedDescription:
      'A public, anonymous stats dashboard for the whole Arkalon ecosystem. See unique players, collective hours played, per-app totals, 30 day trends, an hourly activity pulse and community milestones. There are no names and no rankings: every number is an aggregate with a written definition.',
    status: 'online',
    categories: ['analytics', 'telemetry', 'community', 'ecosystem'],
    route: 'https://nexus.rpsleague.fi',
    ctaLabel: 'VIEW STATS',
    public: true,
    badge: { type: 'new', id: 'nexus-v1.0' }
  },
  {
    slug: 'farms',
    name: 'Arkalon Farms',
    logoUrl: '/app/farms.svg',
    shortDescription:
      'A cozy farm that keeps growing while you are away. No withering crops, no timers, no pressure.',
    extendedDescription:
      'Grow a small homestead into a glowing sci-fi farm at your own pace. Crops never wither and nothing is lost if you take a month off, because your farm keeps growing while you are gone. Sell your harvest to the Arkalon Entity, an ancient robot merchant living in a warm cave, and earn its trust to unlock irrigation grids, harvest drones and bioluminescent alien crops across seven zones.',
    status: 'development',
    categories: ['farming', 'cozy', 'idle', 'simulation'],
    route: 'https://farms.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'farms-v1.0' }
  },
  {
    slug: 'tower-defense',
    name: 'Arkalon TD',
    logoUrl: '/app/td.svg',
    shortDescription:
      'Roguelite tower defense where every cleared stage hands you a new power card. Build a combo, then watch it explode.',
    extendedDescription:
      'Hold the line with 20 towers, each with two upgrade paths that end in a final form that changes how it fights. After every stage you pick one of three cards, and your picks stack into wild combos as the run goes on. Read the incoming wave, counter what is coming, and take down six boss Anomalies. Stages last a few minutes, but stopping at one is the hard part. Daily challenges and an Endless mode keep the numbers climbing.',
    status: 'coming_soon',
    categories: ['tower-defense', 'roguelite', 'strategy', 'tactical'],
    route: 'https://td.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'tower-defense-v1.0' }
  },
  {
    slug: 'breach',
    name: 'Arkalon Breach',
    logoUrl: '/app/breach.svg',
    shortDescription:
      'Fast wave shooter where you aim every shot. Survive the rift, spend your credits with Arkalon, and come back stronger every wave.',
    extendedDescription:
      'A rift has torn open beneath an Arkalon outpost, and you are the Warden holding the line. Aim and fire through 30 short, dense waves of Riftborn, then spend your credits at the Relay on weapons, upgrades and modules. Push a weapon to its limit and pair it with the right module to Overcharge it into a new form. When the horde closes in, call down Arkalon Death Strike. Three bosses stand between you and victory, and six Breach Depths wait for anyone who clears it.',
    status: 'coming_soon',
    categories: ['shooter', 'roguelite', 'action', 'arcade'],
    route: 'https://breach.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'breach-v1.0' }
  },
  {
    slug: 'realms',
    name: 'Arkalon Realms',
    logoUrl: '/app/realms.svg',
    shortDescription:
      'Explore a dangerous shared world. Fight, loot, go deeper, and risk losing it all.',
    extendedDescription:
      'Step into a persistent online world where every descent is a gamble. Fight enemies in real time, collect loot and experience, and push deeper for bigger rewards alongside other players. Death is permanent, so every choice to go further counts.',
    status: 'coming_soon',
    categories: ['multiplayer', 'roguelike', 'action-rpg', 'survival'],
    route: 'https://realms.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'realms-v1.0' }
  },
  {
    slug: 'chaos-racing',
    name: 'Arkalon Chaos Racing',
    logoUrl: '/app/chaos-racing.svg',
    shortDescription:
      'Physics-fueled arcade racing. Chain stunts, cause chaos, upgrade and go even bigger.',
    extendedDescription:
      'Tear through extreme tracks where physics runs the show. Chain stunts and risky moves for massive scores, spend them on upgrades, and keep pushing toward ever more ridiculous numbers.',
    status: 'coming_soon',
    categories: ['racing', 'arcade', 'physics', 'incremental'],
    route: 'https://racing.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'chaos-racing-v1.0' }
  },
  {
    slug: 'colony',
    name: 'Arkalon Colony',
    logoUrl: '/app/colony.svg',
    shortDescription:
      'Grow a tiny settlement into a sprawling civilization, a few big decisions at a time.',
    extendedDescription:
      'Turn a small settlement into a massive civilization without micromanaging a single citizen. Check in, make the big calls on infrastructure and population, and come back later to see what your choices built.',
    status: 'coming_soon',
    categories: ['city-builder', 'idle', 'incremental', 'strategy'],
    route: 'https://colony.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'colony-v1.0' }
  },
  {
    slug: 'dreadwood',
    name: 'Arkalon Dreadwood',
    logoUrl: '/app/dreadwood.svg',
    shortDescription:
      'Venture into a haunted forest. Push your luck for more loot, or get out while you still can.',
    extendedDescription:
      'Explore a mysterious forest that does not want you there. Complete tasks, decide how much of your haul to risk on each expedition, and unlock stronger upgrades and equipment to go deeper next time.',
    status: 'coming_soon',
    categories: ['horror', 'exploration', 'incremental', 'survival'],
    route: 'https://dreadwood.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'dreadwood-v1.0' }
  },
  {
    slug: 'market',
    name: 'Arkalon Market',
    shortDescription:
      'Fast-paced economic trading simulation in short sessions.',
    extendedDescription:
      'An economic simulation where players trade, manage production, and react to live market changes in 2-to-3-minute sessions. The game has no daily entry limits, allowing players to run sessions back-to-back.',
    status: 'coming_soon',
    categories: ['economy', 'simulation', 'trading', 'strategy'],
    route: 'https://market.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'market-v1.0' }
  },
  {
    slug: 'dungeons',
    name: 'Arkalon Dungeons',
    shortDescription:
      'Tactical dungeon crawler with permadeath, where every run makes you stronger.',
    extendedDescription:
      'Descend alone into a dungeon that grows deadlier the deeper you go. Every decision is tactical and death is final, so each run truly matters. Whatever happens, your account-wide progress carries into the next attempt, so no run is ever wasted.',
    status: 'coming_soon',
    categories: ['roguelite', 'dungeon-crawler', 'tactical', 'rpg'],
    route: 'https://dungeons.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'dungeons-v1.0' }
  },
  {
    slug: 'party',
    name: 'Arkalon Party',
    shortDescription:
      'Chaotic physics party game. Team up, mess up, and laugh about it.',
    extendedDescription:
      'Jump into chaotic multiplayer challenges where physics decides everything. Work together, grab and push anything in the world, and enjoy the glorious failures along the way.',
    status: 'coming_soon',
    categories: ['multiplayer', 'party', 'physics', 'co-op'],
    route: 'https://party.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'party-v1.0' }
  },
  {
    slug: 'arena',
    name: 'Arkalon Arena',
    shortDescription:
      '1v1 tactical duels decided by skill alone. No gear, no grind, under 2 minutes a match.',
    extendedDescription:
      'Pick your class loadout and outthink your opponent on a tactical grid. Both players move at the same time and every duel wraps up in under two minutes. There is no gear and no power progression, so your only edge is how well you play. Launches with AI opponents, with live PvP to follow.',
    status: 'coming_soon',
    categories: ['multiplayer', 'pvp', 'tactical', 'competitive'],
    route: 'https://arena.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'arena-v1.0' }
  },
  {
    slug: 'raids',
    name: 'Arkalon Raids',
    shortDescription:
      'Co-op boss fights for 1 to 4 players, where teamwork beats gear.',
    extendedDescription:
      'Face massive bosses that telegraph every attack, then read the mechanics, position as a team and strike together. There is no gear grind and no forced roles, so victory comes down to coordination. Launches with AI teammates, with online co-op to follow.',
    status: 'coming_soon',
    categories: ['multiplayer', 'co-op', 'tactical', 'boss-raid'],
    route: 'https://raids.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'raids-v1.0' }
  },
  {
    slug: 'auction',
    name: 'Arkalon Auction',
    shortDescription:
      'Four players, hidden values, five rounds. Dig up intel, bid smart, and outguess the room.',
    extendedDescription:
      'Use intel tools to uncover what each lot is really worth, then face three other players across five rounds of escalating bids. The closer your winning bid lands to the true value, the better your score, so overpaying costs you.',
    status: 'coming_soon',
    categories: ['multiplayer', 'bidding', 'economy', 'competitive'],
    route: 'https://auction.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'auction-v1.0' }
  },
  {
    slug: 'dispatch',
    name: 'Arkalon Dispatch',
    shortDescription:
      'Turn-based tactical RPG with permadeath. Build your squad, plan every move, and live with the losses.',
    extendedDescription:
      'Assemble a squad, choose their gear and manage their traits, then lead them through tense turn-based battles. Every move is yours to command, and fallen heroes stay fallen, so plan carefully before each mission.',
    status: 'coming_soon',
    categories: ['tactical', 'turn-based', 'rpg', 'permadeath'],
    route: 'https://dispatch.rpsleague.fi',
    ctaLabel: 'COMING SOON',
    public: true,
    badge: { type: null, id: 'dispatch-v1.0' }
  }
]

export const PUBLIC_APPS: ArkalonApp[] = REGISTRY.filter((app) => app.public)
