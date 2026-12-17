# THE BEEKEEPER'S LEDGER

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm37-20261217/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm37-20261217/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Bank $720 safe — or carry x1.75 = $1,260, alarm +12%.**
A beekeeper steals a golden honey frame from a dusk apiary
where one broad band of hive smoke drifts across the yard.
Three systems, all named and priced on the cover rail, none
hidden in proof shots:

1. **Smoke forecast** — inside the veil you are hidden; the
   ghost bracket prints where it will be in 3.1 s, before it
   moves. Your own smoke pot costs -$90 and hides 6 s.
2. **Bank vs carry** — bank the frame at the west hutch for
   $720, or carry it out the orchard gate for $1,260 while
   the alarm climbs +12%; seen while carrying drops it all.
   Waiting is priced too: the toll grows -$18 and counting.
3. **Bees remember** — a near miss (Mara peaked 78%) marks
   your crossing; she patrols it 18% faster next round, and
   the roster pill says so. Lavender calms the bees.

Three numbered options on the cover — 1 BANK $720, 2 CARRY
$1,260, 3 SMOKE VEIL -$90 — plus priced tools (sugar lure
-$25, hive pick -$75, smoke pot -$90), named guards with
suspicion % and cause sentences, dotted patrol routes,
recoverable detection (seen seals the gate 8 s, suspicion
cools 78% to 0% in 6 s in smoke, never instant fail),
streak, codex and a named ledger log.

**384 levels (48 apiaries x 8 smoke turns), 1,152 medals,
24 cover kinds, 14 guard kinds, 7 named rounds** — every
count summed from the campaign data by `node
tools/verify.mjs`, which also walks a patience bot (read
forecast, wait for the veil, cross in smoke, never dash)
through **all 384 levels unseen, peak suspicion 40%**.

Play: WASD/arrows move, Shift dash, Space wait, Q sugar
lure, F hive pick, E smoke pot, B bank, R retry, click
throws a lure. Serve the folder and open `game/index.html`
in a desktop browser; no network, no build. Re-render
screenshots with `python3 tools/render-screenshots.py`.
Screens: live near-miss cover at level 144/384 with the
decide-now rail, seen/gate-sealed recovery with last-seen
ghost, the apiary codex with priced tools and upgrades,
title with the seven rounds. Sound (bee hum, near-miss
bell, smoke hush, bank clink) is synthesized, with
on-screen labels for silent play.
