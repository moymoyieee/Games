// "Moses Ep. 5" camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// The hook and the end mirror each other (wide falling manna -> whip to the worm jar) so the reel loops.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {DX, JAR} from './stage';
const pos = (x: number, y: number, z: number, r: number) => `pos:${x},${y},${z},${r}`;
export const PROPS: Props = {
  jar: [[JAR[0], 0.45, JAR[2]], [0.4, 0.45, 0.35]],
};
const WIDE = pos(0.2, 1.3, -1.9, 1.4);
export const TAKES: Take[] = [
  {name: 'hook', why: 'cold open: dawn, manna falling over the camp, faces up; whip to the jar crawling with worms', keys: [
    K(R.hook, WIDE, 'FS', 0, 6, 44, {push: 1.05}),
    K(T('hook', 'but') - 0.15, ['prop:jar', 'slave1'], 'FS', 10, 8, 40, {move: 'whip', dur: 0.25})]},
  {name: 'hungry', why: 'cut: the long hot march; the boy sits down, nothing left', keys: [
    K(R.hungry, pos(DX - 0.6, 0.9, -2.3, 1.5), 'FS', 0, 6, 44, {pan: true}),
    K(T('hungry', 'food'), 'hebkid', 'MS', 10, 8, 40, {move: 'dolly', dur: 0.5})]},
  {name: 'grumble', why: 'cut: evening; the people shout at Moses; the man dreams of bread', keys: [
    K(R.grumble, ['mosesherd', 'slave1', 'jochebed'], 'FS', 10, 6, 42),
    K(T('grumble', 'egypt'), ['slave1', 'pos:1.25,1.5,-1.55,0.35'], 'FS', 20, 4, 40, {move: 'dolly', dur: 0.5})]},
  {name: 'promise', why: 'cut: low on Moses looking up; light in the sky', keys: [
    K(R.promise, 'mosesherd', 'MS', 15, -4, 40, {push: 1.06})]},
  {name: 'manna', why: 'cut: low over the white ground at dawn; "what is it?"; the boy tastes it', keys: [
    K(R.manna, pos(0.2, 0.3, -1.6, 1.3), 'FS', 0, 16, 42),
    K(T('manna', 'what'), ['hebkid', 'slave2'], 'FS', 10, 6, 40, {move: 'arc', dur: 0.6}),
    K(T('manna', 'tasted'), 'hebkid', 'MS', 0, 4, 38, {move: 'dolly', dur: 0.5})]},
  {name: 'rule', why: 'cut: Moses holds up a jar: just enough for today; one man smirks', keys: [
    K(R.rule, 'mosesherd', 'MS', 10, 2, 40),
    K(T('rule', 'save'), ['mosesherd', 'slave1'], 'FS', 15, 6, 42, {move: 'arc', dur: 0.6}),
    K(T('rule', 'tomorrow'), 'slave1', 'MCU', 10, 2, 36, {move: 'dolly', dur: 0.4})]},
  {name: 'worms', why: 'cut: night; he sneaks the jar to his tent; whip to morning: worms and stink', keys: [
    K(R.worms, pos(1.2, 0.9, -2.6, 1.9), 'FS', 10, 8, 44),
    K(T('worms', 'by') - 0.15, ['prop:jar', 'slave1'], 'FS', 10, 8, 40, {move: 'whip', dur: 0.25}),
    K(T('worms', 'stank'), 'prop:jar', 'MS', 0, 10, 36, {move: 'dolly', dur: 0.3})]},
  {name: 'sabbath', why: 'cut: a family with double jars; whip to the quiet lamp-lit Sabbath', keys: [
    K(R.sabbath, ['slave2', 'hebkid', 'jochebed'], 'FS', 0, 6, 42),
    K(T('sabbath', 'so') - 0.15, ['slave2', 'hebkid', 'jochebed'], 'FS', -20, 8, 42, {move: 'whip', dur: 0.25})]},
  {name: 'forty', why: 'cut: rule of three: every morning (wide), every family (close), forty years (high)', keys: [
    K(R.forty, WIDE, 'FS', 0, 8, 44),
    K(T('forty', 'every', 2) - 0.15, ['jochebed', 'hebkid', 'slave2'], 'FS', 10, 6, 40, {move: 'whip', dur: 0.25}),
    K(T('forty', 'for') - 0.15, pos(0.2, 0.8, -2.4, 2.2), 'FS', 0, 30, 46, {move: 'whip', dur: 0.25})]},
  {name: 'end', why: 'cut: Moses; then the hook again: wide falling manna, whip to the worm jar (loops to the start)', keys: [
    K(R.end, 'mosesherd', 'MCU', 10, 2, 36),
    K(T('end', 'why') - 0.3, WIDE, 'FS', 0, 6, 44, {move: 'whip', dur: 0.25}),
    K(T('end', 'turned') - 0.15, ['prop:jar', 'slave1'], 'FS', 10, 8, 40, {move: 'whip', dur: 0.25})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
