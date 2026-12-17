// Peaking at 70-99% is a near miss: it raises the watch,
// feeds bees-remember, and pays a streak bonus if you still
// get out unseen. The badge is earned, not asserted.
import { NEAR_MISS_AT, SEEN_AT } from './detection-suspicion.js';
export function isNearMiss(peak) {
  return peak >= NEAR_MISS_AT && peak < SEEN_AT;
}
export function nearMissBonus(streak) {
  return 40 + 20 * streak;
}
export function nearMissLabel(guardName, peak) {
  return `NEAR MISS - ${guardName} peaked ${peak}%, the bees remember`;
}
