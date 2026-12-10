// "Moses Ep. 4: The Red Sea" (Exodus 13:17-15:21) staging: who / what is where per frame.
// Places along x: the Red Sea at the origin (near shore z > -4, far shore z < -40), the desert road at DX, Pharaoh's hall at PX with the chariot run at CX beside it.
import {TOTAL, shotAt, W, T, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {SkyK} from '../../engine/kits/elah/paint';
import type {BubbleK} from '../../engine/kits/babel/babel';
import {SHOT_REAL} from './timeline';
export {TOTAL, shotAt};

export const DX = -80, PX = 80, CX = PX - 18;
export const Z0 = -4, Z1 = -40;            // near and far shore of the sea
export const FAR = Z1 - 3;                 // where the people stand on the far shore

export type Loc = 'sea' | 'desert' | 'palace';
export type Car = {p: V3; face: 1 | -1; run: boolean; wheel: boolean; tilt: number};
export type CrowdP = {p: V3; w: number; seed: number; bob: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; sky: SkyK; open: number; crash: number; chariots: Car[]; wheel: {p: V3; roll: number} | null;
  pillar: {p: V3; kind: 'cloud' | 'fire'} | null; crowds: CrowdP[]; sheep: [V3, 1 | -1, boolean][];
  bubble: {k: BubbleK; life: number; p: V3} | null};

const P = (who: PersonP['who'], p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
const Wn = (shot: string, word: string, n = 1) => Math.round((T(shot, word, n) - SHOT_REAL[shot]) * 30);
const len = (shot: string, next: string) => Math.round((SHOT_REAL[next] - SHOT_REAL[shot]) * 30);

// the near shore: the family in front, the crowd behind them toward the water
type Who = PersonP['who'];
const SHORE: [Who, V3][] = [['mosesherd', [0.3, 0, -2.6]], ['aaron', [-0.7, 0, -2.2]], ['miriam', [-1.7, 0, -1.6]], ['slave1', [1.4, 0, -1.8]],
  ['slave2', [2.3, 0, -1.2]], ['hebkid', [1.6, 0, -0.7]], ['jochebed', [-2.6, 0, -1.0]]];
const SHORE_CROWDS: CrowdP[] = [{p: [-4.6, 0, -3.2], w: 6, seed: 1, bob: false}, {p: [4.8, 0, -3.3], w: 6, seed: 2, bob: false}, {p: [-8.4, 0, -1.8], w: 5, seed: 3, bob: false}];
const ARMY: V3[] = [[12.5, 0, -1.4], [15.2, 0, -2.4], [17.6, 0, -1.0], [19.8, 0, -2.6]];
const army = (u = 1, run = false): Car[] => ARMY.map((q, i) => ({p: [q[0] + 10 * (1 - u), 0, q[2]], face: -1, run: run && u < 1, wheel: true, tilt: 0}));
const SEAV: V3 = [0, 1.0, -12];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'sea', sky: 'evening', open: 0, crash: 0, chariots: [], wheel: null, pillar: null, crowds: [], sheep: [], bubble: null};
  const shore = (o: (who: Who) => Partial<PersonP>) => { for (const [who, q] of SHORE) Pp.push(P(who, q, o(who))); st.crowds = SHORE_CROWDS; };
  switch (n) {
    case 'hook': {   // The sea in front. Pharaoh's army behind. Nowhere to run.
      const ph = W('hook', 'army') - 8;
      st.chariots = army(ease(cl((lf - ph + 20) / 60)), true);
      shore((w) => ({act: w === 'hebkid' ? 'hide' : 'idle', expr: 'worried', propR: w === 'mosesherd' ? 'staff' : undefined, gaze: lf < ph ? SEAV : [14, 1.0, -1.8]}));
      break; }
    case 'cloud': {   // God led His people out of Egypt with a pillar of cloud by day, and a pillar of fire by night.
      st.loc = 'desert';
      const an = W('cloud', 'and');
      st.sky = lf < an ? 'day' : 'night';
      st.pillar = {p: [DX - 5.0, 0, -5.0], kind: lf < an ? 'cloud' : 'fire'};
      const u = cl(lf / len('cloud', 'chase')), sh = -2.4 * u;
      const walk = (who: Who, x: number, z: number, o: Partial<PersonP> = {}) => Pp.push(P(who, [DX + x + sh, 0, z], {act: 'walk', expr: 'happy', view: 'side', dir: -1, gaze: [DX - 10, 1.2, -4], ...o}));
      walk('mosesherd', -1.4, -2.0, {propR: 'staff', expr: 'proud'});
      walk('aaron', -0.6, -2.7);
      walk('miriam', 0.4, -1.8);
      walk('slave1', 1.2, -2.6);
      walk('hebkid', 1.9, -1.9);
      st.crowds = [{p: [DX + 3.8 + sh, 0, -3.6], w: 6, seed: 4, bob: true}, {p: [DX + 0.6 + sh, 0, -5.2], w: 7, seed: 5, bob: true}];
      st.sheep = [[[DX + 2.8 + sh, 0, -1.6], -1, true]];
      break; }
    case 'chase': {   // But Pharaoh changed his mind. He chased them with six hundred chariots.
      st.loc = 'palace'; st.sky = 'day';
      const he = W('chase', 'he');
      Pp.push(P('pharaoh', [PX + 0.2, 0, -1.7], {...seq(lf, [[0, 'cross', 'angry'], [W('chase', 'mind') - 4, 'point', 'rage']]), talk: talkIn(lf, W('chase', 'mind') - 2, he - 4), gaze: [PX - 2.8, 1.2, -1.2]}));
      if (lf < he - 4) {
        Pp.push(P('guard1', [PX - 2.8, 0, -1.2], {act: 'idle', expr: 'worried', propR: 'spear', gaze: [PX + 0.2, 1.3, -1.7]}));
        Pp.push(P('guard2', [PX + 3.0, 0, -1.6], {act: 'idle', expr: 'angry', propR: 'spear', gaze: [PX + 0.2, 1.3, -1.7]}));
      }
      const u = cl((lf - he + 6) / 120);
      st.chariots = [[3.0, -2.0], [5.6, -3.2], [7.8, -1.6], [10.2, -2.8], [12.4, -1.8]].map(([x, z]) => ({p: [CX + x - 8 * u, 0, z] as V3, face: -1 as const, run: true, wheel: true, tilt: 0}));
      break; }
    case 'trap': {   // The people were trapped at the Red Sea, and cried out in fear.
      const cr = W('trap', 'cried');
      st.chariots = army();
      shore((w) => ({...seq(lf, [[0, 'idle', 'worried'], [cr - 4, w === 'hebkid' || w === 'jochebed' ? 'hide' : w === 'mosesherd' ? 'idle' : 'shout', w === 'mosesherd' ? 'neutral' : 'shock']]),
        propR: w === 'mosesherd' ? 'staff' : undefined, talk: w !== 'mosesherd' && talkIn(lf, cr, cr + 24), gaze: [14, 1.0, -1.8]}));
      break; }
    case 'still': {   // Moses said, "Do not be afraid. Stand still, and see the salvation of the Lord."
      st.chariots = army();
      const sd = W('still', 'stand'), sv = W('still', 'salvation');
      shore((w) => (w === 'mosesherd'
        ? {...seq(lf, [[0, 'present', 'proud'], [sd, 'idle', 'proud'], [sv, 'point', 'happy']]), propR: 'staff', talk: talkIn(lf, W('still', 'do') - 2, len('still', 'fire') - 10), gaze: 'cam'}
        : {act: 'idle', expr: lf < sv ? 'worried' : 'surprised', gaze: [0.3, 1.3, -2.6]}));
      break; }
    case 'fire': {   // The pillar moved behind them, between Israel and the army.
      st.sky = 'night';
      st.chariots = army();
      const u = ease(cl((lf - 6) / 70));
      st.pillar = {p: lerpV([-3.6, 0, -3.4], [8.2, 0, -1.6], u), kind: 'fire'};
      shore((w) => ({act: 'idle', expr: 'surprised', propR: w === 'mosesherd' ? 'staff' : undefined, gaze: [st.pillar!.p[0], 2.5, st.pillar!.p[2]]}));
      break; }
    case 'split': {   // Moses stretched out his hand over the sea. All night a strong east wind blew... and the waters split in two!
      st.sky = 'night';
      st.chariots = army(); st.pillar = {p: [8.2, 0, -1.6], kind: 'fire'};
      const wi = W('split', 'wind'), tw = W('split', 'two');
      st.open = ease(cl((lf - wi + 10) / (tw + 8 - wi + 10)));
      shore((w) => (w === 'mosesherd'
        ? {...seq(lf, [[0, 'idle', 'proud'], [W('split', 'stretched') - 4, 'point', 'proud']]), propR: 'staff', gaze: SEAV}
        : {act: 'idle', expr: lf < tw ? 'worried' : 'shock', gaze: SEAV}));
      Pp[0].p = [0, 0, -3.4];
      break; }
    case 'cross': {   // Israel walked through on dry ground, with a wall of water on each side.
      st.sky = 'night'; st.open = 1; st.pillar = {p: [8.2, 0, -1.6], kind: 'fire'}; st.chariots = army();
      const u = cl(lf / len('cross', 'follow'));
      const go = (who: Who, x: number, z: number, o: Partial<PersonP> = {}) => Pp.push(P(who, [x, 0, z - 9 * u], {act: 'walk', expr: 'happy', view: 'back', gaze: [x, 1.2, -40], ...o}));
      go('mosesherd', 0.2, -5.0, {propR: 'staff', expr: 'proud'});
      go('aaron', -1.0, -4.2);
      go('miriam', 1.2, -3.6);
      go('slave1', -0.4, -2.8);
      go('slave2', 0.9, -2.2);
      go('hebkid', 0.2, -1.6, {act: 'walk', view: 'side', dir: -1, gaze: [-3, 2, -3]});
      st.crowds = [{p: [-0.2, 0, -0.4 - 9 * u], w: 5, seed: 6, bob: true}, {p: [0.4, 0, 1.4 - 9 * u], w: 5, seed: 7, bob: true}];
      break; }
    case 'follow': {   // The Egyptians followed them in... and their chariot wheels came off.
      st.sky = 'morning'; st.open = 1;
      const wh = W('follow', 'wheels');
      const u = cl(lf / wh), stop = lf >= wh;
      st.chariots = [[-1.2, -6.0], [1.2, -8.2], [-0.6, -10.6]].map(([x, z], i) => ({p: [x, 0, z - 5 * u] as V3, face: -1 as const, run: !stop, wheel: !(stop && i === 1), tilt: stop && i === 1 ? 0.22 : 0}));
      if (stop) st.wheel = {p: [1.2 + 1.4 * ease(cl((lf - wh) / 30)), 0, -13.4], roll: -(lf - wh) * 0.12 * (1 - cl((lf - wh) / 30))};
      st.crowds = [{p: [0, 0, FAR - 1], w: 8, seed: 6, bob: false}];
      break; }
    case 'close': {   // Moses stretched out his hand again, and the sea came crashing back.
      st.sky = 'morning';
      const cr = W('close', 'crashing');
      st.open = 1 - ease(cl((lf - cr + 6) / 18));
      st.crash = cl((lf - cr + 6) / 40);
      if (st.open > 0.45) st.chariots = [[-1.2, -14], [1.2, -16.2], [-0.6, -18.6]].map(([x, z], i) => ({p: [x, 0, z] as V3, face: -1 as const, run: false, wheel: i !== 1, tilt: i === 1 ? 0.22 : 0}));
      const SV: V3 = [0, 1.0, -20];
      Pp.push(P('mosesherd', [0.2, 0, FAR + 1.2], {...seq(lf, [[0, 'idle', 'proud'], [W('close', 'stretched') - 4, 'point', 'proud']]), propR: 'staff', view: 'back', gaze: SV}));
      Pp.push(P('aaron', [-1.2, 0, FAR], {act: 'idle', expr: lf < cr ? 'worried' : 'shock', view: 'back', gaze: SV}));
      Pp.push(P('miriam', [1.5, 0, FAR - 0.4], {act: 'idle', expr: lf < cr ? 'worried' : 'shock', view: 'back', gaze: SV}));
      st.crowds = [{p: [-4.5, 0, FAR - 1.2], w: 6, seed: 8, bob: false}, {p: [4.6, 0, FAR - 1.4], w: 6, seed: 9, bob: false}];
      break; }
    case 'sing': {   // Israel was safe. Miriam took her tambourine, and everyone sang to the Lord.
      st.sky = 'morning';
      const mi = W('sing', 'miriam'), ev = W('sing', 'everyone');
      const C: V3 = [0, 1.5, FAR + 6];
      Pp.push(P('mosesherd', [-1.6, 0, FAR], {...seq(lf, [[0, 'idle', 'happy'], [ev, 'cheer', 'happy']]), propR: 'staff', gaze: 'cam'}));
      Pp.push(P('miriam', [0.0, 0, FAR + 0.4], {...seq(lf, [[0, 'idle', 'happy'], [mi, 'bounce', 'happy'], [ev, 'cheer', 'happy']]), talk: talkIn(lf, ev, 1e9), gaze: 'cam'}));
      Pp.push(P('hebkid', [1.0, 0, FAR + 0.6], {...seq(lf, [[0, 'idle', 'happy'], [mi + 10, 'bounce', 'happy']]), gaze: [0, 1.2, FAR + 0.4]}));
      Pp.push(P('slave2', [1.9, 0, FAR - 0.2], {...seq(lf, [[0, 'idle', 'happy'], [ev, 'cheer', 'happy']]), gaze: [0, 1.2, FAR + 0.4]}));
      Pp.push(P('aaron', [-2.6, 0, FAR - 0.4], {...seq(lf, [[0, 'laugh', 'happy'], [ev, 'cheer', 'happy']]), gaze: C}));
      st.crowds = [{p: [-4.8, 0, FAR - 1.6], w: 6, seed: 10, bob: lf >= ev - 10}, {p: [4.6, 0, FAR - 1.8], w: 6, seed: 11, bob: lf >= ev - 10}];
      break; }
    case 'end': {   // But in the desert, there was no food. Next: bread from heaven.
      st.loc = 'desert'; st.sky = 'drought';
      const nx = W('end', 'next');
      Pp.push(P('hebkid', [DX + 0.3, 0, -1.6], {...seq(lf, [[0, 'tired', 'sad'], [nx, 'idle', 'surprised']]), gaze: lf < nx ? [DX - 0.6, 1.2, -2.2] : [DX + 0.9, 1.9, -1.5]}));
      Pp.push(P('slave2', [DX - 0.6, 0, -2.2], {act: 'slump', expr: 'sad', gaze: [DX + 0.3, 0.9, -1.6]}));
      Pp.push(P('slave1', [DX + 1.6, 0, -2.6], {act: 'tired', expr: 'tired', sweat: true, gaze: [DX - 4, 1.2, -6]}));
      Pp.push(P('mosesherd', [DX - 2.4, 0, -2.8], {act: 'think', expr: 'worried', propR: 'staff', gaze: [DX - 2.4, 4, -8]}));
      st.crowds = [{p: [DX - 1.0, 0, -5.4], w: 8, seed: 12, bob: false}];
      st.bubble = {k: 'bread', life: cl((lf - nx + 6) / 50), p: [DX + 0.9, 1.45, -1.5]};
      break; }
  }
  void Wn;
  autoGaze(Pp, []);
  return st;
}
