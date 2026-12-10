// "Moses Ep. 4" solids for the checkers (camera must not enter, people must not walk through) + gate waivers.
import {PX} from './stage';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [PX - 8, PX + 8, 0, 4.8, -5.2, -4.8, 'palace back wall'],
  [PX - 1.7, PX + 1.7, 0, 0.3, -4.2, -2.2, 'dais'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[3] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'split0', kind: 'CROP', why: 'intentional whip from Moses to the wide view of the sea: Moses leaves frame during the whip'},
  {key: 'hook2', kind: 'CROP', why: 'whip pan back from the chariots: the boy enters frame on the last whip frame'},
  {key: 'chase0', kind: 'CROP', why: 'intentional whip pan from the hall to the chariots: Pharaoh leaves frame during the whip'},
];
