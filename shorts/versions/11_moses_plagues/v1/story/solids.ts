// "Moses Ep. 3" solids for the checkers (camera must not enter, people must not walk through) + gate waivers.
import {PX, THOUSES, GHOUSES} from './stage';
type Box = [number, number, number, number, number, number, string];
const house = (p: [number, number, number], i: number): Box => [p[0] - 1.5, p[0] + 1.5, 0, 2.2, p[2] - 1.3, p[2] + 1.3, 'mud house ' + i];
export const SOLIDS: Box[] = [
  [PX - 8, PX + 8, 0, 4.8, -5.2, -4.8, 'palace back wall'],
  [PX - 1.7, PX + 1.7, 0, 0.3, -4.2, -2.2, 'dais'],
  ...THOUSES.map(house), ...GHOUSES.map(house),
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[3] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'who1', kind: 'CROP', why: 'intentional whip pan from the hall to the brick field: Pharaoh leaves frame during the whip'},
  {key: 'end1', kind: 'CROP', why: 'intentional whip pan from the hall to the desert: Pharaoh leaves frame during the whip'},
];
