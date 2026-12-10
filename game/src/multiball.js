// BASES LOADED multiball: three balls, a 250,000 JACKPOT on the home-run
// ramp. Each jackpot re-lights after a full bases cycle.
import { JACKPOT_MB } from './config.js';

export function startMultiball(s) {
  s.phase = 'multiball';
  s.balls = Math.max(s.balls, 3);
  s.modes++;
  return { jackpot: JACKPOT_MB };
}
export function payJackpot(s) {
  const v = JACKPOT_MB * s.mult;
  s.score += v; s.atRisk += v; s.mbJackpots++;
  return v;
}
export function drawMultiballHud(ctx, s, x, y) {
  if (s.phase !== 'multiball' && s.mbJackpots === 0) return;
  ctx.save();
  ctx.fillStyle = 'rgba(16,29,51,0.92)';
  ctx.fillRect(x, y, 240, 64);
  ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 2; ctx.strokeRect(x, y, 240, 64);
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('BASES LOADED MULTIBALL', x + 10, y + 20);
  ctx.fillStyle = '#f8f6ee'; ctx.font = '12px sans-serif';
  ctx.fillText(`JACKPOT ${JACKPOT_MB.toLocaleString('en-US')}`, x + 10, y + 40);
  ctx.fillText('ON THE HOME-RUN RAMP', x + 10, y + 56);
  ctx.restore();
}
