// "Samson and the Pillars" (Judges 14-16) staging: who / what is where per frame.
// Four places along x: Delilah's courtyard at the origin, the vineyard at VX, the Gaza prison at PX, Dagon's temple at TX.
import {TOTAL, shotAt, W, T, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {SkyK} from '../../engine/kits/elah/paint';
import {SHOT_REAL} from './timeline';
export {TOTAL, shotAt};

export const VX = -60, PX = 60, TX = 120;
export const SAM: V3 = [0.7, 0, -1.4];          // Samson in the courtyard
export const DEL: V3 = [-0.5, 0, -1.0];         // Delilah
export const COUCH: V3 = [-1.2, 0, -3.1];
export const LOOM: V3 = [-3.6, 0, -2.6];
export const BAGS: V3 = [-2.2, 0, -0.4];
export const MILL: V3 = [PX, 0, -1.0];
export const TPL: V3 = [TX, 0, 0];               // temple centre (middle pillars at TX +- 1.1, z -1.5)
export const MILL_R = 2.05;

export type Loc = 'house' | 'vine' | 'prison' | 'temple';
export type Lion = {p: V3; leap: boolean; face: 1 | -1; tip: number} | null;
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; sky: SkyK; night: boolean; lion: Lion; bonds: {kind: 'string' | 'rope' | 'web'; k: number}[]; bags: number; locks: number; locksAt: V3;
  mill: number; temple: number; dust: number; glow: number; light: number};

