// Ramp values climb: every ride pays the ramp's climbing value and raises
// it, to a cap, resetting on a drain. Inning 6 triples ramp values.
export function rampPay(s) {
  const v = s.rampValue * (s.inning >= 6 ? 3 : 1);
  s.rampValue = Math.min(50000, s.rampValue + 5000);
  return v;
}
export function resetRamp(s) { s.rampValue = 5000; }
export function drawRampValues(ctx, s) {
  ctx.save();
  ctx.fillStyle = 'rgba(16,29,51,0.85)';
  ctx.fillRect(596, 330, 180, 44);
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.strokeRect(596, 330, 180, 44);
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(`NEXT RIDE ${rampPayPreview(s).toLocaleString('en-US')}`, 606, 350);
  ctx.fillStyle = '#f8f6ee'; ctx.font = '13px sans-serif';
  ctx.fillText(`THEN ${(rampPayPreview(s) + 5000).toLocaleString('en-US')}  ·  CAP 50,000`, 606, 368);
  ctx.restore();
}
function rampPayPreview(s) {
  return s.rampValue * (s.inning >= 6 ? 3 : 1);
}
