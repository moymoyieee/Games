// "The Tower of Babel" camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// Low angles make the tower huge; each "higher" tilts the frame further up; high wide angle for the scattering.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {TP, STACK, TAR, KILN, TOPY} from './stage';
const CREW = ['ppl1', 'ppl2', 'ppl3', 'ppl4', 'bro4', 'bro5'];
const twr = (h: number): [[number, number, number], [number, number, number]] => [[TP[0], h / 2, TP[2]], [6, h / 2, 6]];
export const PROPS: Props = {
  tower: twr(TOPY),
  tower1: twr(4.2), tower2: twr(8.5), tower3: twr(12.4),
  towertop: [[TP[0], TOPY - 1.5, TP[2]], [2.6, 2.4, 2.6]],
  stack: [[STACK[0], 0.4, STACK[2]], [0.8, 0.4, 0.6]],
  tar: [[TAR[0], 0.4, TAR[2]], [0.5, 0.4, 0.5]],
  yard: [[(STACK[0] + KILN[0]) / 2, 0.9, (STACK[2] + KILN[2]) / 2], [3.6, 0.9, 1.4]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'low angle on the tower into the clouds; tilt up to the top as God "comes down"', keys: [
    K(R.hook, 'prop:tower', 'FS', 10, 4, 50, {push: 1.04}),
    K(T('hook', 'god'), 'prop:towertop', 'MS', 10, 6, 46, {move: 'dolly', dur: 1.0})]},
  {name: 'one', why: 'cut: long ago, friends round the fire, all chatting in one language', keys: [
    K(R.one, ['ppl1', 'ppl2', 'ppl3', 'ppl4'], 'MS', 0, 8, 42, {push: 1.04})]},
  {name: 'plain', why: 'cut: wide, the people walk in and settle on the plain', keys: [
    K(R.plain, ['ppl2', 'ppl3'], 'FS', 0, 28, 42, {pan: true})]},
  {name: 'bricks', why: 'cut: the idea man; the shrug at "No stones?"; the brick stack fills; tar', keys: [
    K(R.bricks, 'ppl1', 'MS', 0, 6, 38),
    K(T('bricks', 'stones'), 'ppl2', 'MS', 10, 6, 38, {move: 'arc', dur: 0.5}),
    K(T('bricks', 'problem'), 'prop:stack', 'MS', -15, 20, 40, {move: 'arc', dur: 0.6}),
    K(T('bricks', 'tar'), 'prop:tar', 'MS', 15, 20, 40, {move: 'pan', dur: 0.5})]},
  {name: 'plan', why: 'cut: the pitch; tilt up with his finger to "the heavens"', keys: [
    K(R.plan, 'ppl1', 'FS', 5, 6, 40),
    K(T('plan', 'heavens'), ['ppl1', 'ppl3'], 'FS', 5, -2, 46, {move: 'arc', dur: 0.6})]},
  {name: 'name', why: 'cut: proud builders, push in; the worry on "scattered"', keys: [
    K(R.name, ['ppl1', 'ppl3'], 'MS', 0, 6, 40, {push: 1.06})]},
  {name: 'build', why: 'cut: the tower rises; each "higher" tilts up further', keys: [
    K(R.build, 'prop:tower1', 'FS', 15, 10, 46),
    K(T('build', 'higher', 1), 'prop:tower2', 'FS', 15, 6, 48, {move: 'dolly', dur: 0.5}),
    K(T('build', 'higher', 2), 'prop:tower3', 'FS', 15, 4, 50, {move: 'dolly', dur: 0.5}),
    K(T('build', 'higher', 3), 'prop:tower', 'FS', 15, 3, 52, {move: 'dolly', dur: 0.5})]},
  {name: 'down', why: 'cut: the light comes down from the clouds onto the tower, tiny workers below', keys: [
    K(R.down, 'prop:tower', 'FS', -10, 8, 50, {push: 1.04})]},
  {name: 'god', why: 'cut: the glowing top of the tower', keys: [
    K(R.god, 'prop:towertop', 'MS', 0, 10, 44, {push: 1.06})]},
  {name: 'confuse', why: 'cut: two builders; "Pass the brick!" ... "Huh?"', keys: [
    K(R.confuse, ['ppl2', 'ppl3'], 'MS', 0, 6, 40),
    K(T('confuse', 'huh'), 'ppl3', 'MCU', 10, 6, 36, {move: 'dolly', dur: 0.3, push: 1.05})]},
  {name: 'stop', why: 'cut: everyone arguing in scribbles, the half-built tower behind', keys: [
    K(R.stop, ['ppl1', 'ppl2', 'ppl3'], 'FS', 0, 8, 42)]},
  {name: 'scatter', why: 'cut: high and wide, the people walk away in every direction', keys: [
    K(R.scatter, 'pos:0,0,0,4.5', 'FS', 0, 28, 46, {push: 0.94})]},
  {name: 'babel', why: 'cut: the empty, unfinished tower at sunset', keys: [
    K(R.babel, 'prop:tower', 'FS', -20, 6, 50, {push: 1.04})]},
  {name: 'end', why: 'cut: the idea man, sheepish; push in on "Babel"', keys: [
    K(R.end, 'ppl1', 'MS', 0, 6, 38),
    K(T('end', 'babel'), 'ppl1', 'MCU', 0, 6, 36, {move: 'dolly', dur: 0.4, push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
