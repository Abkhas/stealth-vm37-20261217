// Glow for the steal object and exit, so the glance
// triangle - player, smoke, cones, exit - separates first.
export function glowRect(ctx, x, y, w, h, colour) {
  ctx.save(); ctx.shadowColor = colour; ctx.shadowBlur = 18;
  ctx.strokeStyle = colour; ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h); ctx.restore();
}
export function streakBadge(ctx, x, y, streak) {
  ctx.fillStyle = '#b45309'; ctx.fillRect(x, y, 118, 24);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(`streak x${streak} unseen`, x + 10, y + 16);
}
