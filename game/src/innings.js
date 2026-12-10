// The nine-inning ladder. Each completed bases cycle (all three loaded,
// then cleared by a home run or a bank) advances ONE inning. Every inning
// changes a rule mid-ball, printed on the scoreboard.
import { INNING_RULES } from './config.js';
import { pipLamp } from './palette.js';

export function inningRule(s) {
  return INNING_RULES[Math.min(8, s.inning - 1)];
}
export function advanceInning(s) {
  if (s.inning >= 9) { s.wizardLit = true; return 'wizard'; }
  s.inning++;
  const n = s.inning;
  if (n === 2) s.ballSave = Math.max(s.ballSave, 5);
  if (n === 5) s.kickback = true;
  if (n === 7) { s.extraBall = true; s.balls++; }
  if (n === 9) s.wizardLit = true;
  return 'inning';
}
export function drawInningPips(ctx, s, x, y) {
  ctx.save();
  ctx.fillStyle = '#f8f6ee'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('INNINGS', x, y - 10);
  for (let i = 0; i < 9; i++) {
    const lit = i < s.inning;
    const level = i === 8 ? 3 : i < s.inning ? 2 : 0;
    pipLamp(ctx, x + 12 + i * 26, y + 8, 9, lit, level);
    ctx.fillStyle = lit ? '#5c4a00' : '#8a7a5c';
    ctx.font = '9px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), x + 12 + i * 26, y + 26);
  }
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(`${s.inning}/9  ·  ${inningRule(s)}`, x, y + 44);
  ctx.restore();
}
