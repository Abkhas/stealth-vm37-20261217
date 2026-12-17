// Footer spec strip: honest counts, summed by verify.mjs,
// and the bot proof that walks every level unseen.
export const SPEC = {
  levels: 384, medals: 1152, coverKinds: 24, guardKinds: 14,
  botPeak: 40, // from tools/verify.mjs: bot 384/384 unseen
};
export function specLine() {
  return `${SPEC.levels} LEVELS (48 apiaries x 8 smoke turns) - `
    + `${SPEC.medals.toLocaleString('en-US')} MEDALS - ${SPEC.coverKinds} COVER KINDS - `
    + `${SPEC.guardKinds} GUARD KINDS - BOT ${SPEC.levels}/${SPEC.levels} UNSEEN, PEAK ${SPEC.botPeak}%`;
}
export function drawSpecStrip(ctx, y) {
  ctx.fillStyle = '#173a2e'; ctx.fillRect(0, y, 1024, 30);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 14px sans-serif';
  ctx.fillText(specLine(), 46, y + 20);
}
