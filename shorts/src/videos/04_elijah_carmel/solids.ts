// "Fire from Heaven" solids for the checkers (camera must not enter, people must not walk through) + gate waivers.
import {BA, EA, WELL, IDOL, JARS} from './stage';
type Box = [number, number, number, number, number, number, string];
const ALT = (c: number[], n: string): Box => [c[0] - 0.7, c[0] + 0.7, 0, 0.4, c[2] - 0.5, c[2] + 0.5, n];
export const SOLIDS: Box[] = [
  ALT(BA, "Baal's altar"), ALT(EA, "Elijah's altar"),
  [JARS[0] - 0.45, JARS[0] + 0.45, 0, 0.5, JARS[2] - 0.45, JARS[2] + 0.45, 'jars'],
  [WELL[0] - 0.7, WELL[0] + 0.7, 0, 1.4, WELL[2] - 0.7, WELL[2] + 0.7, 'well'],
  [IDOL[0] - 0.5, IDOL[0] + 0.5, 0, 0.8, IDOL[2] - 0.5, IDOL[2] + 0.5, 'idol'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
