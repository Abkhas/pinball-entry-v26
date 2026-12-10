// Table geometry as drawn walls: the full-width dome ellipse, the plunger
// lane, the outlane guides. Drawn first so every module paints on top.
import { WALL_L, WALL_R, LANE_R, DOME } from './config.js';
import { PAL } from './palette.js';

export function drawTable(ctx) {
  ctx.save();
  // playfield ground
  ctx.fillStyle = PAL.fieldDark;
  ctx.fillRect(0, 0, 900, 1350);
  // outfield grass arc under the dome
  ctx.beginPath();
  ctx.ellipse(DOME.cx, DOME.cy + 60, DOME.rx, DOME.ry, 0, Math.PI, 0);
  ctx.fillStyle = PAL.field; ctx.fill();
  // infield dirt diamond
  ctx.beginPath();
  ctx.moveTo(450, 1180); ctx.lineTo(692, 706); ctx.lineTo(450, 372); ctx.lineTo(208, 706);
  ctx.closePath();
  ctx.fillStyle = '#2a5a34'; ctx.fill();
  // home plate area
  ctx.beginPath(); ctx.ellipse(450, 1150, 150, 70, 0, 0, Math.PI * 2);
  ctx.fillStyle = PAL.dirt; ctx.fill();
  // dome wall: the outfield wall arcing across the full width
  ctx.beginPath();
  ctx.ellipse(DOME.cx, DOME.cy - 40, DOME.rx, DOME.ry * 0.62, 0, Math.PI, 0);
  ctx.lineWidth = 26; ctx.strokeStyle = '#0d1b2e'; ctx.stroke();
  ctx.lineWidth = 20; ctx.strokeStyle = '#1d4d2a'; ctx.stroke();
  ctx.lineWidth = 3; ctx.strokeStyle = PAL.gold; ctx.stroke();
  // side walls
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(WALL_L, 340); ctx.lineTo(WALL_L, 1240); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(WALL_R, 340); ctx.lineTo(WALL_R, 1240); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(LANE_R, 340); ctx.lineTo(LANE_R, 1240); ctx.stroke();
  // outlane guides
  ctx.strokeStyle = '#9aa7b5'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(WALL_L, 1150); ctx.lineTo(150, 1240); ctx.lineTo(300, 1268); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(WALL_R, 1150); ctx.lineTo(750, 1240); ctx.lineTo(600, 1268); ctx.stroke();
  // drain label
  ctx.fillStyle = '#ff9a9a'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('▼ DRAIN ▼', 450, 1332);
  ctx.restore();
}
