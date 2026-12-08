// "Samson and the Pillars" light story: warm Sorek sun; lamp-lit night for the haircut; a dim cold cell with one shaft of light;
// bright feast day in the temple; evening over the ruins with light from heaven.
import type {Tod} from '../../engine/look/look';
import type {StoryLight} from '../../engine/render/Video';
import {stage, MILL} from './stage';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;

export function LIGHT(f: number, _rt: number): StoryLight {
  const st = stage(f);
  if (st.loc === 'prison') return {bg: '#3a3630', amb: '#a8a4b8', ambI: 0.55, skyFill: '#6a6a80', groundFill: '#4a4238', hemiI: 0.8, sun: '#fff0c8', sunI: 2.0, sunOff: [2, 9, -6], tint: '#e8e4f0',
    points: [{p: [MILL[0] + 1.6, 2.6, MILL[2] - 2.0] as [number, number, number], col: '#ffe8b0', I: 8, d: 10}]};
  if (st.night) return {bg: '#2a3050', amb: '#8890c0', ambI: 0.5, skyFill: '#4a5288', groundFill: '#5a4a40', hemiI: 0.75, sun: '#a8b8f0', sunI: 0.9, sunOff: [-6, 10, 4], tint: '#dde0f4',
    points: [{p: [1.4, 1.6, -2.8] as [number, number, number], col: '#ffb060', I: 9, d: 9}]};
  if (st.sky === 'evening') return {bg: '#e0a090', amb: '#ffe8e0', ambI: 0.42, skyFill: '#a8a0d0', groundFill: '#c0a080', hemiI: 1.0, sun: '#ffc490', sunI: 2.0, sunOff: [-10, 6, 8], tint: '#fff2ea'};
  return {bg: '#cfe4f4', amb: '#fff6e8', ambI: 0.34, skyFill: '#bcd4ee', groundFill: '#d2b07a', hemiI: 1.0, sun: '#fff2d0', sunI: 3.4, sunOff: [7, 11, 8], tint: '#fffaf0'};
}

/** each character's own skin tone */
export const SKIN = 'look';
