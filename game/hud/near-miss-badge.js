// In-scene badge: near miss, hidden state, or seen -
// recoverable detection, never instant fail.
export function drawBadge(ctx, x, y, text, colour) {
  ctx.save(); ctx.font = 'bold 15px sans-serif';
  const w = ctx.measureText(text).width + 24;
  ctx.fillStyle = colour; ctx.fillRect(x, y, w, 28);
  ctx.fillStyle = '#ffffff'; ctx.fillText(text, x + 12, y + 19);
  ctx.restore();
}
