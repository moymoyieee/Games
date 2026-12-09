// "Moses Ep. 3" camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// Low on Pharaoh in the hall; a quick plague montage in the town; a calm, wide, blue night in Goshen; whips to the brick field and the desert.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {TX, PX, BX, RX, GX, DOOR, COWS} from './stage';
const pos = (x: number, y: number, z: number, r: number) => `pos:${x},${y},${z},${r}`;
export const PROPS: Props = {
  snake: [[PX + 0.2, 0.3, -0.9], [1.2, 0.3, 0.4]],
  door: [[DOOR[0], 0.8, DOOR[2]], [0.6, 0.8, 0.2]],
  cow: [[COWS[0][0][0], 0.5, COWS[0][0][2]], [0.8, 0.5, 0.4]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'cold open: Pharaoh, arms crossed, low; push in as he says no', keys: [
    K(R.hook, 'pharaoh', 'MS', 15, -4, 40),
    K(T('hook', 'and'), 'pharaoh', 'MCU', 10, -2, 36, {move: 'dolly', dur: 0.6})]},
  {name: 'go', why: 'cut: Moses and Aaron walk in and face the throne; Aaron speaks', keys: [
    K(R.go, ['aaron', 'mosesherd', 'pharaoh'], 'FS', 25, 6, 42),
    K(T('go', 'god'), ['aaron', 'mosesherd'], 'MS', -30, 4, 40, {move: 'arc', dur: 0.6})]},
  {name: 'who', why: 'cut: Pharaoh sneers; whip to the brick field, the slaves worked harder', keys: [
    K(R.who, 'pharaoh', 'MS', 20, -3, 40),
    K(T('who', 'not'), 'pharaoh', 'MCU', 15, -2, 36, {move: 'dolly', dur: 0.4}),
    K(T('who', 'and'), pos(BX + 0.9, 0.9, -2.2, 1.4), 'FS', 10, 8, 42, {move: 'whip', dur: 0.3})]},
  {name: 'staff', why: 'cut: high on the floor between them; the snakes; Aaron\'s swallows theirs', keys: [
    K(R.staff, ['aaron', 'pharaoh'], 'FS', 25, 10, 42),
    K(T('staff', 'became'), ['prop:snake', 'aaron'], 'FS', -10, 20, 42, {move: 'arc', dur: 0.5}),
    K(T('staff', 'magicians'), ['magician1', 'magician2', 'prop:snake'], 'FS', 20, 14, 42, {move: 'arc', dur: 0.6}),
    K(T('staff', 'swallowed'), 'prop:snake', 'MS', 0, 26, 38, {move: 'dolly', dur: 0.3})]},
  {name: 'blood', why: 'cut: the river; Moses raises the staff; high over the water as it turns red', keys: [
    K(R.blood, ['mosesherd', 'aaron'], 'FS', -20, 6, 42),
    K(T('blood', 'river'), pos(0.4, 0.2, -6.0, 2.4), 'FS', 0, 24, 44, {move: 'arc', dur: 0.8}),
    K(T('blood', 'blood'), ['egypt1', 'egypt2'], 'MS', 10, 6, 40, {move: 'whip', dur: 0.3})]},
  {name: 'frogs', why: 'cut: low over the frogs in the street; lice on a man; flies everywhere', keys: [
    K(R.frogs, pos(TX, 0.3, -2.0, 1.6), 'FS', 0, 14, 44),
    K(T('frogs', 'lice'), 'egypt2', 'MS', 15, 4, 38, {move: 'whip', dur: 0.3}),
    K(T('frogs', 'swarms'), ['egypt1', 'egypt2', 'egypt3'], 'FS', 0, 8, 44, {move: 'dolly', dur: 0.5})]},
  {name: 'sick', why: 'cut: cattle lying down; then the people sick and sweating', keys: [
    K(R.sick, ['prop:cow', 'egypt3'], 'FS', 15, 10, 42),
    K(T('sick', 'people'), ['egypt1', 'egypt2'], 'MS', 0, 4, 40, {move: 'whip', dur: 0.3})]},
  {name: 'hail', why: 'cut: wide grey street under hail and fire; then down on the crops as the locusts strip them', keys: [
    K(R.hail, pos(TX, 1.2, -3.0, 2.4), 'FS', 0, 8, 44),
    K(T('hail', 'locusts'), pos(TX + 0.4, 0.4, -0.9, 1.4), 'FS', 10, 22, 42, {move: 'whip', dur: 0.3})]},
  {name: 'dark', why: 'cut: blue darkness; people feeling their way', keys: [
    K(R.dark, ['egypt1', 'egypt2'], 'FS', 0, 6, 42, {push: 1.05})]},
  {name: 'heart', why: 'cut: low close on Pharaoh, arms crossed, unmoved', keys: [
    K(R.heart, 'pharaoh', 'MCU', 15, -6, 36, {push: 1.06})]},
  {name: 'lamb', why: 'cut: Goshen at evening; Moses warns the family; the father paints the doorposts', keys: [
    K(R.lamb, ['mosesherd', 'hebkid'], 'FS', 0, 6, 42),
    K(T('lamb', 'every'), ['slave1', 'prop:door'], 'FS', 10, 6, 44, {move: 'arc', dur: 0.8}),
    K(T('lamb', 'doorposts'), 'prop:door', 'MS', 15, 4, 38, {move: 'dolly', dur: 0.6})]},
  {name: 'night', why: 'cut: wide, still, blue night over the marked houses; a soft light passes over', keys: [
    K(R.night, pos(GX, 1.4, -2.6, 2.4), 'FS', 0, 10, 46, {push: 1.04}),
    K(T('night', 'passed'), pos(GX, 1.6, -2.6, 2.6), 'FS', 0, 14, 48, {move: 'arc', dur: 1.2})]},
  {name: 'end', why: 'cut: Pharaoh gives in at night; whip to the morning desert, the people walk out; pan to the sea ahead', keys: [
    K(R.end, 'pharaoh', 'MS', 15, -3, 40),
    K(T('end', 'go'), 'pharaoh', 'MCU', 10, -2, 36, {move: 'dolly', dur: 0.3}),
    K(T('end', 'walked'), pos(RX + 0.6, 0.8, -2.3, 1.6), 'FS', -15, 6, 42, {move: 'whip', dur: 0.3}),
    K(T('end', 'red'), pos(RX - 2.2, 0.8, -2.3, 1.6), 'FS', -35, 6, 42, {move: 'arc', dur: 1.2})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
