// "Moses Ep. 2: The Burning Bush" (Exodus 2:11-4:4) staging: who / what is where per frame.
// Places along x: the mountain of God at the origin, Pharaoh's hall at PX, the brick field at BX, Midian at DX, the desert road at EX.
import {TOTAL, shotAt, W, T, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {SkyK} from '../../engine/kits/elah/paint';
import type {BubbleK} from '../../engine/kits/babel/babel';
import {SHOT_REAL} from './timeline';
export {TOTAL, shotAt};

export const PX = 50, BX = PX + 16, RX = PX - 18, DX = 100, EX = 150;   // brick field and desert run sit beside the palace (whip pans)
export const BUSH: V3 = [0.7, 0, -3.3];
export const MO: V3 = [-1.2, 0, -1.6];             // where Moses stands before the bush
export const STAFF: V3 = [-0.1, 0, -1.4];
export const TENT: V3 = [DX - 3.2, 0, -4.2], WELL: V3 = [DX + 2.8, 0, -3.6];

export type Loc = 'mount' | 'palace' | 'brick' | 'midian' | 'road';
export type Sheep = [V3, 1 | -1, boolean];
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; sky: SkyK; bushK: number; pulse: number; sandals: boolean; staffDown: boolean; snake: number; mound: boolean; sheep: Sheep[];
  bubble: {k: BubbleK; life: number; p: V3} | null; spark: {p: V3; k: number} | null};

