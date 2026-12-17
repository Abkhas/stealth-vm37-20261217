// Shot 2 banner: seen, gate sealed, suspicion falling as
// line of sight breaks - recovery numbers on the cover.
export function drawRecoveryBanner(ctx, s) {
  ctx.fillStyle = '#7f1d1d'; ctx.fillRect(150, 92, 520, 54);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 22px sans-serif';
  ctx.fillText(`SEEN ! GATE SEALED ${s.sealed}s - HIDE IN SMOKE`, 166, 118);
  ctx.font = 'bold 14px sans-serif'; ctx.fillStyle = '#ffd23f';
  ctx.fillText('Mara 78% -> 19% in 6s in the smoke - she hunts your last-seen ghost', 166, 138);
}
