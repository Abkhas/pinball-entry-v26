// Single game state object. Every module reads and writes this; nothing
// else holds game truth, so the staged screenshot states can freeze it.
import { RIVAL } from './config.js';
export function freshState() {
  return {
    phase: 'serve',           // serve | play | multiball | wizard | over
    ball: { x: 824, y: 1180, vx: 0, vy: 0, r: 20, trail: [] },
    balls: 3, ballInPlay: false, served: false,
    score: 0, runs: 0, banked: 0, atRisk: 0,
    inning: 1, bases: [false, false, false], tour: 0, toursDone: 0,
    mult: 1, combo: 0, ballsCount: 0, strikes: 0,
    locks: 0, lockLamps: [false, false, false],
    wizardLit: false, wizardStep: 0, wizardTime: 0,
    mbJackpots: 0, woJackpots: 0,
    skillTier: -1, plunger: 0, charging: false,
    ballSave: 0, kickback: false, extraBall: false, extraNudge: false,
    tilt: 0, tiltWarn: false, nudges: 0,
    lastScoreAt: 0, flipperTouched: false, whiffs: 0,
    rampValue: 5000, lineRides: 0, railRides: 0, cfRides: 0,
    bumpersHit: 0, shots: 0, saves: 0, modes: 0,
    popups: [], particles: [], log: [],
    railRide: null,            // {path, t, dur, pay, kind}
    staged: null,             // shot name when frozen for a screenshot
    bonus: null, high: RIVAL.map((r) => ({ ...r })),
    over: false, won: false,
  };
}
export function resetBall(s) {
  s.ball.x = 824; s.ball.y = 1180; s.ball.vx = 0; s.ball.vy = 0; s.ball.trail = [];
  s.ballInPlay = false; s.served = false; s.plunger = 0; s.charging = false;
  s.railRide = null;
}
export function addLog(s, text) {
  s.log.unshift(text);
  if (s.log.length > 5) s.log.length = 5;
}
export function popup(s, x, y, text, color = '#ffe066') {
  s.popups.push({ x, y, text, color, life: 1 });
  if (s.popups.length > 8) s.popups.shift();
}
