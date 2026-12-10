// Whiff-stepping multiplier: steps UP on aimed shots, DOWN on a whiff —
// never a hidden-timer decay. A whiff is a flipper touch with no scored
// event since the last flipper touch.
export function stepUp(s) {
  s.mult = Math.min(5, s.mult + 1);
  return s.mult;
}
export function stepDown(s) {
  s.mult = Math.max(1, s.mult - 1);
  s.whiffs++;
  return s.mult;
}
export function drawMult(ctx, s, x, y) {
  ctx.save();
  ctx.fillStyle = '#f8f6ee'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('MULTIPLIER', x, y - 10);
  for (let i = 1; i <= 5; i++) {
    const cx = x + 14 + (i - 1) * 30, cy = y + 10;
    ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fillStyle = i <= s.mult ? (i >= 4 ? '#ffe066' : '#f5c542') : '#3a2f22';
    ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#f8f6ee'; ctx.stroke();
    ctx.fillStyle = i <= s.mult ? '#5c4a00' : '#8a7a5c';
    ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(`x${i}`, cx, cy + 1);
  }
  ctx.fillStyle = '#ffe066'; ctx.font = '11px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('AIMED SHOT STEPS UP · WHIFF STEPS DOWN', x, y + 36);
  ctx.restore();
}
