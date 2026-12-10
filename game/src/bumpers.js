// Pitcher's mound: three pop bumpers at center field. A hit reflects the
// ball hard, flashes the cap, pays, and steps the combo. Inning 3 doubles
// bumper values; the bumpers are the loudest voice on the table.
import { MOUND } from './config.js';
import { PAL, lampGlow } from './palette.js';
import { circleHit } from './collisions.js';

export function bumperState() {
  return MOUND.map(() => ({ flash: 0, cool: 0 }));
}
export function collideBumpers(s, bp, dt) {
  for (let i = 0; i < MOUND.length; i++) {
    const m = MOUND[i], st = bp[i];
    st.flash = Math.max(0, st.flash - dt * 3);
    st.cool = Math.max(0, st.cool - dt);
    if (st.cool > 0) continue;
    const hit = circleHit(s.ball, m.x, m.y, m.r);
    if (!hit) continue;
    const sp = Math.hypot(s.ball.vx, s.ball.vy);
    const push = Math.max(520, sp * 1.15);
    s.ball.vx = hit.nx * push;
    s.ball.vy = hit.ny * push - 60;
    st.flash = 1; st.cool = 0.1;
    return { i, x: m.x, y: m.y - m.r - 8 };
  }
  return null;
}
export function drawBumpers(ctx, bp) {
  // mound dirt first, bumpers on top of it
  ctx.save();
  ctx.fillStyle = '#b08954';
  ctx.beginPath(); ctx.ellipse(450, 520, 150, 74, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.beginPath(); ctx.ellipse(450, 528, 150, 74, 0, 0, Math.PI); ctx.fill();
  ctx.restore();
  for (let i = 0; i < MOUND.length; i++) {
    const m = MOUND[i], st = bp[i];
    ctx.save();
    lampGlow(ctx, m.x, m.y, m.r, st.flash > 0 ? 3 : 1);
    // shadow ring
    ctx.beginPath(); ctx.arc(m.x + 4, m.y + 6, m.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    // body
    ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    ctx.fillStyle = st.flash > 0 ? '#ffe066' : '#f8f6ee'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = '#b08954'; ctx.stroke();
    // cap
    ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 0.55, 0, Math.PI * 2);
    ctx.fillStyle = st.flash > 0 ? '#ff8c1a' : '#e23b3b'; ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = '#7a1d1d'; ctx.stroke();
    ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = '#fff'; ctx.fill();
    ctx.restore();
  }
}
