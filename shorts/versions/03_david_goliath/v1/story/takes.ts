// "The Cheese Delivery Boy" camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// Pushes land on the key word; low angles on the giant, a high angle on "just a boy"; side-on for the run, the sling and the fall.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {HX, TABLE, TALLY, STONES, GOL_HEAD, PILE} from './stage';
const LINE = ['sol1', 'sol2', 'eliab', 'sol3', 'sol4'];
export const PROPS: Props = {
  sheep: [[HX + 3.6, 0.4, 0.3], [1.2, 0.4, 1.0]], table: [[TABLE[0], 0.55, TABLE[2]], [0.75, 0.2, 0.35]], cheese: [[TABLE[0] - 0.15, 0.55, TABLE[2] + 0.1], [0.36, 0.12, 0.1]],
  tally: [[TALLY[0], 1.0, TALLY[2]], [0.18, 0.5, 0.1]],
  lion: [[HX + 0.9, 0.5, 4.2], [0.8, 0.5, 0.3]], bear: [[HX - 2.0, 0.6, 4.3], [0.8, 0.6, 0.3]],
  stones: [[STONES[0], 0.05, STONES[2]], [0.25, 0.05, 0.12]], valley: [[0, 1.0, 0], [3.5, 1.0, 5]], ghead: [GOL_HEAD, [0.35, 0.35, 0.2]], fallzone: [[0, 0.9, -4.8], [0.4, 1.0, 1.7]], pile: [[PILE[0], 0.2, PILE[2]], [0.4, 0.2, 0.3]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'David strolls with the basket, the valley behind; push into the basket on "cheese"', keys: [
    K(R.hook, 'david', 'MS', 25, 6, 38, {push: 1.05}),
    K(T('hook', 'cheese'), 'david', 'MS', 35, 14, 36, {move: 'arc', dur: 0.6, push: 1.1})]},
  {name: 'home', why: 'cut: eight brothers, tallest to smallest; travel down the line to David, then David with the sheep', keys: [
    K(R.home, ['eliab', 'bro2', 'bro3', 'bro4', 'bro5', 'bro6', 'bro7', 'david'], 'FS', 0, 5, 40),
    K(T('home', 'youngest'), 'david', 'MS', 15, 4, 38, {move: 'dolly', dur: 0.8}),
    K(T('home', 'watching'), ['david', 'prop:sheep'], 'FS', 25, 8, 38, {move: 'arc', dur: 0.6})]},
  {name: 'errand', why: 'Jesse and David; the table fills up: bread, grain, push in on the ten cheeses', keys: [
    K(R.errand, ['jesse', 'david'], 'MS', 0, 8, 38),
    K(T('errand', 'bread'), 'prop:table', 'MCU', 10, 25, 36, {move: 'arc', dur: 0.6}),
    K(T('errand', 'ten'), 'prop:cheese', 'CU', 5, 30, 34, {move: 'dolly', dur: 0.5, push: 1.1})]},
  {name: 'giant', why: 'cut: the army hides; the valley from morning to evening; low angle as the giant walks out and roars', keys: [
    K(R.giant, LINE, 'FS', 180, 5, 40),
    K(T('giant', 'every'), 'prop:valley', 'FS', 165, 22, 42, {move: 'arc', dur: 0.8}),
    K(T('giant', 'one'), 'goliath', 'FS', 10, -10, 44, {move: 'arc', dur: 0.7}),
    K(T('giant', 'give'), 'goliath', 'MCU', 5, -14, 40, {move: 'dolly', dur: 0.4, push: 1.08})]},
  {name: 'forty', why: 'cut: forty marks scratched on a post; pull back to the frozen soldiers', keys: [
    K(R.forty, 'prop:tally', 'MCU', 0, 4, 34, {push: 1.06}),
    K(T('forty', 'nobody'), LINE, 'MS', 175, 6, 40, {move: 'arc', dur: 0.6})]},
  {name: 'david', why: 'the cheese boy walks up to the line; push in as he asks his question', keys: [
    K(R.david, 'david', 'MS', 160, 6, 38),
    K(T('david', 'who'), 'david', 'MCU', 170, 4, 36, {move: 'arc', dur: 0.7, push: 1.06})]},
  {name: 'brother', why: 'Eliab looms over him (low angle); travel to Eliab on his second line', keys: [
    K(R.brother, ['eliab', 'david'], 'MS', 170, -6, 38),
    K(T('brother', "who's"), 'eliab', 'MCU', 150, -10, 36, {move: 'arc', dur: 0.6})]},
  {name: 'king', why: "cut: Saul's tent; high angle on the boy on \"just a boy\"", keys: [
    K(R.king, ['saul', 'david'], 'MS', 0, 8, 40),
    K(T('king', 'just'), 'david', 'MCU', -15, 22, 36, {move: 'arc', dur: 0.6, push: 1.06})]},
  {name: 'lion', why: 'cut: night flashback; the lion, the bear, then light from above', keys: [
    K(R.lion, 'david', 'MS', 0, 6, 38),
    K(T('lion', 'lion'), ['david', 'prop:lion'], 'FS', 15, 6, 40, {move: 'arc', dur: 0.5}),
    K(T('lion', 'bear'), ['david', 'prop:bear'], 'FS', -15, 6, 40, {move: 'arc', dur: 0.5}),
    K(T('lion', 'god'), 'david', 'MS', 0, 16, 40, {move: 'dolly', dur: 0.7})]},
  {name: 'armor', why: "cut: Saul's armour swallows him; he wobbles; the armour in a heap", keys: [
    K(R.armor, ['saul', 'david'], 'FS', 0, 8, 40),
    K(T('armor', 'armor'), 'davidarmor', 'MS', 5, 6, 38, {move: 'arc', dur: 0.6}),
    K(T('armor', 'took'), ['david', 'prop:pile'], 'MS', -10, 10, 38, {move: 'arc', dur: 0.6})]},
  {name: 'stones', why: 'cut: the brook; down to the five smooth stones', keys: [
    K(R.stones, 'david', 'FS', 30, 8, 40, {track: 4}),
    K(T('stones', 'five'), ['prop:stones', 'david'], 'MS', 100, 20, 36, {move: 'arc', dur: 0.6, push: 1.06})]},
  {name: 'mock', why: 'cut: the giant laughs, from below', keys: [
    K(R.mock, 'goliath', 'MS', -25, -6, 42, {push: 1.05}),
    K(T('mock', 'dog'), 'goliath', 'MCU', -15, -5, 38, {move: 'dolly', dur: 0.5})]},
  {name: 'reply', why: 'cut: David, calm; push in on "Lord"', keys: [
    K(R.reply, 'david', 'MCU', 15, 6, 36),
    K(T('reply', 'lord'), 'david', 'CU', 10, 6, 34, {move: 'dolly', dur: 0.5, push: 1.08})]},
  {name: 'run', why: 'cut: travel alongside him as he runs at the giant', keys: [
    K(R.run, 'david', 'FS', 90, 4, 40, {track: 3, push: 1.0})]},
  {name: 'sling', why: 'side-on two-shot: the sling spins; whip to the forehead on "forehead"', keys: [
    K(R.sling, ['david', 'goliath'], 'FS', 90, 3, 36),
    K(T('sling', 'forehead') - 0.1, 'prop:ghead', 'MCU', 80, 0, 36, {move: 'whip', dur: 0.3})]},
  {name: 'fall', why: 'cut: wide side-on; the giant falls on his face, dust, camera kick', keys: [
    K(R.fall, 'prop:fallzone', 'FS', 90, 6, 42)]},
  {name: 'charge', why: 'cut: the army comes running at the camera', keys: [
    K(R.charge, ['sol2', 'eliab', 'sol3'], 'FS', 165, 6, 44)]},
  {name: 'end', why: 'cut: David alone with his cheese; small push', keys: [
    K(R.end, 'david', 'MS', 20, 6, 38, {push: 1.06})]},
];
export const KICKS: Kick[] = [{t: R.fall + 22 / 30, a: 1.2, z: 0.02}, {t: T('sling', 'forehead') + 0.03, a: 0.5, z: 0.0}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
