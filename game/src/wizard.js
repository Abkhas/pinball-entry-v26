// WALK-OFF wizard: unlocked by reaching the 9th with bases loaded.
// Timed, bases loaded + home run = WALK-OFF 500,000. Above both multiballs.
import { JACKPOT_WO } from './config.js';

export function armWizard(s) {
  s.wizardLit = true;
  return s.bases.every(Boolean) && s.inning >= 9;
}
export function startWizard(s) {
  if (!s.wizardLit || !s.bases.every(Boolean)) return false;
  s.phase = 'wizard'; s.wizardTime = 25; s.wizardStep = 0; s.modes++;
  return true;
}
export function payWalkOff(s) {
  const v = JACKPOT_WO * s.mult;
  s.score += v; s.atRisk += v; s.woJackpots++;
  s.wizardStep++;
  return v;
}
export function drawWizardHud(ctx, s, x, y) {
  if (!s.wizardLit && s.phase !== 'wizard') return;
  ctx.save();
  ctx.fillStyle = s.phase === 'wizard' ? '#3d2a00' : 'rgba(16,29,51,0.92)';
  ctx.fillRect(x, y, 260, 72);
  ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, 260, 72);
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('WALK-OFF WIZARD', x + 10, y + 21);
  ctx.fillStyle = '#f8f6ee'; ctx.font = '12px sans-serif';
  ctx.fillText('BASES LOADED + HOME RUN', x + 10, y + 42);
  ctx.fillText(s.phase === 'wizard'
    ? `WALK-OFF ${JACKPOT_WO.toLocaleString('en-US')}  ·  ${Math.ceil(s.wizardTime)}s LEFT`
    : '9TH INNING + BASES LOADED TO START', x + 10, y + 60);
  ctx.restore();
}
