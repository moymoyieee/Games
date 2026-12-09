// "Moses Ep. 3" light story: bright Egypt; a grey storm for the hail; blue darkness over the town; an evening then a moonlit night in Goshen
// with the soft passing light; a dark hall when Pharaoh gives in; a clean morning for the walk out.
import type {Tod} from '../../engine/look/look';
import type {StoryLight} from '../../engine/render/Video';
import {stage, GX, PX} from './stage';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;

export function LIGHT(f: number, _rt: number): StoryLight {
  const st = stage(f);
  if (st.sky === 'night' && st.loc === 'goshen') {
    const x = GX - 12 + 24 * st.pass, op = Math.sin(Math.PI * Math.min(1, Math.max(0, st.pass)));
    return {bg: '#0a0f2e', amb: '#6a7ab8', ambI: 0.5, skyFill: '#4a5a98', groundFill: '#2a2030', hemiI: 0.95, sun: '#b0c0ff', sunI: 1.5, sunOff: [-6, 10, -8], tint: '#e4e8ff', shadows: false,
      points: [{p: [x, 3.0, -1.5], col: '#eef2ff', I: 9 * op, d: 9}, {p: [GX + 0.6, 1.6, -2.2], col: '#ffcf8a', I: 1.2, d: 4}]};
  }
  if (st.sky === 'night' && st.loc === 'palace') return {bg: '#0a0f2e', amb: '#8a7ab0', ambI: 0.5, skyFill: '#5a5a98', groundFill: '#3a2a30', hemiI: 0.9, sun: '#c0c8ff', sunI: 1.3, sunOff: [-6, 10, -8], tint: '#f0e0d0', shadows: false,
    points: [{p: [PX - 0.8, 3.0, 0.5], col: '#ffc070', I: 6, d: 9}]};
  if (st.sky === 'night') return {bg: '#05081a', amb: '#4a5a90', ambI: 0.4, skyFill: '#38487e', groundFill: '#1a1424', hemiI: 0.8, sun: '#98a8e8', sunI: 1.0, sunOff: [-6, 10, -8], tint: '#d0d8ff', shadows: false};
  if (st.sky === 'storm') return {bg: '#8a8e98', amb: '#d8dce8', ambI: 0.42, skyFill: '#9aa0b0', groundFill: '#8a7a60', hemiI: 0.95, sun: '#e8ecf4', sunI: 1.8, sunOff: [4, 12, 6], tint: '#eef0f6'};
  if (st.sky === 'evening') return {bg: '#e0a890', amb: '#ffe8d8', ambI: 0.45, skyFill: '#b0a0c8', groundFill: '#c0a080', hemiI: 1.0, sun: '#ffc490', sunI: 2.2, sunOff: [-10, 6, 8], tint: '#fff2ea'};
  if (st.sky === 'morning') return {bg: '#f6c8a0', amb: '#ffe6d0', ambI: 0.38, skyFill: '#c8d0f0', groundFill: '#c9a983', hemiI: 0.95, sun: '#ffd0a0', sunI: 2.8, sunOff: [-12, 6, 6], tint: '#fff2e4'};
  return {bg: '#cfe4f4', amb: '#fff6e8', ambI: 0.34, skyFill: '#bcd4ee', groundFill: '#d2b07a', hemiI: 1.0, sun: '#fff2d0', sunI: 3.4, sunOff: [7, 11, 8], tint: '#fffaf0'};
}

/** each character's own skin tone */
export const SKIN = 'look';
