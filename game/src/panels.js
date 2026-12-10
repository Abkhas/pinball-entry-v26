// Side panels: the tour tracker and the chase card naming the rival.
// Tour: five lit stops; completing a tour pays a growing tour bonus.
import { pipLamp } from './palette.js';
import { highTable } from './bonus.js';

export const TOUR_STOPS = ['DUGOUT', 'MOUND', '1B LINE', 'CENTER', 'HOME RUN'];
export function tourStep(s) {
  s.tour++;
  if (s.tour >= 5) {
    s.tour = 0; s.toursDone++;
    const v = 25000 * s.toursDone;
    s.score += v; s.atRisk += v;
    return { complete: true, value: v };
  }
  return { complete: false, tour: s.tour };
}
export function drawTour(ctx, s, x, y) {
  ctx.save();
  ctx.fillStyle = 'rgba(10,20,32,0.88)';
  ctx.fillRect(x - 10, y - 24, 186, 84);
  ctx.strokeStyle = '#3a4a5c'; ctx.lineWidth = 2; ctx.strokeRect(x - 10, y - 24, 186, 84);
  ctx.fillStyle = '#f8f6ee'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('BALLPARK TOUR', x, y - 10);
  for (let i = 0; i < 5; i++) {
    pipLamp(ctx, x + 12 + i * 26, y + 8, 9, i < s.tour, 1);
  }
  ctx.fillStyle = '#ffe066'; ctx.font = '12px sans-serif';
  ctx.fillText(`${s.tour}/5  ·  NEXT TOUR PAYS ${(25000 * (s.toursDone + 1)).toLocaleString('en-US')}`, x, y + 36);
  ctx.fillStyle = '#8a7a5c'; ctx.font = '11px sans-serif';
  ctx.fillText(TOUR_STOPS[s.tour] + ' NEXT', x, y + 52);
  ctx.restore();
}
export function drawChase(ctx, s, x, y) {
  const rows = highTable(s);
  const sam = rows.find((r) => r.name === 'SLUGGER SAM');
  const you = rows.find((r) => r.name === 'YOU');
  const youLead = you.score > sam.score;
  ctx.save();
  ctx.fillStyle = 'rgba(16,29,51,0.92)';
  ctx.fillRect(x, y, 190, 96);
  ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 2; ctx.strokeRect(x, y, 190, 96);
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(youLead ? 'YOU LEAD THE CHASE' : 'CHASE SLUGGER SAM', x + 10, y + 20);
  ctx.fillStyle = '#f8f6ee'; ctx.font = '12px sans-serif';
  ctx.fillText(`#1  SLUGGER SAM  ${sam.score.toLocaleString('en-US')}`, x + 10, y + 42);
  ctx.fillStyle = '#ffe066'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(youLead
    ? `YOU  ${you.score.toLocaleString('en-US')}  —  ${(you.score - sam.score).toLocaleString('en-US')} CLEAR`
    : `YOU  ${you.score.toLocaleString('en-US')}  —  ${(sam.score - you.score).toLocaleString('en-US')} TO GO`, x + 10, y + 62);
  ctx.fillStyle = '#8a7a5c'; ctx.font = '11px sans-serif';
  ctx.fillText('BEAT A NAME, BANK ITS BOUNTY', x + 10, y + 82);
  ctx.restore();
}
