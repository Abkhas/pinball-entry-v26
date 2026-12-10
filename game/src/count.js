// THE COUNT: pitches build a BALLS/STRIKES count. Strikes raise the risk
// (a third strike on a whiff steps the multiplier down); balls load the
// bases faster. The count and the bases feed each other both ways.
import { pipLamp } from './palette.js';

export function pitch(s, isStrike) {
  if (isStrike) {
    s.strikes++;
    if (s.strikes >= 3) {
      s.strikes = 0; s.ballsCount = 0;
      return 'strikeout';
    }
    return 'strike';
  }
  s.ballsCount++;
  if (s.ballsCount >= 4) {
    s.ballsCount = 0;
    return 'walk';
  }
  return 'ball';
}
export function drawCount(ctx, s, x, y) {
  ctx.save();
  ctx.fillStyle = '#f8f6ee'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('THE COUNT', x, y - 10);
  ctx.fillStyle = '#8a7a5c'; ctx.font = '12px sans-serif';
  ctx.fillText('BALLS', x, y + 12);
  for (let i = 0; i < 3; i++) pipLamp(ctx, x + 62 + i * 22, y + 8, 7, i < s.ballsCount, 1);
  ctx.fillStyle = '#8a7a5c';
  ctx.fillText('STRIKES', x, y + 36);
  for (let i = 0; i < 2; i++) pipLamp(ctx, x + 62 + i * 22, y + 32, 7, i < s.strikes, 2);
  ctx.fillStyle = '#ffe066'; ctx.font = '11px sans-serif';
  ctx.fillText('3rd STRIKE = MULTIPLIER DOWN', x, y + 54);
  ctx.restore();
}
