export const labsAnomalies = `
SYSTEM DEFINITIONS: ARKALON LABS SPATIAL ANOMALIES
Anomalies are temporary facility-wide surge events that multiply production, research speed, or Arkalon Resonance output. The system comes online after the onboarding directive is complete and 2 standard research nodes are studied. Ten anomaly types exist: 4 Standard, 4 Operation, and 2 Fused. Only one anomaly can be active at a time.
--- SPAWN TIMING ---
- Base spawn window: a random interval between 180 and 360 seconds (3-6 minutes) of facility runtime.
- Neural Pipeline (AR upgrade, 5 levels): multiplies both ends of the window by 0.95 per level, about 23% shorter at Lv5.
- Anomalous Lens (Operation artifact, 15,000 PTS): multiplies the window by 0.9.
- Void Antenna (Operation artifact, 600,000 PTS): multiplies the window by 0.9.
- Quantum Die (Relic 6) equipped: -1 second per relic level from the minimum, with a hard floor of 120 seconds.
- Node O3 (Predictive Synchronization) reveals a live countdown to the next anomaly in the header and footer, and fires an alert with 10 seconds remaining.
- Anomaly spawn countdowns survive prestige with a 30-second minimum, so a reset never wipes an imminent surge.
--- STANDARD ANOMALY CATALOGUE (Type | Weight | Base Duration | Effect) ---
Quantum Surge | 35% | 60s | 3x global RP production.
Temporal Distortion | 25% | 45s | 5x research study speed.
Containment Breach | 20% | 45s | 2.5x global RP production.
Arkalon Resonance | 20% | 60s | 2x global RP production.
Temporal Distortion automatically rerolls into Quantum Surge when research is disabled or all 40 standard nodes are already complete, so a spawn is never wasted.
--- OPERATION ANOMALIES (20% OF SPAWNS ONCE OPERATIONS IS ONLINE) ---
Each replaces a standard spawn and matches the currently aligned 3-day epoch phase. Phases rotate automatically and cannot be manually retuned. All four have a 60-second base duration and equal selection weight within their group.
Chrono-Freeze Flux | 2x RP production and 3x research speed | Ice-blue fracture visuals.
Solar Flare Overload | 3x output to Energy-class generators only | Golden corona visuals.
Gravity Sink Collapse | 2.5x global RP production | Violet gravity rings.
Matrix Inversion | 2x the Arkalon Resonance portion of your multiplier | Matrix code streams.
While any Operation anomaly is active, Cosmic Telemetry Arrays generate Operation Points 2x faster. Standard and Fused anomalies do not trigger this boost.
--- FUSED ANOMALIES (ERA 5+, 10^60 LIFETIME RP) ---
Once the run passes 10^60 RP, 20% of spawns roll a Fused anomaly instead, chosen 50/50:
Singularity Surge [Fused] | 60s | 4x global RP production.
Chronal Resonance [Fused] | 60s | 5x research speed and 2x RP production.
--- DURATION STACKING & THE 180-SECOND CEILING ---
Duration bonuses add onto the base duration, with Node E7 applying first as a multiplier:
- Node E7 (Chronal Disruption Fuses): x1.5 to all anomaly durations.
- Anomaly Extender (AR, 5 levels): +3s per level, itself amplified +20% per completed AC2 tier.
- Fractured Chrono-Hourglass (Relic 2) equipped: +0.5s per relic level, capped at +50s.
- Temporal Extension cosmic sink: +1s per level, up to 30 levels.
- Arkalon Matrix Mirror Phase 3: +5s.
- SC5 challenge reward: +3s per completed tier (3 tiers).
- Phase Prism (Operation artifact): +10s to Operation anomaly durations.
- Reality Warden achievement (50 anomalies resolved): +10s.
Effective duration is clamped between 5 and 180 seconds. Anything above the 180s ceiling is not lost: it converts into buff power instead.
--- BUFF POWER SCALING & DURATION OVERFLOW ---
Every anomaly multiplier is scaled by a single buff-power factor:
- Base 1.0, plus Node C6 (+0.25), plus SC5 tiers (+0.10 each), plus AC7 tiers (+0.15 each), hard-capped at 2.0.
- Duration overflow adds +2% buff power per second of raw duration beyond 180, with no cap.
Example: a fully stacked Quantum Surge with 209s of raw duration runs for 180s at 2.0 + 0.58 = 2.58 buff power, delivering 7.74x global RP instead of 3x.
Buff power scales production multipliers, research acceleration, and the Matrix Inversion resonance doubling. It never extends duration, and AC7's forced 10-second duration disables the overflow bonus.
--- RESEARCH ACCELERATION ---
- Temporal Distortion and Chronal Resonance [Fused] run research at 5x buff power.
- Chrono-Freeze Flux runs research at 3x buff power.
- Node R4 (Localized Chronology Erasers) adds a further 2x while any anomaly is active, stacking with the above.
- Under AC3 and AC8, research timers only advance while an anomaly is active, ticking at 5x the anomaly speed, so surges become the sole research window.
--- PARTICLE COLLIDER ---
The Collider ignites an anomaly on demand instead of waiting for the spawn timer. Cost is max(25, 10 minutes of your current Dust income) Artifact Dust, priced from live Dust/sec including Era, Dyson Swarm, and Relic Master multipliers. It requires the anomaly system online, no active anomaly, and enough Dust; a confirmation step shows the exact cost before ignition. The anomaly type is still rolled randomly.
--- CASCADE & PRESENTATION ---
- Every resolved anomaly has a 10% chance to cascade into an immediate follow-up spawn. The cascade is discarded if you prestige or change challenge state during the delay.
- The active anomaly card shows its name, live countdown, scaled effect, and a draining progress bar; mobile uses a compact tappable bar with the same data.
- Background music crossfades to the anomaly track on spawn and returns to the idle rotation on resolution.
--- CHALLENGE INTERACTIONS ---
- SC5 (Stable Reality): no anomalies spawn during the run. Reward is +10% buff power and +3s duration per tier.
- AC7 (Anomaly Storm): anomalies spawn every 60 seconds and last exactly 10 seconds. Reward is +15% buff power per tier.
- SC12 (Total Isolation) includes the SC5 anomaly blackout; EC4 (The Final Observation) disables anomalies entirely.
- Auto-prestige holds its countdown while an anomaly has more than 10 seconds remaining, so a reset never destroys an active buff.
--- PERSISTENCE, OFFLINE & PRESTIGE ---
- The active anomaly buff is cleared by every prestige tier; total anomalies resolved is a permanent statistic.
- Offline simulation steps through anomaly expirations and new spawns, crediting the correct boosted output for each segment.
- Anomaly state, remaining time, and the next spawn countdown are all saved and restored exactly.
--- RELICS & ACHIEVEMENTS ---
- Resolving your first anomaly unlocks the Relics vault; Node O1 unlocks it independently.
- Quantum Die (Relic 6) is awarded at 10 total anomalies resolved.
- Achievements: First Contact (1 anomaly), Anomaly Hunter (10), Reality Warden (50, +10s duration to all anomalies).
Q: Which anomaly is the best?
A: Quantum Surge and Singularity Surge [Fused] give the largest raw production jumps, but Temporal Distortion is often worth more if you have long research timers queued, since 5x study speed can save hours.
Q: Why did my anomaly only last 3 minutes when I stacked so much duration?
A: Duration hard-caps at 180 seconds. Every extra second above that converts into +2% buff power, so the investment still pays out as a stronger multiplier.
Q: How do I get anomalies more often?
A: Neural Pipeline (AR), the Anomalous Lens and Void Antenna operation artifacts, and an equipped Quantum Die all shorten the spawn window, down to a 120-second floor. The Particle Collider bypasses the timer entirely for Dust.
Q: Do Fused anomalies replace normal ones permanently?
A: No. From Era 5 onward each spawn has a 20% chance to be Fused and, once Operations is online, a separate 20% chance to be an Operation anomaly. Standard anomalies still make up the majority.
Q: Does the anomaly multiplier apply to my whole economy?
A: It multiplies generator RP output (or Energy-class only during Solar Flare Overload), research speed for the temporal types, and the AR-derived bonus during Matrix Inversion. It does not boost Artifact Dust or Operation Point rates, except that Operation anomalies double Telemetry Arrays.
`
