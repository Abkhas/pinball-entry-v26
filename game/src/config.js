// Table geometry and physics constants for WALK-OFF.
// Logical table is 900 x 1350. The dome is a full-width ellipse so the
// plunger lane is part of the orbit; no wall crosses the plunger lane.
export const W = 900, H = 1350;
export const GRAV = 1500;
export const MAXV = 1800;
export const BALL_R = 20;
export const RESTITUTION = 0.42;
export const FLIP_LEN = 118;
export const FLIP_REST = 0.52;      // radians from horizontal, down
export const FLIP_UP = -0.55;
export const FLIP_SPEED = 26;       // rad/s snap
export const FLIP_L = { x: 320, y: 1196 };
export const FLIP_R = { x: 580, y: 1196 };
export const DRAIN_Y = 1290;
export const PLUNGE_X = 824;
export const PLUNGE_REST_Y = 1180;
export const WALL_L = 48, WALL_R = 792, LANE_R = 852;
export const DOME = { cx: 450, cy: 340, rx: 402, ry: 296 };
export const MOUND = [
  { x: 360, y: 545, r: 36 }, { x: 540, y: 545, r: 36 }, { x: 450, y: 452, r: 36 },
];
export const BASES = [
  { id: 0, name: '1B', x: 692, y: 706, r: 27 },
  { id: 1, name: '2B', x: 450, y: 372, r: 27 },
  { id: 2, name: '3B', x: 208, y: 706, r: 27 },
];
export const SLING_L = { x: 252, y: 1006, w: 96, h: 84 };
export const SLING_R = { x: 648, y: 1006, w: 96, h: 84 };
export const DUGOUT = { x: 148, y: 896, r: 32 };
export const HR_ENTRY = { x: 752, y: 896, r: 32 };
export const INNING_RULES = [
  'MULTIPLIER x2', 'BALL SAVE +5s', 'BUMPERS PAY DOUBLE', 'EXTRA NUDGE',
  'KICKBACK LIT', 'RAMP VALUES x3', '7TH-INNING STRETCH: EXTRA BALL',
  'JACKPOT WINDOW OPENS', 'WALK-OFF WIZARD ARMED',
];
export const JACKPOT_MB = 250000;
export const JACKPOT_WO = 500000;
export const RIVAL = [
  { name: 'SLUGGER SAM', score: 240000 },
  { name: 'YOU', score: 168000 },
  { name: 'ACE', score: 95000 },
  { name: 'ROOKIE RAE', score: 52000 },
  { name: 'COACH', score: 21000 },
];