const P = (who: PersonP['who'], p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
const Wn = (shot: string, word: string, n = 1) => Math.round((T(shot, word, n) - SHOT_REAL[shot]) * 30);
const CROWD: [PersonP['who'], number, number][] = [['baal1', -4.8, -0.4], ['ppl1', -3.6, 0.6], ['baal2', -3.0, -0.8], ['ppl3', -5.0, 1.0],
  ['baal3', 3.1, -0.7], ['ppl2', 4.2, -1.4], ['baal4', 4.8, -0.3], ['ppl4', 5.1, 1.0]];
const LORDS: [PersonP['who'], number, number][] = [['lord1', -2.2, -3.4], ['lord2', 2.3, -3.4], ['lord3', 3.2, -2.8]];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'house', sky: 'day', night: false, lion: null, bonds: [], bags: 0, locks: 0, locksAt: SAM, mill: 0, temple: 0, dust: 0, glow: 0, light: 0};
  switch (n) {
    case 'hook': {   // the strongest man who ever lived... beaten by a haircut
      const hc = W('hook', 'haircut');
      const bald = lf >= hc;
      Pp.push(P(bald ? 'samsonbald' : 'samson', SAM, {...seq(lf, [[0, 'flex', 'proud'], [hc, 'shrug', 'shock']]), gaze: 'cam'}));
      st.locks = bald ? cl((lf - hc) / 24) : 0;
      break; }
    case 'strong': {   // Samson tore apart a lion with his bare hands (Judges 14:6)
      st.loc = 'vine';
      const li = W('strong', 'lion'), ha = W('strong', 'hands');
      const S: V3 = [VX + 0.3, 0, -1.2];
      Pp.push(P('samson', S, {...seq(lf, [[0, 'idle', 'neutral'], [li - 6, 'idle', 'surprised'], [li + 4, 'push', 'rage'], [ha, 'flex', 'proud']]), view: lf >= li - 6 && lf < ha ? 'side' : 'auto', dir: 1}));
      const a: V3 = [VX + 5, 0, -1.4], b: V3 = [VX + 1.3, 0.25, -1.2], c: V3 = [VX + 6, 0, -2.2];
      if (lf < li + 4) { const u = ease(cl((lf - li + 14) / 18)); st.lion = {p: lerpV(a, b, u), leap: u > 0.05, face: -1, tip: 0}; }
      else if (lf < ha) st.lion = {p: [b[0] + 0.05 * Math.sin(lf), 0.25, b[2]], leap: true, face: -1, tip: 0.2 * Math.sin(lf * 0.8)};
      else { const u = cl((lf - ha) / 14), p = lerpV(b, c, u); p[1] = Math.max(0, 1.6 * Math.sin(u * Math.PI)); st.lion = {p, leap: false, face: -1, tip: u * 2.6}; }
      break; }
    case 'secret': {   // never cut his hair: the sign he belonged to God
      st.loc = 'vine';
      const ne = W('secret', 'never'), go = W('secret', 'god');
      Pp.push(P('samson', [VX + 0.3, 0, -1.2], {...seq(lf, [[0, 'think', 'smirk'], [ne - 4, 'present', 'happy'], [go - 8, 'proud', 'closed']]), talk: false, gaze: lf < go - 8 ? 'cam' : [VX + 0.3, 6, -1.2]}));
      st.glow = ease(cl((lf - go + 12) / 20));
      break; }
    case 'delilah': {   // fell in love with Delilah; the lords offer her silver
      const ph = W('delilah', 'philistine'), si = W('delilah', 'silver'), fi = W('delilah', 'find');
      if (lf < ph - 4) {
        Pp.push(P('samson', [0.3, 0, -1.3], {act: 'idle', expr: 'grin', gaze: [-0.6, 1.1, -1.1]}));
        Pp.push(P('delilah', [-0.6, 0, -1.1], {act: 'wave', expr: 'happy', gaze: [0.3, 1.2, -1.3]}));
      } else {
        Pp.push(P('delilah', DEL, {...seq(lf, [[0, 'idle', 'surprised'], [si, 'reach', 'smug'], [fi + 4, 'idle', 'smirk']]), gaze: [0.6, 1.2, -1.4]}));
        const door: V3 = [3.2, 0, -3.4];
        ([['lord1', [0.5, 0, -1.6]], ['lord2', [1.6, 0, -2.0]], ['lord3', [2.6, 0, -1.4]]] as [PersonP['who'], V3][]).forEach(([who, to], i) => {
          const u = ease(cl((lf - ph - i * 6) / 30));
          Pp.push(P(who, lerpV([door[0] + i * 0.5, 0, door[2] + i * 0.8], to, u), {...seq(lf, [[0, u < 1 ? 'walk' : 'idle', 'smug'], [fi - 2, i === 0 ? 'point' : 'cross', 'smug']]), view: u < 1 ? 'side' : 'auto', dir: -1, talk: i === 0 && talkIn(lf, fi - 1), gaze: DEL}));
        });
        st.bags = lf < si ? 0 : Math.min(3, 1 + Math.floor((lf - si) / 5));
      }
      break; }
    case 'lies': {   // three times she asked, three times he lied: bowstrings, new ropes, braids in a loom. Snap, snap, snap.
      const as = W('lies', 'asked'), li = W('lies', 'lied'), bo = W('lies', 'bowstrings'), ro = W('lies', 'ropes'), br = W('lies', 'braids');
      const s1 = Wn('lies', 'snap', 1), s2 = Wn('lies', 'snap', 2), s3 = Wn('lies', 'snap', 3);
      Pp.push(P('samson', SAM, {...seq(lf, [[0, 'idle', 'neutral'], [li - 4, 'wink', 'smirk'], [bo - 4, 'idle', 'smug'], [s1, 'flex', 'grin'], [s3 + 10, 'proud', 'smug']]), gaze: lf < s1 ? DEL : 'cam'}));
      Pp.push(P('delilah', DEL, {...seq(lf, [[0, 'talk', 'smirk'], [as + 6, 'idle', 'neutral'], [s1 - 2, 'idle', 'surprised'], [s2, 'shrug', 'angry']]), talk: talkIn(lf, 0, as + 6), gaze: [SAM[0], 1.2, SAM[2]]}));
      if (lf >= s1 - 30) [['phil1', [2.6, 0, -2.2]], ['phil2', [3.3, 0, -1.4]]].forEach(([who, p], i) => Pp.push(P(who as PersonP['who'], p as V3, {...seq(lf, [[0, 'run', 'angry'], [s1 + i * 3, 'hide', 'shock']]), propR: 'spear', gaze: [SAM[0], 1.2, SAM[2]]})));
      const kOf = (t: number) => (lf < t ? 0 : cl((lf - t) / 16) || 0.001);
      if (lf >= bo) st.bonds.push({kind: 'string', k: kOf(s1)});
      if (lf >= ro) st.bonds.push({kind: 'rope', k: kOf(s2)});
      if (lf >= br) st.bonds.push({kind: 'web', k: kOf(s3)});
      break; }
    case 'nag': {   // she pestered him every single day... until he told her the truth
      const ev = W('nag', 'every'), un = W('nag', 'until'), tr = W('nag', 'told');
      if (lf >= ev && lf < un) { const d = Math.floor((lf - ev) / 7) % 3; st.sky = (['day', 'evening', 'night'] as const)[d]; st.night = d === 2; }
      Pp.push(P('delilah', DEL, {act: lf < un ? 'talk' : 'idle', expr: lf < tr ? 'worried' : 'smirk', talk: lf < un || talkIn(lf, 0), gaze: [SAM[0], 1.2, SAM[2]]}));
      Pp.push(P('samson', SAM, {...seq(lf, [[0, 'cross', 'tired'], [ev, 'slump', 'tired'], [tr - 4, 'shrug', 'sad']]), talk: talkIn(lf, tr - 2), gaze: lf < tr - 4 ? 'cam' : DEL}));
      break; }
    case 'cut': {   // while he slept, she had his hair shaved off
      st.night = true; st.sky = 'night';
      const sh = W('cut', 'shaved');
      const bald = lf >= sh + 4;
      Pp.push(P(bald ? 'samsonbald' : 'samson', [COUCH[0], 0, COUCH[2] + 0.8], {act: 'idle', expr: 'closed', sit: true}));
      Pp.push(P('delilah', [COUCH[0] - 1.6, 0, COUCH[2] + 1.1], {...seq(lf, [[0, 'idle', 'smirk'], [W('cut', 'she') - 2, 'point', 'smug']]), gaze: [COUCH[0], 0.9, COUCH[2]]}));
      Pp.push(P('bro2', [COUCH[0] + 1.0, 0, COUCH[2] + 1.0], {...seq(lf, [[0, 'walk', 'worried'], [sh - 10, 'reach', 'worried']]), view: lf < sh - 10 ? 'side' : 'auto', dir: -1, gaze: [COUCH[0], 1.0, COUCH[2]]}));
      st.locks = cl((lf - sh) / 28); st.locksAt = [COUCH[0], 0, COUCH[2] + 0.8];
      break; }
    case 'weak': {   // "Samson, the Philistines are upon you!" ... his strength was gone
      st.night = true; st.sky = 'night';
      const wo = W('weak', 'woke'), sr = W('weak', 'strength'), go = W('weak', 'gone');
      Pp.push(P('delilah', [-2.6, 0, -1.6], {act: 'shout', expr: 'shock', talk: talkIn(lf, 0, wo - 6), gaze: [0.4, 1.1, -1.4]}));
      Pp.push(P('samsonbald', [0.3, 0, -1.6], {...seq(lf, [[0, 'slump', 'closed'], [wo - 2, 'idle', 'surprised'], [sr - 6, 'flex', 'rage'], [go, 'slump', 'shock']]), gaze: 'cam'}));
      const door: V3 = [3.2, 0, -3.4];
      ([['phil1', [1.6, 0, -1.2]], ['phil2', [2.4, 0, -2.0]], ['sol1', [3.0, 0, -0.9]]] as [PersonP['who'], V3][]).forEach(([who, to], i) => {
        const u = ease(cl((lf - 10 - i * 6) / 26));
        Pp.push(P(who, lerpV([door[0] + i * 0.5, 0, door[2] + i * 0.8], to, u), {...seq(lf, [[0, u < 1 ? 'run' : 'idle', 'angry'], [go + 4, 'laugh', 'grin']]), propR: 'spear', view: u < 1 ? 'side' : 'auto', dir: -1, gaze: [0.3, 1.1, -1.6]}));
      });
      break; }
    case 'prison': case 'grow': {   // blinded, grinding grain in prison; slowly his hair grows back
      st.loc = 'prison';
      const t0 = n === 'prison' ? lf : lf + (SHOT_REAL.grow - SHOT_REAL.prison) * 30;
      const a = -Math.PI / 2 - 0.55 + t0 * 0.006; st.mill = a;
      const end: V3 = [MILL[0] + Math.cos(a) * MILL_R, 0, MILL[2] - Math.sin(a) * MILL_R], tg: V3 = [Math.sin(a), 0, Math.cos(a)];
      const p: V3 = [end[0] - tg[0] * 0.3, 0, end[2] - tg[2] * 0.3];
      const gr = n === 'grow' && lf >= W('grow', 'grow') - 2;
      Pp.push(P(gr ? 'samsongrow' : 'samsonblind', p, {act: 'push', expr: 'tired', view: 'side', dir: 1, pace: 0.5}));
      if (n === 'grow') st.glow = gr ? cl((lf - W('grow', 'grow') + 2) / 10) * (1 - cl((lf - W('grow', 'grow') - 20) / 20)) : 0;
      if (n === 'prison') Pp.push(P('phil2', [MILL[0] - 3.4, 0, MILL[2] + 1.2], {act: 'cross', expr: 'smug', propR: 'spear', gaze: p}));
      break; }
    case 'temple': {   // a big feast for Dagon; they brought Samson out to laugh at him
      st.loc = 'temple';
      const br = W('temple', 'brought'), la = W('temple', 'laugh');
      CROWD.forEach(([who, x, z], i) => Pp.push(P(who, [TX + x, 0, z], {act: lf < la - 4 ? (i % 2 ? 'cheer' : 'talk') : 'laugh', expr: lf < la - 4 ? 'happy' : 'grin', talk: (Math.floor(lf / 9) + i) % 2 === 0, seed: i * 3, gaze: [TX, 1.2, -1.2]})));
      LORDS.forEach(([who, x, z], i) => Pp.push(P(who, [TX + x, 0, z], {act: lf < la ? 'cheer' : 'laugh', expr: 'grin', seed: i * 5, gaze: [TX, 1.2, -1.2]})));
      const u = ease(cl((lf - br + 4) / 36)), sp: V3 = lerpV([TX - 1.8, 0, 2.6], [TX, 0, -1.2], u);
      Pp.push(P('samsongrow', sp, {act: u < 1 ? 'tiredWalk' : 'slump', expr: 'tired', view: u < 1 ? 'auto' : 'front'}));
      Pp.push(P('phil1', [sp[0] - 0.8, 0, sp[2] + 0.5], {act: u < 1 ? 'walk' : 'point', expr: 'grin', propR: 'spear', gaze: sp}));
      break; }
    case 'pray': {   // "O Lord GOD, remember me. Strengthen me, just this once."
      st.loc = 'temple';
      const se = W('pray', 'strengthen');
      CROWD.forEach(([who, x, z], i) => Pp.push(P(who, [TX + x, 0, z], {act: 'laugh', expr: 'grin', seed: i * 3, bg: true, gaze: [TX, 1.2, -1.2]})));
      LORDS.forEach(([who, x, z], i) => Pp.push(P(who, [TX + x, 0, z], {act: 'laugh', expr: 'grin', seed: i * 5, gaze: [TX, 1.2, -1.2]})));
      Pp.push(P('samsongrow', [TX, 0, -1.2], {...seq(lf, [[0, 'slump', 'tired'], [W('pray', 'lord') - 4, 'present', 'closed'], [se - 2, 'flex', 'closed']]), talk: talkIn(lf, W('pray', 'lord') - 2), gaze: [TX, 4, -1.2]}));
      st.glow = 0.5 * ease(cl((lf - se + 6) / 20));
      break; }
    case 'pillars': {   // he pushed the two pillars... and the whole temple came down
      st.loc = 'temple';
      const pu = W('pillars', 'pushed'), cm = W('pillars', 'came'), dn = W('pillars', 'down');
      st.temple = cl((lf - pu) / (dn + 8 - pu));
      st.dust = cl((lf - cm + 10) / 30);
      CROWD.forEach(([who, x, z], i) => { const u = cl((lf - pu - 6) / 50), q: V3 = [TX + x + Math.sign(x) * 5 * u, 0, z + 6 * u];
        Pp.push(P(who, q, {act: lf < pu + 6 ? 'laugh' : 'run', expr: lf < pu + 6 ? 'grin' : 'shock', view: lf < pu + 6 ? 'auto' : 'side', dir: x < 0 ? -1 : 1, seed: i * 3, bg: true})); });
      if (st.temple < 0.55) Pp.push(P('samsongrow', [TX, 0, -1.2], {act: 'flex', expr: 'rage', gaze: 'cam'}));
      break; }
    case 'end': {   // strongest man alive, beaten by a haircut. But God wasn't finished with him.
      st.loc = 'temple'; st.temple = 1; st.sky = 'evening';
      st.dust = 1 - cl(lf / 60) * 0.8;
      const go = W('end', 'god');
      st.light = ease(cl((lf - go + 6) / 26));
      break; }
  }
  autoGaze(Pp, []);
  return st;
}
