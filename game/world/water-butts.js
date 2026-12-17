// Water butts: round cover that blocks a cone and, tipped
// for -$40, floods a gravel path silent for 8 seconds.
export const BUTTS = [
  { x: 268, y: 120, r: 30 }, { x: 512, y: 424, r: 28 }, { x: 96, y: 392, r: 30 },
];
export const TIP_PRICE = 40;
export function drawButts(ctx) {
  for (const b of BUTTS) {
    ctx.fillStyle = '#4a7fb5'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill();
    ctx.fillStyle = '#bfe0f5'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r - 9, 0, 7); ctx.fill();
    ctx.fillStyle = '#173a57'; ctx.font = 'bold 10px sans-serif';
    ctx.fillText('WATER BUTT', b.x - 30, b.y + b.r + 14);
  }
}
