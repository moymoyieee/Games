// "Fire from Heaven" camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// Low angles on the idol and on the shouting prophets; high angles on the altars (over the people's heads) and the soaked trench;
// the fire is framed tall so the column from heaven reads.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {BA, EA, IDOL} from './stage';
const BAALS = ['baal1', 'baal2', 'baal3', 'baal4', 'baal5', 'baal6'];
const PPL = ['ppl1', 'ppl2', 'ppl3', 'ppl4'];
export const PROPS: Props = {
  idol: [[IDOL[0], 1.75, IDOL[2]], [0.45, 0.9, 0.3]],
  altars: [[0, 0.75, -2.2], [3.2, 0.45, 0.6]],
  baltar: [[BA[0], 0.75, BA[2]], [0.8, 0.35, 0.5]],
  ealtar: [[EA[0], 0.75, EA[2]], [0.8, 0.35, 0.5]],
  trench: [[EA[0], 0.6, EA[2]], [1.5, 0.45, 1.25]],
  fireup: [[EA[0], 2.6, EA[2]], [1.0, 2.6, 0.6]],
  cloud: [[-6, 3.2, -60], [4, 2, 1]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'the crowd of prophets on the left, one man on the right; push in on Elijah for "fire from heaven"', keys: [
    K(R.hook, ['baal3', 'elijah'], 'FS', 10, 6, 42, {push: 1.04}),
    K(T('hook', 'fire'), 'elijah', 'MS', 10, 8, 38, {move: 'dolly', dur: 0.7, push: 1.06})]},
  {name: 'drought', why: 'cut: cracked earth, tired people at the dry well; low angle on the idol for "Baal"', keys: [
    K(R.drought, ['ppl2', 'ppl3'], 'MS', 10, 8, 40, {push: 1.03}),
    K(T('drought', 'baal'), ['prop:idol', 'ppl4'], 'FS', -25, 0, 44, {move: 'arc', dur: 0.7})]},
  {name: 'challenge', why: 'cut: Carmel; Elijah to the people, high over their heads to the two altars and bulls, push in on "He is God"', keys: [
    K(R.challenge, 'elijah', 'MS', 160, 6, 38),
    K(T('challenge', 'altars'), 'prop:baltar', 'MS', 180, 16, 40, {move: 'arc', dur: 0.6}),
    K(T('challenge', 'bulls'), 'prop:ealtar', 'MS', -5, 18, 40, {move: 'pan', dur: 0.5}),
    K(T('challenge', 'god'), 'elijah', 'MCU', 165, 6, 36, {move: 'dolly', dur: 0.6, push: 1.06})]},
  {name: 'choose', why: 'Elijah faces the undecided people; push in on his question', keys: [
    K(R.choose, ['elijah', 'ppl4'], 'MS', 160, 8, 40),
    K(T('choose', 'falter'), 'elijah', 'MCU', 180, 6, 36, {move: 'arc', dur: 0.6})]},
  {name: 'shout', why: 'cut: the prophets around their altar, morning to noon; low angle as they shout', keys: [
    K(R.shout, BAALS, 'FS', 0, 8, 42),
    K(T('shout', 'o'), ['baal1', 'baal2', 'baal3'], 'MS', 5, 2, 40, {move: 'arc', dur: 0.5, push: 1.05})]},
  {name: 'nothing', why: 'cut: silence. Wide and high, nobody moves', keys: [
    K(R.nothing, ['prop:baltar', 'baal1', 'baal3'], 'FS', 0, 24, 42, {pan: true})]},
  {name: 'mock', why: 'cut: Elijah teases them; push in on "asleep"', keys: [
    K(R.mock, 'elijah', 'MS', -20, 6, 38),
    K(T('mock', 'asleep'), 'elijah', 'MCU', -10, 6, 36, {move: 'dolly', dur: 0.5, push: 1.05})]},
  {name: 'dance', why: 'cut: dancing until evening; then two worn-out prophets', keys: [
    K(R.dance, BAALS, 'FS', 0, 6, 42),
    K(T('dance', 'still'), ['baal2', 'baal3'], 'MS', 0, 4, 38, {move: 'arc', dur: 0.6})]},
  {name: 'water', why: 'cut: Elijah builds his altar, soaks it; high angle on the full trench', keys: [
    K(R.water, ['elijah', 'prop:ealtar'], 'FS', 10, 14, 44),
    K(T('water', 'soaked'), ['prop:ealtar', 'ppl1', 'ppl3'], 'FS', 15, 24, 40, {move: 'arc', dur: 0.6}),
    K(T('water', 'even'), 'prop:trench', 'MS', 5, 45, 40, {move: 'dolly', dur: 0.6})]},
  {name: 'pray', why: 'cut: low angle, Elijah prays', keys: [
    K(R.pray, 'elijah', 'MS', -15, -3, 38, {push: 1.06})]},
  {name: 'fire', why: 'cut: tall frame for the fire from heaven; then closer on the burning altar', keys: [
    K(R.fire, 'prop:fireup', 'FS', 0, 6, 44),
    K(T('fire', 'stones'), 'prop:ealtar', 'MS', 10, 18, 40, {move: 'dolly', dur: 0.6})]},
  {name: 'people', why: 'cut: from the altar side, the people fall down', keys: [
    K(R.people, ['ppl2', 'ppl3'], 'MS', 180, 12, 42, {push: 1.04})]},
  {name: 'cloud', why: 'cut: Elijah looks out to sea; then the tiny cloud far out', keys: [
    K(R.cloud, 'elijah', 'FS', 10, 6, 44),
    K(T('cloud', 'size'), 'prop:cloud', 'MS', 5, 2, 30, {move: 'whip', dur: 0.3})]},
  {name: 'rain', why: 'cut: storm sky; the people look up, then the rain', keys: [
    K(R.rain, ['ppl2', 'ppl3'], 'MS', 0, 8, 42),
    K(T('rain', 'rained'), ['ppl2', 'ppl3'], 'MS', 0, 14, 44, {move: 'arc', dur: 0.6})]},
  {name: 'end', why: 'cut: soaked, worn-out prophets; then Elijah: "One prayer. Game over."', keys: [
    K(R.end, BAALS, 'FS', 10, 6, 42),
    K(T('end', 'one'), 'elijah', 'MS', -10, 6, 38, {move: 'arc', dur: 0.6}),
    K(T('end', 'game'), 'elijah', 'MCU', -5, 6, 36, {move: 'dolly', dur: 0.5, push: 1.06})]},
];
export const KICKS: Kick[] = [{t: T('fire', 'fell') + 0.15, a: 1.1, z: 0.02}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
