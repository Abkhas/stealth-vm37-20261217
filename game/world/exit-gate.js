// One named exit, bright green, labelled. Seen seals it
// for 8 seconds - recovery is a timer you can watch.
export const EXIT = { x: 726, y: 238, w: 52, h: 104, label: 'ORCHARD GATE' };
export function drawExit(ctx, sealedFor) {
  ctx.fillStyle = sealedFor > 0 ? '#b23a2e' : '#1f9d55';
  ctx.fillRect(EXIT.x, EXIT.y, EXIT.w, EXIT.h);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 12px sans-serif';
  ctx.save(); ctx.translate(EXIT.x + 32, EXIT.y + 96); ctx.rotate(-Math.PI / 2);
  ctx.fillText(sealedFor > 0 ? `SEALED ${Math.ceil(sealedFor)}s` : 'EXIT - ORCHARD GATE', 0, 0);
  ctx.restore();
}
