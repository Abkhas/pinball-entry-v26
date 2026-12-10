// Game flow: one tick wires input, physics, collisions and scoring.
// Every scored event pays through scoring.js, plays its own voice, and
// logs to the scorebook — the cause-to-effect chain stays visible.
import { stepPhysics } from './physics.js';
import { updateFlippers, collideFlippers } from './flippers.js';
import { collideSlings } from './slingshots.js';
import { collideBumpers } from './bumpers.js';
import { collideLanes } from './lanes.js';
import { updateRail, startRail, railEntry } from './rails.js';
import { chargePlunger, releasePlunger } from './plunger.js';
import { TIERS } from './skillshot.js';
import { loadBase, clearBases } from './bases.js';
import { advanceInning } from './innings.js';
import { pitch } from './count.js';
import { bankRuns, checkBankHit } from './bank.js';
import { lockPitch } from './locks.js';
import { startMultiball, payJackpot } from './multiball.js';
import { startWizard, payWalkOff } from './wizard.js';
import { pay, bumperPay } from './scoring.js';
import { stepUp, stepDown } from './multiplier.js';
import { tourStep } from './panels.js';
import { onDrain } from './drain.js';
import { tickBallSave, grantBallSave } from './ballsave.js';
import { nudge, tickTilt } from './tilt.js';
import { pushTrail } from './ball.js';
import { updateEffects, burst } from './effects.js';
import { playVoice } from './audio.js';
import { popup, addLog } from './state.js';

function near(ball, x, y, r) {
  return Math.hypot(ball.x - x, ball.y - y) < r;
}
let lockCoolUntil = 0;
export function tick(s, g, dt) {
  const { inp, flippers, slings, bumpers, lanes } = g;
  if (s.over) return;
  flippers.left.pressed = inp.left;
  flippers.right.pressed = inp.right;
  updateFlippers(flippers, dt);
  if (s.phase === 'serve') {
    chargePlunger(s, dt, inp.space);
    if (inp.spaceUp) {
      inp.spaceUp = false;
      if (!s.charging && s.plunger <= 0) { s.charging = true; s.plunger = 0.15; }
      const rel = releasePlunger(s);
      if (rel) {
        const tier = TIERS[rel.tier];
        pay(s, tier.pay, s.ball.x, s.ball.y - 40, `SKILL SHOT ${tier.name}`);
        playVoice('plunger');
        if (rel.tier === 2) loadBase(s, 0);
        s.phase = 'play';
        grantBallSave(s, 8);
      }
    }
    updateEffects(s, dt);
    return;
  }
  if (s.railRide) {
    const done = updateRail(s, dt);
    if (done) {
      const v = pay(s, done.pay, done.x, done.y - 20, done.label);
      if (done.kind === 'first') { s.lineRides++; if (s.lineRides % 3 === 0) { pay(s, 10000, done.x, done.y - 40, 'LINE-DRIVE BONUS'); } }
      if (done.kind === 'center') { s.cfRides++; pitch(s, false); }
      if (done.kind === 'homerun') {
        s.railRides++;
        const had = clearBases(s);
        const r = advanceInning(s);
        if (s.phase === 'wizard') payWalkOff(s);
        else if (s.phase === 'multiball') payJackpot(s);
        playVoice('jackpot');
        burst(s, done.x, done.y, 40, '#ffe066');
        addLog(s, `HOME RUN — INNING ${s.inning}`);
      } else {
        playVoice('rail');
      }
      stepUp(s);
      tourStep(s);
    }
    updateEffects(s, dt);
    return;
  }
  const drain = stepPhysics(s, dt / 2);
  pushTrail(s);
  collideFlippers(s, flippers);
  const drain2 = stepPhysics(s, dt / 2);
  collideFlippers(s, flippers);
  pushTrail(s);
  const sl = collideSlings(s, slings, dt);
  if (sl) { pay(s, 100, sl.x, sl.y, 'SLINGSHOT'); playVoice('bumper'); }
  const bp = collideBumpers(s, bumpers, dt);
  if (bp) {
    s.bumpersHit++;
    bumperPay(s);
    playVoice('bumper');
    burst(s, bp.x, bp.y, 8, '#ffe066');
  }
  const ln = collideLanes(s, lanes, dt);
  if (ln) {
    const r = loadBase(s, ln.i);
    pay(s, 1000, ln.x, ln.y, `${['1B', '2B', '3B'][ln.i]} LOADED`);
    playVoice('lane');
    if (r.full) { addLog(s, 'BASES LOADED — HOME RUN LIT'); playVoice('lock'); }
    stepUp(s);
    tourStep(s);
  }
  // rail entries: ball moving up near an entry point rides the rail
  const b = s.ball;
  if (b.vy < -80) {
    const e1 = railEntry('first');
    if (near(b, e1[0], e1[1], 46)) { startRail(s, 'first'); playVoice('rail'); }
    const e2 = railEntry('center');
    if (!s.railRide && near(b, e2[0], e2[1], 46)) { startRail(s, 'center'); playVoice('rail'); }
    const e3 = railEntry('homerun');
    if (!s.railRide && s.bases.every(Boolean) && near(b, e3[0], e3[1], 46)) { startRail(s, 'homerun'); playVoice('rail'); }
  }
  // dugout bank
  const bank = checkBankHit(s, dt);
  if (bank && s.atRisk > 0) {
    const v = bankRuns(s);
    popup(s, bank.x, bank.y - 40, `BANKED ${v.toLocaleString('en-US')}`);
    addLog(s, `BANKED ${v.toLocaleString('en-US')} AT DUGOUT`);
    playVoice('bank');
    const had = clearBases(s);
    if (had === 3) advanceInning(s);
    stepUp(s);
  }
  // lock lane: top-left rollover lights a lock
  if (near(b, 150, 330, 30) && b.vy < 0 && s.locks < 3 && performance.now() > lockCoolUntil) {
    lockCoolUntil = performance.now() + 800;
    const r = lockPitch(s);
    if (r.full) { startMultiball(s); playVoice('jackpot'); addLog(s, 'BASES LOADED MULTIBALL'); }
    else playVoice('lock');
  }
  // wizard arm: 9th inning + bases loaded
  if (s.inning >= 9 && s.bases.every(Boolean) && !s.wizardLit) {
    s.wizardLit = true;
    if (startWizard(s)) { playVoice('wizard'); addLog(s, 'WALK-OFF WIZARD LIVE'); }
  }
  if (s.phase === 'wizard') {
    s.wizardTime -= dt;
    if (s.wizardTime <= 0) { s.phase = 'play'; s.wizardLit = false; }
  }
  // whiff: flipper touched with no score since last touch
  if (s.flipperTouched) {
    if (performance.now() - s.lastScoreAt > 2500) { stepDown(s); s.flipperTouched = false; }
  }
  if (inp.nudgeDown) {
    inp.nudgeDown = false;
    const r = nudge(s, flippers);
    if (r === 'tilt') playVoice('tilt');
  }
  tickBallSave(s, dt);
  tickTilt(s, dt);
  updateEffects(s, dt);
  inp.spaceDown = false;
  inp.spaceUp = false;
  if (drain === 'drain' || drain2 === 'drain') {
    const r = onDrain(s, g);
    if (r === 'drain') addLog(s, 'BALL LOST — RUNS STAY ON BOARD');
  }
}
