// "The Prodigal Son" light story: warm farm day; golden party; dusty famine; evening welcome feast.
import type {Tod} from '../../engine/look/look';
import type {StoryLight} from '../../engine/render/Video';
import {stage} from './stage';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;

export function LIGHT(f: number, _rt: number): StoryLight {
  const st = stage(f);
  if (st.sky === 'evening') return {bg: '#e0a890', amb: '#ffe8d8', ambI: 0.45, skyFill: '#b0a0c8', groundFill: '#c0a080', hemiI: 1.0, sun: '#ffc490', sunI: 2.2, sunOff: [-10, 6, 8], tint: '#fff2ea'};
  if (st.sky === 'drought') return {bg: '#e8d0a0', amb: '#fff0d8', ambI: 0.36, skyFill: '#e0c898', groundFill: '#c8a06a', hemiI: 0.95, sun: '#ffe6b0', sunI: 3.2, sunOff: [7, 11, 8], tint: '#fff4e2'};
  return {bg: '#cfe4f4', amb: '#fff6e8', ambI: 0.34, skyFill: '#bcd4ee', groundFill: '#c8b07a', hemiI: 1.0, sun: '#fff2d0', sunI: 3.3, sunOff: [7, 11, 8], tint: '#fffaf0'};
}

/** each character's own skin tone */
export const SKIN = 'look';
