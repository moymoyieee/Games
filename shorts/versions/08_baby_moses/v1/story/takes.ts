// "Baby Moses" camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// Low angle on Pharaoh; close and warm on the mother and baby; high angle on the basket among the reeds.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {ARK_W, ARK_G, HX} from './stage';
export const PROPS: Props = {
  arkw: [[ARK_W[0], 0.2, ARK_W[2]], [0.5, 0.25, 0.4]],
  arkg: [[ARK_G[0], 0.3, ARK_G[2]], [0.45, 0.3, 0.35]],
  arkh: [[HX + 0.9, 0.3, -1.6], [0.5, 0.3, 0.4]],
  reeds: [[0.6, 0.9, -4.5], [2.4, 0.9, 0.6]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'low angle on the angry king; the boy wanders in beside him', keys: [
    K(R.hook, 'pharaoh', 'MS', 0, -3, 40),
    K(T('hook', 'ended'), ['pharaoh', 'moses'], 'FS', 10, 4, 42, {move: 'arc', dur: 0.6})]},
  {name: 'law', why: 'cut: the order; push in on Pharaoh for "the river"', keys: [
    K(R.law, ['pharaoh', 'guard1'], 'FS', 0, 4, 44),
    K(T('law', 'every'), 'pharaoh', 'MCU', 0, -2, 36, {move: 'dolly', dur: 0.6, push: 1.05})]},
  {name: 'born', why: 'cut: a mother and her baby at home; closer as she starts to hide him', keys: [
    K(R.born, 'jochebed', 'MS', 10, 6, 38),
    K(T('born', 'hid'), 'jochebed', 'MCU', 20, 4, 36, {move: 'arc', dur: 0.6})]},
  {name: 'basket', why: 'cut: she makes the basket; high on it for the tar', keys: [
    K(R.basket, 'jochebed', 'MS', 15, 8, 38),
    K(T('basket', 'sealed'), 'prop:arkh', 'MS', 20, 30, 38, {move: 'arc', dur: 0.5})]},
  {name: 'reeds', why: 'cut: the river bank; high angle as the basket floats into the reeds; the sister watching', keys: [
    K(R.reeds, 'jochebed', 'MS', 10, 8, 40),
    K(T('reeds', 'among'), 'prop:arkw', 'MS', 15, 55, 40, {move: 'arc', dur: 0.6}),
    K(T('reeds', 'his'), 'miriam', 'MS', -15, 6, 38, {move: 'whip', dur: 0.3})]},
  {name: 'princess', why: 'cut: the princess and her maids walk down to the water', keys: [
    K(R.princess, ['princess', 'maid1'], 'FS', 10, 6, 44, {pan: true})]},
  {name: 'found', why: 'cut: she spots the basket; the maid wades out for it', keys: [
    K(R.found, ['princess', 'prop:arkw'], 'FS', 20, 10, 44),
    K(T('found', 'get'), ['maid2', 'prop:arkw'], 'MS', 10, 10, 40, {move: 'arc', dur: 0.5})]},
  {name: 'cry', why: 'cut: high angle into the basket as it opens; the baby cries; her face softens', keys: [
    K(R.cry, 'prop:arkg', 'MS', 10, 40, 36),
    K(T('cry', 'felt'), 'princess', 'MCU', 15, 4, 36, {move: 'arc', dur: 0.5})]},
  {name: 'sister', why: 'cut: the sister runs up with her clever offer', keys: [
    K(R.sister, ['miriam', 'princess'], 'FS', 0, 6, 42),
    K(T('sister', 'go', 2), 'princess', 'MCU', 10, 4, 36, {move: 'dolly', dur: 0.4})]},
  {name: 'mother', why: 'cut: the sister brings... the mother', keys: [
    K(R.mother, 'pos:1.0,0.6,-1.0,1.4', 'FS', 0, 8, 44),
    K(T('mother', 'mother'), 'jochebed', 'MCU', -10, 4, 36, {move: 'dolly', dur: 0.4, push: 1.04})]},
  {name: 'paid', why: 'cut: the baby goes back to his mother; she winks at us', keys: [
    K(R.paid, ['princess', 'jochebed'], 'MS', 0, 6, 40),
    K(T('paid', 'got'), 'jochebed', 'MCU', 0, 4, 36, {move: 'dolly', dur: 0.5})]},
  {name: 'name', why: 'cut: the palace; the princess presents her son Moses', keys: [
    K(R.name, ['princess', 'moses'], 'MS', 0, 6, 40),
    K(T('name', 'moses'), 'moses', 'MCU', 0, 2, 36, {move: 'dolly', dur: 0.5})]},
  {name: 'end', why: 'cut: the empty basket in the reeds at evening; light; slow push', keys: [
    K(R.end, 'prop:arkw', 'MS', 10, 50, 42, {push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
