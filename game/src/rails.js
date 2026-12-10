// Three rail/ramp shots, each a real ride with state, not a sensor.
// When the ball enters a rail entry with upward speed it is captured and
// rides a visible path; the ride pays at the end and releases the ball.
import { PAL } from './palette.js';

export const RAIL_PATHS = {
  first: { pts: [[760, 940], [772, 700], [760, 460], [700, 380], [620, 360]], pay: 5000, label: 'LINE DRIVE', labelAt: [760, 974] },
  center: { pts: [[300, 780], [330, 620], [450, 540], [570, 620], [600, 780]], pay: 8000, label: 'CENTER FIELD', labelAt: [270, 830] },
  homerun: { pts: [[180, 330], [300, 210], [450, 170], [600, 210], [720, 330]], pay: 25000, label: 'HOME RUN', labelAt: [150, 200] },
};
export function railEntry(kind) {
  return RAIL_PATHS[kind].pts[0];
}
export function startRail(s, kind) {
  const p = RAIL_PATHS[kind];
  s.railRide = { kind, pts: p.pts, t: 0, dur: 1.15, pay: p.pay, label: p.label };
  s.ball.vx = 0; s.ball.vy = 0;
}
function catmull(pts, t) {
  const n = pts.length - 1;
  const f = t * n, i = Math.min(n - 1, Math.floor(f)), u = f - i;
  const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)];
  const x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u * u + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u * u * u);
  const y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u * u + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u * u * u);
  return { x, y };
}
export function updateRail(s, dt) {
  const r = s.railRide;
  if (!r) return null;
  r.t += dt / r.dur;
  const p = catmull(r.pts, Math.min(1, r.t));
  s.ball.x = p.x; s.ball.y = p.y;
  s.ball.trail.unshift({ x: p.x, y: p.y });
  if (s.ball.trail.length > 3) s.ball.trail.length = 3;
  if (r.t >= 1) {
    const done = { kind: r.kind, pay: r.pay, label: r.label, x: p.x, y: p.y };
    s.railRide = null;
    s.ball.vy = 120; s.ball.vx = r.kind === 'homerun' ? -80 : 80;
    return done;
  }
  return null;
}
export function drawRails(ctx, s) {
  for (const [kind, p] of Object.entries(RAIL_PATHS)) {
    const lit = kind === 'homerun' ? s.bases.every(Boolean) : kind === 'first' ? s.bases[0] : true;
    ctx.save();
    ctx.strokeStyle = lit ? '#ffe066' : 'rgba(201,162,39,0.55)';
    ctx.lineWidth = lit ? 7 : 5;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const q = catmull(p.pts, i / 40);
      i === 0 ? ctx.moveTo(q.x, q.y) : ctx.lineTo(q.x, q.y);
    }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }
}
export function drawRailLabels(ctx, s) {
  for (const [kind, p] of Object.entries(RAIL_PATHS)) {
    const lit = kind === 'homerun' ? s.bases.every(Boolean) : kind === 'first' ? s.bases[0] : true;
    ctx.save();
    ctx.fillStyle = lit ? '#ffe066' : '#8a5c00';
    ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(p.label, p.labelAt[0], p.labelAt[1]);
    ctx.restore();
  }
}
