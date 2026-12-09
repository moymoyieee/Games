// "Moses Ep. 2" camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// Low and in awe at the bush; hard cuts inside a beat jump between Egypt's places; a lonely wide road at the end.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {BUSH, STAFF, RX, EX} from './stage';
export const PROPS: Props = {
  bush: [[BUSH[0], 0.9, BUSH[2]], [0.8, 0.9, 0.6]],
  staff: [[STAFF[0], 0.3, STAFF[2]], [0.6, 0.3, 0.4]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'cold open: the bush on fire, low; Moses staring; push as the voice comes', keys: [
    K(R.hook, 'prop:bush', 'MS', 15, 4, 40),
    K(T('hook', 'but'), ['mosesherd', 'prop:bush'], 'FS', 35, 6, 40, {move: 'arc', dur: 0.7}),
    K(T('hook', 'voice'), 'mosesherd', 'MCU', 10, 2, 36, {move: 'dolly', dur: 0.5})]},
  {name: 'recap', why: 'cut: the prince in the palace; hard cut to the brick field and the beating', keys: [
    K(R.recap, 'mosesprince', 'MS', 0, 4, 40),
    K(T('recap', 'but'), ['taskmaster', 'slave1'], 'FS', 10, 8, 42, {move: 'whip', dur: 0.3}),
    K(T('recap', 'saw'), 'mosesprince', 'MCU', -20, 3, 36, {move: 'whip', dur: 0.3})]},
  {name: 'kill', why: 'cut: Moses strikes; he looks around, afraid', keys: [
    K(R.kill, ['mosesprince', 'taskmaster'], 'FS', 0, 8, 42),
    K(T('kill', 'hid'), 'mosesprince', 'MCU', 10, 4, 36, {move: 'dolly', dur: 0.4})]},
  {name: 'flee', why: 'cut: Pharaoh rages; hard cut to Moses running across the desert', keys: [
    K(R.flee, 'pharaoh', 'MS', 0, -3, 40),
    K(T('flee', 'so'), 'pos:' + RX + ',0.8,-2.0,1.8', 'FS', -10, 6, 44, {move: 'whip', dur: 0.3})]},
  {name: 'shepherd', why: 'cut: Midian; married; years pass among the sheep', keys: [
    K(R.shepherd, ['mosesherd', 'zipporah'], 'MS', 0, 6, 40),
    K(T('shepherd', 'forty'), 'pos:100,0.8,-2.0,2.0', 'FS', 0, 10, 44, {move: 'arc', dur: 0.8})]},
  {name: 'bush', why: 'cut: the mountain; the flock; he sees it; close on the bush that does not burn', keys: [
    K(R.bush, 'mosesherd', 'FS', 10, 6, 44, {pan: true}),
    K(T('bush', 'saw'), ['mosesherd', 'prop:bush'], 'FS', 25, 6, 42, {move: 'arc', dur: 0.6}),
    K(T('bush', 'but'), 'prop:bush', 'MS', 0, 4, 38, {move: 'dolly', dur: 0.5})]},
  {name: 'call', why: 'cut: low on Moses as his name is called; he answers', keys: [
    K(R.call, 'mosesherd', 'MS', 20, -4, 38),
    K(T('call', 'here'), 'mosesherd', 'MCU', 15, 2, 36, {move: 'dolly', dur: 0.4})]},
  {name: 'holy', why: 'cut: he takes off his sandals; high angle; he hides his face', keys: [
    K(R.holy, ['mosesherd', 'prop:bush'], 'FS', 30, 10, 42),
    K(T('holy', 'holy'), 'mosesherd', 'MS', 20, 24, 38, {move: 'arc', dur: 0.6})]},
  {name: 'send', why: 'cut: close on Moses; the thought of Egypt; "go"', keys: [
    K(R.send, ['mosesherd', 'pos:-1.9,1.4,-1.55,0.35'], 'FS', 15, 4, 40),
    K(T('send', 'go'), 'mosesherd', 'MCU', 10, 2, 36, {move: 'dolly', dur: 0.4})]},
  {name: 'who', why: 'cut: over the bush onto Moses: who am I?', keys: [
    K(R.who, ['mosesherd', 'prop:bush'], 'FS', 40, 6, 42),
    K(T('who', 'god'), 'prop:bush', 'MS', 10, 4, 38, {move: 'arc', dur: 0.5})]},
  {name: 'staff', why: 'cut: the staff thrown down becomes a snake; Moses jumps back', keys: [
    K(R.staff, ['mosesherd', 'prop:staff'], 'FS', 15, 8, 42),
    K(T('staff', 'turned'), ['prop:staff', 'mosesherd'], 'FS', 5, 14, 42, {move: 'dolly', dur: 0.3})]},
  {name: 'end', why: 'cut: evening; Moses walks toward Egypt with his staff; wide, slow', keys: [
    K(R.end, 'pos:' + EX + ',0.8,-1.9,1.9', 'FS', 15, 6, 44, {push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
