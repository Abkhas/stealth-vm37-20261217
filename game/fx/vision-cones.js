// Solid saturated cones, never translucent pink: red is
// seen, and the cone visibly stops at hive cover.
export function drawCone(ctx, guard, cover) {
  ctx.save();
  ctx.fillStyle = guard.suspicion >= 70
    ? 'rgba(220,38,38,0.82)'
    : guard.suspicion >= 30 ? 'rgba(234,88,12,0.62)' : 'rgba(245,158,11,0.42)';
  ctx.beginPath(); ctx.moveTo(guard.x, guard.y);
  const steps = 26;
  for (let i = 0; i <= steps; i++) {
    const a = guard.facing - guard.halfAngle
      + (2 * guard.halfAngle * i) / steps;
    let d = guard.range;
    for (const rect of cover) {
      for (let t = 12; t < d; t += 8) {
        const x = guard.x + Math.cos(a) * t;
        const y = guard.y + Math.sin(a) * t;
        if (x >= rect.x && x <= rect.x + rect.w
          && y >= rect.y && y <= rect.y + rect.h) { d = t; break; }
      }
    }
    ctx.lineTo(guard.x + Math.cos(a) * d, guard.y + Math.sin(a) * d);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}
