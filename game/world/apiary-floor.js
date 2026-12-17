// Bright dusk floor so guards, cones and smoke separate at
// a glance: pale grass, gravel paths, lavender rows.
export const FLOOR = { grass: '#cfe0a8', gravel: '#e8d9b0', lavender: '#9a86c8', path: '#f2e3ba' };
export function surfaceAt(x, y) {
  if (y > 430 && y < 478) return 'gravel';
  if (x > 180 && x < 250) return 'lavender';
  return 'grass';
}
export function drawFloor(ctx, w, h) {
  ctx.fillStyle = FLOOR.grass; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = FLOOR.path; ctx.fillRect(0, 430, w, 48);
  ctx.fillStyle = FLOOR.lavender;
  for (let i = 0; i < 26; i++) ctx.fillRect(188 + (i % 3) * 18, 40 + i * 18, 10, 12);
}
