// "Fire from Heaven" light story: hazy drought sun; morning -> noon -> evening on Carmel while Baal's prophets shout;
// a warm blaze when the fire falls; grey storm light for the rain.
import type {Tod} from '../../engine/look/look';
import type {StoryLight} from '../../engine/render/Video';
import {stage, EA} from './stage';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;

export function LIGHT(f: number, _rt: number): StoryLight {
  const st = stage(f);
  const fire = Math.max(st.flames, st.fireFall > 0 && st.fireFall < 1 ? 1 : 0);
  const firePt = fire > 0.01 ? [{p: [EA[0], 1.6, EA[2] + 1.2] as [number, number, number], col: '#ffb060', I: 14 * fire, d: 12}] : [];
  if (st.storm > 0) return {bg: '#6a7484', amb: '#c8d0dc', ambI: 0.55, skyFill: '#8a94a6', groundFill: '#6a6250', hemiI: 1.0, sun: '#dfe6f0', sunI: 1.2, sunOff: [4, 10, 6], tint: '#e8eef6', shadows: false};
  if (st.sky === 'evening') return {bg: '#d0607a', amb: '#f0c0c8', ambI: 0.35, skyFill: '#8a80c0', groundFill: '#a8785a', hemiI: 0.85, sun: '#ff9a60', sunI: 2.4, sunOff: [-12, 4, -6], tint: '#ffe0d4', points: firePt};
  if (st.sky === 'morning') return {bg: '#f6c8a0', amb: '#ffe6d0', ambI: 0.35, skyFill: '#c8d0f0', groundFill: '#c9a983', hemiI: 0.9, sun: '#ffd0a0', sunI: 2.8, sunOff: [12, 5, -4], tint: '#fff2e4'};
  if (st.sky === 'noon') return {bg: '#c8e0f4', amb: '#ffffff', ambI: 0.35, skyFill: '#b8d0ee', groundFill: '#d0b080', hemiI: 1.0, sun: '#fff6e0', sunI: 3.5, sunOff: [2, 12, 3], tint: '#fffaf0'};
  return {bg: '#f0d8a0', amb: '#fff0d0', ambI: 0.32, skyFill: '#e8d8b0', groundFill: '#c9a46a', hemiI: 0.95, sun: '#fff0c8', sunI: 3.6, sunOff: [6, 11, 7], tint: '#fff4e0'};
}

/** each character's own skin tone */
export const SKIN = 'look';
