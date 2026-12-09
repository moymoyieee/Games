// "Moses Ep. 3: The Ten Plagues" (Exodus 5-12) staging: who / what is where per frame.
// Places along x: the Nile at the origin, an Egyptian town at TX, Pharaoh's hall at PX (brick field BX and desert RX beside it), Goshen at GX.
import {TOTAL, shotAt, W, T, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {SkyK} from '../../engine/kits/elah/paint';
import {SHOT_REAL} from './timeline';
export {TOTAL, shotAt};

export const TX = -50, PX = 50, BX = PX + 16, RX = PX - 18, GX = 100;
export const HOUSE: V3 = [GX + 0.2, 0, -4.2];                  // the family's house in Goshen
export const DOOR: V3 = [HOUSE[0] + 0.45, 0, HOUSE[2] + 1.32]; // bottom centre of its door
export const GHOUSES: V3[] = [[GX - 4.4, 0, -5.0], HOUSE, [GX + 4.6, 0, -5.2], [GX - 8.8, 0, -5.6], [GX + 9.0, 0, -5.8]];
export const THOUSES: V3[] = [[TX - 4.2, 0, -6.2], [TX + 0.6, 0, -6.8], [TX + 5.2, 0, -6.2], [TX - 9.2, 0, -7.2], [TX + 9.8, 0, -7.2]];
export const COWS: [V3, 1 | -1][] = [[[TX - 2.2, 0, -3.6], 1], [[TX + 2.4, 0, -4.0], -1]];

export type Loc = 'river' | 'town' | 'palace' | 'goshen';
export type Snk = {p: V3; k: number; face: 1 | -1};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; sky: SkyK; dark: number; blood: number; snakes: Snk[]; staffs: V3[]; frogs: number; lice: number; flies: number; cows: boolean;
  hail: number; hailGround: number; locusts: number; crops: number; doors: number; pass: number; sheep: [V3, 1 | -1, boolean][]};

