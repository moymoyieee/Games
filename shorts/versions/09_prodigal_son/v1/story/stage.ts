// "The Prodigal Son" (Luke 15:11-24) staging: who / what is where per frame.
// Three places along x: the father's farm at the origin (house, road off to the right), the far-country city at CX, the pig farm at GX.
import {TOTAL, shotAt, W, T, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {SkyK} from '../../engine/kits/elah/paint';
import type {BubbleK} from '../../engine/kits/babel/babel';
import {SHOT_REAL} from './timeline';
export {TOTAL, shotAt};

export const CX = 60, GX = -60;
export const HOUSE: V3 = [0, 0, -5.5];            // the father's stone house (4 x 3, front toward +z)
export const TABLE: V3 = [CX, 0, -2.7];           // the party table in the far country
export const FEAST: V3 = [0, 0, -3.2];            // the welcome-home feast table
export const PEN: V3 = [GX, 0, -2.6];             // pig pen centre (6 x 4)
export const TROUGH: V3 = [GX - 1.1, 0, -2.6];
export const HUG_D: V3 = [5.75, 0, -2.6], HUG_S: V3 = [6.3, 0, -2.7];   // where father and son meet on the road
export const PIGS: [V3, 1 | -1][] = [[[GX - 1.7, 0, -2.0], 1], [[GX - 0.5, 0, -3.3], -1], [[GX - 1.9, 0, -3.4], 1], [[GX + 1.6, 0, -3.6], -1], [[GX + 2.0, 0, -1.6], -1]];

export type Loc = 'farm' | 'city' | 'pigs';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; sky: SkyK; feast: boolean; empty: boolean; lamps: number; coins: boolean; calf: boolean; bubble: {k: BubbleK; life: number; p: V3} | null; glow: number; spark: {p: V3; k: number} | null};

