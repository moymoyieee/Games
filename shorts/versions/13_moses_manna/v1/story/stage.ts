// "Moses Ep. 5: The Bread That Rotted Overnight" (Exodus 16) staging: who / what is where per frame.
// Places along x: the camp of tents at the origin, the desert march at DX.
import {TOTAL, shotAt, W, T, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {SkyK} from '../../engine/kits/elah/paint';
import type {BubbleK} from '../../engine/kits/babel/babel';
import {SHOT_REAL} from './timeline';
export {TOTAL, shotAt};

export const DX = -60;
export const TENT1: V3 = [2.4, 0, -5.2];                 // the hoarder's tent
export const JAR: V3 = [2.2, 0, -3.3];                   // where he hides the jar
export const TENTS: [V3, number][] = [[TENT1, 0.2], [[-3.4, 0, -5.8], -0.3], [[7.0, 0, -6.2], 0.5], [[-8.0, 0, -6.6], 0.1], [[11.0, 0, -7.6], -0.4], [[-1.2, 0, -10.0], 0.3], [[4.8, 0, -11.0], -0.2]];

export type Loc = 'camp' | 'desert';
export type CrowdP = {p: V3; w: number; seed: number; bob: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; sky: SkyK; ground: number; fall: number; jar: {worms: number; stink: number} | null; glow: number; lamp: boolean;
  crowds: CrowdP[]; bubble: {k: BubbleK; life: number; p: V3} | null};

type Who = PersonP['who'];
const P = (who: Who, p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
const Wn = (shot: string, word: string, n = 1) => Math.round((T(shot, word, n) - SHOT_REAL[shot]) * 30);
const len = (shot: string, next: string) => Math.round((SHOT_REAL[next] - SHOT_REAL[shot]) * 30);

const CAMP_CROWDS: CrowdP[] = [{p: [-5.4, 0, -3.6], w: 5, seed: 21, bob: false}, {p: [6.2, 0, -3.8], w: 5, seed: 22, bob: false}];
const MO: V3 = [-1.6, 0, -2.0];
const UP: V3 = [0, 6, -4];
/** the hoarder and his jar: shocked at the worms */
const hoarder = (Pp: PersonP[], lf: number, t0: number) =>
  Pp.push(P('slave1', [JAR[0] + 0.85, 0, JAR[2] + 0.35], {...seq(lf, [[0, 'idle', 'surprised'], [t0, 'wobble', 'shock']]), sweat: true, gaze: [JAR[0], 0.5, JAR[2]]}));

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'camp', sky: 'morning', ground: 0, fall: 0, jar: null, glow: 0, lamp: false, crowds: [], bubble: null};
  switch (n) {
    case 'hook': {   // God fed over a million people breakfast from the sky... but anyone who saved leftovers woke up to worms.
      const bu = W('hook', 'but');
      st.ground = 0.6 + 0.4 * cl(lf / 60); st.fall = 1; st.crowds = CAMP_CROWDS;
      if (lf < bu - 4) {
        Pp.push(P('hebkid', [0.2, 0, -1.4], {act: 'cheer', expr: 'happy', gaze: UP}));
        Pp.push(P('slave2', [-0.8, 0, -1.9], {act: 'reach', expr: 'surprised', gaze: UP}));
        Pp.push(P('jochebed', [1.2, 0, -2.2], {act: 'idle', expr: 'happy', gaze: UP}));
      } else {
        st.jar = {worms: cl((lf - bu) / 20), stink: cl((lf - W('hook', 'worms') + 10) / 12)};
        hoarder(Pp, lf, W('hook', 'woke') - 4);
      }
      break; }
    case 'hungry': {   // After the Red Sea, Israel walked into the desert. And soon, the food ran out.
      st.loc = 'desert'; st.sky = 'drought';
      const fo = W('hungry', 'food');
      const u = cl(lf / len('hungry', 'grumble')), sh = -2.0 * u;
      const walk = (who: Who, x: number, z: number, o: Partial<PersonP> = {}) => Pp.push(P(who, [DX + x + sh, 0, z], {act: 'tiredWalk', expr: 'tired', view: 'side', dir: -1, sweat: true, gaze: [DX - 10, 1.2, -4], ...o}));
      walk('mosesherd', -1.6, -2.2, {propR: 'staff', act: 'walk', expr: 'neutral', sweat: false});
      walk('slave1', -0.4, -2.8);
      walk('slave2', 0.5, -1.9, {propR: 'jar'});
      if (lf < fo - 4) walk('hebkid', 1.3, -2.2);
      else Pp.push(P('hebkid', [DX + 1.3 + sh, 0, -1.9], {act: 'slump', expr: 'sad', gaze: [DX + 1.3, 0.3, -1.4]}));
      st.crowds = [{p: [DX + 3.6 + sh, 0, -3.6], w: 6, seed: 23, bob: true}];
      break; }
    case 'grumble': {   // The people complained: "In Egypt we had pots of meat, and all the bread we wanted!"
      st.sky = 'evening'; st.crowds = CAMP_CROWDS;
      const eg = W('grumble', 'egypt'), br = W('grumble', 'bread');
      Pp.push(P('mosesherd', MO, {act: 'idle', expr: 'worried', propR: 'staff', gaze: [0.6, 1.3, -1.6]}));
      Pp.push(P('aaron', [-2.6, 0, -2.5], {act: 'idle', expr: 'worried', gaze: [0.6, 1.3, -1.6]}));
      Pp.push(P('slave1', [0.6, 0, -1.6], {...seq(lf, [[0, 'shout', 'angry'], [eg, 'point', 'angry'], [br, 'shout', 'rage']]), talk: talkIn(lf, eg - 4, 1e9), gaze: [MO[0], 1.3, MO[2]]}));
      Pp.push(P('jochebed', [1.6, 0, -2.4], {act: 'cross', expr: 'angry', gaze: [MO[0], 1.3, MO[2]]}));
      Pp.push(P('hebkid', [1.2, 0, -1.0], {act: 'slump', expr: 'sad', gaze: [MO[0], 1.3, MO[2]]}));
      st.bubble = {k: 'bread', life: cl((lf - eg + 6) / 80), p: [1.25, 1.5, -1.55]};
      break; }
    case 'promise': {   // God said, "I will rain bread from heaven for you."
      st.sky = 'evening';
      st.glow = ease(cl(lf / 20));
      Pp.push(P('mosesherd', MO, {...seq(lf, [[0, 'idle', 'surprised'], [W('promise', 'rain'), 'idle', 'happy']]), propR: 'staff', gaze: UP}));
      Pp.push(P('aaron', [-2.6, 0, -2.5], {act: 'idle', expr: 'surprised', gaze: UP}));
      break; }
    case 'manna': {   // The next morning, the ground was covered... "What is it?" ... manna ... wafers made with honey.
      st.ground = 1; st.crowds = CAMP_CROWDS;
      const wh = W('manna', 'what'), ca = W('manna', 'called'), ta = W('manna', 'tasted');
      const K: V3 = [0.4, 0, -1.6];
      Pp.push(P('hebkid', K, {...seq(lf, [[0, 'idle', 'surprised'], [wh - 4, 'shrug', 'surprised'], [ca, 'reach', 'happy'], [ta, 'eat', 'happy']]), talk: talkIn(lf, wh, wh + 20), gaze: lf < ta ? [0.4, 0.05, -1.1] : 'cam'}));
      Pp.push(P('slave2', [-0.6, 0, -2.0], {...seq(lf, [[0, 'reach', 'surprised'], [ta, 'laugh', 'happy']]), gaze: [-0.4, 0.05, -1.5]}));
      Pp.push(P('jochebed', [1.5, 0, -2.4], {...seq(lf, [[0, 'idle', 'surprised'], [ca, 'present', 'happy']]), gaze: [0.4, 0.6, -1.6]}));
      if (lf >= ca - 10) Pp.push(P('mosesherd', [-2.0, 0, -2.6], {act: 'present', expr: 'happy', propR: 'staff', talk: talkIn(lf, ca - 4, ta - 4), gaze: [0.4, 0.9, -1.6]}));
      break; }
    case 'rule': {   // God's rule was simple: gather just enough for today. Save none for tomorrow.
      st.ground = 1; st.crowds = CAMP_CROWDS;
      const sv = W('rule', 'save');
      Pp.push(P('mosesherd', MO, {...seq(lf, [[0, 'present', 'neutral'], [sv - 4, 'point', 'proud']]), propR: 'jar', talk: talkIn(lf, 4, 1e9), gaze: [0.4, 1.2, -1.4]}));
      Pp.push(P('slave1', [0.6, 0, -1.6], {...seq(lf, [[0, 'idle', 'neutral'], [sv + 6, 'lookSide', 'smirk']]), propR: 'jar', gaze: lf < sv + 6 ? [MO[0], 1.3, MO[2]] : 'cam'}));
      Pp.push(P('slave2', [1.5, 0, -2.2], {act: 'idle', expr: 'happy', propR: 'jar', gaze: [MO[0], 1.3, MO[2]]}));
      Pp.push(P('hebkid', [-0.5, 0, -1.2], {act: 'idle', expr: 'happy', gaze: [MO[0], 1.3, MO[2]]}));
      break; }
    case 'worms': {   // some didn't trust Him. They hid extra in their tents... and by morning, it was full of worms, and it stank!
      const by = W('worms', 'by'), fu = W('worms', 'full'), sk = W('worms', 'stank');
      if (lf < by) {
        st.sky = 'night';
        const u = ease(cl((lf - 10) / 60));
        Pp.push(P('slave1', lerpV([0.0, 0, -1.6], [JAR[0] + 0.85, 0, JAR[2] + 0.35], u), {...seq(lf, [[0, 'lookSide', 'worried'], [10, 'walk', 'smirk'], [70, 'lookSide', 'smirk']]), propR: lf < W('worms', 'hid') + 6 ? 'jar' : undefined,
          view: u > 0 && u < 1 ? 'side' : 'auto', dir: 1, gaze: lf < 70 ? [-3, 1.2, -1] : [JAR[0], 0.4, JAR[2]]}));
        if (lf >= W('worms', 'hid') + 6) st.jar = {worms: 0, stink: 0};
      } else {
        st.ground = 1;
        st.jar = {worms: cl((lf - fu + 6) / 14), stink: cl((lf - sk + 6) / 10)};
        hoarder(Pp, lf, fu - 2);
        Pp.push(P('hebkid', [JAR[0] - 1.4, 0, JAR[2] + 0.9], {...seq(lf, [[0, 'idle', 'surprised'], [sk, 'laugh', 'happy']]), gaze: [JAR[0], 0.5, JAR[2]]}));
      }
      break; }
    case 'sabbath': {   // On the sixth day, they gathered double, so they could rest on the Sabbath.
      const so = W('sabbath', 'so');
      st.crowds = CAMP_CROWDS;
      if (lf < so) {
        st.ground = 1;
        Pp.push(P('slave2', [-0.4, 0, -1.8], {act: 'proud', expr: 'happy', propR: 'jar', propL: 'jar', gaze: 'cam'}));
        Pp.push(P('hebkid', [0.5, 0, -1.4], {act: 'bounce', expr: 'happy', propR: 'jar', gaze: [-0.4, 1.2, -1.8]}));
        Pp.push(P('jochebed', [1.4, 0, -2.2], {act: 'idle', expr: 'happy', propR: 'jar', propL: 'jar', gaze: [-0.4, 1.2, -1.8]}));
      } else {
        st.sky = 'evening'; st.lamp = true;
        Pp.push(P('slave2', [1.2, 0, -3.6], {act: 'idle', expr: 'closed', gaze: [2.2, 0.6, -3.4]}));
        Pp.push(P('hebkid', [2.0, 0, -3.2], {act: 'idle', expr: 'happy', gaze: [1.2, 1.2, -3.6]}));
        Pp.push(P('jochebed', [3.4, 0, -3.5], {act: 'idle', expr: 'happy', gaze: [2.0, 1.0, -3.2]}));
      }
      break; }
    case 'forty': {   // Every morning. Every family. For forty years.
      st.ground = 1; st.fall = 1; st.crowds = CAMP_CROWDS;
      const fa = Wn('forty', 'every', 2), fo = W('forty', 'for');
      void fa; void fo; {
        Pp.push(P('jochebed', [-0.6, 0, -1.8], {act: 'reach', expr: 'happy', propR: 'jar', gaze: [-0.6, 0.05, -1.3]}));
        Pp.push(P('hebkid', [0.3, 0, -1.4], {act: 'reach', expr: 'happy', gaze: [0.3, 0.05, -1.0]}));
        Pp.push(P('slave2', [1.2, 0, -2.0], {act: 'reach', expr: 'happy', propR: 'jar', gaze: [1.2, 0.05, -1.5]}));
      }
      break; }
    case 'end': {   // God wanted them to trust Him one day at a time. That's why He fed over a million people... and turned the leftovers into worms.
      const th = W('end', 'why') - 8, tu = W('end', 'turned');
      st.ground = 1; st.crowds = CAMP_CROWDS;
      if (lf < th - 4) Pp.push(P('mosesherd', MO, {act: 'present', expr: 'happy', propR: 'staff', gaze: 'cam'}));
      else if (lf < tu - 4) {
        st.fall = 1;
        Pp.push(P('hebkid', [0.2, 0, -1.4], {act: 'cheer', expr: 'happy', gaze: UP}));
        Pp.push(P('slave2', [-0.8, 0, -1.9], {act: 'reach', expr: 'surprised', gaze: UP}));
        Pp.push(P('jochebed', [1.2, 0, -2.2], {act: 'idle', expr: 'happy', gaze: UP}));
      } else {
        st.jar = {worms: 1, stink: 1};
        hoarder(Pp, lf, 0);
      }
      break; }
  }
  void Wn; void T;
  autoGaze(Pp, []);
  return st;
}
