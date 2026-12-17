// Waiting for the veil is safe and priced: the yard toll
// grows with the frame, so patience is a decision too.
export function waitToll(secondsWaited, carrying) {
  const perSecond = carrying ? 6 : 3;
  return Math.round(secondsWaited * perSecond);
}
export function waitLabel(secondsWaited, carrying) {
  return `WAIT for the veil - toll -$${waitToll(secondsWaited, carrying)} and growing`;
}
