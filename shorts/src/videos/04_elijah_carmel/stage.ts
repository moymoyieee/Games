// "Fire from Heaven" (1 Kings 18) staging: who / what is where per frame.
// Two locations: the top of Mount Carmel at the origin (Baal's altar at BA on the left, Elijah's altar at EA on the right,
// the people of Israel in front at z ~ +2.6, the sea far below toward -z) and a drought-struck village around DX.
import {TOTAL, shotAt, W, T, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {SkyK} from '../../engine/kits/elah/paint';
import {SHOT_REAL} from './timeline';
export {TOTAL, shotAt};

export const DX = 80;                                // drought village centre (x)
export const BA: V3 = [-2.4, 0, -2.2];               // Baal's altar
export const EA: V3 = [2.4, 0, -2.2];                // Elijah's altar (12 stones, trench)
export const IDOL: V3 = [DX + 2.0, 0, -2.4];
export const WELL: V3 = [DX - 1.3, 0, -1.6];
export const JARS: V3 = [4.6, 0, -0.6];
export const EL: V3 = [0.5, 0, 0.3];                 // Elijah, centre stage, talking to the people
export const ELA: V3 = [2.4, 0, -0.55];              // Elijah in front of his altar
export const CLOUD_AT: V3 = [-6, 3.2, -60];          // the tiny cloud over the sea

export type Loc = 'carmel' | 'village';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; sky: SkyK; dusk: number;              // dusk 0..1 = evening light
  stonesE: number; trench: boolean; water: number; wetE: number; burn: number; fireFall: number; flames: number;
  splash: number; jars: number; bulls: boolean; cloud: number; storm: number; rain: number; wetGround: number};

