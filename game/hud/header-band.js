// Header: level + name left, brand centre, alarm bar and
// state word, big timer, frame value right.
export function drawHeader(ctx, s) {
  ctx.fillStyle = '#2a1d0e'; ctx.fillRect(0, 0, 1024, 40);
  ctx.fillStyle = '#ffd23f'; ctx.font = 'bold 15px sans-serif';
  ctx.fillText(`Level ${s.level}/384 - ${s.levelName}`, 14, 26);
  ctx.fillStyle = '#fff7e0'; ctx.font = 'bold 14px sans-serif';
  ctx.fillText("THE BEEKEEPER'S LEDGER", 392, 26);
  ctx.fillStyle = '#5b3a08'; ctx.fillRect(650, 12, 150, 16);
  ctx.fillStyle = s.alarm >= 70 ? '#dc2626' : '#f59e0b';
  ctx.fillRect(650, 12, 150 * s.alarm / 100, 16);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(`ALARM ${s.alarm}%`, 686, 25);
  ctx.font = 'bold 18px sans-serif'; ctx.fillText(s.timer, 818, 27);
  ctx.fillStyle = '#ffd23f'; ctx.fillText('$720', 942, 27);
}
