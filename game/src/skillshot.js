// Three-tier skill shot at launch: FASTBALL / CURVE / CHANGEUP. The top
// tier pays the most and loads a base; the tier lights are visible in shot 1.
export const TIERS = [
  { name: 'CHANGEUP', pay: 1000, note: 'SOFT — SAFE' },
  { name: 'CURVE', pay: 5000, note: 'MEDIUM' },
  { name: 'FASTBALL', pay: 15000, note: 'FULL — LOADS A BASE' },
];
export function tierOf(power) {
  return power > 0.82 ? 2 : power > 0.5 ? 1 : 0;
}
export function drawSkillTiers(ctx, s) {
  ctx.save();
  ctx.textAlign = 'center';
  for (let i = 0; i < 3; i++) {
    const y = 430 + i * 52;
    const lit = s.skillTier === i || (s.phase === 'serve' && i === 2);
    const level = lit ? 3 : 0;
    ctx.fillStyle = 'rgba(16,29,51,0.9)';
    ctx.fillRect(792, y - 18, 60, 36);
    ctx.strokeStyle = lit ? '#ffe066' : '#3a2f22'; ctx.lineWidth = 2;
    ctx.strokeRect(792, y - 18, 60, 36);
    ctx.fillStyle = lit ? '#ffe066' : '#8a7a5c';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText(TIERS[2 - i].name.slice(0, 4), 822, y + 4);
  }
  ctx.fillStyle = '#f8f6ee'; ctx.font = 'bold 11px sans-serif';
  ctx.fillText('SKILL SHOT', 836, 408);
  ctx.restore();
}
