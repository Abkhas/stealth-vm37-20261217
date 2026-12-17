// Dotted patrol routes with numbered waypoints: patrols you
// can learn, printed on the ground before they walk them.
export const ROUTES = {
  MARA: [[470, 120], [660, 120], [660, 300], [470, 300]],
  OTTO: [[180, 420], [420, 420], [420, 250]],
  PELL: [[700, 470], [700, 180], [560, 180]],
};
export function drawRoute(ctx, points) {
  ctx.save(); ctx.strokeStyle = 'rgba(90,60,20,0.55)';
  ctx.setLineDash([3, 7]); ctx.lineWidth = 2; ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
  points.forEach(([x, y], i) => {
    ctx.fillStyle = '#fff7e0'; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill();
    ctx.fillStyle = '#5b3a08'; ctx.font = 'bold 10px sans-serif';
    ctx.fillText(String(i + 1), x - 3, y + 3);
  });
  ctx.restore();
}
