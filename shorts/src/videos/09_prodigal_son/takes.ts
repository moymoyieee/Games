// "The Prodigal Son" camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// High and lonely in the pig pen; warm and close at the farm; a wide road for the father's run; a slow push on the hug.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {TROUGH, TABLE, FEAST, GX} from './stage';
export const PROPS: Props = {
  trough: [[TROUGH[0], 0.3, TROUGH[2]], [0.7, 0.3, 0.3]],
  table: [[TABLE[0], 0.6, TABLE[2]], [1.5, 0.3, 0.4]],
  feast: [[FEAST[0], 0.6, FEAST[2]], [1.5, 0.3, 0.4]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'cold open: the hungry son in the pig pen staring at the pods; push in as he reaches', keys: [
    K(R.hook, ['sonpoor', 'prop:trough'], 'FS', 15, 18, 42),
    K(T('hook', 'pig'), 'sonpoor', 'MCU', 10, 4, 36, {move: 'dolly', dur: 0.5})]},
  {name: 'ask', why: 'cut: the farm; father and son; push in on the son for his demand', keys: [
    K(R.ask, ['dad', 'son'], 'FS', 0, 6, 42),
    K(T('ask', 'father'), 'son', 'MCU', -15, 3, 36, {move: 'arc', dur: 0.5})]},
  {name: 'leave', why: 'cut: the bag changes hands; wide as the son walks off down the road', keys: [
    K(R.leave, ['dad', 'son'], 'MS', 10, 6, 40),
    K(T('leave', 'left'), 'pos:4.5,0.8,-2.8,2.4', 'FS', 0, 8, 44, {move: 'arc', dur: 0.8})]},
  {name: 'party', why: 'cut: lanterns and gold cups; low and lively', keys: [
    K(R.party, ['sonrich', 'friend1', 'friend2'], 'FS', 0, 2, 44, {push: 1.05})]},
  {name: 'famine', why: 'cut: the money runs out, friends leave; push in on him alone', keys: [
    K(R.famine, ['sonrich', 'prop:table'], 'FS', 0, 8, 44),
    K(T('famine', 'terrible'), 'sonrich', 'MS', 0, 14, 40, {move: 'dolly', dur: 0.6})]},
  {name: 'pigs', why: 'cut: the farmer points him to the pigs; high angle on him by the trough', keys: [
    K(R.pigs, ['farmer', 'sonpoor'], 'FS', 20, 8, 44),
    K(T('pigs', 'hungry'), ['sonpoor', 'prop:trough'], 'MS', 10, 28, 40, {move: 'arc', dur: 0.6}),
    K(T('pigs', 'no'), 'sonpoor', 'MCU', 0, 4, 36, {move: 'dolly', dur: 0.4})]},
  {name: 'think', why: 'cut: close; he comes to his senses; the bread bubble', keys: [
    K(R.think, 'sonpoor', 'MS', 15, 4, 38),
    K(T('think', 'my'), ['sonpoor', 'pos:' + (GX + 1.4) + ',1.4,-1.85,0.35'], 'FS', 10, 4, 40, {move: 'arc', dur: 0.6})]},
  {name: 'plan', why: 'cut: he practises his speech, thinks of home, then sets off', keys: [
    K(R.plan, ['sonpoor', 'pos:' + (GX + 1.4) + ',1.4,-1.85,0.35'], 'FS', -10, 4, 40),
    K(T('plan', 'make'), 'pos:' + (GX + 2.6) + ',0.8,-1.2,3.0', 'FS', 0, 6, 44, {move: 'arc', dur: 0.8})]},
  {name: 'road', why: 'cut: the long road home; the tiny ragged figure; the father sees him', keys: [
    K(R.road, 'pos:6,0.8,-2.8,3.6', 'FS', -10, 6, 44),
    K(T('road', 'saw'), 'dad', 'MCU', -20, 4, 36, {move: 'dolly', dur: 0.4})]},
  {name: 'run', why: 'cut: the father runs; the hug', keys: [
    K(R.run, 'pos:3.6,0.8,-2.6,2.4', 'FS', 0, 6, 44, {pan: true}),
    K(T('run', 'hugged'), ['dad', 'sonpoor'], 'MS', 10, 4, 38, {move: 'arc', dur: 0.6})]},
  {name: 'robe', why: 'cut: servants rush in; the robe, the ring, the sandals', keys: [
    K(R.robe, 'pos:6,0.8,-2.3,2.6', 'FS', 0, 6, 44),
    K(T('robe', 'ring'), 'sonrobe', 'MS', 10, 6, 38, {move: 'arc', dur: 0.5})]},
  {name: 'feast', why: 'cut: evening feast under the lanterns; the calf; the father announces', keys: [
    K(R.feast, ['dad', 'sonrobe', 'prop:feast'], 'FS', 0, 6, 44),
    K(T('feast', 'my'), 'dad', 'MCU', -10, 3, 36, {move: 'arc', dur: 0.5})]},
  {name: 'end', why: 'cut: the hug at dusk; light; slow push', keys: [
    K(R.end, ['dad', 'sonrobe'], 'MS', 15, 4, 40, {push: 1.07})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
