// System 2, priced on the cover: bank the frame safe, or
// carry it out for more while the alarm climbs. Seen while
// carrying drops the whole frame - the loss is the decision.
export const FRAME_VALUE = 720;
export const CARRY_MULTIPLIER = 1.75;
export const CARRY_ALARM = 12;
export function bankNow() {
  return { payout: FRAME_VALUE, alarmDelta: 0, label: 'BANK $720 SAFE' };
}
export function carryOut() {
  return {
    payout: Math.round(FRAME_VALUE * CARRY_MULTIPLIER),
    alarmDelta: CARRY_ALARM,
    label: 'CARRY x1.75 = $1,260, ALARM +12%',
    dropAllIfSeen: true,
  };
}
export function headlineDecision() {
  return 'BANK $720 SAFE - OR CARRY x1.75 = $1,260, ALARM +12%';
}
