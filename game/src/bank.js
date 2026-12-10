// The bank-vs-risk choice, printed on the table in the lower half.
// DUGOUT (low-left): bank the runs now, safe. HOME RUN RAMP (low-right):
// swing for the fences — jackpot, but a drain forfeits the unbanked runs.
import { DUGOUT, HR_ENTRY, JACKPOT_WO } from './config.js';
import { lampGlow } from './palette.js';
import { circleHit } from './collisions.js';

export function bankRuns(s) {
  const v = s.atRisk;
  s.banked += v; s.runs += v; s.atRisk = 0;
  return v;
}
export function checkBankHit(s, dt) {
  const hit = circleHit(s.ball, DUGOUT.x, DUGOUT.y, DUGOUT.r);
  return hit ? { x: DUGOUT.x, y: DUGOUT.y } : null;
}
export function drawBankChoice(ctx, s) {
  ctx.save();
  // DUGOUT — bank now, safe
  lampGlow(ctx, DUGOUT.x, DUGOUT.y, DUGOUT.r, s.atRisk > 0 ? 2 : 1);
  ctx.beginPath(); ctx.arc(DUGOUT.x, DUGOUT.y, DUGOUT.r, 0, Math.PI * 2);
  ctx.fillStyle = '#1d7a3d'; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = '#ffe066'; ctx.stroke();
  ctx.fillStyle = '#f8f6ee'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('DUGOUT', DUGOUT.x, DUGOUT.y - 4);
  ctx.font = '11px sans-serif'; ctx.fillText('BANK NOW', DUGOUT.x, DUGOUT.y + 12);
  // HOME RUN entry — swing for the fences
  lampGlow(ctx, HR_ENTRY.x, HR_ENTRY.y, HR_ENTRY.r, s.bases.every(Boolean) ? 3 : 1);
  ctx.beginPath(); ctx.arc(HR_ENTRY.x, HR_ENTRY.y, HR_ENTRY.r, 0, Math.PI * 2);
  ctx.fillStyle = s.bases.every(Boolean) ? '#ffe066' : '#8a5c00'; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = '#f8f6ee'; ctx.stroke();
  ctx.fillStyle = s.bases.every(Boolean) ? '#5c4a00' : '#f8f6ee';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('SWING', HR_ENTRY.x, HR_ENTRY.y - 4);
  ctx.font = '11px sans-serif'; ctx.fillText('FOR FENCES', HR_ENTRY.x, HR_ENTRY.y + 12);
  // the printed choice board between them
  ctx.fillStyle = 'rgba(16,29,51,0.92)';
  ctx.fillRect(300, 872, 300, 64);
  ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 2; ctx.strokeRect(300, 872, 300, 64);
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 14px sans-serif';
  ctx.fillText('TAKE THE RUN — BANK NOW, SAFE', 450, 894);
  ctx.fillStyle = '#f8f6ee'; ctx.font = '12px sans-serif';
  ctx.fillText(`SWING FOR THE FENCES — JACKPOT ${JACKPOT_WO.toLocaleString('en-US')}`, 450, 914);
  ctx.fillStyle = '#ff9a9a'; ctx.font = 'bold 11px sans-serif';
  ctx.fillText('DRAIN LOSES UNBANKED RUNS', 450, 930);
  ctx.restore();
}
