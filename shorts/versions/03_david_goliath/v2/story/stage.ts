// "The Cheese Delivery Boy" (1 Samuel 17) staging: who / what is where per frame.
// Three locations: the Valley of Elah at the origin (Israel's line at z = +5, the brook at z = 0, Goliath at z = -6),
// Bethlehem (house, pasture, sheep) around HX, and Saul's tent around SX. The lion / bear flashback is Bethlehem at night.
import {TOTAL, shotAt, W, cl, ease, pop, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {SkyK, AnimalK} from '../../engine/kits/elah/paint';
export {TOTAL, shotAt};

export const HX = 90, SX = -90;                     // Bethlehem / Saul's tent centres (x)
export const GOL: V3 = [0, 0, -6];                  // where Goliath stands
export const GOL_HEAD: V3 = [0, 2.05, -6];          // ~ his forehead (scale 1.72)
export const LINE_Z = 5;                            // Israel's front line
export const BROOK_Z = 0;
export const STONES: V3 = [1.3, 0, -0.75];          // the five smooth stones on the near bank... (picked up in 'stones')
export const SLING_AT: V3 = [0.15, 0, -3.0];        // where David stops and slings
export const TABLE: V3 = [HX + 1.1, 0, -1.2];
export const TALLY: V3 = [3.6, 0, 5.4];
export const RACK: V3 = [-6.6, 0, 3.6];
export const SAUL: V3 = [SX - 0.9, 0, -1.25];
export const PILE: V3 = [SX + 0.55, 0, -0.55];      // armour taken off
export const DV: V3 = [0.7, 0, 4.35], ELI: V3 = [0.0, 0, 4.6];   // David stepped out in front of the line / Eliab after him

export type Loc = 'valley' | 'home' | 'tent';
export type AnimalP = {k: AnimalK; p: V3; face: 1 | -1; s?: number; walk?: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; sky: SkyK; night: number; flash: number;        // flash = warm flashback grade 0..1
  cheeses: number; loaves: number; sack: boolean; tally: number; stones: number; pile: boolean;
  stone?: V3; bonk: number; dust: number; beam: number; animals: AnimalP[]};

const P = (who: PersonP['who'], p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
const head = (p: V3, h = 1.2): V3 => [p[0], h, p[2]];

/** Israel's line: four soldiers + Eliab, hiding behind shields (or charging) */
const SOLDIERS: [PersonP['who'], number, number][] = [['sol1', -2.5, 0.1], ['sol2', -1.3, -0.15], ['eliab', -0.05, 0.05], ['sol3', 1.25, -0.1], ['sol4', 2.45, 0.12]];
function line(Pp: PersonP[], lf: number, mode: 'hide' | 'watch' | 'charge', skip: string[] = []) {
  for (const [who, x, dz] of SOLDIERS) {
    if (skip.includes(who)) continue;
    if (mode === 'charge') {
      const t = Math.max(0, lf - 2 - (x + 3) * 1.5) / 30, z = LINE_Z + dz - 2.4 * t;   // staggered start, 2.4 m/s toward the valley (and the camera)
      Pp.push(P(who, [x, 0, z], {act: t > 0 ? 'run' : 'cheer', expr: 'grin', propR: 'spear', talk: true, seed: x * 7}));
    } else Pp.push(P(who, [x, 0, LINE_Z + dz], {act: mode === 'hide' ? 'hide' : 'hold', expr: 'worried', propL: 'shield', propR: mode === 'watch' ? 'spear' : undefined, gaze: head(GOL, 2), seed: x * 7}));
  }
}
const goliath = (o: Partial<PersonP> = {}): PersonP => P('goliath', GOL, {act: 'hold', expr: 'smug', propR: 'spear', propL: 'shield', gaze: [0, 1, LINE_Z], ...o});
const BROS: [PersonP['who'], number][] = [['eliab', -2.3], ['bro2', -1.68], ['bro3', -1.1], ['bro4', -0.55], ['bro5', -0.02], ['bro6', 0.5], ['bro7', 0.98], ['david', 1.5]];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'valley', sky: 'day', night: 0, flash: 0, cheeses: 10, loaves: 10, sack: true, tally: 40, stones: 5, pile: false, bonk: 0, dust: 0, beam: 0, animals: []};
  switch (n) {
    case 'hook': {   // David strolls along the camp with his basket; the giant waits down in the valley
      const u = cl(lf / 85), x = -4.6 + 3.0 * u;
      Pp.push(P('david', [x, 0, 7.6], {act: 'walk', expr: 'happy', basket: true, basketK: 'cheese', pace: 1.3, view: 'side', dir: 1}));
      Pp.push(goliath({act: 'shout', expr: 'rage', bg: true}));
      break; }
    case 'home': {   // eight brothers, tallest to smallest; David last, with the sheep
      st.loc = 'home';
      const y = W('home', 'youngest');
      BROS.forEach(([who, x], i) => Pp.push(P(who, [HX + x, 0, 0.2 + (i % 2) * 0.12], who === 'david'
        ? {...seq(lf, [[0, 'idle', 'neutral'], [y, 'wave', 'happy'], [W('home', 'watching'), 'hold', 'happy']]), propR: 'staff', gaze: 'cam'}
        : {act: i < 3 ? 'proud' : 'idle', expr: i < 3 ? 'smug' : 'neutral', seed: i * 3})));
      st.animals = [{k: 'sheep', p: [HX + 2.9, 0, 0.9], face: -1}, {k: 'sheep', p: [HX + 3.7, 0, 0.1], face: -1, s: 0.9}, {k: 'sheep', p: [HX + 3.2, 0, -0.9], face: 1}, {k: 'sheep', p: [HX + 4.4, 0, 1.2], face: -1, s: 1.05}];
      break; }
    case 'errand': {   // Jesse loads him up: bread, grain, then ten cheeses
      st.loc = 'home';
      const b = W('errand', 'bread'), g = W('errand', 'grain'), t = W('errand', 'ten'), c = W('errand', 'cheeses');
      st.loaves = lf < b ? 0 : Math.min(10, Math.floor((lf - b) / 1.2) + 1); st.sack = lf >= g; st.cheeses = lf < t ? 0 : Math.min(10, Math.floor((lf - t) / Math.max(1, (c + 12 - t) / 10)) + 1);
      Pp.push(P('jesse', [HX + 0.6, 0, -0.5], {...seq(lf, [[0, 'talk', 'happy'], [b - 4, 'present', 'proud'], [t, 'point', 'happy']]), talk: talkIn(lf, 0, b - 4), gaze: [TABLE[0], 0.5, TABLE[2]]}));
      Pp.push(P('david', [HX + 1.45, 0, -0.4], {...seq(lf, [[0, 'idle', 'neutral'], [c, 'idle', 'surprised']]), basket: lf > c + 18, basketK: 'cheese', gaze: [TABLE[0], 0.5, TABLE[2]]}));
      st.animals = [{k: 'sheep', p: [HX + 4.0, 0, 0.6], face: -1}, {k: 'sheep', p: [HX + 4.8, 0, -0.4], face: -1, s: 0.9}];
      break; }
    case 'giant': {   // the army hides; morning... evening...; Goliath stomps out and roars
      const ev = W('giant', 'evening'), one = W('giant', 'one'), sh = W('giant', 'give');
      st.sky = lf < W('giant', 'morning') - 4 ? 'day' : lf < ev - 3 ? 'morning' : 'evening';
      line(Pp, lf, 'hide');
      const k = ease((lf - one + 4) / Math.max(10, sh - one - 6)), gp = lerpV([0, 0, -8.5], GOL, k);
      if (lf >= one - 8) Pp.push(goliath({p: gp, ...seq(lf, [[0, 'walk', 'smug'], [sh - 8, 'shout', 'rage']]), talk: talkIn(lf, sh, sh + 30), pace: 0.9}));
      break; }
    case 'forty': {   // forty marks on the post; nobody moves
      st.sky = 'evening';
      st.tally = Math.min(40, Math.floor(lf * 40 / Math.max(10, W('forty', 'nobody') - 2)));
      line(Pp, lf, 'hide');
      Pp.push(goliath({act: 'shout', expr: 'rage'}));
      break; }
    case 'david': {   // the cheese boy arrives at the line and stares at the giant
      line(Pp, lf, 'watch');
      const a = W('david', 'asked');
      Pp.push(P('david', lerpV([3.6, 0, 4.2], DV, ease(lf / 28)), {...seq(lf, [[0, 'walk', 'neutral'], [30, 'idle', 'surprised'], [a + 4, 'point', 'angry']]), basket: true, basketK: 'cheese', talk: talkIn(lf, a + 6), gaze: head(GOL, 2)}));
      Pp.push(goliath({act: 'shout', expr: 'rage'}));
      break; }
    case 'brother': {   // Eliab turns on him
      line(Pp, lf, 'watch', ['eliab']);
      const w = W('brother', 'why'), wh = W('brother', "who's");
      Pp.push(P('eliab', ELI, {...seq(lf, [[0, 'idle', 'angry'], [w - 2, 'point', 'rage'], [wh + 4, 'cross', 'angry']]), talk: talkIn(lf, w), gaze: head(DV, 0.9), propL: 'shield'}));
      Pp.push(P('david', DV, {act: 'idle', expr: lf < wh ? 'surprised' : 'smirk', basket: true, basketK: 'cheese', gaze: head(ELI, 1.4)}));
      break; }
    case 'king': {   // Saul's tent: "You're just a boy."
      st.loc = 'tent';
      const y = W('king', 'you'), j = W('king', 'just');
      Pp.push(P('saul', SAUL, {...seq(lf, [[0, 'idle', 'neutral'], [y, 'talk', 'worried'], [j, 'shrug', 'smirk']]), talk: talkIn(lf, y), sit: true, gaze: [SX + 0.05, 0.7, -0.85]}));
      Pp.push(P('david', [SX + 0.05, 0, -0.85], {act: 'proud', expr: 'neutral', propR: 'staff', gaze: SAUL}));
      break; }
    case 'lion': {   // flashback: night pasture, a lion... and a bear... light from above
      st.loc = 'home'; st.night = 1; st.flash = 1; st.sky = 'night';
      const l = W('lion', 'lion'), b = W('lion', 'bear'), gd = W('lion', 'god');
      const dv: V3 = [HX - 0.6, 0, 4.0];
      Pp.push(P('david', dv, {...seq(lf, [[0, 'talk', 'neutral'], [l - 6, 'point', 'angry'], [b, 'point', 'rage'], [gd, 'cheer', 'happy']]), talk: talkIn(lf, 0, l - 8), propR: lf < gd ? 'staff' : undefined, gaze: lf < b ? [HX + 1.2, 0.6, 4.2] : [HX - 2.2, 0.6, 4.3]}));
      st.animals = [{k: 'sheep', p: [HX - 1.6, 0, 3.0], face: -1}, {k: 'sheep', p: [HX - 2.6, 0, 3.6], face: -1, s: 0.9}];
      if (lf >= l - 10 && lf < b + 10) { const u = ease((lf - l + 10) / 14), away = ease((lf - b) / 10);
        st.animals.push({k: u < 1 && away === 0 ? 'lionleap' : 'lion', p: lerpV(lerpV([HX + 3.2, 0, 4.3], [HX + 0.7, 0, 4.2], u), [HX + 6, 0, 4.6], away), face: away > 0 ? 1 : -1, walk: away > 0}); }
      if (lf >= b - 16 && lf < gd + 4) { const u = ease((lf - b + 16) / 14), away = ease((lf - gd + 6) / 10);
        st.animals.push({k: 'bear', p: lerpV(lerpV([HX - 3.4, 0, 4.4], [HX - 2.0, 0, 4.3], u), [HX - 7, 0, 4.8], away), face: away > 0 ? -1 : 1, walk: away > 0}); }
      st.beam = ease((lf - gd + 2) / 10);
      break; }
    case 'armor': {   // Saul's armour: far too big. He wobbles, gives up, takes it off
      st.loc = 'tent';
      const tr = W('armor', 'tried'), off = W('armor', 'took');
      Pp.push(P('saul', [SAUL[0] + 0.1, 0, SAUL[2] + 0.2], {...seq(lf, [[0, 'present', 'proud'], [tr + 6, 'idle', 'worried'], [off, 'think', 'neutral']]), gaze: [SX + 0.4, 0.7, -0.2]}));
      if (lf < off + 4) Pp.push(P(lf < W('armor', 'armor') - 2 ? 'david' : 'davidarmor', [SX + 0.4 + (lf > tr ? 0.04 * Math.sin(lf * 0.3) : 0), 0, -0.2], {...seq(lf, [[0, 'idle', 'surprised'], [tr - 2, 'wobble', 'worried']]), gaze: 'cam'}));
      else { Pp.push(P('david', [SX + 0.4, 0, -0.2], {act: 'proud', expr: 'smirk', gaze: 'cam'})); st.pile = true; }
      break; }
    case 'stones': {   // the brook: five smooth stones
      const p5 = W('stones', 'picked'), five = W('stones', 'five');
      const k = ease(lf / 26), dv = lerpV([0.3, 0, 1.4], [STONES[0] - 0.05, 0, STONES[2] + 0.42], k);
      Pp.push(P('david', dv, {...seq(lf, [[0, 'walk', 'neutral'], [26, 'idle', 'neutral'], [p5 - 6, 'reach', 'neutral']]), gaze: STONES, propL: lf > five + 20 ? 'stones' : undefined}));
      st.stones = lf < five ? 5 : Math.max(0, 5 - Math.floor((lf - five) / 4) - 1);
      Pp.push(goliath({act: 'hold', bg: true}));
      break; }
    case 'mock': {   // Goliath laughs
      const a = W('mock', 'am');
      Pp.push(goliath({...seq(lf, [[0, 'laugh', 'grin'], [a, 'point', 'smug']]), talk: talkIn(lf, a), gaze: [STONES[0], 0.6, STONES[2] + 0.4], propR: undefined}));
      break; }
    case 'reply': {   // David answers, calm
      const y2 = W('reply', 'i');
      Pp.push(P('david', [STONES[0] - 0.05, 0, STONES[2] + 0.42], {...seq(lf, [[0, 'idle', 'neutral'], [y2, 'point', 'proud']]), pointUp: lf >= y2, talk: talkIn(lf, W('reply', 'you')), propR: lf < y2 ? 'sling' : undefined, gaze: head(GOL, 2)}));
      Pp.push(goliath({act: 'hold', expr: 'smug'}));
      break; }
    case 'run': {    // he runs at the giant
      const k = cl(lf / 46), dv = lerpV([STONES[0] - 0.05, 0, STONES[2] + 0.42], SLING_AT, k);
      Pp.push(P('david', dv, {act: 'run', expr: 'angry', propR: 'sling', view: 'side', dir: 1}));
      Pp.push(goliath({act: 'hold', expr: 'surprised', view: 'side', dir: -1}));
      break; }
    case 'sling': {  // one stone. Right in the forehead.
      const r = W('sling', 'right'), fh = W('sling', 'forehead'), rel = r - 2;
      Pp.push(P('david', SLING_AT, {...seq(lf, [[0, 'sling', 'angry'], [rel, 'throw', 'angry']], 2), propR: lf < rel ? 'slingspin' : 'sling', view: 'side', dir: 1}));
      Pp.push(goliath({...seq(lf, [[0, 'hold', 'smug'], [fh + 1, 'idle', 'shock']]), view: 'side', dir: -1}));
      if (lf >= rel && lf <= fh + 1) { const u = cl((lf - rel) / Math.max(2, fh + 1 - rel)); const a: V3 = [SLING_AT[0], 1.0, SLING_AT[2] - 0.1]; const p = lerpV(a, GOL_HEAD, u); p[1] += 0.35 * Math.sin(Math.PI * u); st.stone = p; }
      st.bonk = cl((lf - fh - 1) / 22);
      break; }
    case 'fall': {   // timber!
      const k = Math.pow(cl(lf / 22), 2.2);
      Pp.push(goliath({act: 'idle', expr: 'closed', view: 'side', dir: -1, tip: 1.5 * k, propR: undefined, propL: undefined, gaze: undefined}));
      Pp.push(P('david', SLING_AT, {act: 'idle', expr: 'surprised', propR: 'sling', view: 'side', dir: 1}));
      st.dust = cl((lf - 18) / 40);
      break; }
    case 'charge': { // the army that hid for forty days... finally charged
      const ch = W('charge', 'finally');
      line(Pp, Math.max(0, lf - ch + 4), lf >= ch - 4 ? 'charge' : 'watch');
      if (lf < ch - 4) Pp.forEach((q) => { q.expr = 'surprised'; });
      break; }
    case 'end': {    // not bad for the cheese delivery boy
      Pp.push(P('david', [0.75, 0, -2.2], {...seq(lf, [[0, 'idle', 'smug'], [W('end', 'cheese') - 6, 'eat', 'happy']]), propR: 'cheese', basket: false, gaze: 'cam'}));
      Pp.push(goliath({act: 'idle', expr: 'closed', view: 'side', dir: -1, tip: 1.5, propR: undefined, propL: undefined, gaze: undefined}));
      break; }
  }
  void pop;
  autoGaze(Pp, []);
  return st;
}
