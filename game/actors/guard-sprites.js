// Guards foreground-large with a white name pill: state,
// suspicion % and timer, adjacent to the sprite.
export function drawGuard(ctx, g) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(g.x, g.y + 30, 24, 8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = g.colour;
  ctx.beginPath(); ctx.arc(g.x, g.y + 8, 24, 0, 7); ctx.fill();
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath(); ctx.arc(g.x, g.y - 18, 16, 0, 7); ctx.fill();
  ctx.fillStyle = g.colour; ctx.fillRect(g.x - 20, g.y - 32, 40, 9);
  ctx.fillStyle = '#3a2403'; ctx.font = 'bold 10px sans-serif';
  ctx.fillText(g.tool, g.x + 18, g.y + 22);
  const pill = `? ${g.suspicion}% ${g.name}`;
  ctx.font = 'bold 13px sans-serif';
  const w = ctx.measureText(pill).width + 16;
  ctx.fillStyle = '#ffffff'; ctx.fillRect(g.x - w / 2, g.y - 62, w, 21);
  ctx.strokeStyle = '#3a2403'; ctx.strokeRect(g.x - w / 2, g.y - 62, w, 21);
  ctx.fillStyle = '#b23a2e'; ctx.fillText(pill, g.x - w / 2 + 8, g.y - 47);
  ctx.restore();
}
export function drawSpeech(ctx, g) {
  ctx.save(); ctx.font = 'bold 12px sans-serif';
  const w = ctx.measureText(g.cause).width + 18;
  const x = Math.min(g.x - w / 2, 780 - w);
  ctx.fillStyle = '#fff7e0'; ctx.fillRect(x, g.y - 96, w, 24);
  ctx.strokeStyle = '#8a5a12'; ctx.strokeRect(x, g.y - 96, w, 24);
  ctx.fillStyle = '#3a2403'; ctx.fillText(g.cause, x + 9, g.y - 80);
  ctx.restore();
}
