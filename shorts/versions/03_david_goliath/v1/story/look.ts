// "The Cheese Delivery Boy" light story: bright valley day; morning -> evening while the giant taunts; warm tent;
// a warm, moonlit flashback for the lion and the bear (light from above on "God").
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {StoryLight} from '../../engine/render/Video';
import {stage, SX, HX} from './stage';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
void THREE;

export function LIGHT(f: number, _rt: number): StoryLight {
  const st = stage(f);
  if (st.loc === 'home' && st.night > 0.5) return {bg: '#0a0f2e', amb: '#7a6aa8', ambI: 0.5, skyFill: '#5a5a98', groundFill: '#3a2a30', hemiI: 0.9, sun: '#c0c8ff', sunI: 1.4, sunOff: [-6, 10, -8],
    tint: st.beam > 0.3 ? '#fff0d0' : '#e8d4c0', shadows: false,
    points: [{p: [HX - 0.6, 2.4, 5.2], col: '#ffcf8a', I: 2 + 8 * st.beam, d: 7}]};
  if (st.loc === 'tent') return {bg: '#f0c890', amb: '#ffe8d0', ambI: 0.5, skyFill: '#f6d8b0', groundFill: '#8a4a3a', hemiI: 0.8, sun: '#ffe0b0', sunI: 2.0, sunOff: [3, 8, 9],
    tint: '#fff0e0', shadows: true, points: [{p: [SX, 2.3, 1.2], col: '#ffc890', I: 3, d: 6}]};
  if (st.sky === 'morning') return {bg: '#f6c8a0', amb: '#ffe6d0', ambI: 0.35, skyFill: '#c8d0f0', groundFill: '#c9a983', hemiI: 0.9, sun: '#ffd0a0', sunI: 2.8, sunOff: [12, 5, -4], tint: '#fff2e4'};
  if (st.sky === 'evening') return {bg: '#d0607a', amb: '#f0c0c8', ambI: 0.35, skyFill: '#8a80c0', groundFill: '#a8785a', hemiI: 0.85, sun: '#ff9a60', sunI: 2.6, sunOff: [-12, 4, -6], tint: '#ffe0d4'};
  return {bg: '#9cc8ee', amb: '#ffffff', ambI: 0.3, skyFill: '#a9c4ee', groundFill: '#c9a983', hemiI: 1.0, sun: '#fff1da', sunI: 3.3, sunOff: [6, 10, 8], tint: '#ffffff'};
}

/** each character's own skin tone (olive / brown) */
export const SKIN = 'look';
