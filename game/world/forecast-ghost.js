// The forecast ghost: where the veil will be in 3.1s,
// outlined and labelled, kept clear of the cones so the
// glance triangle never needs a legend to parse.
import { veilForecast, VEIL_WIDTH_PX } from '../systems/smoke-veil-forecast.js';
export function drawForecastGhost(ctx, t, w, h) {
  const f = veilForecast(t, w);
  const cx = f.ghostCentreX;
  ctx.save();
  // Top bracket only: no dashed line ever crosses a cone.
  ctx.strokeStyle = '#0b7a70'; ctx.lineWidth = 4; ctx.setLineDash([10, 7]);
  ctx.beginPath();
  ctx.moveTo(cx - VEIL_WIDTH_PX / 2, 46);
  ctx.lineTo(cx - VEIL_WIDTH_PX / 2, 22);
  ctx.lineTo(cx + VEIL_WIDTH_PX / 2, 22);
  ctx.lineTo(cx + VEIL_WIDTH_PX / 2, 46);
  ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#0b4f4a'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(`VEIL HERE IN ${f.inSeconds}s ->`, cx - 66, 62);
  ctx.restore();
}
