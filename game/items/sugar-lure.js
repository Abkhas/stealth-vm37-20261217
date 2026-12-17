// Sugar lure -$25: bees swarm it, the nearest guard looks
// away for 2.5 seconds. Priced misdirection, not a timer.
export const LURE = { price: 25, lookAwaySeconds: 2.5 };
export function throwLure(x, y) {
  return { x, y, until: LURE.lookAwaySeconds, label: 'sugar lure - bees swarm, Mara looks away' };
}
