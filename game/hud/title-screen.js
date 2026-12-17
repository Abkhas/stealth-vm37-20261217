// Shot 4: giant serif title, three-verb tagline, the seven
// named rounds with par times and house rules, counts line.
import { ROUNDS } from '../systems/rounds-campaign.js';
import { specLine } from './spec-strip.js';
export function drawTitleScreen(ctx) {
  ctx.fillStyle = '#2a1d0e'; ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = '#ffd23f'; ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText("THE BEEKEEPER'S", 90, 110);
  ctx.fillText('LEDGER', 90, 178);
  ctx.fillStyle = '#fff7e0'; ctx.font = 'bold 22px sans-serif';
  ctx.fillText('Read the smoke. Price the carry. Outrun the memory.', 92, 222);
  ctx.font = '16px sans-serif';
  ctx.fillText('Bank $720 safe - or carry x1.75 = $1,260, alarm +12%, drop all if seen.', 92, 254);
  ROUNDS.forEach((round, i) => {
    const y = 300 + i * 36;
    ctx.fillStyle = i % 2 ? '#3a2a12' : '#453314';
    ctx.fillRect(90, y - 24, 844, 32);
    ctx.fillStyle = '#ffd23f'; ctx.font = 'bold 16px sans-serif';
    ctx.fillText(`Round ${i + 1} - ${round.name}`, 106, y);
    ctx.fillStyle = '#ffffff'; ctx.font = '15px sans-serif';
    ctx.fillText(`par ${round.par} - ${round.rule}`, 430, y);
  });
  ctx.fillStyle = '#7ee2c8'; ctx.font = 'bold 14px sans-serif';
  ctx.fillText(specLine(), 70, 592);
  ctx.fillStyle = '#ffffff'; ctx.font = '13px sans-serif';
  ctx.fillText('WASD move - Shift dash - Space wait (toll grows) - Q lure -$25 - F pick -$75 - E smoke -$90 - B bank - click lure', 92, 618);
}
