// Screenshot staging: reads ?shot=cover|aim|wizard|proof from the URL,
// freezes the state from spec.js, poses one flipper up, and draws the
// ball mid-play with its trail and popup. Physics is frozen in staged mode.
import { SHOTS } from './spec.js';
import { FLIP_REST, FLIP_UP } from './config.js';

export function shotFromUrl() {
  const q = new URLSearchParams(location.search);
  return q.get('shot') || null;
}
export function applyShot(s, f, name) {
  const spec = SHOTS[name];
  if (!spec) return false;
  s.staged = name;
  Object.assign(s, {
    score: spec.score, inning: spec.inning, bases: [...spec.bases],
    tour: spec.tour, toursDone: spec.toursDone, mult: spec.mult,
    banked: spec.banked, atRisk: spec.atRisk,
    ballsCount: spec.ballsCount, strikes: spec.strikes,
    bumpersHit: spec.bumpersHit, lineRides: spec.lineRides,
    cfRides: spec.cfRides, railRides: spec.railRides, rampValue: spec.rampValue,
    mbJackpots: spec.mbJackpots, woJackpots: spec.woJackpots, balls: spec.balls,
    ballSave: spec.ballSave, kickback: spec.kickback,
    wizardLit: !!spec.wizardLit, wizardStep: spec.wizardStep || 0,
    wizardTime: spec.wizardTime || 0, phase: spec.phase || 'play',
  });
  s.locks = spec.locks;
  s.lockLamps = [0, 1, 2].map((i) => i < spec.locks);
  s.log = [...spec.log];
  s.ball.x = spec.ball.x; s.ball.y = spec.ball.y;
  s.ball.vx = 0; s.ball.vy = 0;
  s.ball.trail = spec.trail.map((t) => ({ ...t }));
  s.popups = [{ x: spec.ball.x + (spec.popupDx ?? 70), y: spec.ball.y + (spec.popupDy ?? -40), text: spec.popup, color: '#ffe066', life: 1 }];
  if (spec.flipper === 'left') f.left.angle = FLIP_UP;
  else f.right.angle = -FLIP_UP;
  return true;
}
export { FLIP_REST };
