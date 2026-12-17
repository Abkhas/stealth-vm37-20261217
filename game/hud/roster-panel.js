// Guard roster: name, state, suspicion %, and who
// remembers your crossing - system 3 visible on the rail.
export function drawRoster(ctx, x, y, w, guards, memory) {
  ctx.fillStyle = '#fff7e0'; ctx.fillRect(x, y, w, 118);
  ctx.strokeStyle = '#8a5a12'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, 118);
  ctx.fillStyle = '#3a2403'; ctx.font = 'bold 14px sans-serif';
  ctx.fillText('GUARD ROSTER', x + 12, y + 20);
  guards.forEach((g, i) => {
    const gy = y + 40 + i * 26;
    ctx.fillStyle = g.colour; ctx.beginPath(); ctx.arc(x + 18, gy - 4, 8, 0, 7); ctx.fill();
    ctx.fillStyle = '#3a2403'; ctx.font = 'bold 11px sans-serif';
    const remembers = memory[g.name] ? ' REMEMBERS +18%' : '';
    ctx.fillText(`${g.name} ${g.suspicion}% ${g.state}${remembers}`, x + 32, gy);
    ctx.fillStyle = '#e5d5ae'; ctx.fillRect(x + 32, gy + 4, w - 48, 5);
    ctx.fillStyle = g.suspicion >= 70 ? '#dc2626' : '#f59e0b';
    ctx.fillRect(x + 32, gy + 4, (w - 48) * g.suspicion / 100, 5);
  });
}
