// "The Prodigal Son" set: the father's farm (stone house, road, terebinths, sheep), the far-country city party, the pig farm in the famine.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Sky, Ground, GrassPatch, Hill, Rock, Glow, Terebinth, StoneHouse, StoneFence, Animal} from '../../engine/kits/elah/elah';
import {Palm, MudHouse, Bubble} from '../../engine/kits/babel/babel';
import {CrackedGround, DeadTree, Bull} from '../../engine/kits/carmel/carmel';
import {Pig, PigPen, Trough, Road, FeastTable, Lanterns, Coins} from '../../engine/kits/prodigal/prodigal';
import {CX, GX, HOUSE, TABLE, FEAST, PEN, TROUGH, PIGS, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '09_prodigal_son/voice.wav', bed: '09_prodigal_son/sfx.wav'};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Fx: React.FC<P> = ({st, cam}) => (<>
  {st.bubble && <Bubble p={st.bubble.p} k={st.bubble.k} life={st.bubble.life} cam={cam} s={0.7} />}
  {st.spark && <Glow p={st.spark.p} s={0.6 + 1.2 * st.spark.k} col="255,236,170" op={0.9 * (1 - st.spark.k)} cam={cam} />}
</>);

const Farm: React.FC<P> = (p) => {
  const {f, st, cam} = p, dusk = st.sky === 'evening';
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[0, 0, 0]} size={70} base={dusk ? '#b8a070' : '#b8a868'} />
    <GrassPatch p={[-5, 0, -1]} w={8} d={6} base="#9aa052" /><GrassPatch p={[9, 0, 2]} w={8} d={5} base="#a0a458" />
    <Hill p={[0, 0, -45]} w={140} h={7} d={30} c="#a8a068" />
    <Road a={[1.8, 0, -2.2]} b={[40, 0, -6.5]} />
    <StoneHouse p={HOUSE} />
    <Terebinth p={[-4.6, 0, -4.8]} s={1.1} /><Terebinth p={[-9, 0, -8]} /><Terebinth p={[13, 0, -9]} s={1.2} />
    <StoneFence a={[-10, 0, -2.4]} b={[-4.6, 0, -2.9]} />
    {[[-7.4, -4.4, 1], [-6.2, -5.2, -1], [-8.6, -5.6, 1]].map(([x, z, fc], i) => <Animal key={i} k="sheep" p={[x, 0, z]} cam={cam} f={f} face={fc as 1 | -1} s={0.9} />)}
    {[[-3.2, 0.8, 0.8], [10, 1.6, 0.9]].map(([x, z, s], i) => <Rock key={i} p={[x, 0, z]} s={s} />)}
    {st.feast && <><FeastTable p={FEAST} w={3} /><Lanterns a={[-2.4, 2.6, -3.9]} b={[2.4, 2.6, -3.9]} cam={cam} on={st.lamps} /></>}
    {st.calf && <Bull p={[3.9, 0, -3.5]} cam={cam} face={-1} s={0.8} />}
    {st.glow > 0 && <Glow p={[0, 1.3, -1.5]} s={5 * st.glow} col="255,236,180" op={0.4 * st.glow} cam={cam} />}
    <Fx {...p} />
  </group>);
};

const City: React.FC<P> = (p) => {
  const {st, cam} = p, dry = st.sky === 'drought';
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[CX, 0, 0]} size={60} base="#d2b483" />
    {dry && <CrackedGround p={[CX, 0, 0.5]} w={16} d={10} />}
    <MudHouse p={[CX - 5.5, 0, -6]} ry={0.2} /><MudHouse p={[CX + 5.5, 0, -6.5]} ry={-0.25} /><MudHouse p={[CX, 0, -8.5]} s={[4.5, 3, 3]} />
    <Palm p={[CX - 3.6, 0, -4.4]} cam={cam} /><Palm p={[CX + 3.8, 0, -4.2]} s={1.1} cam={cam} />
    <FeastTable p={TABLE} w={3} empty={st.empty} cloth="#7a3a8a" />
    {st.coins && <Coins p={[TABLE[0] - 0.9, 0.51, TABLE[2] + 0.15]} n={10} r={0.25} />}
    <Lanterns a={[CX - 2.7, 2.6, -3.5]} b={[CX + 2.7, 2.6, -3.5]} cam={cam} on={st.lamps} />
    <Fx {...p} />
  </group>);
};

const Pigs: React.FC<P> = (p) => {
  const {f, cam} = p;
  return (<group>
    <Sky k="drought" at={[cam.x, 0, cam.z]} />
    <Ground at={[GX, 0, 0]} size={60} base="#c8a46a" />
    <CrackedGround p={[GX, 0, 1]} w={22} d={14} />
    <Hill p={[GX, 0, -40]} w={120} h={5} d={26} c="#b89a64" />
    <PigPen c={PEN} w={6} d={4} />
    <Trough p={TROUGH} />
    {PIGS.map(([q, fc], i) => <Pig key={i} p={q} cam={cam} f={f} face={fc} s={i === 3 ? 0.85 : 1} eat={i < 3} />)}
    <DeadTree p={[GX + 4.8, 0, -5]} /><DeadTree p={[GX - 6, 0, -3]} s={0.8} ry={1} />
    <MudHouse p={[GX - 5.5, 0, -8]} ry={0.25} />
    <Fx {...p} />
  </group>);
};

export const SetBefore: React.FC<P> = (p) => (p.st.loc === 'city' ? <City {...p} /> : p.st.loc === 'pigs' ? <Pigs {...p} /> : <Farm {...p} />);
export const SetAfter: React.FC<P> = () => null;
