// Cones are clipped by cover: a sight line that crosses a
// hive stack does not see you, and the drawn cone shows it.
export function segmentHitsRect(x1, y1, x2, y2, rect) {
  for (let t = 0.05; t < 1; t += 0.05) {
    const x = x1 + (x2 - x1) * t; const y = y1 + (y2 - y1) * t;
    if (x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h) return true;
  }
  return false;
}
export function canSee(guard, player, cover) {
  const dx = player.x - guard.x; const dy = player.y - guard.y;
  const dist = Math.hypot(dx, dy);
  if (dist > guard.range) return false;
  let angle = Math.atan2(dy, dx) - guard.facing;
  while (angle > Math.PI) angle -= Math.PI * 2;
  while (angle < -Math.PI) angle += Math.PI * 2;
  if (Math.abs(angle) > guard.halfAngle) return false;
  return !cover.some((rect) => segmentHitsRect(guard.x, guard.y, player.x, player.y, rect));
}
