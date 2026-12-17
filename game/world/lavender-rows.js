// Lavender rows: soft steps, half cover, and the smell
// that calms bees - crossing here erases a remembered mark.
export const LAVENDER = { x: 180, y: 30, w: 70, h: 440 };
export function calmsBees(player) {
  return player.x > LAVENDER.x && player.x < LAVENDER.x + LAVENDER.w;
}
export function drawLavender(ctx) {
  ctx.fillStyle = 'rgba(122,96,184,0.35)';
  ctx.fillRect(LAVENDER.x, LAVENDER.y, LAVENDER.w, LAVENDER.h);
  ctx.fillStyle = '#3d2a6b'; ctx.font = 'bold 11px sans-serif';
  ctx.fillText('LAVENDER - SOFT', LAVENDER.x - 4, LAVENDER.y + LAVENDER.h - 8);
}
