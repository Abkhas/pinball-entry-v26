// BASES economy: each loaded base raises the next payout. Loading all
// three lights the HOME RUN ramp; a home run or a bank clears the bases
// and advances the inning.
export function loadBase(s, i) {
  if (s.bases[i]) return { already: true, value: 0 };
  s.bases[i] = true;
  const loaded = s.bases.filter(Boolean).length;
  const value = 1000 * loaded * s.mult;
  s.score += value; s.atRisk += value;
  if (loaded === 3) return { full: true, value, loaded };
  return { value, loaded };
}
export function clearBases(s) {
  const had = s.bases.filter(Boolean).length;
  s.bases = [false, false, false];
  return had;
}
export function basesLoaded(s) { return s.bases.filter(Boolean).length; }
export function drawBasesHud(ctx, s, x, y) {
  ctx.save();
  ctx.fillStyle = '#f8f6ee'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('BASES', x, y - 10);
  const labels = ['1B', '2B', '3B'];
  for (let i = 0; i < 3; i++) {
    const cx = x + 16 + i * 44, cy = y + 12;
    ctx.beginPath(); ctx.arc(cx, cy, 15, 0, Math.PI * 2);
    ctx.fillStyle = s.bases[i] ? '#ffe066' : '#3a2f22'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#f8f6ee'; ctx.stroke();
    ctx.fillStyle = s.bases[i] ? '#5c4a00' : '#8a7a5c';
    ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(labels[i], cx, cy + 1);
  }
  ctx.fillStyle = '#ffe066'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(`${basesLoaded(s)}/3 LOADED`, x + 140, y + 16);
  ctx.restore();
}
