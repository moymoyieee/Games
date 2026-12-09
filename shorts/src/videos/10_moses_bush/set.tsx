// "Moses Ep. 2" set: the mountain of God with the burning bush, Pharaoh's hall, the brick field, Midian (tent, well, sheep), the desert road.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Sky, Ground, Hill, Glow, Tent, Animal} from '../../engine/kits/elah/elah';
import {Palm, MudHouse, Bubble, BrickStack, MudPit, Kiln} from '../../engine/kits/babel/babel';
import {Well} from '../../engine/kits/carmel/carmel';
import {Palace, Pyramids} from '../../engine/kits/nile/nile';
import {Mountain, BurningBush, Sandals, StaffDown, Snake, Dunes} from '../../engine/kits/horeb/horeb';
import {PX, BX, RX, DX, EX, BUSH, MO, STAFF, TENT, WELL, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '10_moses_bush/voice.wav', bed: '10_moses_bush/sfx.wav'};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Fx: React.FC<P> = ({st, f, cam}) => (<>
  {st.sheep.map(([q, fc, w], i) => <Animal key={i} k="sheep" p={q} cam={cam} f={f + i * 7} face={fc} walk={w} s={0.85} />)}
  {st.bubble && <Bubble p={st.bubble.p} k={st.bubble.k} life={st.bubble.life} cam={cam} s={0.7} flip />}
  {st.spark && <Glow p={st.spark.p} s={0.6 + 1.2 * st.spark.k} col="255,236,170" op={0.9 * (1 - st.spark.k)} cam={cam} />}
</>);

const Mount: React.FC<P> = (p) => {
  const {f, st, cam} = p;
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[0, 0, 0]} size={70} base="#b8a07a" />
    <Mountain c={[0, 0, 0]} />
    <BurningBush p={BUSH} k={st.bushK} f={f} cam={cam} pulse={st.pulse} />
    {st.sandals && <Sandals p={[MO[0] + 0.45, 0, MO[2] + 0.45]} />}
    {st.staffDown && <StaffDown p={STAFF} />}
    <Snake p={STAFF} cam={cam} f={f} k={st.snake} face={-1} />
    <Fx {...p} />
  </group>);
};
const Hall: React.FC<P> = (p) => (<group>
  <Sky k="day" at={[p.cam.x, 0, p.cam.z]} />
  <Ground at={[PX, 0, 0]} size={80} base="#d2b483" />
  <Palace c={[PX, 0, 0]} />
  <Brick {...p} />
  <Dunes c={[RX, 0, 0]} />
  <Pyramids p={[RX - 20, 5, -80]} cam={p.cam} s={0.8} />
  <Fx {...p} />
</group>);
const Brick: React.FC<P> = (p) => {
  const {f, st, cam} = p;
  return (<group>
    <BrickStack p={[BX - 3.2, 0, -4.2]} n={20} ry={0.2} /><BrickStack p={[BX + 4.6, 0, -4.6]} n={14} ry={-0.3} />
    <MudPit p={[BX + 2.6, 0, -5.2]} />
    <Kiln p={[BX - 6.5, 0, -6.5]} cam={cam} f={f} />
    <MudHouse p={[BX + 8, 0, -8]} ry={-0.2} />
    {st.mound && <Hill p={[BX + 0.4, 0, -2.3]} w={1.6} h={0.28} d={0.8} c="#d8bc88" />}
  </group>);
};
const Midian: React.FC<P> = (p) => {
  const {cam} = p;
  return (<group>
    <Sky k="day" at={[cam.x, 0, cam.z]} />
    <Ground at={[DX, 0, 0]} size={60} base="#ccb07a" />
    <Dunes c={[DX, 0, 0]} />
    <Tent p={TENT} s={1.2} ry={0.3} /><Tent p={[DX - 7, 0, -7]} s={1.0} ry={0.6} a="#6b4a3a" b="#a8845a" />
    <Well p={WELL} />
    <Palm p={[DX + 5.5, 0, -5.5]} cam={cam} /><Palm p={[DX + 7, 0, -4]} s={0.9} cam={cam} />
    <Fx {...p} />
  </group>);
};
const Road: React.FC<P> = (p) => {
  const {st, cam} = p;
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[EX, 0, 0]} size={70} base={st.sky === 'evening' ? '#c8a07a' : '#d6b67e'} />
    <Dunes c={[EX, 0, 0]} />
    <Pyramids p={[EX - 1, 13, -80]} cam={cam} s={0.9} />
    <Fx {...p} />
  </group>);
};

export const SetBefore: React.FC<P> = (p) => {
  const l = p.st.loc;
  return l === 'palace' ? <Hall {...p} /> : l === 'midian' ? <Midian {...p} /> : l === 'road' ? <Road {...p} /> : <Mount {...p} />;
};
export const SetAfter: React.FC<P> = () => null;
