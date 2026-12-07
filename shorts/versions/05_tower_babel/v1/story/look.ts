// "The Tower of Babel" light story: bright plain sun while they build; a warm heavenly light when the LORD comes down;
// evening once the people scatter.
import type {Tod} from '../../engine/look/look';
import type {StoryLight} from '../../engine/render/Video';
import {stage, TP, TOPY} from './stage';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;

export function LIGHT(f: number, _rt: number): StoryLight {
  const st = stage(f);
  const holy = st.light > 0.01 ? [{p: [TP[0], TOPY + 4, TP[2] + 6] as [number, number, number], col: '#fff0c8', I: 12 * st.light, d: 40}] : [];
  if (st.sky === 'morning') return {bg: '#f6c8a0', amb: '#ffe6d0', ambI: 0.38, skyFill: '#c8d0f0', groundFill: '#c9a983', hemiI: 0.95, sun: '#ffd0a0', sunI: 2.6, sunOff: [-10, 6, 8], tint: '#fff2e4'};
  if (st.sky === 'evening') return {bg: '#e0a090', amb: '#ffe8e0', ambI: 0.42, skyFill: '#a8a0d0', groundFill: '#c0a080', hemiI: 1.0, sun: '#ffc490', sunI: 2.0, sunOff: [-10, 6, 8], tint: '#fff2ea'};
  return {bg: '#cfe4f4', amb: '#fff6e8', ambI: 0.34, skyFill: '#bcd4ee', groundFill: '#d2b07a', hemiI: 1.0, sun: '#fff2d0', sunI: 3.4, sunOff: [7, 11, 8], tint: '#fffaf0', points: holy};
}

/** each character's own skin tone */
export const SKIN = 'look';
