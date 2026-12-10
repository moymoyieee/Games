// "Moses Ep. 4" set: the Red Sea that parts (near shore, far shore), the desert road, Pharaoh's hall with the chariot run beside it.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Sky, Ground, Hill, Animal, Rock} from '../../engine/kits/elah/elah';
import {Palm, Bubble} from '../../engine/kits/babel/babel';
import {Palace, Pyramids} from '../../engine/kits/nile/nile';
import {Sea, Chariot, Wheel, Pillar, Crowd} from '../../engine/kits/redsea/redsea';
import {DX, PX, CX, Z0, Z1, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '12_moses_redsea/voice.wav', bed: '12_moses_redsea/sfx.wav'};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Fx: React.FC<P> = ({st, f, cam}) => (<>
  {st.crowds.map((c, i) => <Crowd key={i} p={c.p} cam={cam} w={c.w} seed={c.seed} f={f} bob={c.bob} />)}
  {st.sheep.map(([q, fc, w], i) => <Animal key={i} k="sheep" p={q} cam={cam} f={f + i * 7} face={fc} walk={w} s={0.7} />)}
  {st.chariots.map((c, i) => <Chariot key={i} p={c.p} cam={cam} f={f + i * 3} face={c.face} run={c.run} wheel={c.wheel} tilt={c.tilt} />)}
  {st.wheel && <Wheel p={st.wheel.p} cam={cam} roll={st.wheel.roll} />}
  {st.pillar && <Pillar p={st.pillar.p} kind={st.pillar.kind} cam={cam} f={f} />}
  {st.bubble && <Bubble p={st.bubble.p} k={st.bubble.k} life={st.bubble.life} cam={cam} s={0.7} />}
</>);

const Shore: React.FC<P> = (p) => {
  const {f, st, cam} = p;
  const night = st.sky === 'night', sand = night ? '#8a7a68' : '#d2b483';
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[0, 0, Z0 + 70]} size={140} base={sand} />
    <Ground at={[0, 0, Z1 - 70]} size={140} base={sand} />
    <Sea cx={0} z0={Z0} z1={Z1} k={st.open} crash={st.crash} f={f} night={night} />
    {/* hills of the far shore, and rocks / palms on the near one */}
    {[[-30, Z1 - 30, 40, 7], [10, Z1 - 26, 30, 5], [36, Z1 - 34, 44, 8]].map(([x, z, w, h], i) => <Hill key={i} p={[x, 0, z]} w={w} h={h} d={w * 0.5} c={i % 2 ? '#c8a06a' : '#b8905e'} />)}
    {[[-11, 1.5, 1.2], [9, 2.2, 0.9], [-6, 4, 0.8]].map(([x, z, s], i) => <Rock key={i} p={[x, 0, z]} s={s} />)}
    <Palm p={[-12, 0, -1.6]} s={1.1} cam={cam} /><Palm p={[-7.5, 0, Z1 - 3.5]} cam={cam} /><Palm p={[8.5, 0, Z1 - 4]} s={0.9} cam={cam} />
    <Fx {...p} />
  </group>);
};
const Desert: React.FC<P> = (p) => {
  const {st, cam} = p;
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[DX, 0, 0]} size={80} base={st.sky === 'night' ? '#8a7a68' : '#d8ba82'} />
    {[[-14, -16, 20, 2.6], [8, -20, 26, 3.4], [22, -12, 16, 2.0], [-28, -10, 18, 2.2], [0, -34, 44, 5]].map(([x, z, w, h], i) => <Hill key={i} p={[DX + x, 0, z]} w={w} h={h} d={w * 0.5} c={i % 2 ? '#dcbc80' : '#d2b076'} />)}
    {[[-4, 1.2, 0.8], [5, 0.6, 1.0]].map(([x, z, s], i) => <Rock key={i} p={[DX + x, 0, z]} s={s} />)}
    <Fx {...p} />
  </group>);
};
const Hall: React.FC<P> = (p) => {
  const {st, cam} = p;
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[PX - 6, 0, 0]} size={70} base="#d2b483" />
    <Palace c={[PX, 0, 0]} />
    {[[CX - 6, -16, 20, 2.6], [CX + 10, -20, 26, 3.4]].map(([x, z, w, h], i) => <Hill key={i} p={[x, 0, z]} w={w} h={h} d={w * 0.5} c={i % 2 ? '#dcbc80' : '#d2b076'} />)}
    <Pyramids p={[CX - 10, 9, -80]} cam={cam} s={0.8} />
    <Fx {...p} />
  </group>);
};

export const SetBefore: React.FC<P> = (p) => {
  const l = p.st.loc;
  return l === 'desert' ? <Desert {...p} /> : l === 'palace' ? <Hall {...p} /> : <Shore {...p} />;
};
export const SetAfter: React.FC<P> = () => null;
