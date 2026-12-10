// Slingshots: rounded 3D pinball hardware with posts and a lamp glow —
// never flat wedges. A hit kicks the ball away and pays, with a cooldown
// so one pass cannot re-trigger.
import { PAL, lampGlow } from './palette.js';
import { circleSeg, bounce } from './collisions.js';

export function slingState() {
  return { left: { cool: 0, lit: 0 }, right: { cool: 0, lit: 0 } };
}
function tri(def) {
  // rounded triangle: apex up-center, base wide below
  return [
    [def.x, def.y - def.h / 2],
    [def.x - def.w / 2, def.y + def.h / 2],
    [def.x + def.w / 2, def.y + def.h / 2],
  ];
}
export function collideSlings(s, sl, dt) {
  for (const side of ['left', 'right']) {
    const st = sl[side];
    st.cool = Math.max(0, st.cool - dt);
    st.lit = Math.max(0, st.lit - dt * 2);
    if (st.cool > 0) continue;
    const def = side === 'left' ? { x: 252, y: 1006, w: 96, h: 84 } : { x: 648, y: 1006, w: 96, h: 84 };
    const pts = tri(def);
    for (let i = 0; i < 3; i++) {
      const a = pts[i], b = pts[(i + 1) % 3];
      const hit = circleSeg(s.ball, a[0], a[1], b[0], b[1]);
      if (!hit) continue;
      bounce(s.ball, hit, 0.3);
      const kick = side === 'left' ? -1 : 1;
      s.ball.vx += kick * 260; s.ball.vy -= 320;
      st.cool = 0.12; st.lit = 1;
      return { side, x: def.x, y: def.y - 20 };
    }
  }
  return null;
}
export function drawSling(ctx, def, st) {
  const pts = tri(def);
  ctx.save();
  lampGlow(ctx, def.x, def.y, 26, st.lit > 0 ? 2 : 1);
  // mount plate
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  ctx.lineTo(pts[1][0], pts[1][1]);
  ctx.lineTo(pts[2][0], pts[2][1]);
  ctx.closePath();
  ctx.fillStyle = '#2a1f14'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#f5c542'; ctx.stroke();
  // inner face
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1] + 10);
  ctx.lineTo(pts[1][0] + 10, pts[1][1] - 8);
  ctx.lineTo(pts[2][0] - 10, pts[2][1] - 8);
  ctx.closePath();
  ctx.fillStyle = st.lit > 0 ? '#ff8c1a' : '#e23b3b'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#7a1d1d'; ctx.stroke();
  // posts
  for (const [px, py] of pts) {
    ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#c9a227'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#5c4a00'; ctx.stroke();
  }
  // kick face lamp
  ctx.beginPath(); ctx.arc(def.x, def.y + 6, 9, 0, Math.PI * 2);
  ctx.fillStyle = st.lit > 0 ? '#ffe066' : '#8a5c00'; ctx.fill();
  ctx.restore();
}
export function drawSlings(ctx, sl) {
  drawSling(ctx, { x: 252, y: 1006, w: 96, h: 84 }, sl.left);
  drawSling(ctx, { x: 648, y: 1006, w: 96, h: 84 }, sl.right);
}
