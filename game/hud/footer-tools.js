// Footer: three priced tool slots and the controls strip.
import { TOOLS } from '../systems/priced-tools.js';
export function drawFooterTools(ctx, y) {
  ctx.fillStyle = '#2a1d0e'; ctx.fillRect(0, y, 1024, 44);
  TOOLS.forEach((tool, i) => {
    const x = 14 + i * 268;
    ctx.fillStyle = '#fff7e0'; ctx.fillRect(x, y + 6, 256, 32);
    ctx.fillStyle = '#3a2403'; ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`[${tool.key}] ${tool.name} -$${tool.price}`, x + 10, y + 20);
    ctx.font = '11px sans-serif'; ctx.fillStyle = '#6b4a1a';
    ctx.fillText(tool.use, x + 10, y + 34);
  });
  ctx.fillStyle = '#ffd23f'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText('WASD - Shift dash - Space wait', 822, y + 20);
  ctx.fillStyle = '#ffffff'; ctx.font = '11px sans-serif';
  ctx.fillText('B bank - R retry - click lure', 822, y + 34);
}
