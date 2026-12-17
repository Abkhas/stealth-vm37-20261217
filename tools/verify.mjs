#!/usr/bin/env node
// Sums every count the cover claims from the campaign data
// and walks the patience bot through all 384 levels.
import { levelCount, allLevels } from '../game/systems/level-generator.js';
import { solveAll } from '../game/systems/bot-solver.js';
import { medalCount } from '../game/systems/scoring-medals.js';
import { COVER_KINDS } from '../game/world/cover-kinds-24.js';
import { GUARD_KINDS } from '../game/actors/guard-roster-data.js';
import { ALL_ROUNDS } from '../game/levels/all-rounds.js';
import { SPEC } from '../game/hud/spec-strip.js';

const levels = levelCount();
const bot = solveAll();
const sums = {
  levels,
  medals: medalCount(levels),
  coverKinds: COVER_KINDS.length,
  guardKinds: GUARD_KINDS,
  rounds: ALL_ROUNDS.length,
  generated: allLevels().length,
};
console.log('campaign sums', sums);
console.log(`bot ${bot.unseen}/${bot.total} unseen, peak ${bot.peak}%`);
const checks = [
  ['levels 384', levels === 384 && SPEC.levels === 384],
  ['medals 1152', sums.medals === 1152 && SPEC.medals === 1152],
  ['cover kinds 24', sums.coverKinds === 24],
  ['rounds 7', sums.rounds === 7],
  ['bot all unseen', bot.unseen === bot.total],
  ['bot peak matches cover', bot.peak === SPEC.botPeak],
];
let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (!ok) failed += 1;
}
if (failed) process.exit(1);
console.log('VERIFY OK');
