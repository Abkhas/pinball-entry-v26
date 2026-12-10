// Swept rotating flipper capsules with a fast snap. Thick, outlined, with
// a visible snap pose: left flipper rests down, right flipper rests down;
// held keys swing them up in one fast sweep.
import { FLIP_LEN, FLIP_REST, FLIP_UP, FLIP_SPEED, FLIP_L, FLIP_R } from './config.js';
import { circleSeg, bounce } from './collisions.js';

export function flipperState() {
  return {
    left: { angle: FLIP_REST, pressed: false, vel: 0 },
    right: { angle: -FLIP_REST, pressed: false, vel: 0 },
  };
}
function tip(p, angle) {
  return { x: p.x + Math.cos(angle) * FLIP_LEN, y: p.y + Math.sin(angle) * FLIP_LEN };
}
export function updateFlippers(f, dt) {
  for (const side of ['left', 'right']) {
    const fl = f[side];
    const sign = side === 'left' ? 1 : -1;
    const target = fl.pressed ? sign * FLIP_UP : sign * FLIP_REST;
    const prev = fl.angle;
    const d = target - fl.angle;
    const step = FLIP_SPEED * dt;
    fl.angle += Math.abs(d) < step ? d : Math.sign(d) * step;
    fl.vel = (fl.angle - prev) / dt;
  }
}
export function collideFlippers(s, f) {
  const b = s.ball;
  const sides = [
    { fl: f.left, p: FLIP_L }, { fl: f.right, p: FLIP_R },
  ];
  for (const { fl, p } of sides) {
    const t = tip(p, fl.angle);
    const hit = circleSeg(b, p.x, p.y, t.x, t.y);
    if (!hit) continue;
    // tangential velocity from the snap
    const tx = -Math.sin(fl.angle), ty = Math.cos(fl.angle);
    const snap = fl.vel * FLIP_LEN * 0.6;
    b.vx += tx * snap * 0.12; b.vy += ty * snap * 0.12;
    bounce(b, hit, 0.25);
    s.flipperTouched = true;
    if (Math.abs(fl.vel) > 4) s.combo = 0;
  }
}
export function drawFlipper(ctx, p, angle, side) {
  const t = tip(p, angle);
  const nx = -Math.sin(angle), ny = Math.cos(angle);
  ctx.save();
  ctx.lineCap = 'round';
  // shadow
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 20;
  ctx.beginPath(); ctx.moveTo(p.x + 4, p.y + 6); ctx.lineTo(t.x + 4, t.y + 6); ctx.stroke();
  // body: thick capsule, gold edge, red core
  ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 19;
  ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(t.x, t.y); ctx.stroke();
  ctx.strokeStyle = '#c22f2f'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(t.x, t.y); ctx.stroke();
  ctx.strokeStyle = '#ffe9a8'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(p.x, p.y - 3); ctx.lineTo(t.x, t.y - 3); ctx.stroke();
  // pivot cap
  ctx.beginPath(); ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#f5c542'; ctx.fill();
  ctx.lineWidth = 2.5; ctx.strokeStyle = '#7a5c00'; ctx.stroke();
  ctx.beginPath(); ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = '#7a5c00'; ctx.fill();
  ctx.restore();
}
export function drawFlippers(ctx, f) {
  drawFlipper(ctx, FLIP_L, f.left.angle, 'left');
  drawFlipper(ctx, FLIP_R, f.right.angle, 'right');
}
