// "Baby Moses" light story: bright Egyptian sun; a warm dim home; gold palace; evening over the river at the end.
import type {Tod} from '../../engine/look/look';
import type {StoryLight} from '../../engine/render/Video';
import {stage} from './stage';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;

export function LIGHT(f: number, _rt: number): StoryLight {
  const st = stage(f);
  if (st.sky === 'evening') return {bg: '#e0a090', amb: '#ffe8e0', ambI: 0.42, skyFill: '#a8a0d0', groundFill: '#c0a080', hemiI: 1.0, sun: '#ffc490', sunI: 2.0, sunOff: [-10, 6, 8], tint: '#fff2ea'};
  if (st.loc === 'home') return {bg: '#e8d0a8', amb: '#fff0dc', ambI: 0.4, skyFill: '#d8c8b0', groundFill: '#b8946a', hemiI: 0.95, sun: '#ffe0b0', sunI: 2.8, sunOff: [6, 10, 8], tint: '#fff4e6'};
  return {bg: '#cfe4f4', amb: '#fff6e8', ambI: 0.34, skyFill: '#bcd4ee', groundFill: '#d2b07a', hemiI: 1.0, sun: '#fff2d0', sunI: 3.4, sunOff: [7, 11, 8], tint: '#fffaf0'};
}

/** each character's own skin tone */
export const SKIN = 'look';
