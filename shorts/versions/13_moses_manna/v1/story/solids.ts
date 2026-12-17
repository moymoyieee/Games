// "Moses Ep. 5" solids for the checkers (camera must not enter, people must not walk through) + gate waivers.
import {TENTS} from './stage';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = TENTS.map(([p], i) => [p[0] - 1.4, p[0] + 1.4, 0, 1.6, p[2] - 1.2, p[2] + 1.2, 'tent ' + i] as Box);
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[3] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'hook1', kind: 'CROP', why: 'the camera whips onto the worm jar: the man enters frame during the whip'},
  {key: 'end0', kind: 'CROP', why: 'whip from Moses to the wide camp: Moses leaves frame during the whip'},
  {key: 'end2', kind: 'CROP', why: 'the camera whips onto the worm jar: the man enters frame during the whip'},
  {key: 'sabbath1', kind: 'CROP', why: 'whip to the Sabbath evening: the family enters frame during the whip'},
];
