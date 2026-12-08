// "Samson and the Pillars" set: Delilah's courtyard (valley of Sorek), the vineyard, the Gaza prison, Dagon's temple.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Sky, Ground, GrassPatch, Hill, Rock, Terebinth, Animal, Dust, Glow} from '../../engine/kits/elah/elah';
import {Palm, LightDown} from '../../engine/kits/babel/babel';
import {Vines, House, Loom, SilverBags, Bonds, FallingLocks, Prison, Mill, Temple} from '../../engine/kits/samson/samson';
import {VX, TX, SAM, LOOM, BAGS, MILL, TPL, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '06_samson_pillars/voice.wav', bed: '06_samson_pillars/sfx.wav'};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Courtyard: React.FC<P> = ({f, st, cam}) => (<group>
  <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
  <Ground at={[0, 0, 0]} size={80} base={st.night ? '#8a7a68' : '#d2b483'} />
  <Hill p={[0, 0, -40]} w={120} h={8} d={30} c="#a8a060" />
  <House c={[0, 0, 0]} night={st.night} cam={cam} f={f} />
  <Loom p={LOOM} ry={0.5} />
  <SilverBags p={BAGS} n={st.bags} cam={cam} />
  {st.bonds.map((b, i) => <Bonds key={i} p={SAM} kind={b.kind} k={b.k} />)}
  <FallingLocks p={st.locksAt} k={st.locks} />
  {[[-8, -7, 1.1], [8, -8, 1.0]].map(([x, z, s], i) => <Palm key={i} p={[x, 0, z]} s={s} cam={cam} />)}
</group>);

const Vineyard: React.FC<P> = ({f, st, cam}) => (<group>
  <Sky k="day" at={[cam.x, 0, cam.z]} />
  <Ground at={[VX, 0, 0]} size={80} base="#c8b07a" />
  <GrassPatch p={[VX - 2, 0, 1]} w={6} d={3} base="#a8a058" />
  <Hill p={[VX, 0, -40]} w={120} h={9} d={30} c="#9aa058" />
  <Vines c={[VX, 0, 0]} cam={cam} />
  {[[VX - 5, 1.5, 1.0], [VX + 6, 2.5, 0.9]].map(([x, z, s], i) => <Rock key={i} p={[x, 0, z]} s={s} />)}
  <Terebinth p={[VX + 7, 0, -3]} s={1.1} />
  {st.lion && <Animal k={st.lion.leap ? 'lionleap' : 'lion'} p={st.lion.p} cam={cam} face={st.lion.face} f={f} s={1.1} />}
  {st.glow > 0 && <Glow p={[VX + 0.3, 1.6, -1.1]} s={3.5 * st.glow} col="255,236,180" op={0.6 * st.glow} cam={cam} />}
</group>);

const Jail: React.FC<P> = ({st, cam}) => (<group>
  <Prison c={[MILL[0], 0, 0]} cam={cam} />
  <Mill p={MILL} a={st.mill} />
  {st.glow > 0 && <Glow p={[MILL[0], 1.5, MILL[2] + 2.2]} s={3 * st.glow} col="255,236,180" op={0.7 * st.glow} cam={cam} />}
</group>);

const DagonTemple: React.FC<P> = ({st, cam}) => (<group>
  <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
  <Ground at={[TX, 0, 0]} size={80} base="#cbb48a" />
  <Hill p={[TX, 0, -44]} w={120} h={8} d={30} c="#b8a070" />
  <Temple c={TPL} k={st.temple} cam={cam} />
  {st.dust > 0 && [[-2, -1, 1.0], [2, -1.5, 1.1], [0, -3, 1.3], [-4, -3.5, 0.9], [4, -3, 1.0]].map(([x, z, s], i) =>
    <Dust key={i} p={[TX + x, 0, z]} k={Math.min(0.92, 0.25 + st.dust * 0.6 + i * 0.02)} cam={cam} s={2.6 * s} />)}
  {st.glow > 0 && <Glow p={[TX, 1.5, -1.0]} s={3 * st.glow} col="255,236,180" op={0.8 * st.glow} cam={cam} />}
  <LightDown p={[TX, 0.3, -2.5]} top={30} k={st.light} cam={cam} />
</group>);

export const SetBefore: React.FC<P> = (p) => (p.st.loc === 'vine' ? <Vineyard {...p} /> : p.st.loc === 'prison' ? <Jail {...p} /> : p.st.loc === 'temple' ? <DagonTemple {...p} /> : <Courtyard {...p} />);
export const SetAfter: React.FC<P> = () => null;
