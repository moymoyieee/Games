// "Baby Moses" solids for the checkers (camera must not enter, people must not walk through) + gate waivers.
import {HX, PX} from './stage';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [HX - 5, HX + 5, 0, 2.8, -3.7, -3.3, 'home back wall'],
  [HX - 3.4, HX - 1.8, 0, 0.4, -3.2, -2.4, 'bench'],
  [PX - 8, PX + 8, 0, 4.8, -5.2, -4.8, 'palace back wall'],
  [PX - 1.7, PX + 1.7, 0, 0.3, -4.2, -2.2, 'dais'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[3] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
