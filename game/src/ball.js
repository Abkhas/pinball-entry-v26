// The ball: a glowing white baseball with red stitching, a 3-segment
// curved trail and a shadow. The brightest object on the table, drawn big.
import { PAL } from './palette.js';

export function pushTrail(s) {
  const b = s.ball;
  b.trail.unshift({ x: b.x, y: b.y });
  if (b.trail.length > 3) b.trail.length = 3;
}

export function drawBall(ctx, s) {
  const b = s.ball;
  // shadow
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(b.x + 6, b.y + b.r + 8, b.r * 0.9, b.r * 0.32, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // 3-segment curved trail
  for (let i = b.trail.length - 1; i >= 0; i--) {
    const t = b.trail[i];
    ctx.save();
    ctx.globalAlpha = 0.5 - i * 0.14;
    ctx.strokeStyle = '#fff8d0';
    ctx.lineWidth = b.r * 0.9 - i * 3;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(t.x, t.y);
    const n = b.trail[i + 1] || { x: b.x, y: b.y };
    ctx.lineTo((t.x + n.x) / 2, (t.y + n.y) / 2); ctx.stroke();
    ctx.restore();
  }
  // halo then ball
  const g = ctx.createRadialGradient(b.x, b.y, 2, b.x, b.y, b.r * 2.4);
  g.addColorStop(0, 'rgba(255,250,220,0.85)');
  g.addColorStop(1, 'rgba(255,250,220,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
  ctx.fillStyle = PAL.ball; ctx.fill();
  ctx.lineWidth = 2.5; ctx.strokeStyle = '#c9a227'; ctx.stroke();
  // red stitching: two curved seams
  ctx.save();
  ctx.strokeStyle = PAL.stitch; ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(b.x - 3, b.y, b.r * 0.62, -1.1, 1.1); ctx.stroke();
  ctx.beginPath(); ctx.arc(b.x + 3, b.y, b.r * 0.62, Math.PI - 1.1, Math.PI + 1.1); ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i <= 4; i++) {
    const a = -0.8 + i * 0.4;
    const sx = b.x - 3 + Math.cos(a) * b.r * 0.62, sy = b.y + Math.sin(a) * b.r * 0.62;
    ctx.moveTo(sx - 3, sy); ctx.lineTo(sx + 3, sy);
    const sx2 = b.x + 3 - Math.cos(a) * b.r * 0.62, sy2 = b.y + Math.sin(a) * b.r * 0.62;
    ctx.moveTo(sx2 - 3, sy2); ctx.lineTo(sx2 + 3, sy2);
  }
  ctx.stroke(); ctx.restore();
  // hero ring on staged shots so the ball is unmissable
  if (s.staged) {
    ctx.save();
    ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r + 6, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r + 13, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
}
