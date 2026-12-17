// 48 apiaries x 8 smoke turns = 384 levels. Every count on
// the cover is summed from this data by tools/verify.mjs.
export const APIARIES = 48;
export const SMOKE_TURNS = 8;
export function levelCount() { return APIARIES * SMOKE_TURNS; }
export function makeLevel(index) {
  const apiary = Math.floor(index / SMOKE_TURNS);
  const turn = index % SMOKE_TURNS;
  return {
    index, apiary, turn,
    guardPhase: ((apiary * 7 + turn * 3) % 12) / 12,
    veilPhase: ((apiary * 5 + turn * 11) % 12) / 12,
    guards: 2 + (apiary % 3),
    frameValue: 480 + (apiary % 6) * 80,
  };
}
export function allLevels() {
  return Array.from({ length: levelCount() }, (_, i) => makeLevel(i));
}
