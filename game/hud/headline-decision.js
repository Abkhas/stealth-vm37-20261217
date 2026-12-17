// The headline band: decision + number + loss in one line,
// read in two seconds before anything else on the cover.
import { headlineDecision } from '../systems/bank-vs-carry.js';
export function drawHeadline(ctx) {
  ctx.fillStyle = '#fff3c4'; ctx.fillRect(0, 40, 1024, 38);
  ctx.fillStyle = '#3a2403'; ctx.font = 'bold 25px sans-serif';
  ctx.fillText(headlineDecision(), 92, 68);
}
