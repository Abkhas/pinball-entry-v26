// The 5-row high-score table. YOU sit 2nd, chasing SLUGGER SAM's 240,000
// — the ceiling is named, the chase is on the table.
import { highTable } from './bonus.js';

export function drawHighScores(ctx, s, x, y, w) {
  const rows = highTable(s);
  ctx.save();
  ctx.fillStyle = 'rgba(16,29,51,0.95)';
  ctx.fillRect(x, y, w, 34 + rows.length * 26);
  ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, 34 + rows.length * 26);
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('HIGH SCORES — CHASE THE TOP', x + 14, y + 22);
  rows.forEach((r, i) => {
    const ry = y + 34 + i * 26 + 12;
    const you = r.name === 'YOU';
    ctx.fillStyle = you ? '#ffe066' : '#f8f6ee';
    ctx.font = (you ? 'bold ' : '') + '14px sans-serif';
    ctx.fillText(`${i + 1}. ${r.name}`, x + 14, ry);
    ctx.textAlign = 'right';
    ctx.fillText(r.score.toLocaleString('en-US'), x + w - 14, ry);
    ctx.textAlign = 'left';
    if (you && i > 0) {
      ctx.fillStyle = '#ff9a9a'; ctx.font = '11px sans-serif';
      ctx.fillText(`NEED ${(rows[0].score - r.score).toLocaleString('en-US')} MORE`, x + 14, ry + 12);
    }
  });
  ctx.restore();
}
