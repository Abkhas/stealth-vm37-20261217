// Seen is recoverable, never instant fail: the gate seals,
// the watch hunts your last-seen ghost, then loses interest.
export const GATE_SEAL_SECONDS = 8;
export function onSeen(alarm) {
  return { alarm: Math.min(100, alarm + 18), gateSealedFor: GATE_SEAL_SECONDS };
}
export function alarmStep(alarm, hidden, dt) {
  return hidden ? Math.max(0, alarm - 4 * dt) : alarm;
}
export function lastSeenGhost(x, y, secondsAgo) {
  return { x, y, label: `LAST SEEN HERE ${secondsAgo}s ago - Mara hunts the ghost` };
}
