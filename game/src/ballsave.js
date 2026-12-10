// Ball save: after a serve the ball is safe for a few seconds; inning 2
// adds five more. A save returns the ball to the plunger, free.
import { pipLamp } from './palette.js';

export function grantBallSave(s, secs) {
  s.ballSave = Math.max(s.ballSave, secs);
}
export function tickBallSave(s, dt) {
  if (s.ballSave > 0) s.ballSave = Math.max(0, s.ballSave - dt);
}
export function drawBallSave(ctx, s, x, y) {
  if (s.ballSave <= 0 && s.inning < 2) return;
  ctx.save();
  ctx.fillStyle = '#f8f6ee'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('BALL SAVE', x, y - 8);
  const lit = s.ballSave > 0;
  pipLamp(ctx, x + 12, y + 8, 9, lit, 3);
  ctx.fillStyle = lit ? '#ffe066' : '#8a7a5c'; ctx.font = '12px sans-serif';
  ctx.fillText(lit ? `${Math.ceil(s.ballSave)}s` : 'OFF', x + 28, y + 12);
  ctx.restore();
}
