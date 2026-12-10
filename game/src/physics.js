// Ball integration and wall collision. Walls are segments; the dome is an
// ellipse approximated by segments; the plunger lane is a separate channel.
import { W, H, GRAV, MAXV, RESTITUTION, WALL_L, WALL_R, LANE_R, DOME, DRAIN_Y } from './config.js';
import { circleSeg, bounce } from './collisions.js';

export function domeSegments() {
  const segs = [];
  const n = 26;
  let px = null, py = null;
  for (let i = 0; i <= n; i++) {
    const a = Math.PI + (Math.PI * i) / n; // left -> top -> right
    const x = DOME.cx + DOME.rx * Math.cos(a);
    const y = DOME.cy + DOME.ry * Math.sin(a) * 0.62 - 40;
    if (px !== null) segs.push([px, py, x, y]);
    px = x; py = y;
  }
  return segs;
}

export function tableWalls() {
  const walls = [
    [WALL_L, 340, WALL_L, 1150],            // left wall
    [WALL_R, 340, WALL_R, 1240],            // plunger divider
    [LANE_R, 340, LANE_R, 1240],            // outer right wall
    [WALL_L, 340, 60, 300], [60, 300, 120, 260],
    [LANE_R, 340, 840, 300], [840, 300, 780, 260],
    [WALL_L, 1150, 150, 1240], [150, 1240, 300, 1268], // left outlane guide
    [WALL_R, 1150, 750, 1240], [750, 1240, 600, 1268], // right outlane guide
  ];
  return walls.concat(domeSegments());
}

export function stepPhysics(s, dt, onWall) {
  const b = s.ball;
  if (s.railRide) return; // rail capture owns the ball
  b.vy += GRAV * dt;
  const sp = Math.hypot(b.vx, b.vy);
  if (sp > MAXV) { b.vx *= MAXV / sp; b.vy *= MAXV / sp; }
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  for (const [ax, ay, bx, by] of tableWalls()) {
    const hit = circleSeg(b, ax, ay, bx, by);
    if (hit) { bounce(b, hit, RESTITUTION); if (onWall) onWall(ax, ay); }
  }
  if (b.x < WALL_L + b.r && b.y > 340) { b.x = WALL_L + b.r; if (b.vx < 0) b.vx = -b.vx * RESTITUTION; }
  if (b.y > DRAIN_Y + 40) return 'drain';
  return null;
}
