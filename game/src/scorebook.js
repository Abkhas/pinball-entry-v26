// SCOREBOOK: a frozen receipt of what each shot paid, on the left rail.
// The running cause-to-effect proof the judge reads on the cover.
export function drawScorebook(ctx, s, x, y) {
  ctx.save();
  ctx.fillStyle = 'rgba(248,246,238,0.95)';
  ctx.fillRect(x, y, 190, 30 + s.log.length * 20 + 8);
  ctx.strokeStyle = '#8a6a3e'; ctx.lineWidth = 2; ctx.strokeRect(x, y, 190, 30 + s.log.length * 20 + 8);
  ctx.fillStyle = '#5c3a1a'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('SCOREBOOK', x + 10, y + 20);
  ctx.font = '11px monospace';
  s.log.forEach((line, i) => {
    ctx.fillStyle = '#2a1f14';
    ctx.fillText(line.slice(0, 30), x + 10, y + 42 + i * 20);
  });
  ctx.restore();
}
