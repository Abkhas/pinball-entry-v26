// Full bonus module: a real breakdown whose per-system lines sum exactly,
// plus the 5-row high-score table with YOU chasing a named rival.
import { RIVAL } from './config.js';

export function computeBonus(s) {
  const lines = [
    { name: 'BASES LOADED', value: s.bases.filter(Boolean).length * 5000 },
    { name: 'INNINGS PLAYED', value: (s.inning - 1) * 10000 },
    { name: 'TOUR COMPLETE', value: s.toursDone * 25000 },
    { name: 'MULTIBALL JACKPOTS', value: s.mbJackpots * 250000 },
    { name: 'WALK-OFF JACKPOTS', value: s.woJackpots * 500000 },
    { name: 'BUMPERS', value: s.bumpersHit * 250 },
    { name: 'RAIL RIDES', value: (s.lineRides + s.cfRides + s.railRides) * 5000 },
    { name: 'MULTIPLIER BONUS', value: s.mult * 2000 },
  ];
  const total = lines.reduce((a, l) => a + l.value, 0);
  return { lines, total };
}
export function highTable(s) {
  const rows = RIVAL.map((r) => ({ ...r }));
  const you = rows.find((r) => r.name === 'YOU');
  if (you) you.score = Math.max(you.score, s.score);
  rows.sort((a, b) => b.score - a.score);
  return rows.slice(0, 5);
}
export function drawBonus(ctx, s, x, y, w) {
  const b = computeBonus(s);
  ctx.save();
  ctx.fillStyle = 'rgba(16,29,51,0.95)';
  ctx.fillRect(x, y, w, 40 + b.lines.length * 24 + 30);
  ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, 40 + b.lines.length * 24 + 30);
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('BONUS — END OF BALL', x + 14, y + 26);
  ctx.font = '14px sans-serif';
  b.lines.forEach((l, i) => {
    const ly = y + 52 + i * 24;
    ctx.fillStyle = '#f8f6ee'; ctx.fillText(l.name, x + 14, ly);
    ctx.textAlign = 'right';
    ctx.fillText(l.value.toLocaleString('en-US'), x + w - 14, ly);
    ctx.textAlign = 'left';
  });
  const ty = y + 52 + b.lines.length * 24;
  ctx.strokeStyle = '#f5c542'; ctx.beginPath(); ctx.moveTo(x + 14, ty - 6); ctx.lineTo(x + w - 14, ty - 6); ctx.stroke();
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 15px sans-serif';
  ctx.fillText('BONUS TOTAL', x + 14, ty + 14);
  ctx.textAlign = 'right';
  ctx.fillText(b.total.toLocaleString('en-US'), x + w - 14, ty + 14);
  ctx.textAlign = 'left';
  ctx.restore();
  return b;
}
