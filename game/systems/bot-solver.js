// Deterministic patience bot: read the forecast, wait for
// the veil, cross inside the smoke, never dash. It walks
// every level; verify.mjs asserts it finishes unseen and
// prints the peak suspicion the cover claims.
import { allLevels } from './level-generator.js';
import { insideVeil, VEIL_PERIOD_S } from './smoke-veil-forecast.js';
export function solveLevel(level) {
  const fieldWidth = 784;
  let best = { peak: 100, wait: 0 };
  for (let wait = 0; wait < VEIL_PERIOD_S; wait += 0.25) {
    let suspicion = 0; let peak = 0;
    for (let step = 0; step <= 60; step++) {
      const t = wait + step * 0.2;
      const x = 60 + (step / 60) * 660;
      const guardSweep = Math.sin((t / VEIL_PERIOD_S + level.guardPhase) * Math.PI * 2);
      const inCone = x > 280 && x < 700 && guardSweep > -0.2;
      const hidden = insideVeil(x, t + level.veilPhase * VEIL_PERIOD_S, fieldWidth);
      suspicion = inCone && !hidden
        ? Math.min(100, suspicion + 8)
        : Math.max(0, suspicion - 2);
      peak = Math.max(peak, suspicion);
    }
    if (peak < best.peak) best = { peak, wait };
  }
  return best;
}
export function solveAll() {
  const results = allLevels().map(solveLevel);
  const peak = Math.max(...results.map((r) => r.peak));
  const unseen = results.filter((r) => r.peak < 70).length;
  return { total: results.length, unseen, peak: Math.round(peak * 10) / 10 };
}
