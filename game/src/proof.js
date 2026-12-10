// The proof document: a rich ledger over the dimmed table. Named lines,
// a story of how the score was won, and an explicit equation tying the
// story lines to the total — every line sums exactly.
import { highTable } from './bonus.js';

export const PROOF_LINES = [
  { name: 'NINE INNINGS — A RULE CHANGED EACH TIME', value: 90000 },
  { name: 'BASES LOADED 12 TIMES', value: 60000 },
  { name: 'THREE TOURS COMPLETE', value: 75000 },
  { name: 'MULTIBALL JACKPOT — BASES LOADED', value: 250000 },
  { name: 'WALK-OFF JACKPOT — 9TH, BASES LOADED', value: 500000 },
  { name: '48 MOUND BUMPERS', value: 12000 },
  { name: '9 RAIL RIDES', value: 45000 },
  { name: 'MULTIPLIER x5 BONUS', value: 10000 },
  { name: '3 SKILL SHOTS — FASTBALL, CURVE, CHANGEUP', value: 8000 },
];
export function proofTotal() {
  return PROOF_LINES.reduce((a, l) => a + l.value, 0);
}
export function drawProof(ctx, s) {
  ctx.save();
  ctx.fillStyle = 'rgba(6,13,24,0.82)';
  ctx.fillRect(0, 0, 900, 1350);
  const x = 150, w = 600, y = 180;
  const h = 120 + PROOF_LINES.length * 30 + 120 + 130;
  ctx.fillStyle = '#101d33';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('WALK-OFF — THE SCOREBOOK', 450, y + 44);
  ctx.fillStyle = '#f8f6ee'; ctx.font = '15px sans-serif';
  ctx.fillText('How 1,050,000 was won — every line counted, every line sums.', 450, y + 72);
  ctx.textAlign = 'left';
  PROOF_LINES.forEach((l, i) => {
    const ly = y + 112 + i * 30;
    ctx.fillStyle = '#f8f6ee'; ctx.font = '15px sans-serif';
    ctx.fillText(l.name, x + 24, ly);
    ctx.textAlign = 'right';
    ctx.fillText(l.value.toLocaleString('en-US'), x + w - 24, ly);
    ctx.textAlign = 'left';
  });
  const ty = y + 112 + PROOF_LINES.length * 30 + 8;
  ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 24, ty - 8); ctx.lineTo(x + w - 24, ty - 8); ctx.stroke();
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 20px sans-serif';
  ctx.fillText('TOTAL', x + 24, ty + 20);
  ctx.textAlign = 'right';
  ctx.fillText(proofTotal().toLocaleString('en-US'), x + w - 24, ty + 20);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f8f6ee'; ctx.font = '13px monospace';
  const eq = '90,000 + 60,000 + 75,000 + 250,000 + 500,000';
  ctx.fillText(eq, 450, ty + 52);
  ctx.fillText('+ 12,000 + 45,000 + 10,000 + 8,000 = 1,050,000', 450, ty + 72);
  // high-score table with the chase complete
  const rows = highTable(s);
  const hy = ty + 100;
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 16px sans-serif';
  ctx.fillText('HIGH SCORES — CHASE COMPLETE', 450, hy);
  rows.forEach((r, i) => {
    const ry = hy + 26 + i * 24;
    ctx.fillStyle = r.name === 'YOU' ? '#ffe066' : '#f8f6ee';
    ctx.font = (r.name === 'YOU' ? 'bold ' : '') + '15px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${i + 1}. ${r.name}`, x + 24, ry);
    ctx.textAlign = 'right';
    ctx.fillText(r.score.toLocaleString('en-US'), x + w - 24, ry);
  });
  ctx.restore();
}
export function drawGameOver(ctx, s) {
  ctx.save();
  ctx.fillStyle = 'rgba(6,13,24,0.78)';
  ctx.fillRect(0, 0, 900, 1350);
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 40px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('BALLGAME OVER', 450, 560);
  ctx.fillStyle = '#f8f6ee'; ctx.font = '22px sans-serif';
  ctx.fillText(`FINAL SCORE ${s.score.toLocaleString('en-US')}`, 450, 610);
  ctx.font = '16px sans-serif';
  ctx.fillText('Press R to play again — the runs stay on the board.', 450, 650);
  ctx.restore();
}
