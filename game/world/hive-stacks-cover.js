// Hive stacks are the big hierarchised cover: three-box
// towers that cut vision cones and read at thumbnail size.
export const HIVES = [
  { x: 120, y: 150, w: 92, h: 74, label: 'HIVE STACK' },
  { x: 330, y: 300, w: 92, h: 74, label: 'HIVE STACK' },
  { x: 560, y: 130, w: 92, h: 74, label: 'HIVE STACK' },
  { x: 620, y: 360, w: 92, h: 74, label: 'HIVE STACK' },
];
export function drawHive(ctx, hive) {
  const colours = ['#f7c948', '#f0b429', '#de911d'];
  colours.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.fillRect(hive.x, hive.y + i * 24, hive.w, 22);
    ctx.strokeStyle = '#8a5a12'; ctx.strokeRect(hive.x, hive.y + i * 24, hive.w, 22);
  });
  ctx.fillStyle = '#5b3a08'; ctx.font = 'bold 11px sans-serif';
  ctx.fillText(hive.label, hive.x + 8, hive.y - 6);
}
