// "Samson and the Pillars" solids for the checkers (camera must not enter, people must not walk through) + gate waivers.
import {COUCH, LOOM, MILL, TX} from './stage';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [COUCH[0] - 1.3, COUCH[0] + 1.3, 0, 0.45, COUCH[2] - 0.45, COUCH[2] + 0.45, 'couch'],
  [LOOM[0] - 0.7, LOOM[0] + 0.7, 0, 0.3, LOOM[2] - 0.3, LOOM[2] + 0.3, 'loom'],
  [-6.2, 6.2, 0, 3.2, -4.2, -3.8, 'house back wall'],
  [MILL[0] - 0.8, MILL[0] + 0.8, 0, 0.5, MILL[2] - 0.8, MILL[2] + 0.8, 'mill'],
  [MILL[0] - 6, MILL[0] + 6, 0, 4, -4.75, -4.25, 'prison back wall'],
  [TX - 1.45, TX - 0.75, 0, 0.4, -1.85, -1.15, 'left pillar'],
  [TX + 0.75, TX + 1.45, 0, 0.4, -1.85, -1.15, 'right pillar'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[3] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
