// Diamond art: chalk lines, base paths, foul poles, the pitcher's rubber
// and the grass mowing stripes that fill the mid-field.
import { PAL } from './palette.js';

export function drawDiamondArt(ctx) {
  ctx.save();
  // mowing stripes on the outfield
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(80 + i * 130, 60, 65, 260);
  }
  // chalk foul lines from home plate
  ctx.strokeStyle = 'rgba(248,246,238,0.9)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(450, 1180); ctx.lineTo(120, 380); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(450, 1180); ctx.lineTo(780, 380); ctx.stroke();
  // foul poles
  for (const x of [120, 780]) {
    ctx.strokeStyle = PAL.gold; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(x, 380); ctx.lineTo(x, 250); ctx.stroke();
    ctx.fillStyle = '#e23b3b';
    ctx.beginPath(); ctx.arc(x, 244, 12, 0, Math.PI * 2); ctx.fill();
  }
  // pitcher's rubber
  ctx.fillStyle = '#f8f6ee';
  ctx.fillRect(440, 448, 20, 8);
  // batter's boxes
  ctx.strokeStyle = 'rgba(248,246,238,0.8)'; ctx.lineWidth = 3;
  ctx.strokeRect(330, 1150, 52, 70);
  ctx.strokeRect(518, 1150, 52, 70);
  // on-deck circles
  ctx.beginPath(); ctx.arc(150, 1150, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(750, 1150, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}
