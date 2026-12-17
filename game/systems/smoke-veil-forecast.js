// System 1, priced on the cover: one broad band of hive
// smoke drifts across the apiary. Inside it you are hidden.
// The forecast ghost prints where the band will be, and in
// how many seconds, before it moves - a plan, not a surprise.
export const VEIL_PERIOD_S = 12;
export const VEIL_WIDTH_PX = 150;
export const VEIL_PRICE = 90;
export const VEIL_SECONDS = 6;
export function veilCentreX(tSeconds, fieldWidth) {
  const phase = (tSeconds % VEIL_PERIOD_S) / VEIL_PERIOD_S;
  return -80 + phase * (fieldWidth + 160);
}
export function veilForecast(tSeconds, fieldWidth) {
  const inSeconds = 3.1;
  return {
    inSeconds,
    ghostCentreX: veilCentreX(tSeconds + inSeconds, fieldWidth),
    label: `SMOKE VEIL -$90 - hides ${VEIL_SECONDS}s, next drift in ${inSeconds}s`,
  };
}
export function insideVeil(x, tSeconds, fieldWidth) {
  return Math.abs(x - veilCentreX(tSeconds, fieldWidth)) < VEIL_WIDTH_PX / 2;
}
