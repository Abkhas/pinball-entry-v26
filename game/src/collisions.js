// Segment / circle collision helpers shared by physics, flippers and rails.
export function segClosest(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  let t = len2 === 0 ? 0 : ((px - ax) * dx + (py - ay) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  return { x: ax + dx * t, y: ay + dy * t, t };
}
export function circleSeg(ball, ax, ay, bx, by) {
  const c = segClosest(ball.x, ball.y, ax, ay, bx, by);
  const dx = ball.x - c.x, dy = ball.y - c.y;
  const d2 = dx * dx + dy * dy, r = ball.r;
  if (d2 >= r * r || d2 === 0) return null;
  const d = Math.sqrt(d2);
  return { nx: dx / d, ny: dy / d, depth: r - d, cx: c.x, cy: c.y };
}
export function bounce(ball, hit, rest) {
  const vn = ball.vx * hit.nx + ball.vy * hit.ny;
  if (vn < 0) {
    ball.vx -= (1 + rest) * vn * hit.nx;
    ball.vy -= (1 + rest) * vn * hit.ny;
  }
  ball.x += hit.nx * hit.depth;
  ball.y += hit.ny * hit.depth;
}
export function circleHit(ball, cx, cy, r) {
  const dx = ball.x - cx, dy = ball.y - cy;
  const d = Math.hypot(dx, dy);
  return d < ball.r + r ? { nx: dx / (d || 1), ny: dy / (d || 1), d } : null;
}
