// "Baby Moses" (Exodus 1:22-2:10) staging: who / what is where per frame.
// Three places along x: the Nile bank at the origin (reeds, bathing steps), the Hebrew home at HX, Pharaoh's hall at PX.
import {TOTAL, shotAt, W, T, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {SkyK} from '../../engine/kits/elah/paint';
import {SHOT_REAL} from './timeline';
export {TOTAL, shotAt};

export const HX = -50, PX = 50;
export const ARK_W: V3 = [0.9, -0.1, -4.7];       // the basket among the reeds, in the water
export const ARK_G: V3 = [2.2, 0, -2.3];          // the basket on the bank, opened
export const STEPS: V3 = [3.6, 0, -4.1];
export const THRONE: V3 = [PX, 0, -3.3];
export const PALM: V3 = [-4.6, 0, -2.6];

export type Loc = 'river' | 'home' | 'palace';
export type ArkS = {p: V3; float: boolean; lid: number; baby: 'sleep' | 'cry' | null} | null;
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; sky: SkyK; ark: ArkS; tar: boolean; wages: V3 | null; glow: number};

const P = (who: PersonP['who'], p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
const Wn = (shot: string, word: string, n = 1) => Math.round((T(shot, word, n) - SHOT_REAL[shot]) * 30);
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'river', sky: 'day', ark: null, tar: false, wages: null, glow: 0};
  switch (n) {
    case 'hook': {   // the king wanted every Hebrew baby boy gone... one ended up living in his palace
      st.loc = 'palace';
      const pa = W('hook', 'palace'), en = W('hook', 'ended');
      Pp.push(P('pharaoh', [PX, 0, -1.4], {...seq(lf, [[0, 'point', 'angry'], [en - 2, 'cross', 'smug']]), talk: false, gaze: 'cam'}));
      const u = ease(cl((lf - en + 4) / 26));
      Pp.push(P('moses', lerpV([PX + 3.6, 0, -0.6], [PX + 1.3, 0, -1.0], u), {act: u < 1 ? 'walk' : 'wave', expr: 'grin', view: u < 1 ? 'side' : 'auto', dir: -1, gaze: lf > pa ? 'cam' : [PX, 1.2, -1.4]}));
      break; }
    case 'law': {   // every Hebrew baby boy must be thrown into the river
      st.loc = 'palace';
      const ev = W('law', 'every'), ri = W('law', 'river');
      Pp.push(P('pharaoh', [PX, 0, -1.6], {...seq(lf, [[0, 'talk', 'angry'], [ev - 2, 'point', 'rage'], [ri, 'cross', 'angry']]), talk: true, gaze: lf < ev ? [PX - 2.4, 1.2, -0.4] : 'cam'}));
      Pp.push(P('guard1', [PX - 2.4, 0, -0.5], {act: 'idle', expr: 'worried', propR: 'spear', gaze: [PX, 1.3, -1.6]}));
      Pp.push(P('guard2', [PX + 2.4, 0, -0.4], {act: 'idle', expr: 'neutral', propR: 'spear', gaze: [PX, 1.3, -1.6]}));
      break; }
    case 'born': {   // a beautiful baby boy; she hid him for three months
      st.loc = 'home';
      const hi = W('born', 'hid');
      Pp.push(P('jochebed', [HX, 0, -1.4], {...seq(lf, [[0, 'cradle', 'happy'], [hi - 2, 'cradle', 'worried']]), propR: 'baby', gaze: lf < hi - 2 ? [HX + 0.3, 1.0, -1.2] : [HX + 2.6, 1.2, -3.2]}));
      break; }
    case 'basket': {   // she made a little basket and sealed it with tar
      st.loc = 'home';
      const ma = W('basket', 'made'), ta = W('basket', 'tar');
      st.ark = lf < ma - 4 ? null : {p: [HX + 0.9, 0, -1.6], float: false, lid: 1, baby: null};
      st.tar = true;
      Pp.push(P('jochebed', [HX - 0.3, 0, -1.4], {...seq(lf, [[0, 'cradle', 'worried'], [ma - 4, 'reach', 'neutral'], [ta - 2, 'reach', 'tired']]), propR: lf < ma - 4 ? 'baby' : undefined, gaze: [HX + 0.9, 0.2, -1.6]}));
      break; }
    case 'reeds': {   // laid her baby in it among the reeds; his big sister watched from far away
      const la = W('reeds', 'laid'), am = W('reeds', 'among'), hs = W('reeds', 'his');
      const u = ease(cl((lf - am) / 24));
      st.ark = lf < am ? {p: [0.55, 0.55, -3.2], float: false, lid: 0, baby: 'sleep'} : {p: lerpV([0.55, 0.0, -3.6], ARK_W, u), float: u >= 1, lid: 0, baby: 'sleep'};
      Pp.push(P('jochebed', [0.2, 0, -3.1], {...seq(lf, [[0, 'cradle', 'worried'], [la, 'reach', 'sad'], [am + 26, 'idle', 'sad']]), gaze: ARK_W}));
      Pp.push(P('miriam', [PALM[0] + 0.7, 0, PALM[2] + 0.8], {act: lf < hs ? 'idle' : 'hide', expr: 'worried', gaze: ARK_W}));
      break; }
    case 'princess': {   // Pharaoh's daughter came down to the river to bathe
      st.ark = {p: ARK_W, float: true, lid: 0, baby: 'sleep'};
      const party: [PersonP['who'], V3][] = [['princess', [3.2, 0, -2.6]], ['maid1', [4.4, 0, -2.0]], ['maid2', [2.1, 0, -1.8]]];
      party.forEach(([who, to], i) => { const u = ease(cl((lf - i * 6) / 70)), from: V3 = [to[0] + 6, 0, to[2] + 2.6];
        Pp.push(P(who, lerpV(from, to, u), {act: u < 1 ? 'walk' : 'idle', expr: 'happy', view: u < 1 ? 'side' : 'auto', dir: -1, seed: i * 3, gaze: who === 'princess' ? [STEPS[0], 0.2, STEPS[2]] : [3.2, 1.2, -2.6]})); });
      break; }
    case 'found': {   // she saw the basket and sent her servant girl to get it
      const sa = W('found', 'saw'), se = W('found', 'sent'), ge = W('found', 'get');
      const u = ease(cl((lf - ge) / 26));
      const maidP = lerpV([2.1, 0, -1.8], [1.5, 0, -3.3], ease(cl((lf - se) / 18)));
      st.ark = lf < ge ? {p: ARK_W, float: true, lid: 0, baby: 'sleep'} : {p: lerpV(ARK_W, add(maidP, [-0.1, 0.5, -0.3]), u), float: u < 0.5, lid: 0, baby: 'sleep'};
      Pp.push(P('princess', [3.2, 0, -2.6], {...seq(lf, [[0, 'idle', 'happy'], [sa - 2, 'point', 'surprised'], [se, 'point', 'happy']]), talk: talkIn(lf, se, ge), gaze: ARK_W}));
      Pp.push(P('maid2', maidP, {...seq(lf, [[0, 'idle', 'happy'], [se, 'walk', 'surprised'], [ge, 'reach', 'surprised']]), view: lf >= se && lf < se + 18 ? 'side' : 'auto', dir: -1, gaze: ARK_W}));
      Pp.push(P('maid1', [4.4, 0, -2.0], {act: 'idle', expr: 'surprised', gaze: ARK_W}));
      break; }
    case 'cry': {   // she opened it... the baby was crying. She felt sorry for him.
      const op = W('cry', 'opened'), cr = W('cry', 'crying'), fe = W('cry', 'felt');
      const hold = lf >= fe + 6;
      st.ark = {p: ARK_G, float: false, lid: ease(cl((lf - op) / 14)), baby: hold ? null : lf >= cr - 10 ? 'cry' : 'sleep'};
      Pp.push(P('princess', [3.1, 0, -2.0], {...seq(lf, [[0, 'reach', 'happy'], [cr - 6, 'reach', 'surprised'], [fe - 2, 'idle', 'sad'], [fe + 6, 'cradle', 'sad']]), propR: hold ? 'baby' : undefined, gaze: [ARK_G[0], 0.4, ARK_G[2]]}));
      Pp.push(P('maid2', [1.4, 0, -2.6], {act: 'idle', expr: 'worried', gaze: [ARK_G[0], 0.4, ARK_G[2]]}));
      break; }
    case 'sister': {   // "Shall I go and find a Hebrew woman to nurse the baby for you?" "Go."
      st.ark = {p: ARK_G, float: false, lid: 1, baby: null};
      const sh = W('sister', 'shall'), go = Wn('sister', 'go', 2);
      const u = ease(cl(lf / 30));
      const mp = lerpV([-3.6, 0, -1.0], [1.6, 0, -1.4], u);
      Pp.push(P('miriam', mp, {...seq(lf, [[0, 'run', 'worried'], [30, 'present', 'happy']]), view: u < 1 ? 'side' : 'auto', dir: 1, talk: talkIn(lf, sh, go - 4), gaze: [3.1, 1.2, -2.0]}));
      Pp.push(P('princess', [3.1, 0, -2.0], {...seq(lf, [[0, 'cradle', 'sad'], [10, 'cradle', 'surprised'], [go - 2, 'cradle', 'happy']]), propR: 'baby', talk: talkIn(lf, go - 1, go + 8), gaze: mp}));
      break; }
    case 'mother': {   // who did she bring? The baby's own mother!
      st.ark = {p: ARK_G, float: false, lid: 1, baby: null};
      const mo = W('mother', 'mother');
      const u = ease(cl(lf / 40));
      Pp.push(P('jochebed', lerpV([-3.0, 0, -0.6], [0.7, 0, -1.2], u), {...seq(lf, [[0, 'walk', 'worried'], [40, 'idle', 'worried'], [mo - 2, 'idle', 'surprised']]), view: u < 1 ? 'side' : 'auto', dir: 1, gaze: [3.1, 1.0, -2.0]}));
      Pp.push(P('miriam', lerpV([-2.4, 0, -0.2], [1.3, 0, -0.7], u), {act: u < 1 ? 'walk' : 'wink', expr: 'grin', view: u < 1 ? 'side' : 'auto', dir: 1, gaze: 'cam'}));
      Pp.push(P('princess', [3.1, 0, -2.0], {act: 'cradle', expr: 'happy', propR: 'baby', gaze: [0.7, 1.2, -1.2]}));
      break; }
    case 'paid': {   // "Nurse him for me, and I will pay you." She got paid to raise her own son!
      st.ark = {p: ARK_G, float: false, lid: 1, baby: null};
      const nu = W('paid', 'nurse'), pa = W('paid', 'pay'), go = W('paid', 'got');
      const given = lf >= nu + 10;
      Pp.push(P('princess', [2.6, 0, -1.8], {...seq(lf, [[0, 'cradle', 'happy'], [nu, 'reach', 'happy'], [nu + 12, 'present', 'happy']]), propR: given ? undefined : 'baby', talk: talkIn(lf, nu - 1, go - 4), gaze: [0.9, 1.1, -1.4]}));
      Pp.push(P('jochebed', [0.9, 0, -1.4], {...seq(lf, [[0, 'idle', 'surprised'], [nu + 6, 'reach', 'happy'], [nu + 12, 'cradle', 'happy'], [go, 'wink', 'grin']]), propR: given ? 'baby' : undefined, gaze: lf < go ? [2.6, 1.2, -1.8] : 'cam'}));
      Pp.push(P('miriam', [0.0, 0, -0.9], {act: lf < go ? 'idle' : 'cheer', expr: 'grin', gaze: [0.9, 1.0, -1.4]}));
      if (lf >= pa) st.wages = [1.7, 0, -1.2];
      break; }
    case 'name': {   // the princess made him her son and named him Moses
      st.loc = 'palace';
      const mo = W('name', 'moses'), dr = W('name', 'drew');
      Pp.push(P('princess', [PX - 0.6, 0, -1.0], {...seq(lf, [[0, 'idle', 'happy'], [mo - 4, 'present', 'happy'], [dr, 'talk', 'happy']]), talk: talkIn(lf, dr - 1), gaze: [PX + 0.5, 0.9, -0.9]}));
      Pp.push(P('moses', [PX + 0.5, 0, -0.9], {...seq(lf, [[0, 'idle', 'happy'], [mo, 'proud', 'grin']]), gaze: lf < mo ? [PX - 0.6, 1.2, -1.0] : 'cam'}));
      Pp.push(P('pharaoh', [PX + 2.2, 0, -1.9], {act: 'cross', expr: 'smug', bg: true, gaze: [PX + 0.5, 0.9, -0.9]}));
      break; }
    case 'end': {   // the river that was meant to take him... is where God saved him
      st.sky = 'evening';
      st.ark = {p: ARK_W, float: true, lid: 0, baby: null};
      st.glow = ease(cl((lf - W('end', 'god') + 8) / 20));
      break; }
  }
  autoGaze(Pp, []);
  return st;
}
