// Night stadium backdrop: navy sky, floodlight towers with light cones,
// a crowd silhouette and the city glow behind the dome.
import { PAL } from './palette.js';

export function drawBackdrop(ctx, t) {
  ctx.save();
  ctx.fillStyle = PAL.sky;
  ctx.fillRect(0, 0, 900, 1350);
  // stars
  ctx.fillStyle = '#fff';
  const stars = [[90, 60], [200, 40], [330, 80], [560, 50], [700, 70], [820, 45], [430, 30], [640, 110]];
  for (const [x, y] of stars) {
    ctx.globalAlpha = 0.5 + 0.4 * Math.sin(t * 2 + x);
    ctx.fillRect(x, y, 3, 3);
  }
  ctx.globalAlpha = 1;
  // floodlight towers
  for (const x of [110, 790]) {
    ctx.strokeStyle = '#3a4a5c'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x, 120); ctx.stroke();
    ctx.fillStyle = '#f5c542';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.arc(x + i * 22, 110, 10, 0, Math.PI * 2); ctx.fill();
    }
    const g = ctx.createLinearGradient(x, 120, x, 420);
    g.addColorStop(0, 'rgba(245,197,66,0.22)');
    g.addColorStop(1, 'rgba(245,197,66,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x - 30, 120); ctx.lineTo(x + 30, 120);
    ctx.lineTo(x + 190, 420); ctx.lineTo(x - 190, 420); ctx.closePath(); ctx.fill();
  }
  // crowd silhouette along the top of the dome
  ctx.fillStyle = '#060d18';
  ctx.beginPath(); ctx.moveTo(0, 340);
  for (let x = 0; x <= 900; x += 18) ctx.lineTo(x, 318 - Math.abs(Math.sin(x * 0.11)) * 14);
  ctx.lineTo(900, 340); ctx.closePath(); ctx.fill();
  ctx.restore();
}
