// A distinct synth voice per scored event — different pitch and timbre
// for bumper, ramp, lock, bank and jackpot — so no scored event is silent
// and the multiball voices stack.
let ac = null;
function ctx() {
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ac.state === 'suspended') ac.resume();
  return ac;
}
export function unlockAudio() { ctx(); }
function tone(freq, dur, type, gain, slideTo) {
  const a = ctx(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, a.currentTime);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, a.currentTime + dur);
  g.gain.setValueAtTime(gain, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur);
  o.connect(g).connect(a.destination);
  o.start(); o.stop(a.currentTime + dur);
}
export const VOICES = {
  bumper: () => tone(220, 0.09, 'square', 0.12),
  lane: () => tone(660, 0.12, 'sine', 0.14, 880),
  rail: () => { tone(440, 0.3, 'sawtooth', 0.1, 1320); },
  lock: () => { tone(523, 0.15, 'triangle', 0.16); setTimeout(() => tone(784, 0.2, 'triangle', 0.16), 90); },
  bank: () => { [660, 830, 990].forEach((f, i) => setTimeout(() => tone(f, 0.14, 'sine', 0.15), i * 70)); },
  jackpot: () => { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.25, 'square', 0.12), i * 80)); },
  flipper: () => tone(180, 0.05, 'square', 0.07),
  plunger: () => tone(150, 0.2, 'sawtooth', 0.09, 420),
  drain: () => tone(320, 0.5, 'sine', 0.12, 90),
  save: () => { tone(880, 0.12, 'sine', 0.14); setTimeout(() => tone(1174, 0.18, 'sine', 0.14), 100); },
  tilt: () => tone(110, 0.4, 'sawtooth', 0.14),
  wizard: () => { [392, 523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => tone(f, 0.3, 'triangle', 0.13), i * 70)); },
};
export function playVoice(name) {
  const v = VOICES[name];
  if (v) v();
}
