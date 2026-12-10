// WALK-OFF — a night ballpark pinball. Thin conductor: it sizes the
// canvas, owns the loop, and calls each module's draw in order. Every
// system lives in its own file; this file holds no game rule.
import { W, H } from './config.js';
import { freshState } from './state.js';
import { inputState, bindInput } from './input.js';
import { flipperState, drawFlippers } from './flippers.js';
import { slingState, drawSlings } from './slingshots.js';
import { bumperState, drawBumpers } from './bumpers.js';
import { laneState, drawLanes } from './lanes.js';
import { drawRails, drawRailLabels } from './rails.js';
import { drawRampValues } from './ramps.js';
import { drawPlunger } from './plunger.js';
import { drawSkillTiers } from './skillshot.js';
import { drawBankChoice } from './bank.js';
import { drawMultiballHud } from './multiball.js';
import { drawWizardHud } from './wizard.js';
import { drawBall } from './ball.js';
import { drawEffects } from './effects.js';
import { drawBackdrop } from './backdrop.js';
import { drawTable } from './table.js';
import { drawDiamondArt } from './table-art.js';
import { drawForeground } from './foreground.js';
import { drawHud } from './hud.js';
import { drawScorebook } from './scorebook.js';
import { drawTour, drawChase } from './panels.js';
import { drawBallSave } from './ballsave.js';
import { drawTilt } from './controls.js';
import { drawProof, drawGameOver } from './proof.js';
import { shotFromUrl, applyShot } from './shots.js';
import { tick } from './gameflow.js';
import { unlockAudio } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const s = freshState();
const g = {
  inp: inputState(),
  flippers: flipperState(),
  slings: slingState(),
  bumpers: bumperState(),
  lanes: laneState(),
  finish() { s.over = true; },
};
// Debug handle for live playtests (flipper / ball state checks).
window.__walkoff = { s, g };
bindInput(g.inp, canvas, () => unlockAudio(), () => {});

const shot = shotFromUrl();
if (shot) applyShot(s, g.flippers, shot);

function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(canvas.clientWidth * dpr);
  canvas.height = Math.floor(canvas.clientHeight * dpr);
}
window.addEventListener('resize', resize);
resize();

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.033, (now - last) / 1000);
  last = now;
  if (!s.staged && !s.over) tick(s, g, dt);
  if (s.over && g.inp.restart) {
    g.inp.restart = false;
    Object.assign(s, freshState());
    g.flippers.left.angle = 0.52; g.flippers.right.angle = -0.52;
  }
  render(now / 1000);
  requestAnimationFrame(frame);
}
function render(t) {
  const scale = Math.min(canvas.width / W, canvas.height / H);
  const ox = (canvas.width - W * scale) / 2;
  const oy = (canvas.height - H * scale) / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0a1420';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  drawBackdrop(ctx, t);
  drawTable(ctx);
  drawDiamondArt(ctx);
  drawRails(ctx, s);
  drawLanes(ctx, s, g.lanes);
  drawBumpers(ctx, g.bumpers);
  drawSlings(ctx, g.slings);
  drawBankChoice(ctx, s);
  drawRampValues(ctx, s);
  drawSkillTiers(ctx, s);
  drawPlunger(ctx, s);
  drawHud(ctx, s);
  drawTour(ctx, s, 596, 400);
  drawChase(ctx, s, 596, 510);
  drawBallSave(ctx, s, 596, 630);
  drawScorebook(ctx, s, 66, 720);
  drawTilt(ctx, s, 60, 1225);
  drawRailLabels(ctx, s);
  drawMultiballHud(ctx, s, 300, 250);
  drawWizardHud(ctx, s, 560, 250);
  drawBall(ctx, s);
  drawFlippers(ctx, g.flippers);
  drawEffects(ctx, s);
  drawForeground(ctx, s);
  if (s.staged === 'proof') drawProof(ctx, s);
  if (s.over) drawGameOver(ctx, s);
  const status = document.getElementById('status');
  if (status) status.textContent = `Score ${s.score}. Inning ${s.inning} of 9. Balls ${s.balls}. Multiplier x${s.mult}.`;
}
requestAnimationFrame(frame);
