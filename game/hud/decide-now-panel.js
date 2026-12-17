// DECIDE NOW: three numbered, priced options on the cover
// rail - bank, carry, or buy your own smoke. Each names
// its price and its loss; none of them is free.
export const OPTIONS = [
  { n: 1, text: 'BANK $720', sub: 'alarm +0, safe now', colour: '#2563eb' },
  { n: 2, text: 'CARRY $1,260', sub: 'x1.75 alarm+12% drop if seen', colour: '#b45309' },
  { n: 3, text: 'SMOKE VEIL -$90', sub: 'hides 6s, bees calm', colour: '#0b7a70' },
];
export function drawDecideNow(ctx, x, y, w) {
  ctx.fillStyle = '#fff7e0'; ctx.fillRect(x, y, w, 138);
  ctx.strokeStyle = '#8a5a12'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, 138);
  ctx.fillStyle = '#3a2403'; ctx.font = 'bold 15px sans-serif';
  ctx.fillText('DECIDE NOW', x + 12, y + 22);
  OPTIONS.forEach((o, i) => {
    const oy = y + 32 + i * 35;
    ctx.fillStyle = o.colour; ctx.beginPath();
    ctx.arc(x + 20, oy + 10, 12, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 14px sans-serif';
    ctx.fillText(String(o.n), x + 16, oy + 15);
    ctx.fillStyle = '#3a2403'; ctx.font = 'bold 14px sans-serif';
    ctx.fillText(o.text, x + 40, oy + 10);
    ctx.font = '11px sans-serif'; ctx.fillStyle = '#6b4a1a';
    ctx.fillText(o.sub, x + 40, oy + 24);
  });
}