const P = (who: PersonP['who'], p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
const Wn = (shot: string, word: string, n = 1) => Math.round((T(shot, word, n) - SHOT_REAL[shot]) * 30);
const len = (shot: string, next: string) => Math.round((SHOT_REAL[next] - SHOT_REAL[shot]) * 30);

// the hall: Pharaoh in front of the dais, Moses and Aaron to his left
const PH: V3 = [PX + 0.2, 0, -1.7], MO: V3 = [PX - 1.9, 0, -0.3], AA: V3 = [PX - 1.0, 0, 0.1];
const PHG: V3 = [PH[0], 1.3, PH[2]], MOG: V3 = [MO[0], 1.2, MO[2]];
const court = (Pp: PersonP[], mag = false) => {
  Pp.push(P('guard1', [PX - 3.0, 0, -1.9], {act: 'idle', expr: 'neutral', propR: 'spear', gaze: MOG}));
  Pp.push(P('guard2', [PX + 3.3, 0, -1.9], {act: 'idle', expr: 'angry', propR: 'spear', gaze: MOG}));
  if (mag) return;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'palace', sky: 'day', dark: 0, blood: 0, snakes: [], staffs: [], frogs: 0, lice: 0, flies: 0, cows: false,
    hail: 0, hailGround: 0, locusts: 0, crops: 0, doors: 0, pass: 0, sheep: []};
  switch (n) {
    case 'hook': {   // Ten plagues. Ten chances. And Pharaoh still said no.
      const ph = W('hook', 'pharaoh'), no = W('hook', 'no');
      court(Pp);
      Pp.push(P('pharaoh', PH, {...seq(lf, [[0, 'cross', 'smug'], [ph, 'cross', 'angry'], [no - 3, 'shout', 'rage']]), talk: talkIn(lf, no - 2, no + 14), gaze: lf < ph ? 'cam' : MOG}));
      Pp.push(P('mosesherd', MO, {act: 'idle', expr: 'neutral', propR: 'staff', gaze: PHG}));
      Pp.push(P('aaron', AA, {act: 'idle', expr: 'worried', gaze: PHG}));
      break; }
    case 'go': {   // Moses and his brother Aaron stood before Pharaoh: "God says, let my people go!"
      const gd = W('go', 'god'), go = W('go', 'go');
      court(Pp);
      const u = ease(cl(lf / 50));
      Pp.push(P('pharaoh', PH, {act: 'cross', expr: 'smug', gaze: MOG}));
      Pp.push(P('mosesherd', lerpV([PX - 3.8, 0, 0.4], MO, u), {...seq(lf, [[0, 'walk', 'neutral'], [50, 'idle', 'proud'], [go - 4, 'point', 'proud']]), propR: 'staff', view: u < 1 ? 'side' : 'auto', dir: 1, gaze: PHG}));
      Pp.push(P('aaron', lerpV([PX - 2.9, 0, 0.8], AA, u), {...seq(lf, [[0, 'walk', 'neutral'], [50, 'idle', 'neutral'], [gd, 'present', 'proud']]), view: u < 1 ? 'side' : 'auto', dir: 1, talk: talkIn(lf, gd - 2, go + 12), gaze: PHG}));
      break; }
    case 'who': {   // "Who is the Lord? I will not let Israel go." And he made the slaves work even harder.
      const wh = W('who', 'who'), no = W('who', 'not'), an = W('who', 'and');
      court(Pp);
      Pp.push(P('pharaoh', PH, {...seq(lf, [[0, 'idle', 'smug'], [wh, 'shrug', 'smirk'], [no - 4, 'point', 'angry']]), talk: talkIn(lf, wh - 2, an - 8), gaze: MOG}));
      Pp.push(P('mosesherd', MO, {act: 'idle', expr: 'worried', propR: 'staff', gaze: PHG}));
      Pp.push(P('aaron', AA, {act: 'idle', expr: 'worried', gaze: PHG}));
      // the brick field beside the hall (whip pan at "And")
      if (lf < an - 4) break;
      Pp.push(P('taskmaster', [BX - 0.6, 0, -2.0], {act: 'throw', expr: 'rage', propR: 'staff', gaze: [BX + 0.6, 1.0, -2.0]}));
      const w = cl((lf - an) / 90);
      Pp.push(P('slave1', lerpV([BX + 0.7, 0, -1.9], [BX + 2.0, 0, -2.3], w), {act: 'tiredWalk', expr: 'tired', propR: 'brick', view: 'side', dir: 1, sweat: true, gaze: [BX + 4, 1.0, -2.5]}));
      Pp.push(P('slave2', [BX + 2.6, 0, -3.3], {act: 'tired', expr: 'sad', propR: 'brick', sweat: true, gaze: [BX - 0.6, 1.3, -2.0]}));
      break; }
    case 'staff': {   // Aaron threw down his staff - a snake. The magicians did the same... but Aaron's staff swallowed theirs!
      const th = W('staff', 'threw'), be = W('staff', 'became'), mg = W('staff', 'magicians'), sa = W('staff', 'same'), sw = W('staff', 'swallowed');
      court(Pp, true);
      const SN: V3 = [PX - 0.5, 0, -0.9], M1: V3 = [PX + 0.7, 0, -1.0], M2: V3 = [PX + 1.5, 0, -0.8];
      const gulp = ease(cl((lf - sw) / 16));
      const ak = lf >= be ? ease(cl((lf - be) / 10)) * (1 + 0.35 * gulp) : 0;
      if (lf >= th + 6 && lf < be) st.staffs.push(SN);
      if (ak > 0) st.snakes.push({p: lerpV(SN, [PX + 0.4, 0, -0.95], gulp), k: ak, face: 1});
      const mk = lf >= sa - 4 ? ease(cl((lf - sa + 4) / 10)) * (1 - gulp) : 0;
      if (lf >= mg + 8 && lf < sa - 4) st.staffs.push(M1, M2);
      if (mk > 0) st.snakes.push({p: M1, k: mk * 0.8, face: -1}, {p: M2, k: mk * 0.8, face: -1});
      const SG: V3 = [PX + 0.4, 0.3, -0.9];
      Pp.push(P('pharaoh', PH, {...seq(lf, [[0, 'cross', 'smug'], [mg, 'present', 'smirk'], [sw + 4, 'idle', 'shock']]), gaze: SG}));
      Pp.push(P('mosesherd', MO, {act: 'idle', expr: lf < sw ? 'neutral' : 'proud', propR: 'staff', gaze: SG}));
      Pp.push(P('aaron', AA, {...seq(lf, [[0, 'idle', 'neutral'], [th - 4, 'throw', 'neutral'], [th + 16, 'idle', 'neutral'], [be, 'idle', 'surprised'], [sw + 4, 'cheer', 'happy']]), propR: lf < th + 4 ? 'staff' : undefined, gaze: SG}));
      Pp.push(P('magician1', [PX + 1.2, 0, 0.2], {...seq(lf, [[0, 'idle', 'smirk'], [mg + 2, 'throw', 'smug'], [mg + 22, 'idle', 'smug'], [sw + 2, 'idle', 'shock']]), propR: lf < mg + 6 ? 'staff' : undefined, gaze: SG}));
      Pp.push(P('magician2', [PX + 2.2, 0, 0.3], {...seq(lf, [[0, 'idle', 'smirk'], [mg + 5, 'throw', 'smug'], [mg + 25, 'idle', 'smug'], [sw + 4, 'hide', 'shock']]), propR: lf < mg + 9 ? 'staff' : undefined, gaze: SG}));
      break; }
    case 'blood': {   // Then God struck Egypt. The river Nile turned to blood.
      st.loc = 'river';
      const sk = W('blood', 'struck'), tu = W('blood', 'turned');
      st.blood = ease(cl((lf - tu + 4) / 24));
      const RV: V3 = [0.4, 0.2, -6];
      Pp.push(P('mosesherd', [-1.4, 0, -3.0], {...seq(lf, [[0, 'idle', 'proud'], [sk - 4, 'point', 'proud']]), propR: 'staff', gaze: RV}));
      Pp.push(P('aaron', [-2.4, 0, -2.5], {act: 'idle', expr: 'neutral', gaze: RV}));
      Pp.push(P('egypt1', [1.4, 0, -3.1], {...seq(lf, [[0, 'idle', 'neutral'], [tu + 6, 'idle', 'shock'], [tu + 30, 'hide', 'shock']]), propR: 'jar', gaze: RV}));
      Pp.push(P('egypt2', [2.6, 0, -2.4], {...seq(lf, [[0, 'idle', 'neutral'], [tu + 10, 'idle', 'shock']]), gaze: RV}));
      break; }
    case 'frogs': {   // Frogs filled the houses. Then came lice, and swarms of flies.
      st.loc = 'town';
      const li = W('frogs', 'lice'), fl = W('frogs', 'flies');
      st.frogs = cl((lf + 6) / 26);
      st.lice = cl((lf - li + 4) / 12);
      st.flies = cl((lf - fl + 6) / 14);
      const E2: V3 = [TX + 0.9, 0, -2.4];
      Pp.push(P('egypt1', [TX - 0.9, 0, -2.6], {...seq(lf, [[0, 'idle', 'shock'], [10, 'bounce', 'shock'], [fl, 'hide', 'worried']]), gaze: [TX - 0.4, 0.2, -1.8]}));
      Pp.push(P('egypt2', E2, {...seq(lf, [[0, 'idle', 'surprised'], [li, 'wobble', 'angry'], [fl, 'hide', 'worried']]), sweat: lf >= li, gaze: lf < li ? [TX + 0.4, 0.2, -1.6] : 'cam'}));
      Pp.push(P('egypt3', [TX + 2.4, 0, -3.2], {...seq(lf, [[0, 'shrug', 'worried'], [fl, 'hide', 'shock']]), gaze: [TX + 0.9, 1.2, -2.4]}));
      break; }
    case 'sick': {   // The animals got sick. The people broke out in boils.
      st.loc = 'town'; st.cows = true;
      const pe = W('sick', 'people');
      Pp.push(P('egypt3', [TX + 0.2, 0, -3.0], {act: 'slump', expr: 'sad', gaze: [COWS[0][0][0], 0.5, COWS[0][0][2]]}));
      Pp.push(P('egypt1', [TX - 0.7, 0, -1.4], {...seq(lf, [[0, 'idle', 'sad'], [pe, 'tired', 'tired']]), sweat: lf >= pe, gaze: lf < pe ? [TX + 0.2, 1.2, -3] : 'cam'}));
      Pp.push(P('egypt2', [TX + 0.7, 0, -1.3], {...seq(lf, [[0, 'idle', 'sad'], [pe + 6, 'slump', 'sad']]), sweat: lf >= pe, gaze: [TX - 0.7, 1.2, -1.4]}));
      break; }
    case 'hail': {   // Hail and fire crashed down. Locusts ate every green plant.
      st.loc = 'town'; st.sky = 'storm';
      const lo = W('hail', 'locusts'), ev = W('hail', 'every');
      st.hail = lf < lo ? 1 : 1 - cl((lf - lo) / 10);
      st.hailGround = cl(lf / 60) * 0.7 + 0.3;
      st.locusts = cl((lf - lo + 4) / 12);
      st.crops = cl((lf - ev) / 30);
      Pp.push(P('egypt1', [TX - 1.4, 0, -3.4], {act: 'hide', expr: 'shock', gaze: [TX - 1.4, 3, -3]}));
      Pp.push(P('egypt2', [TX + 1.6, 0, -3.6], {...seq(lf, [[0, 'run', 'shock'], [30, 'hide', 'worried']]), gaze: [TX + 1.6, 3, -3]}));
      Pp.push(P('egypt3', [TX + 2.6, 0, -1.2], {...seq(lf, [[0, 'hide', 'shock'], [lo + 6, 'idle', 'shock'], [ev, 'slump', 'sad']]), gaze: [TX + 0.4, 0.6, -1.0]}));
      break; }
    case 'dark': {   // Then darkness covered Egypt for three days.
      st.loc = 'town'; st.sky = 'night';
      st.dark = ease(cl((lf - W('dark', 'darkness') + 8) / 18));
      st.hailGround = 1; st.crops = 1;
      const u = cl(lf / 80);
      Pp.push(P('egypt1', lerpV([TX - 1.6, 0, -2.4], [TX - 0.9, 0, -2.2], u), {act: 'reach', expr: 'worried', view: 'side', dir: 1, gaze: [TX + 2, 1.3, -2.2]}));
      Pp.push(P('egypt2', [TX + 1.2, 0, -2.8], {act: 'reach', expr: 'shock', gaze: [TX - 2, 1.3, -2.6]}));
      break; }
    case 'heart': {   // But Pharaoh's heart stayed hard.
      court(Pp);
      Pp.push(P('pharaoh', PH, {...seq(lf, [[0, 'cross', 'angry'], [W('heart', 'hard') - 4, 'cross', 'rage']]), gaze: MOG}));
      Pp.push(P('mosesherd', MO, {act: 'idle', expr: 'sad', propR: 'staff', gaze: PHG}));
      Pp.push(P('aaron', AA, {act: 'idle', expr: 'worried', gaze: PHG}));
      break; }
    case 'lamb': {   // So God gave one last warning. Every Hebrew family put a lamb's blood on their doorposts.
      st.loc = 'goshen'; st.sky = 'evening';
      const ev = W('lamb', 'every'), pu = W('lamb', 'put'), dp = W('lamb', 'doorposts');
      st.doors = lf < pu ? 0 : cl((lf - pu) / (dp + 20 - pu));
      st.sheep = [[[GX - 1.3, 0, -2.0], 1, false]];
      const dad0: V3 = [GX + 0.2, 0, -1.2], dad1: V3 = [DOOR[0] + 0.75, 0, DOOR[2] + 0.25];
      const u = ease(cl((lf - ev) / 30));
      Pp.push(P('mosesherd', [GX - 3.2, 0, -1.4], {...seq(lf, [[0, 'talk', 'worried'], [ev - 6, 'idle', 'neutral']]), propR: 'staff', talk: talkIn(lf, 6, ev - 8), gaze: [GX, 1.2, -1.4]}));
      Pp.push(P('slave1', lerpV(dad0, dad1, u), {...seq(lf, [[0, 'idle', 'worried'], [ev, 'walk', 'neutral'], [ev + 30, 'idle', 'neutral'], [pu, 'reach', 'neutral']]), view: u > 0 && u < 1 ? 'side' : 'auto', dir: 1,
        gaze: lf < ev ? [GX - 3.2, 1.3, -1.4] : [DOOR[0], 1.0, DOOR[2]]}));
      Pp.push(P('slave2', [GX - 0.9, 0, -2.6], {act: 'idle', expr: 'worried', gaze: lf < ev ? [GX - 3.2, 1.3, -1.4] : [DOOR[0], 1.0, DOOR[2]]}));
      Pp.push(P('hebkid', [GX - 0.6, 0, -1.6], {act: 'idle', expr: 'worried', gaze: [GX - 1.3, 0.4, -2.0]}));
      break; }
    case 'night': {   // At midnight, the firstborn of Egypt died. But God passed over every house with the blood.
      st.loc = 'goshen'; st.sky = 'night'; st.dark = 1; st.doors = 1;
      const pa = W('night', 'passed');
      st.pass = cl((lf - pa + 10) / (len('night', 'end') - (pa - 10)));
      break; }
    case 'end': {   // Pharaoh finally cried, "Go!" And the slaves walked free. But the Red Sea was waiting. Next.
      const go = W('end', 'go'), wa = W('end', 'walked');
      st.sky = lf < wa ? 'night' : 'morning'; st.dark = lf < wa ? 0.6 : 0;
      court(Pp);
      Pp.push(P('pharaoh', PH, {...seq(lf, [[0, 'slump', 'sad'], [go - 6, 'shout', 'rage'], [go + 20, 'point', 'angry']]), talk: talkIn(lf, go - 4, go + 10), gaze: MOG}));
      if (lf < wa - 4) {
        Pp.push(P('mosesherd', MO, {act: 'idle', expr: 'surprised', propR: 'staff', gaze: PHG}));
        Pp.push(P('aaron', AA, {act: 'idle', expr: 'happy', gaze: PHG}));
        break;
      }
      // the desert beside the hall: the people walk out toward the sea (x-)
      const u = cl((lf - wa + 6) / 150), sh = -3.0 * u;
      const walk = (who: PersonP['who'], x: number, z: number, o: Partial<PersonP> = {}) =>
        Pp.push(P(who, [RX + x + sh, 0, z], {act: 'walk', expr: 'happy', view: 'side', dir: -1, gaze: [RX - 12, 1.2, -4], ...o}));
      walk('mosesherd', -1.2, -2.0, {propR: 'staff', expr: 'proud'});
      walk('aaron', -0.4, -2.9);
      walk('slave1', 0.2, -2.6);
      walk('slave2', 1.0, -1.7, {propR: 'jar'});
      walk('hebkid', 1.7, -2.1, {expr: 'happy'});
      walk('jochebed', 2.6, -2.8);
      walk('miriam', 3.2, -1.8);
      st.sheep = [[[RX + 4.2 + sh, 0, -2.4], -1, true], [[RX + 4.9 + sh, 0, -1.6], -1, true]];
      break; }
  }
  void Wn;
  autoGaze(Pp, []);
  return st;
}