const P = (who: PersonP['who'], p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
const Wn = (shot: string, word: string, n = 1) => Math.round((T(shot, word, n) - SHOT_REAL[shot]) * 30);
void Wn;

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'farm', sky: 'day', feast: false, empty: false, lamps: 0, coins: false, calf: false, bubble: null, glow: 0, spark: null};
  const SON: V3 = [GX + 0.7, 0, -1.9];
  switch (n) {
    case 'hook': {   // he ran off with his dad's money... and ended up wanting to eat pig food
      st.loc = 'pigs'; st.sky = 'drought';
      const en = W('hook', 'ended'), pi = W('hook', 'pig');
      Pp.push(P('sonpoor', SON, {...seq(lf, [[0, 'tired', 'sad'], [en, 'slump', 'tired'], [pi, 'reach', 'worried']]), gaze: lf < pi + 12 ? [TROUGH[0], 0.3, TROUGH[2]] : 'cam'}));
      break; }
    case 'ask': {   // a man had two sons. The younger said: "Father, give me my share now."
      const sa = W('ask', 'said'), fa = W('ask', 'father');
      Pp.push(P('dad', [-0.5, 0, -2.4], {...seq(lf, [[0, 'idle', 'happy'], [fa + 8, 'idle', 'surprised'], [fa + 30, 'idle', 'sad']]), gaze: [1.0, 1.2, -2.2]}));
      Pp.push(P('son', [1.0, 0, -2.2], {...seq(lf, [[0, 'idle', 'neutral'], [sa, 'talk', 'smug'], [fa + 6, 'reach', 'smug']]), talk: talkIn(lf, sa, 1e9), gaze: [-0.5, 1.3, -2.4]}));
      break; }
    case 'leave': {   // so the father split it, and the son left for a far country
      const sp = W('leave', 'split'), le = W('leave', 'left'), give = sp + 14;
      const u = ease(cl((lf - le) / 70)), sp0: V3 = [1.0, 0, -2.2], sp1: V3 = [9.5, 0, -3.1];
      Pp.push(P('dad', [-0.5, 0, -2.4], {...seq(lf, [[0, 'reach', 'sad'], [give + 4, 'idle', 'sad'], [le + 10, 'wave', 'sad']]), propR: lf < give ? 'bag' : undefined, gaze: lerpV(sp0, sp1, u)}));
      Pp.push(P('son', lerpV(sp0, sp1, u), {...seq(lf, [[0, 'idle', 'happy'], [give, 'proud', 'grin'], [le, 'walk', 'grin']]), propR: lf >= give ? 'bag' : undefined, view: lf >= le && u < 1 ? 'side' : 'auto', dir: 1, gaze: lf < le ? [-0.5, 1.3, -2.4] : 'cam'}));
      break; }
    case 'party': {   // there, he wasted it all on wild living
      st.loc = 'city'; st.lamps = 1; st.coins = true;
      const wa = W('party', 'wasted');
      Pp.push(P('sonrich', [CX, 0, -1.6], {...seq(lf, [[0, 'cheer', 'grin'], [wa + 6, 'laugh', 'happy']]), propR: 'cup', gaze: 'cam'}));
      Pp.push(P('friend1', [CX - 1.4, 0, -1.9], {...seq(lf, [[0, 'laugh', 'happy'], [wa + 10, 'cheer', 'grin']]), propR: 'cup', gaze: [CX, 1.2, -1.6]}));
      Pp.push(P('friend2', [CX + 1.3, 0, -1.8], {act: 'cheer', expr: 'grin', seed: 4, gaze: [CX, 1.2, -1.6]}));
      Pp.push(P('friend3', [CX + 2.5, 0, -2.4], {act: 'laugh', expr: 'happy', propR: 'cup', seed: 7, gaze: [CX, 1.2, -1.6]}));
      break; }
    case 'famine': {   // then the money ran out... and a terrible famine hit
      st.loc = 'city'; st.empty = true;
      const ou = W('famine', 'out'), te = W('famine', 'terrible');
      st.sky = lf >= te - 6 ? 'drought' : 'day';
      Pp.push(P('sonrich', [CX, 0, -1.6], {...seq(lf, [[0, 'shrug', 'surprised'], [ou + 4, 'shrug', 'shock'], [te, 'slump', 'sad']]), gaze: lf < te ? [CX - 2, 1.2, -1] : 'cam'}));
      const u1 = ease(cl((lf - ou) / 40));
      Pp.push(P('friend1', lerpV([CX - 1.4, 0, -1.9], [CX - 6.5, 0, -1.2], u1), {act: u1 > 0 && u1 < 1 ? 'walk' : 'idle', expr: 'smug', view: u1 > 0 && u1 < 1 ? 'side' : 'auto', dir: -1, gaze: [CX, 1.2, -1.6]}));
      Pp.push(P('friend2', lerpV([CX + 1.3, 0, -1.8], [CX + 6.5, 0, -1.1], u1), {act: u1 > 0 && u1 < 1 ? 'walk' : 'idle', expr: 'smug', view: u1 > 0 && u1 < 1 ? 'side' : 'auto', dir: 1, gaze: [CX, 1.2, -1.6]}));
      break; }
    case 'pigs': {   // feeding pigs; so hungry he wanted their pods; no one gave him anything
      st.loc = 'pigs'; st.sky = 'drought';
      const hu = W('pigs', 'hungry'), wa = W('pigs', 'wanted'), no = W('pigs', 'no');
      Pp.push(P('farmer', [GX + 2.6, 0, 0.1], {...seq(lf, [[0, 'point', 'angry'], [30, 'cross', 'smug'], [no, 'cross', 'angry']]), gaze: lf < no ? SON : 'cam'}));
      Pp.push(P('sonpoor', SON, {...seq(lf, [[0, 'tired', 'tired'], [hu, 'slump', 'sad'], [wa, 'reach', 'worried'], [no + 4, 'slump', 'sad']]), gaze: lf < no ? [TROUGH[0], 0.3, TROUGH[2]] : [GX + 2.6, 1.3, 0.1]}));
      break; }
    case 'think': {   // he came to his senses: "My father's servants have plenty of bread... and I'm starving!"
      st.loc = 'pigs'; st.sky = 'drought';
      const se = W('think', 'senses'), my = W('think', 'my'), st2 = W('think', 'starving');
      Pp.push(P('sonpoor', SON, {...seq(lf, [[0, 'slump', 'sad'], [se - 4, 'think', 'surprised'], [my, 'talk', 'worried'], [st2, 'slump', 'sad']]), talk: talkIn(lf, my, st2 + 10), gaze: lf < se ? [TROUGH[0], 0.3, TROUGH[2]] : 'cam'}));
      st.bubble = {k: 'bread', life: cl((lf - my + 4) / 120), p: [SON[0] + 0.68, 1.38, SON[2] + 0.05]};
      break; }
    case 'plan': {   // "I'll go home and say: Father, I have sinned. Make me one of your servants."
      st.loc = 'pigs'; st.sky = 'drought';
      const go = W('plan', 'go'), fa = W('plan', 'father'), ma = W('plan', 'make');
      const u = ease(cl((lf - ma - 20) / 50));
      const sp = lerpV(SON, [GX + 4.6, 0, -0.4], u);
      Pp.push(P('sonpoor', sp, {...seq(lf, [[0, 'idle', 'worried'], [go, 'talk', 'worried'], [fa, 'talk', 'sad'], [ma + 20, 'tiredWalk', 'sad']]), talk: talkIn(lf, go - 2, ma + 20), view: u > 0 && u < 1 ? 'side' : 'auto', dir: 1, gaze: 'cam'}));
      st.bubble = {k: 'home', life: cl((lf - go + 2) / 110), p: [SON[0] + 0.68, 1.38, SON[2] + 0.05]};
      break; }
    case 'road': {   // while he was still far away... his father saw him
      const sa = W('road', 'saw');
      const u = cl(lf / 104);
      Pp.push(P('sonpoor', lerpV([10.8, 0, -3.4], [7.7, 0, -2.95], u), {act: 'tiredWalk', expr: 'sad', view: 'side', dir: -1, gaze: [0.4, 1.2, -2.2]}));
      Pp.push(P('dad', [0.4, 0, -2.2], {...seq(lf, [[0, 'idle', 'sad'], [sa - 10, 'lookSide', 'surprised'], [sa + 6, 'idle', 'surprised']]), gaze: lf < sa - 10 ? [-2, 1.2, 0] : [12, 1.2, -3.4]}));
      break; }
    case 'run': {   // and he ran to him, hugged him and kissed him
      const hu = W('run', 'hugged');
      const u = ease(cl(lf / 34)), dp = lerpV([0.4, 0, -2.2], HUG_D, u), sp = lerpV([7.7, 0, -2.95], HUG_S, ease(cl(lf / 30)));
      Pp.push(P('dad', dp, {...seq(lf, [[0, 'run', 'happy'], [34, 'reach', 'happy'], [hu, 'reach', 'closed']]), view: u < 1 ? 'side' : 'auto', dir: 1, gaze: sp}));
      Pp.push(P('sonpoor', sp, {...seq(lf, [[0, 'tiredWalk', 'surprised'], [30, 'idle', 'shock'], [hu - 6, 'reach', 'sad'], [hu + 20, 'reach', 'closed']]), view: lf < 30 ? 'side' : 'auto', dir: -1, gaze: dp}));
      break; }
    case 'robe': {   // "Bring the best robe! A ring for his hand, sandals for his feet!"
      const br = W('robe', 'bring'), ri = W('robe', 'ring'), sa = W('robe', 'sandals'), dressed = lf >= W('robe', 'robe') + 12;
      const u1 = ease(cl((lf - br) / 50)), u2 = ease(cl((lf - br - 10) / 50));
      Pp.push(P('dad', HUG_D, {...seq(lf, [[0, 'shout', 'happy'], [br, 'point', 'grin'], [ri, 'cheer', 'happy']]), talk: true, gaze: lf < ri ? [2, 1.2, -1.5] : 'cam'}));
      Pp.push(P(dressed ? 'sonrobe' : 'sonpoor', HUG_S, {...seq(lf, [[0, 'idle', 'surprised'], [ri, 'present', 'happy'], [sa + 4, 'proud', 'happy']]), gaze: lf < ri ? HUG_D : 'cam'}));
      Pp.push(P('servant1', lerpV([0.8, 0, -1.6], [7.5, 0, -2.2], u1), {act: u1 > 0 && u1 < 1 ? 'run' : 'idle', expr: 'happy', view: u1 > 0 && u1 < 1 ? 'side' : 'auto', dir: 1, gaze: HUG_S}));
      Pp.push(P('servant2', lerpV([-0.6, 0, -1.4], [4.5, 0, -2.0], u2), {act: u2 > 0 && u2 < 1 ? 'run' : 'idle', expr: 'happy', view: u2 > 0 && u2 < 1 ? 'side' : 'auto', dir: 1, gaze: HUG_S}));
      if (lf >= ri - 2 && lf < ri + 30) st.spark = {p: [HUG_S[0] + 0.3, 0.9, HUG_S[2] + 0.1], k: cl((lf - ri + 2) / 30)};
      if (lf >= sa && lf < sa + 30) st.spark = {p: [HUG_S[0], 0.15, HUG_S[2] + 0.1], k: cl((lf - sa) / 30)};
      break; }
    case 'feast': {   // "Let's celebrate! My son was lost... and is found!"
      st.sky = 'evening'; st.feast = true; st.lamps = 1; st.calf = true;
      const my = W('feast', 'my'), fo = W('feast', 'found');
      Pp.push(P('dad', [-0.6, 0, -1.8], {...seq(lf, [[0, 'cheer', 'happy'], [my, 'talk', 'happy'], [fo, 'present', 'grin']]), talk: true, gaze: lf < my ? 'cam' : [0.6, 1.2, -1.8]}));
      Pp.push(P('sonrobe', [0.6, 0, -1.8], {...seq(lf, [[0, 'laugh', 'happy'], [fo, 'proud', 'grin']]), gaze: [-0.6, 1.3, -1.8]}));
      Pp.push(P('servant1', [-2.6, 0, -2.4], {act: 'cheer', expr: 'grin', seed: 3, gaze: [0, 1.2, -1.8]}));
      Pp.push(P('servant2', [2.4, 0, -2.3], {act: 'cheer', expr: 'happy', seed: 6, gaze: [0, 1.2, -1.8]}));
      break; }
    case 'end': {   // that's how God loves us. However far we run... He runs to us.
      st.sky = 'evening'; st.feast = true; st.lamps = 1; st.calf = true;
      const go = W('end', 'god');
      st.glow = ease(cl((lf - go + 6) / 24));
      Pp.push(P('dad', [-0.28, 0, -1.6], {act: 'reach', expr: 'closed', gaze: [0.28, 1.2, -1.6]}));
      Pp.push(P('sonrobe', [0.28, 0, -1.6], {act: 'reach', expr: 'closed', gaze: [-0.28, 1.2, -1.6]}));
      break; }
  }
  autoGaze(Pp, []);
  return st;
}
