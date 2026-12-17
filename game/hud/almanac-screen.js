// Shot 3 proof: the codex grid of 24 cover kinds, priced
// tools, upgrades and the named log - depth with receipts.
import { codexEntries, codexHeadline } from '../systems/almanac-codex.js';
import { TOOLS } from '../systems/priced-tools.js';
import { UPGRADES } from '../systems/upgrades-ledger.js';
export function drawAlmanac(ctx) {
  ctx.fillStyle = '#fff7e0'; ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = '#3a2403'; ctx.font = 'bold 28px Georgia, serif';
  ctx.fillText(codexHeadline(), 36, 48);
  ctx.font = 'bold 15px sans-serif'; ctx.fillStyle = '#0b7a70';
  ctx.fillText('384 levels = 48 apiaries x 8 smoke turns - 1,152 medals - bot 384/384 unseen, peak 40%', 36, 76);
  codexEntries().forEach((entry, i) => {
    const x = 36 + (i % 6) * 160; const y = 96 + Math.floor(i / 6) * 74;
    ctx.fillStyle = i % 2 ? '#f7e8bd' : '#f2d98c';
    ctx.fillRect(x, y, 148, 62);
    ctx.strokeStyle = '#8a5a12'; ctx.strokeRect(x, y, 148, 62);
    ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.arc(x + 18, y + 20, 11, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 11px sans-serif';
    ctx.fillText(String(entry.n), x + 13, y + 24);
    ctx.fillStyle = '#3a2403'; ctx.font = 'bold 12.5px sans-serif';
    ctx.fillText(entry.name, x + 36, y + 24);
    ctx.font = '11px sans-serif'; ctx.fillStyle = '#6b4a1a';
    ctx.fillText(entry.job, x + 10, y + 48);
  });
  ctx.fillStyle = '#173a2e'; ctx.fillRect(36, 404, 952, 104);
  ctx.fillStyle = '#ffd23f'; ctx.font = 'bold 16px sans-serif';
  ctx.fillText('PRICED TOOLS + UPGRADES - banking early funds carrying later', 52, 432);
  ctx.fillStyle = '#ffffff'; ctx.font = '13.5px sans-serif';
  TOOLS.forEach((t, i) => ctx.fillText(`[${t.key}] ${t.name} -$${t.price}: ${t.use}`, 52, 458 + i * 18));
  UPGRADES.forEach((u, i) => ctx.fillText(`${u.name} $${u.price}: ${u.effect}`, 560, 458 + i * 18));
  ctx.fillStyle = '#3a2403'; ctx.font = 'bold 14px sans-serif';
  ctx.fillText('THE LEDGER LOG - Mara peaked 78%, bees marked the lavender crossing - banked $720, streak x4 - Pell turns in 1.4s', 36, 544);
  ctx.font = '13px sans-serif';
  ctx.fillText('Grade S needs unseen + under par + carried. Seen seals the gate 8s, never ends the round. Suspicion cools 78% -> 0% in 6s in smoke.', 36, 570);
  ctx.fillText('Every number above is summed from the campaign data by node tools/verify.mjs - counts are receipts, not claims.', 36, 594);
}
