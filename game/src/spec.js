// Staged screenshot states. The cover freezes a run MID-RUN — progress
// lit, never zero — and the inning pips advance shot to shot: 3, then 5,
// then 9 with the wizard lit, then the proof document.
export const SHOTS = {
  cover: {
    score: 168000, inning: 3, bases: [true, true, false], tour: 3, toursDone: 1,
    mult: 3, locks: 2, banked: 96000, atRisk: 72000, ballsCount: 2, strikes: 1,
    bumpersHit: 24, lineRides: 2, cfRides: 1, railRides: 1, rampValue: 15000,
    mbJackpots: 0, woJackpots: 0, balls: 3, ballSave: 0, kickback: false,
    ball: { x: 470, y: 780 }, trail: [{ x: 510, y: 700 }, { x: 540, y: 620 }, { x: 560, y: 540 }],
    popup: '+15,000 FASTBALL', flipper: 'left',
    log: ['FASTBALL +15,000', '1B LINE +5,000', 'MOUND BUMPER +500', 'CENTER FIELD +8,000', 'BASE LOADED +2,000'],
  },
  aim: {
    score: 320000, inning: 5, bases: [true, false, true], tour: 4, toursDone: 2,
    mult: 4, locks: 3, banked: 210000, atRisk: 110000, ballsCount: 1, strikes: 0,
    bumpersHit: 36, lineRides: 4, cfRides: 2, railRides: 2, rampValue: 25000,
    mbJackpots: 0, woJackpots: 0, balls: 3, ballSave: 5, kickback: true,
    ball: { x: 380, y: 660 }, trail: [{ x: 340, y: 740 }, { x: 310, y: 820 }, { x: 290, y: 900 }],
    popup: '+25,000 RAMP x3', flipper: 'right',
    log: ['RAMP RIDE +25,000', 'KICKBACK LIT', 'LOCK 3/3 +10,000', 'MOUND BUMPER +500', 'TOUR 4/5 +5,000'],
  },
  wizard: {
    score: 540000, inning: 9, bases: [true, true, true], tour: 2, toursDone: 2,
    mult: 5, locks: 3, banked: 380000, atRisk: 160000, ballsCount: 3, strikes: 2,
    bumpersHit: 44, lineRides: 6, cfRides: 3, railRides: 3, rampValue: 50000,
    mbJackpots: 1, woJackpots: 0, balls: 3, ballSave: 0, kickback: true,
    wizardLit: true, wizardStep: 0, wizardTime: 18, phase: 'wizard',
    ball: { x: 350, y: 820 }, trail: [{ x: 390, y: 740 }, { x: 420, y: 660 }, { x: 440, y: 580 }],
    popup: '+250,000 JACKPOT', flipper: 'left',
    log: ['JACKPOT +250,000', '9TH INNING — WIZARD ARMED', 'HOME RUN +25,000', 'TOUR 2/5 +5,000', 'MOUND BUMPER +500'],
  },
  proof: {
    score: 1050000, inning: 9, bases: [true, true, true], tour: 0, toursDone: 3,
    mult: 5, locks: 3, banked: 1050000, atRisk: 0, ballsCount: 0, strikes: 0,
    bumpersHit: 48, lineRides: 6, cfRides: 3, railRides: 3, rampValue: 50000,
    mbJackpots: 1, woJackpots: 1, balls: 3, ballSave: 0, kickback: true,
    wizardLit: true, wizardStep: 1, wizardTime: 0, phase: 'wizard',
    ball: { x: 450, y: 620 }, trail: [{ x: 470, y: 700 }, { x: 490, y: 780 }, { x: 510, y: 860 }],
    popup: '+500,000 WALK-OFF', flipper: 'right',
    log: ['WALK-OFF +500,000', 'JACKPOT +250,000', 'TOUR COMPLETE +75,000', 'HOME RUN +25,000', '9TH INNING DONE'],
  },
};
