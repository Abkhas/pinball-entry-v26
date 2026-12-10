// Locks: three pitch locks light by hitting the lock lane; the third lock
// starts BASES LOADED multiball. Locks are lamps on the left rail.
import { pipLamp } from './palette.js';

export function lockPitch(s) {
  const i = s.locks;
  if (i >= 3) return { full: true };
  s.lockLamps[i] = true;
  s.locks = i + 1;
  return { locks: s.locks, full: s.locks === 3 };
}
export function resetLocks(s) {
  s.locks = 0; s.lockLamps = [false, false, false];
}
export function drawLocks(ctx, s, x, y) {
  ctx.save();
  ctx.fillStyle = '#f8f6ee'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('LOCK', x, y - 10);
  for (let i = 0; i < 3; i++) {
    pipLamp(ctx, x + 12 + i * 26, y + 8, 9, s.lockLamps[i], 2);
  }
  ctx.fillStyle = '#ffe066'; ctx.font = '12px sans-serif';
  ctx.fillText(`${s.locks}/3  ·  3 LOCKS = MULTIBALL`, x, y + 36);
  ctx.restore();
}
