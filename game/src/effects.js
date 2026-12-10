// Particles and floating score popups: confetti on jackpots, dust on
// bumpers, and the frozen "+value" popup beside the ball on the cover.
export function burst(s, x, y, n, color) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, sp = 80 + Math.random() * 260;
    s.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 80, life: 0.9, color });
  }
}
export function updateEffects(s, dt) {
  for (const p of s.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; p.life -= dt;
  }
  s.particles = s.particles.filter((p) => p.life > 0);
  for (const p of s.popups) { p.y -= 34 * dt; p.life -= dt * 0.7; }
  s.popups = s.popups.filter((p) => p.life > 0);
}
export function drawEffects(ctx, s) {
  ctx.save();
  for (const p of s.particles) {
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
  }
  ctx.globalAlpha = 1;
  for (const p of s.popups) {
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.5));
    ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center';
    const w = ctx.measureText(p.text).width + 20;
    ctx.fillStyle = 'rgba(10,20,32,0.85)';
    ctx.beginPath(); ctx.roundRect(p.x - w / 2, p.y - 24, w, 32, 8); ctx.fill();
    ctx.fillStyle = p.color;
    ctx.strokeStyle = 'rgba(0,0,0,0.7)'; ctx.lineWidth = 4;
    ctx.strokeText(p.text, p.x, p.y);
    ctx.fillText(p.text, p.x, p.y);
  }
  ctx.restore();
}
