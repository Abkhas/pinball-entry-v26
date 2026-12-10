// On-screen controls and the tilt meter: a visible gauge that fills as
// the player nudges, with a warning state before tilt.
import { PAL } from './palette.js';

export function drawControls(ctx, s) {
  ctx.save();
  ctx.fillStyle = 'rgba(16,29,51,0.85)';
  ctx.fillRect(48, 1240 - 118, 200, 0);
  ctx.restore();
}
export function drawTilt(ctx, s, x, y) {
  ctx.save();
  ctx.fillStyle = '#f8f6ee'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('TILT', x, y - 8);
  ctx.fillStyle = '#3a2f22';
  ctx.fillRect(x, y, 150, 12);
  ctx.fillStyle = s.tilt > 0.66 ? '#e23b3b' : s.tilt > 0.33 ? '#ff8c1a' : '#f5c542';
  ctx.fillRect(x, y, 150 * Math.min(1, s.tilt), 12);
  ctx.strokeStyle = '#f8f6ee'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, 150, 12);
  if (s.tiltWarn) {
    ctx.fillStyle = '#ff9a9a'; ctx.font = 'bold 12px sans-serif';
    ctx.fillText('WARNING — EASY NOW', x, y + 28);
  }
  ctx.fillStyle = '#8a7a5c'; ctx.font = '11px sans-serif';
  ctx.fillText('Z / SLASH FLIPPERS · SPACE PLUNGER · N NUDGE', x, y + 46);
  ctx.restore();
}
