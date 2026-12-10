// Shared palette with light levels 0 (off) ... 3 (jackpot) so every lamp
// on the table reads consistently. Night stadium: outfield green, chalk
// white, floodlight gold, scoreboard amber, navy night sky.
export const PAL = {
  sky: '#0a1420', night: '#0d1b2e', field: '#14532d', fieldDark: '#0f3d22',
  grass: '#1d7a3d', chalk: '#f8f6ee', dirt: '#b08954', dirtDark: '#8a6a3e',
  gold: '#f5c542', amber: '#ffb020', amberDim: '#8a5c00', red: '#e23b3b',
  navy: '#12233d', white: '#ffffff', ball: '#fffdf5', stitch: '#d42a2a',
  lampOff: '#3a2f22', lamp1: '#f5c542', lamp2: '#ff8c1a', lamp3: '#ffe066',
  rail: '#c9a227', steel: '#9aa7b5', apron: '#1a2f4a', panel: '#101d33',
};
export function lampColor(level) {
  return level <= 0 ? PAL.lampOff : level === 1 ? PAL.lamp1 : level === 2 ? PAL.lamp2 : PAL.lamp3;
}
export function lampGlow(ctx, x, y, r, level) {
  if (level <= 0) return;
  const g = ctx.createRadialGradient(x, y, 1, x, y, r * 3.2);
  const c = lampColor(level);
  g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = level === 3 ? 0.85 : 0.45;
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
}
export function pipLamp(ctx, x, y, r, lit, level = 1) {
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = lit ? lampColor(level) : PAL.lampOff;
  ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.stroke();
  if (lit) lampGlow(ctx, x, y, r, level);
  ctx.restore();
}
