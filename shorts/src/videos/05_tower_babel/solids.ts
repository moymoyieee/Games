// "The Tower of Babel" solids for the checkers (camera must not enter, people must not walk through) + gate waivers.
import {TP, STACK, KILN, TAR} from './stage';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [TP[0] - 6, TP[0] + 6, 0, 0.3, TP[2] - 6, TP[2] + 6, 'tower'],
  [STACK[0] - 0.6, STACK[0] + 0.6, 0, 0.3, STACK[2] - 0.5, STACK[2] + 0.5, 'bricks'],
  [KILN[0] - 1.0, KILN[0] + 1.0, 0, 1.2, KILN[2] - 1.0, KILN[2] + 1.0, 'kiln'],
  [TAR[0] - 0.35, TAR[0] + 0.35, 0, 0.4, TAR[2] - 0.35, TAR[2] + 0.35, 'tar pot'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[3] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
