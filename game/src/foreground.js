// Foreground: the front apron rail, the crowd strip, the bat rack, the
// concession stand and the dugout roof — the lower-half density that fills
// the flipper zone so no stretch of felt sits bare.
import { PAL } from './palette.js';

export function drawForeground(ctx, s) {
  ctx.save();
  // bat rack, low-left on the wall
  ctx.fillStyle = '#5c3a1a';
  ctx.fillRect(58, 880, 16, 220);
  for (let i = 0; i < 4; i++) {
    const y = 900 + i * 46;
    ctx.strokeStyle = '#d9b380'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(66, y); ctx.lineTo(66, y + 34); ctx.stroke();
    ctx.fillStyle = '#8a5c2a';
    ctx.beginPath(); ctx.arc(66, y, 5, 0, Math.PI * 2); ctx.fill();
  }
  // concession stand, low-right
  ctx.fillStyle = '#7a2e2e';
  ctx.fillRect(700, 1060, 130, 90);
  ctx.fillStyle = '#f8f6ee';
  ctx.fillRect(700, 1060, 130, 16);
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('CONCESSIONS', 765, 1073);
  ctx.fillStyle = '#f8f6ee'; ctx.font = '11px sans-serif';
  ctx.fillText('HOT DOGS · PEANUTS', 765, 1096);
  ctx.fillText('CRACKER JACK', 765, 1114);
  ctx.fillStyle = '#f5c542';
  ctx.fillRect(712, 1126, 106, 6);
  // crowd strip on the apron
  const crowd = 12 + s.toursDone * 12 + s.inning * 2;
  ctx.fillStyle = '#0d1b2e';
  ctx.fillRect(48, 1272, 804, 58);
  for (let i = 0; i < 48; i++) {
    const x = 60 + i * 17;
    const lit = i < crowd;
    ctx.fillStyle = lit ? ['#f5c542', '#e23b3b', '#f8f6ee', '#7ab8ff'][i % 4] : '#22344a';
    ctx.beginPath(); ctx.arc(x, 1300, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(x - 6, 1306, 12, 14);
  }
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(`CROWD ${Math.min(48, crowd)}/48${crowd >= 48 ? ' — FULL HOUSE' : ''}`, 60, 1288);
  // front rail
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(48, 1268); ctx.lineTo(852, 1268); ctx.stroke();
  ctx.restore();
}
