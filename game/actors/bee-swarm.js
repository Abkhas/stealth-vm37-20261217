// The bees are a system, not decoration: they mark your
// crossing after a near miss and swarm a sugar lure.
export function drawBees(ctx, cx, cy, t, count = 16) {
  ctx.fillStyle = '#3a2403';
  for (let i = 0; i < count; i++) {
    const a = t * 2 + i * 2.4;
    const r = 18 + (i % 4) * 9;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.6, 3.4, 0, 7);
    ctx.fill();
    ctx.fillStyle = '#ffd23f';
    ctx.fillRect(cx + Math.cos(a) * r - 3, cy + Math.sin(a) * r * 0.6 - 1, 6, 2);
    ctx.fillStyle = '#3a2403';
  }
}
export function beeMarkLabel() {
  return 'bees mark your crossing - Mara patrols it +18%';
}
