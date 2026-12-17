// The bank hutch on the west wall: bank the frame here for
// face value, or walk past it and carry for x1.75.
export const BANK = { x: 14, y: 238, w: 56, h: 104, label: 'BANK $720' };
export function drawBank(ctx) {
  ctx.fillStyle = '#2563eb'; ctx.fillRect(BANK.x, BANK.y, BANK.w, BANK.h);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 12px sans-serif';
  ctx.save(); ctx.translate(BANK.x + 34, BANK.y + 96); ctx.rotate(-Math.PI / 2);
  ctx.fillText('BANK $720 SAFE', 0, 0); ctx.restore();
}
export function atBank(player) {
  return player.x < BANK.x + BANK.w + 18 && Math.abs(player.y - 290) < 70;
}
