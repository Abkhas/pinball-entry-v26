// Scoring: every pay route funnels through here so the multiplier, the
// combo and the at-risk runs stay consistent. Runs are banked at the
// dugout; unbanked runs are lost on a drain.
import { addLog, popup } from './state.js';

export function pay(s, base, x, y, label) {
  const v = base * s.mult;
  s.score += v; s.atRisk += v;
  s.combo++;
  if (x !== undefined) popup(s, x, y, `+${v.toLocaleString('en-US')}`);
  addLog(s, `${label} +${v.toLocaleString('en-US')}`);
  s.lastScoreAt = performance.now();
  return v;
}
export function bumperPay(s) {
  const base = s.inning >= 3 ? 500 : 250;
  return pay(s, base, s.ball.x, s.ball.y - 30, 'MOUND BUMPER');
}
export function drainPenalty(s) {
  const lost = s.atRisk;
  s.atRisk = 0; s.combo = 0; s.mult = 1;
  addLog(s, `DRAIN — LOST ${lost.toLocaleString('en-US')} UNBANKED`);
  return lost;
}
