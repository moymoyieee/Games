// "Moses Ep. 3" set: the Nile (turns to blood), an Egyptian town (frogs, lice, flies, sick cattle, hail and fire, locusts, darkness),
// Pharaoh's hall with the brick field and the desert toward the sea beside it, and Goshen (blood on the doorposts, the passing light).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Sky, Ground, Hill, Animal} from '../../engine/kits/elah/elah';
import {Palm, MudHouse, BrickStack, MudPit, Kiln} from '../../engine/kits/babel/babel';
import {Nile, Reeds, Palace, Pyramids} from '../../engine/kits/nile/nile';
import {Snake, StaffDown} from '../../engine/kits/horeb/horeb';
import {Frog, Swarm, Hail, HailGround, Crops, DoorBlood, SickCow, PassLight} from '../../engine/kits/plagues/plagues';
import {TX, PX, BX, RX, GX, THOUSES, GHOUSES, COWS, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '11_moses_plagues/voice.wav', bed: '11_moses_plagues/sfx.wav'};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const FROGS: [number, number][] = [[-2.6, -1.6], [-1.6, -0.9], [-0.4, -1.4], [0.4, -0.7], [1.4, -1.5], [2.2, -0.8], [3.1, -1.9], [-3.4, -2.8], [-0.2, -2.2],
  [1.9, -3.0], [-1.2, -3.6], [0.8, -4.0], [3.6, -3.3], [-2.4, -4.4], [2.8, -4.6], [-0.6, -5.0]];

const Fx: React.FC<P> = ({st, f, cam}) => (<>
  {st.sheep.map(([q, fc, w], i) => <Animal key={i} k="sheep" p={q} cam={cam} f={f + i * 7} face={fc} walk={w} s={0.7} />)}
  {st.staffs.map((q, i) => <StaffDown key={i} p={q} ry={0.3 + i * 0.5} />)}
  {st.snakes.map((sn, i) => <Snake key={i} p={sn.p} cam={cam} f={f + i * 3} k={sn.k} face={sn.face} />)}
</>);

const River: React.FC<P> = (p) => {
  const {f, st, cam} = p;
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[0, 0, 26]} size={60} base="#cdb27a" />
    <Nile x0={-40} x1={40} f={f} blood={st.blood} />
    <Pyramids p={[10, 6, -70]} cam={cam} />
    <Reeds p={[-4.4, 0, -4.4]} n={3} cam={cam} /><Reeds p={[4.6, 0, -4.6]} n={3} s={0.9} cam={cam} /><Reeds p={[-9, 0, -4.4]} n={4} cam={cam} />
    <Palm p={[-6.5, 0, -2.2]} s={1.1} cam={cam} /><Palm p={[6.8, 0, -2.4]} cam={cam} /><Palm p={[-8, 0, 2]} s={1.2} cam={cam} />
    <Fx {...p} />
  </group>);
};

const Town: React.FC<P> = (p) => {
  const {f, st, cam} = p;
  const nf = Math.round(FROGS.length * st.frogs);
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[TX, 0, 0]} size={70} base={st.sky === 'night' ? '#6a5a50' : '#cdb07a'} />
    <Hill p={[TX, 0, -42]} w={120} h={6} d={30} c="#b89a68" />
    {THOUSES.map((q, i) => <MudHouse key={i} p={q} ry={[0.15, 0, -0.15, 0.2, -0.2][i]} />)}
    <Palm p={[TX - 6.8, 0, -4.4]} cam={cam} /><Palm p={[TX + 7.4, 0, -4.0]} s={0.9} cam={cam} />
    {FROGS.slice(0, nf).map(([x, z], i) => <Frog key={i} p={[TX + x, 0, z]} f={f} cam={cam} seed={i} s={0.26 + (i % 3) * 0.04} />)}
    <Swarm c={[TX + 0.9, 1.5, -2.4]} r={0.55} f={f} k={st.lice} n={40} kind="lice" />
    <Swarm c={[TX + 0.4, 1.5, -2.8]} r={2.6} f={f} k={st.flies} n={110} kind="flies" />
    {st.cows && COWS.map(([q, fc], i) => <SickCow key={i} p={q} cam={cam} face={fc} />)}
    <Hail c={[TX, 0, -3]} w={14} d={8} f={f} k={st.hail} cam={cam} />
    {st.hailGround > 0 && <HailGround c={[TX, 0, -2]} w={12} d={7} k={st.hailGround} />}
    {st.sky === 'storm' || st.crops > 0 ? <Crops c={[TX + 0.4, 0, -0.9]} w={4.6} d={1.4} k={st.crops} /> : null}
    <Swarm c={[TX + 0.4, 0.9, -0.9]} r={2.2} f={f} k={st.locusts} n={90} kind="locusts" />
    <Fx {...p} />
  </group>);
};

const Hall: React.FC<P> = (p) => {
  const {f, st, cam} = p;
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[PX + 12, 0, 0]} size={72} base="#d2b483" />
    <Ground at={[-4, 0, 26]} size={60} base="#d2b483" />
    <Palace c={[PX, 0, 0]} />
    <BrickStack p={[BX - 3.2, 0, -4.2]} n={20} ry={0.2} /><BrickStack p={[BX + 4.6, 0, -4.6]} n={14} ry={-0.3} />
    <MudPit p={[BX + 2.6, 0, -5.2]} />
    <Kiln p={[BX - 6.5, 0, -6.5]} cam={cam} f={f} />
    <MudHouse p={[BX + 8, 0, -8]} ry={-0.2} />
    {[[RX + 9, -14, 18, 2.4], [RX + 24, -18, 24, 3.2], [RX + 2, -34, 30, 4]].map(([x, z, w, h], i) => <Hill key={i} p={[x, 0, z]} w={w} h={h} d={w * 0.5} c={i % 2 ? '#dcbc80' : '#d2b076'} />)}
    <Nile x0={RX - 70} x1={26} f={f} />
    <Pyramids p={[RX + 10, 9, -80]} cam={cam} s={0.8} />
    <Fx {...p} />
  </group>);
};

const Goshen: React.FC<P> = (p) => {
  const {f, st, cam} = p;
  const night = st.sky === 'night';
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[GX, 0, 0]} size={60} base={night ? '#7a6a58' : '#c8a470'} />
    <Hill p={[GX, 0, -40]} w={120} h={6} d={30} c="#b89a68" />
    {GHOUSES.map((q, i) => <group key={i}><MudHouse p={q} /><DoorBlood p={[q[0] + 0.45, 0, q[2] + 1.32]} k={i === 1 ? st.doors : night ? 1 : Math.max(0, st.doors * 1.2 - 0.2 * (i % 3))} /></group>)}
    <Palm p={[GX - 6.6, 0, -3.0]} cam={cam} /><Palm p={[GX + 6.8, 0, -3.2]} s={0.9} cam={cam} />
    <PassLight x0={GX - 12} x1={GX + 12} y={3.0} z={-1.5} k={st.pass} cam={cam} />
    <Fx {...p} />
  </group>);
};

export const SetBefore: React.FC<P> = (p) => {
  const l = p.st.loc;
  return l === 'river' ? <River {...p} /> : l === 'town' ? <Town {...p} /> : l === 'goshen' ? <Goshen {...p} /> : <Hall {...p} />;
};
export const SetAfter: React.FC<P> = () => null;
