// "Moses Ep. 5" set: the camp of tents in the wilderness (manna on the ground, a hidden jar), the desert march.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Sky, Ground, Hill, Rock, Tent, Glow} from '../../engine/kits/elah/elah';
import {Bubble, Palm} from '../../engine/kits/babel/babel';
import {Crowd} from '../../engine/kits/redsea/redsea';
import {MannaGround, MannaFall, WormJar, EmptyPot} from '../../engine/kits/manna/manna';
import {DX, TENTS, TENT1, JAR, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '13_moses_manna/voice.wav', bed: '13_moses_manna/sfx.wav'};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Fx: React.FC<P> = ({st, f, cam}) => (<>
  {st.crowds.map((c, i) => <Crowd key={i} p={c.p} cam={cam} w={c.w} seed={c.seed} f={f} bob={c.bob} />)}
  {st.bubble && <Bubble p={st.bubble.p} k={st.bubble.k} life={st.bubble.life} cam={cam} s={0.7} />}
</>);

const Camp: React.FC<P> = (p) => {
  const {f, st, cam} = p;
  const night = st.sky === 'night';
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[0, 0, 0]} size={90} base={night ? '#8a7a68' : '#c8a472'} />
    {[[-26, -30, 40, 6], [10, -36, 34, 5], [34, -28, 30, 7]].map(([x, z, w, h], i) => <Hill key={i} p={[x, 0, z]} w={w} h={h} d={w * 0.5} c={i % 2 ? '#c8a06a' : '#b8905e'} />)}
    {TENTS.map(([q, ry], i) => <Tent key={i} p={q} s={1.2} ry={ry} a={i % 2 ? '#6b4a3a' : '#5a3a2a'} b={i % 3 ? '#a8845a' : '#8a6a48'} />)}
    <EmptyPot p={[-3.2, 0, -3.0]} />
    {[[-10, 1.5, 1.0], [9, 2.0, 0.8]].map(([x, z, s], i) => <Rock key={i} p={[x, 0, z]} s={s} />)}
    <Palm p={[-12, 0, -3]} cam={cam} />
    <MannaGround c={[0.5, 0, -2.4]} w={14} d={6} k={st.ground} />
    <MannaFall c={[0.2, 0, -2.0]} w={7} d={5} f={f} k={st.fall} />
    {st.jar && <WormJar p={JAR} cam={cam} f={f} worms={st.jar.worms} stink={st.jar.stink} s={0.9} />}
    {st.glow > 0 && <Glow p={[-1.2, 5.5, -4]} s={5 * st.glow} col="255,240,200" op={0.7 * st.glow} cam={cam} />}
    {st.lamp && <Glow p={[TENT1[0] - 0.4, 1.0, TENT1[2] + 1.6]} s={1.4} col="255,190,100" op={0.7} cam={cam} />}
    <Fx {...p} />
  </group>);
};
const Desert: React.FC<P> = (p) => {
  const {st, cam} = p;
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[DX, 0, 0]} size={80} base="#dcc08a" />
    {[[-14, -16, 20, 2.6], [8, -20, 26, 3.4], [22, -12, 16, 2.0], [-28, -10, 18, 2.2], [0, -34, 44, 5]].map(([x, z, w, h], i) => <Hill key={i} p={[DX + x, 0, z]} w={w} h={h} d={w * 0.5} c={i % 2 ? '#e4c890' : '#d8b880'} />)}
    {[[-4, 1.2, 0.8], [5, 0.6, 1.0]].map(([x, z, s], i) => <Rock key={i} p={[DX + x, 0, z]} s={s} />)}
    <Fx {...p} />
  </group>);
};

export const SetBefore: React.FC<P> = (p) => (p.st.loc === 'desert' ? <Desert {...p} /> : <Camp {...p} />);
export const SetAfter: React.FC<P> = () => null;
