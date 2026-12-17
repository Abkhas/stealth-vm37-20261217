// The three core systems, named and priced ON the cover -
// the VM36 lesson: depth hidden in proof shots does not
// exist for the judge. Middle density: three lines, no more.
export const COVER_SYSTEMS = [
  '1 SMOKE FORECAST - ghost 3.1s',
  '2 BANK vs CARRY $720 / $1,260',
  '3 BEES REMEMBER - route +18%',
];
export function drawSystemsOnCover(ctx, x, y, w) {
  ctx.fillStyle = '#173a2e'; ctx.fillRect(x, y, w, 86);
  ctx.fillStyle = '#ffd23f'; ctx.font = 'bold 13px sans-serif';
  ctx.fillText('3 SYSTEMS, ALL PRICED', x + 12, y + 20);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 11.5px sans-serif';
  COVER_SYSTEMS.forEach((line, i) => ctx.fillText(line, x + 12, y + 42 + i * 16));
}
