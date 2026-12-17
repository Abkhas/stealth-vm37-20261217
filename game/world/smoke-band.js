// The smoke veil: one broad pale band, 150px, diagonal.
// Solid enough to read as safe, soft enough to see through.
import { veilCentreX, VEIL_WIDTH_PX } from '../systems/smoke-veil-forecast.js';
export function drawSmokeBand(ctx, t, w, h) {
  const cx = veilCentreX(t, w);
  ctx.save();
  ctx.fillStyle = 'rgba(178,232,224,0.78)';
  ctx.beginPath();
  ctx.moveTo(cx - VEIL_WIDTH_PX / 2 - 60, h);
  ctx.lineTo(cx - VEIL_WIDTH_PX / 2 + 60, 0);
  ctx.lineTo(cx + VEIL_WIDTH_PX / 2 + 60, 0);
  ctx.lineTo(cx + VEIL_WIDTH_PX / 2 - 60, h);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.arc(cx - 50 + (i % 5) * 26, 40 + i * 34, 20, 0, 7); ctx.fill();
  }
  ctx.fillStyle = '#0b4f4a'; ctx.font = 'bold 13px sans-serif';
  ctx.fillText('SMOKE VEIL = HIDDEN', cx - 58, h - 16);
  ctx.restore();
  return cx;
}
