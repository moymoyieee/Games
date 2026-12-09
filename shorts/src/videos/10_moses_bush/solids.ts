// "Moses Ep. 2" solids for the checkers (camera must not enter, people must not walk through) + gate waivers.
import {PX, BUSH, TENT, WELL} from './stage';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [BUSH[0] - 0.6, BUSH[0] + 0.6, 0, 0.9, BUSH[2] - 0.6, BUSH[2] + 0.6, 'burning bush'],
  [PX - 8, PX + 8, 0, 4.8, -5.2, -4.8, 'palace back wall'],
  [PX - 1.7, PX + 1.7, 0, 0.3, -4.2, -2.2, 'dais'],
  [TENT[0] - 1.4, TENT[0] + 1.4, 0, 0.9, TENT[2] - 1.2, TENT[2] + 1.2, 'tent'],
  [WELL[0] - 0.7, WELL[0] + 0.7, 0, 0.8, WELL[2] - 0.7, WELL[2] + 0.7, 'well'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[3] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'recap0', kind: 'CROP', why: 'intentional whip pan from the palace to the brick field: the prince leaves frame during the whip'},
];
