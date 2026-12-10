// "Moses Ep. 4" light story: an uneasy evening on the shore; a blue night lit by the pillar of fire while the sea parts;
// a clean morning when the sea closes and they sing; a white, hungry noon in the desert.
import type {Tod} from '../../engine/look/look';
import type {StoryLight} from '../../engine/render/Video';
import {stage} from './stage';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;

export function LIGHT(f: number, _rt: number): StoryLight {
  const st = stage(f);
  if (st.sky === 'night') {
    const pts = st.pillar && st.pillar.kind === 'fire' ? [{p: [st.pillar.p[0], 3.0, st.pillar.p[2] + 1.0] as [number, number, number], col: '#ffb060', I: 10, d: 14}] : [];
    return {bg: '#0a0f2e', amb: '#7a7ab0', ambI: 0.5, skyFill: '#4a5a98', groundFill: '#3a2a30', hemiI: 0.95, sun: '#b8c4ff', sunI: 1.5, sunOff: [-6, 10, -8], tint: '#f0e6e0', shadows: false, points: pts};
  }
  if (st.sky === 'evening') return {bg: '#e0a890', amb: '#ffe8d8', ambI: 0.45, skyFill: '#b0a0c8', groundFill: '#c0a080', hemiI: 1.0, sun: '#ffc490', sunI: 2.2, sunOff: [-10, 6, 8], tint: '#fff2ea'};
  if (st.sky === 'morning') return {bg: '#f6c8a0', amb: '#ffe6d0', ambI: 0.38, skyFill: '#c8d0f0', groundFill: '#c9a983', hemiI: 0.95, sun: '#ffd0a0', sunI: 2.8, sunOff: [8, 6, -10], tint: '#fff2e4'};
  if (st.sky === 'drought') return {bg: '#f0e0c0', amb: '#fff4e0', ambI: 0.36, skyFill: '#e8dcc0', groundFill: '#d8b880', hemiI: 1.0, sun: '#fff0c8', sunI: 3.6, sunOff: [3, 12, 6], tint: '#fff8ea'};
  return {bg: '#cfe4f4', amb: '#fff6e8', ambI: 0.34, skyFill: '#bcd4ee', groundFill: '#d2b07a', hemiI: 1.0, sun: '#fff2d0', sunI: 3.4, sunOff: [7, 11, 8], tint: '#fffaf0'};
}

/** each character's own skin tone */
export const SKIN = 'look';
