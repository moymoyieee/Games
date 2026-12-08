// "Samson and the Pillars" camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// Low angles make Samson huge (hook, lion, the pillars); the prison is seen from above; the temple fall is framed tall.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {TX, BAGS, MILL, VX} from './stage';
export const PROPS: Props = {
  bags: [[BAGS[0], 0.3, BAGS[2]], [0.7, 0.3, 0.3]],
  mill: [[MILL[0], 0.7, MILL[2]], [2.2, 0.7, 2.2]],
  pillars: [[TX, 2.2, -1.5], [1.6, 2.2, 0.5]],
  temple: [[TX, 2.6, -3], [6.5, 2.6, 2]],
  ruins: [[TX, 0.8, -2.5], [4.5, 0.8, 2]],
  lionfly: [[VX + 3.6, 0.8, -1.7], [2.8, 0.8, 0.6]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'low angle on the strongest man alive; push in for the haircut punchline', keys: [
    K(R.hook, 'samson', 'MS', 0, -2, 40),
    K(T('hook', 'haircut'), 'samsonbald', 'MCU', 0, 2, 36, {move: 'dolly', dur: 0.25, push: 1.04})]},
  {name: 'strong', why: 'cut: the vineyard; the lion leaps in from the right; wider as it flies off', keys: [
    K(R.strong, 'samson', 'FS', 10, 4, 44),
    K(T('strong', 'lion'), ['samson', 'pos:-58.7,0.5,-1.2,0.7'], 'FS', 5, 4, 40, {move: 'arc', dur: 0.4}),
    K(T('strong', 'hands'), ['samson', 'prop:lionfly'], 'FS', 5, 6, 44, {move: 'arc', dur: 0.5})]},
  {name: 'secret', why: 'cut: close on Samson and his seven locks; up toward heaven on "God"', keys: [
    K(R.secret, 'samson', 'MCU', -10, 4, 36),
    K(T('secret', 'god'), 'samson', 'MS', -5, -6, 40, {move: 'arc', dur: 0.8})]},
  {name: 'delilah', why: 'cut: Samson and Delilah in love; then the lords come in with silver', keys: [
    K(R.delilah, ['samson', 'delilah'], 'MS', 0, 6, 40),
    K(T('delilah', 'philistine'), ['delilah', 'lord1'], 'MS', 15, 8, 42, {move: 'arc', dur: 0.6}),
    K(T('delilah', 'silver'), ['prop:bags', 'delilah'], 'MS', 10, 18, 40, {move: 'dolly', dur: 0.4}),
    K(T('delilah', 'find'), 'lord1', 'MCU', 20, 6, 36, {move: 'arc', dur: 0.4})]},
  {name: 'lies', why: 'cut: she asks, he winks; the bonds pile up; each snap', keys: [
    K(R.lies, ['delilah', 'samson'], 'MS', 0, 6, 40),
    K(T('lies', 'lied'), 'samson', 'MCU', 10, 4, 36, {move: 'dolly', dur: 0.4}),
    K(T('lies', 'bowstrings'), 'samson', 'MS', 0, 8, 40, {move: 'arc', dur: 0.5}),
    K(T('lies', 'snap', 1), 'samson', 'MS', 5, 6, 40, {move: 'whip', dur: 0.25}),
    K(T('lies', 'snap', 3) + 0.4, ['samson', 'phil1'], 'MS', 5, 6, 42, {move: 'arc', dur: 0.4})]},
  {name: 'nag', why: 'cut: days fly by as she keeps asking; push in on the tired giant', keys: [
    K(R.nag, ['delilah', 'samson'], 'MS', 0, 6, 40),
    K(T('nag', 'told'), 'samson', 'MCU', -10, 4, 36, {move: 'dolly', dur: 0.5})]},
  {name: 'cut', why: 'cut: night, Samson asleep on the couch; high angle as the locks fall', keys: [
    K(R.cut, ['samson', 'delilah'], 'MS', 10, 14, 40),
    K(T('cut', 'shaved'), 'pos:-1.2,0.6,-2.3,1.1', 'MS', 5, 12, 40, {move: 'arc', dur: 0.4})]},
  {name: 'weak', why: 'cut: Delilah shouts; he wakes and tries to flex; nothing', keys: [
    K(R.weak, ['delilah', 'samsonbald'], 'FS', 0, 6, 44),
    K(T('weak', 'woke'), 'samsonbald', 'MS', 0, 4, 38, {move: 'dolly', dur: 0.4}),
    K(T('weak', 'gone'), 'samsonbald', 'MCU', 0, 4, 36, {move: 'dolly', dur: 0.3, push: 1.04})]},
  {name: 'prison', why: 'cut: high angle into the cell, the blinded man turns the mill', keys: [
    K(R.prison, 'prop:mill', 'FS', 0, 34, 44, {pan: true})]},
  {name: 'grow', why: 'cut: close on his head as the hair starts to grow', keys: [
    K(R.grow, 'samsonblind', 'MS', 15, 6, 38),
    K(T('grow', 'grow'), 'samsongrow', 'MCU', 10, 4, 36, {move: 'dolly', dur: 0.5})]},
  {name: 'temple', why: 'cut: the feast; wide on the temple and the crowd; follow Samson in', keys: [
    K(R.temple, ['lord1', 'lord2'], 'FS', 0, 8, 46),
    K(T('temple', 'brought'), 'samsongrow', 'FS', 0, 14, 44, {move: 'whip', dur: 0.25})]},
  {name: 'pray', why: 'cut: low angle between the pillars; he prays; push in', keys: [
    K(R.pray, 'prop:pillars', 'FS', 0, -2, 44),
    K(T('pray', 'strengthen'), 'samsongrow', 'MS', 0, -4, 38, {move: 'dolly', dur: 0.6, push: 1.05})]},
  {name: 'pillars', why: 'cut: the push; the temple framed tall as it comes down', keys: [
    K(R.pillars, 'prop:pillars', 'FS', 0, 2, 44),
    K(T('pillars', 'temple'), 'prop:temple', 'FS', 0, 8, 50, {move: 'dolly', dur: 0.4})]},
  {name: 'end', why: 'cut: the ruins in the dust at evening; light from heaven; slow push', keys: [
    K(R.end, 'prop:ruins', 'FS', 10, 10, 48, {push: 1.05})]},
];
export const KICKS: Kick[] = [{t: T('pillars', 'came'), a: 1.2, z: 0.02}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
