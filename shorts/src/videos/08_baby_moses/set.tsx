// "Baby Moses" set: the Nile bank (reeds, bathing steps, palms, pyramids far away), the Hebrew home, Pharaoh's hall.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Sky, Ground, GrassPatch, Hill, Rock, Glow} from '../../engine/kits/elah/elah';
import {Palm, TarPot, MudHouse} from '../../engine/kits/babel/babel';
import {Nile, Reeds, Ark, HebrewHome, Palace, Pyramids, Steps, Wages} from '../../engine/kits/nile/nile';
import {HX, PX, STEPS, PALM, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '08_baby_moses/voice.wav', bed: '08_baby_moses/sfx.wav'};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const ArkOf: React.FC<{st: Stage; f: number; cam: THREE.Vector3}> = ({st, f, cam}) => (st.ark ? <Ark p={st.ark.p} f={f} float={st.ark.float} lid={st.ark.lid} baby={st.ark.baby} cam={cam} /> : null);

const River: React.FC<P> = ({f, st, cam}) => {
  const dusk = st.sky === 'evening';
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[0, 0, 26]} size={60} base={dusk ? '#c8a07a' : '#cdb27a'} />
    <Nile x0={-40} x1={40} f={f} dusk={dusk} />
    <Pyramids p={[10, 6, -70]} cam={cam} />
    <Reeds p={[-0.6, 0, -4.3]} n={3} cam={cam} /><Reeds p={[2.0, 0, -4.9]} n={2} s={0.9} cam={cam} /><Reeds p={[-6, 0, -4.4]} n={4} cam={cam} /><Reeds p={[8, 0, -4.4]} n={4} cam={cam} />
    <Steps p={STEPS} />
    <Palm p={PALM} s={1.1} cam={cam} /><Palm p={[7.5, 0, -2.4]} s={1.0} cam={cam} /><Palm p={[-8, 0, 2]} s={1.2} cam={cam} />
    <GrassPatch p={[-3, 0, 1]} w={5} d={3} base="#a8a058" />
    {[[-2.6, 0.8, 0.8], [6, 1.2, 0.9]].map(([x, z, s], i) => <Rock key={i} p={[x, 0, z]} s={s} />)}
    <ArkOf st={st} f={f} cam={cam} />
    {st.wages && <Wages p={st.wages} cam={cam} />}
    {st.glow > 0 && <Glow p={[0.9, 1.6, -4.7]} s={5 * st.glow} col="255,236,180" op={0.7 * st.glow} cam={cam} />}
  </group>);
};

const Home: React.FC<P> = ({f, st, cam}) => (<group>
  <Sky k="day" at={[cam.x, 0, cam.z]} />
  <Ground at={[HX, 0, 0]} size={60} base="#c8a470" />
  <Hill p={[HX, 0, -40]} w={120} h={6} d={30} c="#b89a68" />
  <HebrewHome c={[HX, 0, 0]} cam={cam} f={f} />
  <MudHouse p={[HX - 9, 0, -6]} ry={0.2} /><MudHouse p={[HX + 8, 0, -7]} ry={-0.3} />
  {st.tar && <TarPot p={[HX + 1.9, 0, -1.9]} />}
  <ArkOf st={st} f={f} cam={cam} />
</group>);

const Hall: React.FC<P> = ({cam}) => (<group>
  <Sky k="day" at={[cam.x, 0, cam.z]} />
  <Ground at={[PX, 0, 0]} size={60} base="#d2b483" />
  <Palace c={[PX, 0, 0]} />
</group>);

export const SetBefore: React.FC<P> = (p) => (p.st.loc === 'home' ? <Home {...p} /> : p.st.loc === 'palace' ? <Hall {...p} /> : <River {...p} />);
export const SetAfter: React.FC<P> = () => null;
