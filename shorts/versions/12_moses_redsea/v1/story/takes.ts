// "Moses Ep. 4" camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// Faces with the sea behind them; whips to the chariots; high over the parted sea; from the far shore looking back as it closes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {DX, CX, FAR} from './stage';
const pos = (x: number, y: number, z: number, r: number) => `pos:${x},${y},${z},${r}`;
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'cold open: the family on the shore, the sea behind; whip to the chariots coming; back to the frightened faces', keys: [
    K(R.hook, pos(0, 1.0, -2.0, 2.2), 'FS', 0, 8, 44),
    K(T('hook', 'army') - 0.3, pos(15, 0.9, -1.8, 1.8), 'FS', 10, 6, 42, {move: 'whip', dur: 0.3}),
    K(T('hook', 'nowhere'), ['slave2', 'hebkid'], 'FS', 0, 4, 40, {move: 'whip', dur: 0.3})]},
  {name: 'cloud', why: 'cut: the long walk out of Egypt under the pillar of cloud; it becomes fire at night', keys: [
    K(R.cloud, pos(DX - 2.0, 2.4, -3.2, 2.8), 'FS', 0, 6, 46, {pan: true})]},
  {name: 'chase', why: 'cut: Pharaoh changes his mind; whip to the chariots racing out', keys: [
    K(R.chase, 'pharaoh', 'MS', 15, -3, 40),
    K(T('chase', 'he'), pos(CX + 6, 0.9, -2.3, 2.0), 'FS', 10, 6, 44, {move: 'whip', dur: 0.3})]},
  {name: 'trap', why: 'cut: wide and high: the people at the water, the chariots closing in; then the fear', keys: [
    K(R.trap, pos(3, 1.0, -2.0, 2.4), 'FS', -60, 10, 46),
    K(T('trap', 'cried'), ['slave1', 'slave2', 'hebkid'], 'FS', 0, 4, 40, {move: 'dolly', dur: 0.4})]},
  {name: 'still', why: 'cut: low on Moses, calm; then the people listening', keys: [
    K(R.still, 'mosesherd', 'MCU', 0, -4, 36),
    K(T('still', 'see'), ['mosesherd', 'aaron', 'slave1'], 'FS', 0, 6, 42, {move: 'dolly', dur: 0.6})]},
  {name: 'fire', why: 'cut: night; wide; the pillar of fire moves behind them, between Israel and the chariots', keys: [
    K(R.fire, pos(4, 1.6, -2.2, 2.6), 'FS', 10, 10, 48, {push: 1.04})]},
  {name: 'split', why: 'cut: Moses at the water, staff out; rise high as the sea splits in two', keys: [
    K(R.split, 'mosesherd', 'FS', 160, 8, 42),
    K(T('split', 'all'), pos(0, 1.4, -12, 3.0), 'FS', 0, 10, 46, {move: 'whip', dur: 0.3}),
    K(T('split', 'waters'), pos(0, 1.4, -16, 3.2), 'FS', 0, 14, 46, {move: 'arc', dur: 0.8})]},
  {name: 'cross', why: 'cut: high behind them, walking down the dry channel between the walls', keys: [
    K(R.cross, pos(0, 1.2, -10, 3.0), 'FS', 0, 14, 46, {push: 1.05})]},
  {name: 'follow', why: 'cut: morning; the chariots charge in; a wheel comes off', keys: [
    K(R.follow, pos(0, 0.9, -12, 2.6), 'FS', 0, 14, 46),
    K(T('follow', 'wheels'), pos(1.0, 0.7, -13.4, 1.6), 'FS', 0, 12, 42, {move: 'dolly', dur: 0.4})]},
  {name: 'close', why: 'cut: from the far shore, behind Moses; the sea crashes back', keys: [
    K(R.close, ['mosesherd', 'aaron', 'miriam'], 'FS', 180, 10, 44),
    K(T('close', 'and'), pos(0, 1.0, -22, 3.0), 'FS', 180, 22, 48, {move: 'arc', dur: 0.8})]},
  {name: 'sing', why: 'cut: safe on the far shore; Miriam starts; everyone sings', keys: [
    K(R.sing, pos(0.1, 1.0, FAR, 1.9), 'FS', 180, 6, 44),
    K(T('sing', 'miriam'), 'miriam', 'MS', 180, 4, 40, {move: 'dolly', dur: 0.4}),
    K(T('sing', 'everyone'), pos(-0.3, 1.0, FAR, 2.2), 'FS', 180, 8, 44, {move: 'dolly', dur: 0.6})]},
  {name: 'end', why: 'cut: noon in the empty desert; tired, hungry; the boy dreams of bread', keys: [
    K(R.end, pos(DX - 0.4, 1.0, -2.2, 1.9), 'FS', 0, 6, 44),
    K(T('end', 'next'), ['hebkid', pos(DX + 0.9, 1.45, -1.5, 0.35)], 'FS', 10, 4, 40, {move: 'dolly', dur: 0.4})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
