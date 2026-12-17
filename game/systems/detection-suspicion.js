// Suspicion is a number with a cause, never a switch.
// In a cone it climbs; in smoke or behind a hive it cools.
export const NEAR_MISS_AT = 70;
export const SEEN_AT = 100;
export function suspicionStep(current, seen, inSmoke, dt) {
  if (seen && !inSmoke) return Math.min(SEEN_AT, current + 55 * dt);
  return Math.max(0, current - 13 * dt); // 78 -> 0 in 6 s
}
export function suspicionWord(value) {
  if (value >= SEEN_AT) return 'SEEN !';
  if (value >= NEAR_MISS_AT) return 'NEAR MISS';
  if (value >= 35) return 'WARY ?';
  return 'UNHEARD';
}
export function recoveryLine(from, to, seconds) {
  return `suspicion ${from}% -> ${to}% in ${seconds}s behind the hives`;
}
