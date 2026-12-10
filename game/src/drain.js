// Drain: the ball is lost between the flippers. Unbanked runs are lost,
// the multiplier resets, the ramp value resets — but the RUNS stay on
// the board: the fairness rule survives the drain.
import { drainPenalty } from './scoring.js';
import { resetRamp } from './ramps.js';
import { resetBall, addLog } from './state.js';
import { playVoice } from './audio.js';

export function onDrain(s, game) {
  // Ball save first: a saved ball costs nothing — no lost runs, no lost ball.
  if (s.ballSave > 0) {
    s.ballSave = 0; s.saves++;
    resetBall(s);
    s.phase = 'serve';
    playVoice('save');
    addLog(s, 'BALL SAVED');
    return 'saved';
  }
  const lost = drainPenalty(s);
  resetRamp(s);
  playVoice('drain');
  s.balls--;
  if (s.balls <= 0) {
    s.phase = 'over'; s.over = true;
    game.finish();
    return 'over';
  }
  resetBall(s);
  s.phase = 'serve';
  return 'drain';
}
