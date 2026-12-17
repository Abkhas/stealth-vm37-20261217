// You: one large beekeeper in a white suit and veil hat,
// labelled with your hidden state wherever you stand.
export function drawPlayer(ctx, p, hidden, carrying) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(p.x, p.y + 30, 24, 8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(p.x, p.y + 8, 24, 0, 7); ctx.fill();
  ctx.strokeStyle = '#8a5a12'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#f7c948';
  ctx.beginPath(); ctx.arc(p.x, p.y - 18, 17, 0, 7); ctx.fill();
  ctx.fillStyle = '#3a2403';
  ctx.fillRect(p.x - 22, p.y - 26, 44, 7);
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.fillRect(p.x - 15, p.y - 19, 30, 20);
  if (carrying) {
    ctx.fillStyle = '#ffb703'; ctx.fillRect(p.x + 16, p.y - 2, 30, 22);
    ctx.strokeStyle = '#8a5a12'; ctx.strokeRect(p.x + 16, p.y - 2, 30, 22);
  }
  const label = hidden ? 'YOU - IN SMOKE = HIDDEN' : 'YOU - EXPOSED';
  ctx.font = 'bold 12px sans-serif';
  const w = ctx.measureText(label).width + 16;
  ctx.fillStyle = hidden ? '#0b7a70' : '#b23a2e';
  ctx.fillRect(p.x - w / 2, p.y + 38, w, 20);
  ctx.fillStyle = '#ffffff'; ctx.fillText(label, p.x - w / 2 + 8, p.y + 52);
  ctx.restore();
}
