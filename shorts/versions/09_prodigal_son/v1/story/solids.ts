// "The Prodigal Son" solids for the checkers (camera must not enter, people must not walk through) + gate waivers.
import {HOUSE, TABLE, FEAST, TROUGH} from './stage';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [HOUSE[0] - 2, HOUSE[0] + 2, 0, 2.3, HOUSE[2] - 1.5, HOUSE[2] + 1.5, 'farm house'],
  [TABLE[0] - 1.5, TABLE[0] + 1.5, 0, 0.5, TABLE[2] - 0.4, TABLE[2] + 0.4, 'party table'],
  [FEAST[0] - 1.5, FEAST[0] + 1.5, 0, 0.5, FEAST[2] - 0.4, FEAST[2] + 0.4, 'feast table'],
  [TROUGH[0] - 0.65, TROUGH[0] + 0.65, 0, 0.3, TROUGH[2] - 0.21, TROUGH[2] + 0.21, 'trough'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[3] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
