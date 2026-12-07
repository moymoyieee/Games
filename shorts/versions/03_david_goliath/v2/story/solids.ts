// "The Cheese Delivery Boy" solids for the checkers (camera must not enter, people must not walk through) + gate waivers.
import {HX, SX, TABLE, TALLY, RACK} from './stage';
type Box = [number, number, number, number, number, number, string];
const VALLEY: Box[] = [
  [TALLY[0] - 0.15, TALLY[0] + 0.15, 0, 1.8, TALLY[2] - 0.1, TALLY[2] + 0.1, 'tally post'], [RACK[0] - 0.75, RACK[0] + 0.75, 0, 1.1, RACK[2] - 0.4, RACK[2] + 0.4, 'spear rack'],
  [-6.6, -4.4, 0, 2.2, 12.4, 14.6, 'tent A'], [-3.5, -1.3, 0, 2.2, 13.9, 16.1, 'tent B'], [1.1, 3.3, 0, 2.2, 13.3, 15.5, 'tent C'], [4.3, 6.5, 0, 2.2, 12.1, 14.3, 'tent D'],
];
const HOME: Box[] = [
  [HX - 3.2, HX + 0.8, 0, 2.4, -5.7, -2.7, 'house'], [TABLE[0] - 0.65, TABLE[0] + 0.65, 0, 0.5, TABLE[2] - 0.3, TABLE[2] + 0.3, 'table'],
];
const TENT: Box[] = [
  [SX - 3.1, SX + 3.1, 0, 2.9, -2.3, -2.1, 'tent back'], [SX - 3.1, SX - 2.9, 0, 2.9, -2.2, 0.8, 'tent left'], [SX + 2.9, SX + 3.1, 0, 2.9, -2.2, 0.8, 'tent right'],
  [SX - 3.1, SX + 3.1, 2.95, 3.6, -2.3, 0.9, 'tent roof'],
];
export const SOLIDS: Box[] = [...VALLEY, ...HOME, ...TENT];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