const P = (who: PersonP['who'], p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
const head = (p: V3, h = 1.2): V3 => [p[0], h, p[2]];
/** local frame of the n-th time a word is said inside a shot */
const Wn = (shot: string, word: string, n = 1) => Math.round((T(shot, word, n) - SHOT_REAL[shot]) * 30);

/** Baal's prophets: six named ones around their altar (+ a back row of repeats in the wide shots = "450") */
const BAALS: [PersonP['who'], number, number][] = [['baal1', -2.0, 0.3], ['baal2', -0.7, 0.35], ['baal3', 0.6, 0.3], ['baal4', -1.45, -0.9], ['baal5', -0.1, -0.95], ['baal6', 1.2, -0.9]];
function prophets(Pp: PersonP[], lf: number, mode: 'smug' | 'shout' | 'dance' | 'wait' | 'tired' | 'shock', back = false) {
  BAALS.forEach(([who, dx, dz], i) => {
    const p: V3 = [BA[0] + dx, 0, BA[2] + 1.9 + dz], ph = lf * 0.45 + i * 1.7;
    const o: Partial<PersonP> = mode === 'shout' ? {act: i % 2 ? 'cheer' : 'shout', expr: 'rage', talk: true}
      : mode === 'dance' ? {act: (Math.floor(lf / 9) + i) % 2 ? 'cheer' : 'bounce', expr: (i % 3) ? 'grin' : 'worried', talk: i % 2 === 0, p: [p[0] + 0.12 * Math.sin(ph), 0, p[2] + 0.06 * Math.cos(ph)]}
      : mode === 'wait' ? {act: 'lookSide', expr: 'worried'}
      : mode === 'tired' ? {act: 'slump', expr: 'tired'}
      : mode === 'shock' ? {act: 'idle', expr: 'shock'}
      : {act: i % 2 ? 'cross' : 'proud', expr: 'smug'};
    Pp.push(P(who, p, {gaze: mode === 'shout' || mode === 'dance' || mode === 'wait' ? [BA[0], 3, BA[2]] : undefined, seed: i * 5, ...o}));
  });
  if (back) BAALS.forEach(([who, dx, dz], i) => Pp.push(P(who, [BA[0] + dx * 1.25 - 0.3, 0, BA[2] - 1.5 + dz * 0.5], {act: mode === 'shout' || mode === 'dance' ? 'cheer' : 'idle', expr: 'smug', bg: true, seed: 40 + i})));
}
/** the people of Israel, watching from the front */
const PPL: [PersonP['who'], number, number][] = [['ppl1', -1.6, 2.7], ['ppl2', -0.6, 3.0], ['ppl3', 0.5, 2.85], ['ppl4', 1.5, 3.05]];
function people(Pp: PersonP[], o: Partial<PersonP> | ((i: number) => Partial<PersonP>), skip: string[] = []) {
  PPL.forEach(([who, x, z], i) => { if (!skip.includes(who)) Pp.push(P(who, [x, 0, z], {act: 'idle', expr: 'worried', seed: i * 3, ...(typeof o === 'function' ? o(i) : o)})); });
}

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'carmel', sky: 'drought', dusk: 0, stonesE: 12, trench: true, water: 0, wetE: 0, burn: 0, fireFall: 0, flames: 0,
    splash: 0, jars: 0, bulls: true, cloud: 0, storm: 0, rain: 0, wetGround: 0};
  switch (n) {
    case 'hook': {   // 450 against 1: the crowd of prophets on the left, Elijah alone on the right
      st.stonesE = 3; st.trench = false;
      prophets(Pp, lf, 'smug', true);
      const fi = W('hook', 'fire');
      Pp.push(P('elijah', [0.3, 0, 0.7], {...seq(lf, [[0, 'idle', 'neutral'], [fi - 2, 'think', 'smirk']]), pointUp: lf >= fi, gaze: lf < fi ? [BA[0], 1.2, BA[2] + 1.9] : [0.3, 5, -2]}));
      break; }
    case 'drought': {   // cracked earth, a dry well; the people bow to the Baal idol
      st.loc = 'village';
      const b = W('drought', 'baal');
      [['ppl1', -1.9, 0.2], ['ppl2', -0.8, 0.5], ['ppl3', 0.2, 0.15], ['ppl4', 1.0, 0.6]].forEach(([who, x, z], i) => {
        const p: V3 = [DX + (x as number), 0, z as number];
        Pp.push(P(who as PersonP['who'], p, lf < b - 4 ? {act: i === 2 ? 'tired' : 'slump', expr: 'tired', sweat: true, seed: i * 3, gaze: i === 1 ? WELL : undefined}
          : {act: 'cheer', expr: 'closed', tip: 0.3 * ease((lf - b + 4) / 8), gaze: head(IDOL, 1.6), seed: i * 3}));
      });
      break; }
    case 'challenge': {   // Elijah lays down the challenge; points to the two altars, two bulls
      st.stonesE = 3; st.trench = false;
      prophets(Pp, lf, 'smug');
      people(Pp, {gaze: head(EL, 1.3)});
      const a = W('challenge', 'altars'), bu = W('challenge', 'bulls'), fi = W('challenge', 'fire'), he = Wn('challenge', 'he', 1);
      Pp.push(P('elijah', EL, {...seq(lf, [[0, 'talk', 'neutral'], [a - 6, 'present', 'neutral'], [bu - 4, 'point', 'smirk'], [fi - 4, 'talk', 'proud'], [he - 2, 'point', 'proud']]),
        pointUp: lf >= he - 2, talk: true, gaze: lf < a - 6 ? head([PPL[1][1], 0, PPL[1][2]], 1.3) : lf < fi - 4 ? head(BA, 0.8) : 'cam'}));
      break; }
    case 'choose': {   // "How long will you falter between two opinions?"
      st.stonesE = 3; st.trench = false;
      const h = W('choose', 'how');
      people(Pp, (i) => ({act: i % 2 ? 'shrug' : 'idle', expr: i % 2 ? 'worried' : 'sad', gaze: [3.1, 1.3, 2.2]}));
      Pp.push(P('elijah', [3.1, 0, 2.2], {...seq(lf, [[0, 'idle', 'neutral'], [h - 4, 'shrug', 'angry']]), talk: talkIn(lf, h - 2), gaze: [PPL[1][1], 1.1, PPL[1][2]]}));
      break; }
    case 'shout': {   // Baal's prophets go first: morning ... noon ... "O Baal, hear us!"
      st.stonesE = 3; st.trench = false;
      st.sky = lf < W('shout', 'noon') - 4 ? 'morning' : 'noon';
      const o = W('shout', 'o');
      prophets(Pp, lf, lf < o - 30 ? 'smug' : 'shout', true);
      Pp.push(P('elijah', [EL[0] + 1.2, 0, EL[2] - 0.2], {act: 'cross', expr: 'smirk', gaze: head(BA, 1)}));
      break; }
    case 'nothing': {   // ... nothing.
      st.stonesE = 3; st.trench = false; st.sky = 'noon';
      prophets(Pp, lf, 'wait');
      break; }
    case 'mock': {   // "Shout louder! Maybe he's busy... or on a trip... or asleep."
      st.stonesE = 3; st.trench = false; st.sky = 'noon';
      const sh = W('mock', 'shout'), bz = W('mock', 'busy'), tr = W('mock', 'trip'), as = W('mock', 'asleep');
      Pp.push(P('elijah', EL, {...seq(lf, [[0, 'idle', 'smirk'], [sh - 3, 'shout', 'grin'], [bz - 3, 'shrug', 'smirk'], [tr - 3, 'point', 'smug'], [as - 3, 'think', 'closed']]), talk: talkIn(lf, sh - 1),
        gaze: lf < as - 3 ? head(BA, 1) : 'cam'}));
      prophets(Pp, lf, 'wait');
      break; }
    case 'dance': {   // they shout and dance until evening. Still nothing.
      st.stonesE = 3; st.trench = false;
      const ev = W('dance', 'evening'), sn = W('dance', 'still');
      st.sky = lf < ev - 6 ? 'noon' : 'evening'; st.dusk = ease((lf - ev + 6) / 12);
      prophets(Pp, lf, lf < sn - 2 ? 'dance' : 'tired', true);
      break; }
    case 'water': {   // Elijah's turn: he builds his altar (12 stones), then soaks it: twelve jars, the trench fills
      st.sky = 'evening'; st.dusk = 1;
      const bl = W('water', 'built'), so = W('water', 'soaked'), tw = W('water', 'twelve'), fu = W('water', 'full');
      st.stonesE = Math.min(12, Math.max(3, Math.floor((lf - bl + 6) / Math.max(1, (so - bl) / 12))));
      st.trench = lf >= bl; st.jars = 4;
      const pour = cl((lf - so + 2) / Math.max(10, fu - so + 6));
      st.wetE = pour; st.water = ease(pour);
      st.splash = lf >= so - 2 && lf < fu + 10 ? ((lf - so + 2) % 12) / 12 : 0;
      Pp.push(P('elijah', [ELA[0] - 0.9, 0, ELA[2] + 0.15], {...seq(lf, [[0, 'talk', 'neutral'], [bl - 2, 'reach', 'neutral'], [so - 2, 'present', 'smirk'], [tw, 'point', 'proud']]), talk: talkIn(lf, 0, bl), gaze: head(EA, 0.6)}));
      Pp.push(P('ppl1', [EA[0] + 1.1, 0, EA[2] + 0.9], {...seq(lf, [[0, 'idle', 'surprised'], [so - 4, 'hold', 'worried']]), propR: lf >= so - 4 ? 'jar' : undefined, gaze: head(EA, 0.5)}));
      Pp.push(P('ppl3', [EA[0] - 1.55, 0, EA[2] + 0.1], {...seq(lf, [[0, 'idle', 'surprised'], [tw - 2, 'hold', 'surprised']]), propR: lf >= tw - 2 ? 'jar' : undefined, gaze: head(EA, 0.5)}));
      break; }
    case 'pray': {   // one short prayer
      st.sky = 'evening'; st.dusk = 1; st.water = 1; st.wetE = 1; st.jars = 4;
      Pp.push(P('elijah', ELA, {act: 'cheer', expr: 'closed', gaze: [ELA[0], 4, ELA[2] - 2]}));
      people(Pp, {act: 'idle', expr: 'worried', gaze: head(ELA, 1.2)}, ['ppl1', 'ppl3']);
      break; }
    case 'fire': {   // fire falls: it burns the bull, the wood, the stones ... and even the water
      st.sky = 'evening'; st.dusk = 1; st.water = 1; st.wetE = 1; st.jars = 4;
      const fe = W('fire', 'fell');
      st.fireFall = cl((lf - fe + 8) / 40);
      const bu = W('fire', 'bull'), wa = W('fire', 'water');
      st.flames = ease(cl((lf - fe) / 6)) * (lf < wa + 30 ? 1 : 1 - cl((lf - wa - 30) / 20));
      st.burn = cl((lf - bu + 4) / Math.max(20, wa + 10 - bu));
      Pp.push(P('elijah', [ELA[0] - 1.1, 0, ELA[2] + 0.6], {...seq(lf, [[0, 'cheer', 'closed'], [fe + 2, 'idle', 'surprised'], [wa, 'cheer', 'happy']]), gaze: head(EA, 0.8)}));
      people(Pp, {act: 'idle', expr: 'shock', gaze: head(EA, 0.8)});
      break; }
    case 'people': {   // the people fall down: "The LORD, He is God!"
      st.sky = 'evening'; st.dusk = 1; st.burn = 1; st.flames = 0.25; st.jars = 4;
      const th = W('people', 'the'), l = W('people', 'lord');
      people(Pp, (i) => ({...seq(lf, [[0, 'idle', 'shock'], [th - 6 + i * 2, 'cheer', 'closed']]), tip: 0.35 * ease((lf - th + 8 - i * 2) / 10), talk: talkIn(lf, l - 4), gaze: head(EA, 2)}));
      Pp.push(P('elijah', [ELA[0] - 1.1, 0, ELA[2] + 0.6], {act: 'cheer', expr: 'happy', gaze: [ELA[0], 4, ELA[2] - 2]}));
      break; }
    case 'cloud': {   // a tiny cloud, the size of a man's hand, rises from the sea
      st.sky = 'evening'; st.dusk = 1; st.burn = 1; st.jars = 4;
      const ti = W('cloud', 'tiny'), ha = W('cloud', 'hand');
      st.cloud = ease(cl((lf - ti + 6) / 10)) * (0.6 + 0.4 * cl((lf - ha) / 30));
      Pp.push(P('elijah', [1.0, 0, -3.6], {...seq(lf, [[0, 'idle', 'neutral'], [ti - 4, 'point', 'happy']]), view: 'back', gaze: CLOUD_AT}));
      break; }
    case 'rain': {   // and after three years ... it rained.
      const ra = W('rain', 'rained');
      st.sky = 'storm'; st.storm = 1; st.cloud = 0; st.burn = 1;
      st.rain = ease(cl((lf - ra + 10) / 12)); st.wetGround = st.rain;
      people(Pp, (i) => ({...seq(lf, [[0, 'idle', 'surprised'], [ra - 4 + i * 2, 'cheer', 'happy']]), gaze: lf >= ra - 4 ? [0, 4, 0] : 'cam', p: [PPL[i][1] * 1.1, 0, PPL[i][2] - 1.4]}));
      break; }
    case 'end': {   // 450 prophets shouting all day (soaked, exhausted). One prayer. Game over.
      st.sky = 'storm'; st.storm = 1; st.rain = 0.8; st.wetGround = 1; st.burn = 1;
      const one = W('end', 'one'), ga = W('end', 'game');
      prophets(Pp, lf, 'tired', true);
      Pp.push(P('elijah', [1.4, 0, 0.6], {...seq(lf, [[0, 'idle', 'neutral'], [one - 4, 'point', 'smirk'], [ga - 4, 'proud', 'smug']]), pointUp: lf >= one - 4 && lf < ga - 4, gaze: 'cam'}));
      break; }
  }
  autoGaze(Pp, []);
  return st;
}
