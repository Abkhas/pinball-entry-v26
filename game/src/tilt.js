// Nudge and tilt: N nudges the table, the tilt meter fills, a full meter
// tilts — flippers die for two seconds. Inning 4 grants an extra nudge.
export function nudge(s, f) {
  if (s.tilt >= 1) return 'tilted';
  s.nudges++;
  const cap = s.extraNudge ? 4 : 3;
  s.tilt += 1 / cap;
  s.ball.vx += (Math.random() - 0.5) * 260;
  s.ball.vy -= 60;
  if (s.tilt >= 1) { s.tiltWarn = false; return 'tilt'; }
  if (s.tilt > 0.66) s.tiltWarn = true;
  return 'nudge';
}
export function tickTilt(s, dt) {
  if (s.tilt > 0 && s.tilt < 1) s.tilt = Math.max(0, s.tilt - dt * 0.08);
  if (s.tilt < 0.66) s.tiltWarn = false;
}
