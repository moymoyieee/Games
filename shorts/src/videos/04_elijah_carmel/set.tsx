// "Fire from Heaven" set: Mount Carmel top (two altars, the people's side, the sea far below) and the drought village.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Sky, Ground, GrassPatch, Hill, Rock, Bush, Terebinth} from '../../engine/kits/elah/elah';
import {CrackedGround, DeadTree, Well, Idol, Sea, Jars, Altar, TrenchWater, Bull, Flames, FireFall, Splash, Cloud, Rain} from '../../engine/kits/carmel/carmel';
import {DX, BA, EA, IDOL, WELL, JARS, CLOUD_AT, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '04_elijah_carmel/voice.wav', bed: '04_elijah_carmel/sfx.wav'};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Carmel: React.FC<P> = ({f, st, cam}) => {
  const look = new THREE.Vector3(0, 1, 0);
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[0, 0, 0]} size={60} base={st.wetGround > 0.5 ? '#9a8a6a' : '#c4a670'} />
    <CrackedGround p={[0, 0, 0]} w={24} d={18} wet={st.wetGround} />
    {/* the mountain falls away toward the sea (-z); hills to the sides and behind the people */}
    <Hill p={[-30, -6, -26]} w={50} h={7} d={30} c="#8a9a5a" /><Hill p={[34, -6, -30]} w={56} h={8} d={34} c="#7f9054" />
    <Hill p={[0, 0, 34]} w={90} h={7} d={30} c="#a8955c" /><Hill p={[-40, 0, 6]} w={40} h={9} d={60} c="#9e8a58" /><Hill p={[42, 0, 4]} w={40} h={8} d={60} c="#a08a5c" />
    <Sea z0={-30} dark={st.storm} />
    <Altar p={BA} tint="#a89a86" />
    <Altar p={EA} stones={st.stonesE} trench={st.trench} wet={st.wetE} burn={st.burn} />
    {st.trench && <TrenchWater p={EA} level={st.water * (1 - Math.min(1, Math.max(0, (st.burn - 0.55) / 0.3)))} />}
    {st.bulls && st.stonesE <= 3 && st.burn === 0 && <><Bull p={[BA[0] + 1.3, 0, BA[2] - 0.6]} cam={cam} face={-1} s={0.95} /><Bull p={[EA[0] - 1.2, 0, EA[2] - 0.6]} cam={cam} face={1} s={0.95} /></>}
    {st.jars > 0 && <Jars p={JARS} n={st.jars} ry={0.3} />}
    <Splash p={[EA[0], 0.8, EA[2] + 0.3]} k={st.splash} cam={cam} />
    <FireFall p={[EA[0], 0.6, EA[2]]} k={st.fireFall} cam={cam} />
    <Flames p={[EA[0], 0.2, EA[2] + 0.05]} k={st.flames} f={f} cam={cam} s={1.1} />
    <Cloud p={CLOUD_AT} s={st.cloud * 4} cam={cam} />
    {st.storm > 0 && <><Cloud p={[-20, 16, -50]} s={22} cam={cam} dark /><Cloud p={[18, 18, -46]} s={26} cam={cam} dark /><Cloud p={[0, 20, 40]} s={30} cam={cam} dark /></>}
    {[[-7, -6, 1.0], [8, -7, 1.1], [-9, 5, 0.9], [9, 6, 1.0]].map(([x, z, s], i) => <Terebinth key={i} p={[x, 0, z]} s={s} />)}
    {[[-4.8, -4.2, 1.1], [5.6, -3.6, 0.9], [-5.6, 1.6, 1.2], [6.2, 2.4, 1.0], [-1.2, -5.2, 0.8]].map(([x, z, s], i) => <Rock key={i} p={[x, 0, z]} s={s} />)}
    {[[-6.4, -1.2], [6.8, -0.6], [-3.6, 6.2], [4.2, 6.8]].map(([x, z], i) => <Bush key={i} p={[x, 0, z]} s={0.9 + (i % 3) * 0.15} />)}
    <Rain k={st.rain} f={f} cam={cam} look={look} />
  </group>);
};

const Village: React.FC<P> = ({cam}) => (<group>
  <Sky k="drought" at={[cam.x, 0, cam.z]} />
  <Ground at={[DX, 0, 0]} size={80} base="#c8a46a" />
  <CrackedGround p={[DX, 0, 0]} w={30} d={20} />
  <GrassPatch p={[DX - 6, 0, 4]} w={4} d={3} base="#b0985a" />
  <Hill p={[DX, 0, -40]} w={120} h={9} d={40} c="#b8a068" /><Hill p={[DX - 40, 0, -10]} w={50} h={8} d={40} c="#b09860" />
  <Well p={WELL} />
  <Idol p={IDOL} cam={cam} />
  <DeadTree p={[DX - 4.2, 0, -3.5]} s={1.1} /><DeadTree p={[DX + 5.0, 0, -5]} s={0.9} ry={1.2} />
  {[[DX - 3, 2.8, 0.9], [DX + 4.2, 1.2, 1.1], [DX + 1.2, -5, 1.0]].map(([x, z, s], i) => <Rock key={i} p={[x, 0, z]} s={s} />)}
</group>);

export const SetBefore: React.FC<P> = (p) => (p.st.loc === 'village' ? <Village {...p} /> : <Carmel {...p} />);
export const SetAfter: React.FC<P> = () => null;
