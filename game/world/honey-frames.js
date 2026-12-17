// The steal object: a glowing gold honey frame, 64px,
// $-tag attached, clear of cone edges so it reads first.
export const FRAME = { x: 452, y: 392, w: 64, h: 48, value: 720 };
export function drawFrame(ctx, taken) {
  if (taken) return;
  ctx.save();
  ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 22;
  ctx.fillStyle = '#ffb703'; ctx.fillRect(FRAME.x, FRAME.y, FRAME.w, FRAME.h);
  ctx.shadowBlur = 0; ctx.strokeStyle = '#8a5a12'; ctx.lineWidth = 4;
  ctx.strokeRect(FRAME.x, FRAME.y, FRAME.w, FRAME.h);
  ctx.fillStyle = '#fff3c4';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    ctx.beginPath(); ctx.arc(FRAME.x + 12 + i * 14, FRAME.y + 11 + j * 13, 5, 0, 7); ctx.fill();
  }
  ctx.fillStyle = '#3a2403'; ctx.font = 'bold 15px sans-serif';
  ctx.fillText('$720 FRAME', FRAME.x - 4, FRAME.y - 10);
  ctx.restore();
}
