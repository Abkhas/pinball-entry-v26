// Base lanes: 1B, 2B, 3B rollover lamps on the diamond. Hitting a lane
// loads that base; a loaded base lights its lamp on the diamond and raises
// the next payout. All three loaded lights the HOME RUN ramp.
import { BASES } from './config.js';
import { pipLamp, lampGlow } from './palette.js';
import { circleHit } from './collisions.js';

export function laneState() {
  return BASES.map(() => ({ cool: 0, flash: 0 }));
}
export function collideLanes(s, ln, dt) {
  for (let i = 0; i < BASES.length; i++) {
    const b = BASES[i], st = ln[i];
    st.cool = Math.max(0, st.cool - dt);
    st.flash = Math.max(0, st.flash - dt * 3);
    if (st.cool > 0) continue;
    const hit = circleHit(s.ball, b.x, b.y, b.r);
    if (!hit) continue;
    st.cool = 0.35; st.flash = 1;
    return { i, x: b.x, y: b.y - b.r - 10 };
  }
  return null;
}
export function drawLanes(ctx, s, ln) {
  for (let i = 0; i < BASES.length; i++) {
    const b = BASES[i], st = ln[i];
    const loaded = s.bases[i];
    ctx.save();
    lampGlow(ctx, b.x, b.y, b.r, st.flash > 0 ? 3 : loaded ? 2 : 1);
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fillStyle = loaded ? '#ffe066' : '#1d7a3d'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = '#f8f6ee'; ctx.stroke();
    ctx.fillStyle = loaded ? '#5c4a00' : '#f8f6ee';
    ctx.font = 'bold 24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(b.name, b.x, b.y + 1);
    ctx.restore();
  }
  // chalk lines connecting the bases: the diamond
  ctx.save();
  ctx.strokeStyle = 'rgba(248,246,238,0.85)'; ctx.lineWidth = 3;
  ctx.setLineDash([14, 10]);
  ctx.beginPath();
  ctx.moveTo(450, 1180); ctx.lineTo(692, 706); ctx.lineTo(450, 372);
  ctx.lineTo(208, 706); ctx.lineTo(450, 1180);
  ctx.stroke();
  ctx.restore();
}
