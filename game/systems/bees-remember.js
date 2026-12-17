// System 3, priced on the cover: a near miss teaches the
// yard. The guard who nearly caught you patrols your crossing
// faster next round, and the bees mark it - the roster pill
// says so on the cover, so the lesson is never hidden.
export const REMEMBER_SPEEDUP = 0.18;
export function rememberCrossing(memory, guardName, crossingX) {
  const next = { ...memory };
  next[guardName] = { crossingX, roundsLeft: 2, speedup: REMEMBER_SPEEDUP };
  return next;
}
export function rosterPill(memory, guardName) {
  const mark = memory[guardName];
  if (!mark) return '';
  return `${guardName} REMEMBERS - route +18% at your crossing`;
}
export function patrolSpeed(base, memory, guardName, x) {
  const mark = memory[guardName];
  if (!mark || Math.abs(x - mark.crossingX) > 90) return base;
  return base * (1 + mark.speedup);
}
