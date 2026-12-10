// Scoreboard HUD in the dome: score, balls, runs banked vs at risk, the
// fairness pill, and the inning rule. The scoreboard is the glowing amber
// anchor of the outfield wall.
import { PAL } from './palette.js';
import { inningRule, drawInningPips } from './innings.js';
import { drawBasesHud } from './bases.js';
import { drawCount } from './count.js';
import { drawMult } from './multiplier.js';
import { drawLocks } from './locks.js';

export function drawHud(ctx, s) {
  ctx.save();
  // left rail panel background so text reads over the chalk lines
  ctx.fillStyle = 'rgba(10,20,32,0.88)';
  ctx.fillRect(56, 272, 252, 440);
  ctx.strokeStyle = '#3a4a5c'; ctx.lineWidth = 2; ctx.strokeRect(56, 272, 252, 440);
  // scoreboard board
  ctx.fillStyle = '#1a1206';
  ctx.fillRect(286, 84, 328, 118);
  ctx.strokeStyle = PAL.amber; ctx.lineWidth = 4; ctx.strokeRect(286, 84, 328, 118);
  ctx.fillStyle = '#ffe9a8'; ctx.textAlign = 'center';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('WALK-OFF  ·  NIGHT BALLPARK', 450, 104);
  ctx.fillStyle = PAL.amber; ctx.font = 'bold 34px monospace';
  ctx.fillText(s.score.toLocaleString('en-US'), 450, 142);
  ctx.fillStyle = '#f8f6ee'; ctx.font = '13px sans-serif';
  ctx.fillText(`BALL ${Math.max(0, 4 - s.balls)}/3   RUNS BANKED ${s.banked.toLocaleString('en-US')}   AT RISK ${s.atRisk.toLocaleString('en-US')}`, 450, 166);
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(`JACKPOT 250,000  ·  WALK-OFF 500,000`, 450, 188);
  // fairness pill
  ctx.fillStyle = '#14532d';
  const pw = 330;
  ctx.beginPath(); ctx.roundRect(450 - pw / 2, 214, pw, 26, 13); ctx.fill();
  ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 13px sans-serif';
  ctx.fillText('RUNS STAY ON THE BOARD ACROSS A DRAIN', 450, 232);
  // left rail panels
  drawInningPips(ctx, s, 66, 300);
  drawBasesHud(ctx, s, 66, 380);
  drawCount(ctx, s, 66, 460);
  drawMult(ctx, s, 66, 560);
  drawLocks(ctx, s, 66, 650);
  ctx.restore();
}
