// Plunger: hold Space to charge the spring, release to launch up the
// right lane. Strong enough to reach the orbit every time at full charge.
import { PLUNGE_X, PLUNGE_REST_Y } from './config.js';

export function chargePlunger(s, dt, holding) {
  if (!holding) return;
  s.charging = true;
  s.plunger = Math.min(1, s.plunger + dt * 1.4);
}
export function releasePlunger(s) {
  if (!s.charging) return null;
  const power = s.plunger;
  s.charging = false; s.plunger = 0;
  s.ball.vy = -(1000 + 1300 * power);
  s.ball.vx = 0;
  s.ballInPlay = true; s.served = true;
  const tier = power > 0.82 ? 2 : power > 0.5 ? 1 : 0;
  s.skillTier = tier;
  return { tier, power };
}
export function drawPlunger(ctx, s) {
  const y0 = 1240, y1 = 1130;
  const pull = s.plunger * 46;
  ctx.save();
  // lane walls
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(792, 340); ctx.lineTo(792, 1240); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(852, 340); ctx.lineTo(852, 1240); ctx.stroke();
  // spring
  ctx.strokeStyle = '#9aa7b5'; ctx.lineWidth = 5;
  ctx.beginPath();
  for (let y = y0 - pull; y <= y0; y += 8) {
    const x = 824 + (Math.floor((y - (y0 - pull)) / 8) % 2 === 0 ? -9 : 9);
    y === y0 - pull ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();
  // handle
  ctx.fillStyle = '#e23b3b';
  ctx.beginPath(); ctx.arc(824, y0 - pull - 6, 12, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 2.5; ctx.strokeStyle = '#7a1d1d'; ctx.stroke();
  // charge meter
  if (s.charging) {
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(800, 1090, 48, 120);
    ctx.fillStyle = s.plunger > 0.82 ? '#ffe066' : s.plunger > 0.5 ? '#ff8c1a' : '#f5c542';
    ctx.fillRect(804, 1206 - 112 * s.plunger, 40, 112 * s.plunger);
  }
  ctx.restore();
}
