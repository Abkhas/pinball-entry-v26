// Keyboard and mouse input. Z / slash = flippers, Space = plunger,
// N = nudge, R = restart after game over. Clicking the table halves
// fires the matching flipper.
export function inputState() {
  return {
    left: false, right: false, space: false, nudge: false,
    spaceDown: false, spaceUp: false, nudgeDown: false, restart: false,
  };
}
export function bindInput(inp, canvas, onSpace, onNudge) {
  const down = (e) => {
    if (e.code === 'KeyZ' || e.code === 'ArrowLeft') inp.left = true;
    if (e.code === 'Slash' || e.code === 'ArrowRight') inp.right = true;
    if (e.code === 'Space') { if (!inp.space) { inp.spaceDown = true; onSpace(true); } inp.space = true; e.preventDefault(); }
    if (e.code === 'KeyN') { if (!inp.nudge) { inp.nudgeDown = true; onNudge(); } inp.nudge = true; }
    if (e.code === 'KeyR') inp.restart = true;
  };
  const up = (e) => {
    if (e.code === 'KeyZ' || e.code === 'ArrowLeft') inp.left = false;
    if (e.code === 'Slash' || e.code === 'ArrowRight') inp.right = false;
    if (e.code === 'Space') { inp.space = false; inp.spaceUp = true; onSpace(false); }
    if (e.code === 'KeyN') inp.nudge = false;
  };
  window.addEventListener('keydown', down);
  window.addEventListener('keyup', up);
  canvas.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    if (x < 0.5) inp.left = true; else inp.right = true;
  });
  canvas.addEventListener('pointerup', () => { inp.left = false; inp.right = false; });
  return () => {
    window.removeEventListener('keydown', down);
    window.removeEventListener('keyup', up);
  };
}
