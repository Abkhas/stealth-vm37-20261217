// Forecast + state panel: near-miss cause, veil timing,
// footfall noise and the wait toll, in that order.
export function drawStatePanel(ctx, x, y, w, s) {
  ctx.fillStyle = s.stateWord === 'SEEN !' ? '#7f1d1d' : '#3a2403';
  ctx.fillRect(x, y, w, 92);
  ctx.fillStyle = '#ffd23f'; ctx.font = 'bold 20px sans-serif';
  ctx.fillText(s.stateWord, x + 12, y + 28);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(s.cause, x + 12, y + 50);
  ctx.font = '12px sans-serif';
  ctx.fillText(`veil ghost in 3.1s - wait toll -$18`, x + 12, y + 70);
  ctx.fillText(`footfall: ${s.noise} - streak x4 unseen`, x + 12, y + 86);
}