const P = (who: PersonP['who'], p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
const Wn = (shot: string, word: string, n = 1) => Math.round((T(shot, word, n) - SHOT_REAL[shot]) * 30);
/** God speaking: the bush glow swells on each spoken stretch */
const speak = (lf: number, a: number, b: number) => (lf < a || lf > b + 12 ? 0 : 0.6 + 0.4 * Math.sin((lf - a) * 0.25) * (lf > b ? 1 - (lf - b) / 12 : 1));
const FLOCK: Sheep[] = [[[-3.4, 0, -2.2], 1, false], [[-4.4, 0, -1.4], 1, false], [[-2.8, 0, -3.4], -1, false], [[-5.2, 0, -2.8], 1, false]];
const BUSHG: V3 = [BUSH[0], 1.1, BUSH[2]];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'mount', sky: 'day', bushK: 0, pulse: 0, sandals: false, staffDown: false, snake: 0, mound: false, sheep: [], bubble: null, spark: null};
  switch (n) {
    case 'hook': {   // a bush was on fire... but it wasn't burning up. And then, a voice spoke from it.
      st.bushK = 1; st.sheep = FLOCK;
      const vo = W('hook', 'voice');
      st.pulse = speak(lf, vo, 200);
      Pp.push(P('mosesherd', MO, {...seq(lf, [[0, 'idle', 'surprised'], [W('hook', 'but') - 4, 'lookSide', 'surprised'], [vo, 'idle', 'shock']]), propR: 'staff', gaze: BUSHG}));
      break; }
    case 'recap': {   // grew up in Pharaoh's palace. One day he saw an Egyptian beating a Hebrew slave.
      const bu = W('recap', 'but'), sa = W('recap', 'saw');
      st.loc = 'palace';
      Pp.push(P('pharaoh', [PX + 1.8, 0, -2.0], {act: 'cross', expr: 'smug', bg: true, gaze: [PX - 0.3, 1.2, -1.2]}));
      Pp.push(P('princess', [PX - 2.0, 0, -1.7], {act: 'idle', expr: 'happy', gaze: [PX - 0.3, 1.2, -1.2]}));
      Pp.push(P('taskmaster', [BX + 0.1, 0, -2.2], {act: 'throw', expr: 'rage', propR: 'staff', gaze: [BX + 1.1, 0.8, -2.0]}));
      Pp.push(P('slave1', [BX + 1.1, 0, -2.0], {act: 'hide', expr: 'worried', gaze: [BX + 0.1, 1.3, -2.2]}));
      Pp.push(P('slave2', [BX + 3.0, 0, -3.4], {act: 'tired', expr: 'sad', propR: 'brick', gaze: [BX + 0.1, 1.3, -2.2]}));
      if (lf < bu) Pp.push(P('mosesprince', [PX - 0.3, 0, -1.2], {act: 'proud', expr: 'smug', gaze: 'cam'}));
      else Pp.push(P('mosesprince', [BX - 2.6, 0, -1.2], {...seq(lf, [[bu, 'idle', 'neutral'], [sa, 'idle', 'shock'], [sa + 30, 'idle', 'angry']]), gaze: [BX + 0.6, 1.0, -2.1]}));
      break; }
    case 'kill': {   // Moses killed the Egyptian and hid him in the sand
      st.loc = 'palace';
      const ki = W('kill', 'killed'), hi = W('kill', 'hid');
      const u = ease(cl(lf / 16)), mp = lerpV([BX - 2.6, 0, -1.2], [BX - 0.75, 0, -1.9], u);
      Pp.push(P('mosesprince', mp, {...seq(lf, [[0, 'run', 'angry'], [16, 'push', 'rage'], [hi - 4, 'lookSide', 'worried']]), view: u < 1 ? 'side' : 'auto', dir: 1, gaze: lf < hi ? [BX + 0.1, 1.0, -2.2] : 'cam'}));
      if (lf < hi) Pp.push(P('taskmaster', [BX + 0.1, 0, -2.2], {...seq(lf, [[0, 'throw', 'rage'], [16, 'idle', 'shock']]), tip: -1.45 * ease(cl((lf - ki) / 10)), gaze: mp}));
      else st.mound = true;
      Pp.push(P('slave1', [BX + 1.6, 0, -2.4], {act: 'idle', expr: 'shock', gaze: mp}));
      break; }
    case 'flee': {   // Pharaoh found out and wanted him dead. So Moses ran far away, to Midian.
      const so = W('flee', 'so');
      st.loc = 'palace';
      Pp.push(P('pharaoh', [PX, 0, -1.6], {...seq(lf, [[0, 'talk', 'angry'], [W('flee', 'wanted'), 'point', 'rage']]), talk: lf < so, gaze: [PX - 2.4, 1.2, -0.5]}));
      Pp.push(P('guard1', [PX - 2.4, 0, -0.5], {act: 'idle', expr: 'worried', propR: 'spear', gaze: [PX, 1.3, -1.6]}));
      Pp.push(P('guard2', [PX + 2.6, 0, -0.2], {act: 'idle', expr: 'angry', propR: 'spear', gaze: [PX, 1.3, -1.6]}));
      const u = cl((lf - so) / 85);
      Pp.push(P('mosesprince', lerpV([RX + 3.2, 0, -1.7], [RX - 3.2, 0, -2.3], u), {act: u > 0 ? 'run' : 'idle', expr: 'worried', view: u > 0 ? 'side' : 'auto', dir: -1, gaze: [RX - 9, 1.2, -3]}));
      break; }
    case 'shepherd': {   // he got married, and for forty years he watched sheep in the desert
      st.loc = 'midian';
      const ma = W('shepherd', 'married'), fo = W('shepherd', 'forty');
      st.sheep = [[[DX - 2.2, 0, -2.4], 1, false], [[DX + 1.9, 0, -2.0], -1, false], [[DX - 3.4, 0, -1.6], 1, false], [[DX + 3.2, 0, -2.6], -1, false], [[DX - 1.0, 0, -3.4], 1, false]];
      Pp.push(P('mosesherd', [DX - 0.55, 0, -1.4], {...seq(lf, [[0, 'idle', 'happy'], [ma, 'laugh', 'happy'], [fo, 'idle', 'neutral']]), propR: 'staff', gaze: lf < fo ? [DX + 0.55, 1.2, -1.4] : 'cam'}));
      Pp.push(P('zipporah', [DX + 0.55, 0, -1.4], {...seq(lf, [[0, 'idle', 'happy'], [ma, 'laugh', 'happy']]), gaze: [DX - 0.55, 1.3, -1.4]}));
      if (lf >= ma && lf < ma + 30) st.spark = {p: [DX, 1.5, -1.3], k: cl((lf - ma) / 30)};
      break; }
    case 'bush': {   // near the mountain of God, he saw a bush on fire. But it didn't burn up!
      st.bushK = 1;
      const sa = W('bush', 'saw'), bu = W('bush', 'but');
      const u = ease(cl(lf / 70)), mp = lerpV([-4.2, 0, -0.6], MO, u);
      st.sheep = FLOCK.map(([q, fc], i) => [[q[0] - 2.8 * (1 - u) - (i % 2) * 0.3, 0, q[2]], fc, u < 1] as Sheep);
      Pp.push(P('mosesherd', mp, {...seq(lf, [[0, 'walk', 'neutral'], [70, 'idle', 'neutral'], [sa, 'idle', 'surprised'], [bu, 'lookSide', 'shock']]), propR: 'staff', view: u < 1 ? 'side' : 'auto', dir: 1, gaze: lf < sa - 6 ? [2, 1.2, -1] : BUSHG}));
      break; }
    case 'call': {   // "Moses! Moses!" "Here I am."
      st.bushK = 1; st.sheep = FLOCK;
      const m1 = W('call', 'moses'), he = W('call', 'here');
      st.pulse = speak(lf, m1, he - 6);
      Pp.push(P('mosesherd', MO, {...seq(lf, [[0, 'idle', 'surprised'], [m1, 'idle', 'shock'], [he, 'present', 'worried']]), propR: 'staff', talk: talkIn(lf, he, he + 20), gaze: BUSHG}));
      break; }
    case 'holy': {   // "Take off your sandals. You are standing on holy ground."
      st.bushK = 1; st.sheep = FLOCK;
      const sa = W('holy', 'sandals'), ho = W('holy', 'holy');
      st.pulse = speak(lf, 0, ho + 18);
      st.sandals = lf >= sa + 16;
      Pp.push(P('mosesherd', MO, {...seq(lf, [[0, 'idle', 'surprised'], [sa - 6, 'reach', 'worried'], [sa + 16, 'idle', 'worried'], [ho, 'hide', 'closed']]), propR: lf < sa - 6 ? 'staff' : undefined, gaze: BUSHG}));
      st.staffDown = lf >= sa - 6;
      break; }
    case 'send': {   // "I have seen my people suffering in Egypt. Now go. I am sending you to Pharaoh."
      st.bushK = 1; st.sheep = FLOCK; st.sandals = true; st.staffDown = true;
      const eg = W('send', 'egypt'), go = W('send', 'go');
      st.pulse = speak(lf, 0, (SHOT_REAL.who - SHOT_REAL.send) * 30 - 10);
      st.bubble = {k: 'egypt', life: cl((lf - eg + 14) / 62), p: [MO[0] - 0.7, 1.4, MO[2] + 0.05]};
      Pp.push(P('mosesherd', MO, {...seq(lf, [[0, 'idle', 'sad'], [go, 'idle', 'shock'], [W('send', 'pharaoh'), 'shrug', 'worried']]), gaze: lf < eg ? BUSHG : 'cam'}));
      break; }
    case 'who': {   // "Who am I to go?" God said, "I will be with you."
      st.bushK = 1; st.sheep = FLOCK; st.sandals = true; st.staffDown = true;
      const wh = W('who', 'who'), gd = W('who', 'god');
      st.pulse = speak(lf, gd, (SHOT_REAL.staff - SHOT_REAL.who) * 30 - 6);
      Pp.push(P('mosesherd', MO, {...seq(lf, [[0, 'shrug', 'worried'], [gd, 'idle', 'surprised'], [W('who', 'with'), 'idle', 'happy']]), talk: talkIn(lf, wh - 6, gd - 4), gaze: BUSHG}));
      break; }
    case 'staff': {   // throw down his staff... and it turned into a snake!
      st.bushK = 1; st.sheep = FLOCK; st.sandals = true;
      const th = W('staff', 'throw'), sn = W('staff', 'turned');
      const thrown = lf >= th + 6;
      st.staffDown = thrown && lf < sn;
      st.snake = lf >= sn ? ease(cl((lf - sn) / 10)) : 0;
      const back = ease(cl((lf - sn - 4) / 14));
      Pp.push(P('mosesherd', lerpV(MO, [MO[0] - 1.0, 0, MO[2] + 0.3], back), {...seq(lf, [[0, 'idle', 'worried'], [th - 4, 'throw', 'neutral'], [th + 16, 'idle', 'neutral'], [sn, 'run', 'shock'], [sn + 18, 'idle', 'shock']]),
        propR: thrown ? undefined : 'staff', view: lf >= sn && back < 1 ? 'side' : 'auto', dir: -1, gaze: [STAFF[0], 0.3, STAFF[2]]}));
      break; }
    case 'end': {   // went back to Egypt, to face the most powerful king on earth. Next: the ten plagues.
      st.loc = 'road'; st.sky = 'evening';
      const u = cl(lf / 160);
      Pp.push(P('mosesherd', lerpV([EX - 1.8, 0, -1.5], [EX + 0.9, 0, -2.3], u), {act: 'walk', expr: 'proud', propR: 'staff', view: 'side', dir: 1, gaze: [EX + 9, 1.2, -4]}));
      break; }
  }
  void Wn;
  autoGaze(Pp, []);
  return st;
}
