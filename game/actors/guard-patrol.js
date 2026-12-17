// Patrols walk their dotted routes; a remembered crossing
// is walked 18% faster, exactly as the roster pill says.
import { patrolSpeed } from '../systems/bees-remember.js';
export function patrolStep(guard, route, memory, dt) {
  const target = route[guard.waypoint % route.length];
  const dx = target[0] - guard.x; const dy = target[1] - guard.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 6) { guard.waypoint += 1; return guard; }
  const speed = patrolSpeed(52, memory, guard.name, guard.x);
  guard.x += (dx / dist) * speed * dt;
  guard.y += (dy / dist) * speed * dt;
  guard.facing = Math.atan2(dy, dx);
  return guard;
}
