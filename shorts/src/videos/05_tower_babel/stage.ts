// "The Tower of Babel" (Genesis 11) staging: who / what is where per frame.
// Two locations: the building site on the plain of Shinar at the origin (tower at TP, brick yard in front of it, mud-brick town
// to the sides) and the travellers' camp by the river around AX (the "one language" and arrival beats).
import {TOTAL, shotAt, W, T, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {SkyK} from '../../engine/kits/elah/paint';
import type {BubbleK} from '../../engine/kits/babel/babel';
import {SHOT_REAL} from './timeline';
export {TOTAL, shotAt};

export const AX = 70;                                 // the travellers' camp by the river
export const TP: V3 = [0, 0, -14];                    // the tower (base 12 m, front face at z = -8)
export const STACK: V3 = [-2.6, 0, -3.2];             // brick stack
export const PIT: V3 = [-5.4, 0, -1.2];
export const KILN: V3 = [4.2, 0, -4.4];
export const TAR: V3 = [2.4, 0, -3.0];
export const FIRE: V3 = [AX, 0, -1.2];                // camp fire
export const TOPY = 6.4 * 2.4;                        // height of the finished stub

export type Loc = 'site' | 'camp';
export type BubbleP = {p: V3; k: BubbleK; life: number; s?: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; sky: SkyK; levels: number; bricks: number; bubbles: BubbleP[]; light: number; glowTop: number};

const P = (who: PersonP['who'], p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
const Wn = (shot: string, word: string, n = 1) => Math.round((T(shot, word, n) - SHOT_REAL[shot]) * 30);
/** a bubble over a person standing at p (life runs from frame a for d frames) */
const bub = (p: V3, k: BubbleK, lf: number, a: number, d = 45, s = 1, h = 1.85): BubbleP => ({p: [p[0] + 0.35, h, p[2]], k, life: (lf - a) / d, s});

/** the builders at the site (front of the tower), in a loose arc facing the camera */
const CREW: [PersonP['who'], V3][] = [['ppl1', [0.2, 0, 0.4]], ['ppl2', [-1.2, 0, -0.4]], ['ppl3', [1.5, 0, -0.5]], ['ppl4', [-2.4, 0, 0.5]], ['bro4', [2.7, 0, 0.4]], ['bro5', [-0.6, 0, -1.5]]];
const crewAt = (who: string) => CREW.find((c) => c[0] === who)![1];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'site', sky: 'day', levels: 6.4, bricks: 40, bubbles: [], light: 0, glowTop: 0};
  switch (n) {
    case 'hook': {   // the tower into the clouds; light comes down "just to see it"
      const dn = W('hook', 'down');
      st.light = ease(cl((lf - dn + 10) / 26));
      CREW.slice(0, 4).forEach(([who, p], i) => Pp.push(P(who, [p[0] * 1.6, 0, p[2] - 5.0], {act: i % 2 ? 'hold' : 'walk', expr: 'happy', propR: 'brick', view: i % 2 ? 'auto' : 'side', dir: i % 2 ? 1 : -1, seed: i * 3, bg: true})));
      break; }
    case 'one': {   // one language: friends round the camp fire, all chatting happily
      st.loc = 'camp';
      [['ppl1', -1.3, 0.2], ['ppl2', -0.4, 0.7], ['ppl3', 0.6, 0.6], ['ppl4', 1.4, 0.1]].forEach(([who, x, z], i) => {
        const p: V3 = [AX + (x as number), 0, z as number];
        Pp.push(P(who as PersonP['who'], p, {act: i % 2 ? 'laugh' : 'talk', expr: 'happy', talk: (Math.floor(lf / 12) + i) % 2 === 0, gaze: [AX, 1.0, 0.4], seed: i * 4}));
      });
      const l = W('one', 'language');
      st.bubbles = [bub([AX - 1.3, 0, 0.2], 'happy', lf, l - 8, 50), bub([AX + 0.6, 0, 0.6], 'happy', lf, l - 2, 50)];
      break; }
    case 'plain': {   // they settle on the wide plain
      st.loc = 'camp';
      [['ppl1', 0], ['ppl2', 1], ['ppl3', 2], ['ppl4', 3], ['bro4', 4], ['bro5', 5]].forEach(([who, i]) => {
        const k = i as number, p0: V3 = [AX + 6.5 + k * 1.1, 0, 3.2 - (k % 2) * 1.3], p1: V3 = [AX - 1.2 + k * 0.9, 0, 1.2 - (k % 2) * 1.1];
        const u = ease(cl((lf - k * 3) / 70));
        Pp.push(P(who as PersonP['who'], lerpV(p0, p1, u), {act: u < 1 ? 'walk' : 'idle', expr: 'happy', view: u < 1 ? 'side' : 'auto', dir: -1, basket: k % 2 === 1, seed: k * 3}));
      });
      break; }
    case 'bricks': {   // "Come, let's make bricks!" No stones? No problem. Bricks for stone, tar for cement.
      st.levels = 0;
      const mk = W('bricks', 'make'), ns = W('bricks', 'no'), np = Wn('bricks', 'no', 2), b2 = Wn('bricks', 'bricks', 2), tr = W('bricks', 'tar');
      st.bricks = lf < np ? 0 : Math.min(40, Math.floor((lf - np) / 2.2) + 1);
      Pp.push(P('ppl1', crewAt('ppl1'), {...seq(lf, [[0, 'cheer', 'happy'], [ns - 4, 'lookSide', 'surprised'], [np - 2, 'proud', 'smug'], [b2 - 2, 'present', 'happy'], [tr - 2, 'point', 'happy']]),
        talk: true, gaze: lf < b2 - 2 ? 'cam' : STACK}));
      Pp.push(P('ppl2', crewAt('ppl2'), {...seq(lf, [[0, 'cheer', 'happy'], [ns - 2, 'shrug', 'worried'], [np + 2, 'reach', 'happy']]), propR: lf > np + 10 ? 'brick' : undefined, gaze: lf < np ? [0, 0, 0] : STACK}));
      Pp.push(P('ppl3', crewAt('ppl3'), {...seq(lf, [[0, 'cheer', 'happy'], [ns - 2, 'lookSide', 'worried'], [np + 4, 'hold', 'happy']]), propR: lf > np + 14 ? 'brick' : undefined, gaze: TAR}));
      break; }
    case 'plan': {   // "Let's build a city... and a tower whose top is in the heavens."
      st.levels = 0.25;
      const ci = W('plan', 'city'), to = W('plan', 'tower'), he = W('plan', 'heavens');
      Pp.push(P('ppl1', crewAt('ppl1'), {...seq(lf, [[0, 'talk', 'happy'], [ci - 4, 'present', 'happy'], [he - 4, 'point', 'proud']]), pointUp: lf >= he - 4, talk: true, gaze: lf < he - 4 ? 'cam' : [0, 9, -14]}));
      CREW.slice(1, 5).forEach(([who, p], i) => Pp.push(P(who, p, {...seq(lf, [[0, 'idle', 'happy'], [he - 2 + i * 2, 'cheer', 'grin']]), gaze: lf < he ? crewAt('ppl1') : [0, 9, -14], seed: i * 3})));
      st.bubbles = [bub(crewAt('ppl1'), 'tower', lf, to - 4, 70, 1.25)];
      break; }
    case 'name': {   // "Let's make a name for ourselves... so we won't be scattered."
      st.levels = 0.25;
      const sc = W('name', 'scattered');
      CREW.slice(0, 5).forEach(([who, p], i) => Pp.push(P(who, p, {...seq(lf, [[0, i % 2 ? 'cross' : 'proud', 'smug'], [sc - 6, 'idle', 'worried']]), talk: who === 'ppl1', seed: i * 3, gaze: 'cam'})));
      break; }
    case 'build': {   // So they built. Higher... and higher... and higher.
      const h1 = Wn('build', 'higher', 1), h2 = Wn('build', 'higher', 2), h3 = Wn('build', 'higher', 3);
      st.levels = lf < h1 - 6 ? 0.25 + 1.2 * cl(lf / (h1 - 6)) : lf < h2 - 6 ? 1.45 + 2 * ease((lf - h1 + 6) / 12) : lf < h3 - 6 ? 3.45 + 1.6 * ease((lf - h2 + 6) / 12) : 5.05 + 1.35 * ease((lf - h3 + 6) / 14);
      st.bricks = 40 - Math.floor(lf / 6) % 8;
      CREW.forEach(([who, p], i) => { const ph = ((lf + i * 17) % 60) / 60, toT = ph < 0.5, u = toT ? ph * 2 : (1 - ph) * 2;
        const a: V3 = [-1.0 + i * 0.45, 0, -1.4], b: V3 = [-2.6 + i * 1.0, 0, -6.8];
        Pp.push(P(who, lerpV(a, b, ease(u)), {act: 'walk', expr: 'happy', propR: toT ? 'brick' : undefined, view: 'auto', pace: 1.2, seed: i * 3})); });
      break; }
    case 'down': {   // And the LORD came down to see the city and the tower.
      const cm = W('down', 'came');
      st.light = ease(cl((lf - cm + 4) / 30)); st.glowTop = st.light;
      CREW.slice(0, 4).forEach(([who, p], i) => Pp.push(P(who, [p[0] * 1.6, 0, p[2] - 5.0], {act: i % 2 ? 'hold' : 'walk', expr: 'happy', propR: 'brick', view: i % 2 ? 'auto' : 'side', dir: i % 2 ? 1 : -1, seed: i * 3, bg: true})));
      break; }
    case 'god': {   // "Come, let Us go down and confuse their language."
      st.light = 1; st.glowTop = 1 + 0.25 * Math.sin(lf * 0.2);
      break; }
    case 'confuse': {   // Suddenly, nobody understood anybody. "Pass the brick!" ... "Huh?"
      const pa = W('confuse', 'pass'), hu = W('confuse', 'huh');
      const A: V3 = [-0.9, 0, -2.4], B: V3 = [0.45, 0, -2.2];
      Pp.push(P('ppl2', A, {...seq(lf, [[0, 'idle', 'neutral'], [pa - 3, 'reach', 'neutral'], [hu + 4, 'shrug', 'angry']]), talk: talkIn(lf, pa - 1, hu - 2), gaze: [B[0], 1.1, B[2]]}));
      Pp.push(P('ppl3', B, {...seq(lf, [[0, 'hold', 'neutral'], [pa + 6, 'hold', 'surprised'], [hu - 2, 'shrug', 'worried']]), propR: 'brick', talk: talkIn(lf, hu - 1, hu + 10), gaze: [A[0], 1.1, A[2]]}));
      st.bubbles = [bub(A, 'brick', lf, pa - 2, hu - pa + 30), bub(B, 'huh', lf, hu - 3, 50)];
      if (lf < pa - 2) { st.bubbles.push(bub(A, 'glyph1', lf, 0, pa - 4), bub(B, 'glyph2', lf, 6, pa - 10)); }
      break; }
    case 'stop': {   // The building stopped. (everyone argues in a different scribble)
      const st0 = W('stop', 'stopped');
      CREW.forEach(([who, p], i) => Pp.push(P(who, [p[0] * 1.1, 0, p[2] - 1.0], {...seq(lf, [[0, i % 2 ? 'shrug' : 'point', i % 3 ? 'angry' : 'worried'], [st0 + 4, i % 2 ? 'cross' : 'shrug', 'angry']]),
        talk: (Math.floor(lf / 8) + i) % 2 === 0, seed: i * 3, gaze: crewAt(CREW[(i + 1) % CREW.length][0])})));
      st.bubbles = CREW.slice(0, 5).map(([, p], i) => bub([p[0] * 1.1, 0, p[2] - 1.0], (['glyph1', 'glyph2', 'glyph3'] as BubbleK[])[i % 3], lf, i * 7, 60, 0.9, 1.75 + (i % 2) * 0.25));
      break; }
    case 'scatter': {   // And the people scattered across the whole earth.
      st.sky = 'morning';
      CREW.forEach(([who, p], i) => { const a = (i / CREW.length) * Math.PI * 2 + 0.4, u = ease(cl(lf / 90));
        const q: V3 = [p[0] + Math.cos(a) * 9 * u, 0, p[2] + Math.sin(a) * 6 * u + 2 * u];
        Pp.push(P(who, q, {act: 'walk', expr: 'sad', basket: i % 2 === 0, view: 'side', dir: Math.cos(a) > 0 ? 1 : -1, seed: i * 3})); });
      break; }
    case 'babel': {   // That's why it's called Babel.
      st.sky = 'morning';
      break; }
    case 'end': {   // They wanted to make a name for themselves. Well... they got one. Babel.
      st.sky = 'morning';
      const wl = W('end', 'well'), bb = W('end', 'babel');
      Pp.push(P('ppl1', [0.4, 0, -1.6], {...seq(lf, [[0, 'proud', 'smug'], [wl - 4, 'shrug', 'worried'], [bb - 4, 'slump', 'tired']]), talk: talkIn(lf, bb - 2), gaze: 'cam'}));
      st.bubbles = [bub([0.4, 0, -1.6], 'glyph3', lf, bb - 2, 50)];
      break; }
  }
  autoGaze(Pp, []);
  return st;
}
