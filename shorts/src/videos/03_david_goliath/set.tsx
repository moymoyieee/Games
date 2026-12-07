// "The Cheese Delivery Boy" set: Valley of Elah / Bethlehem / Saul's tent (engine/kits/elah) + the story props driven by the stage.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Sky, Ground, GrassPatch, Hill, Rock, Bush, Terebinth, Camp, Tent, Brook, FiveStones, TallyPost, SpearRack, StoneHouse, StoneFence, CheeseTable,
  Pavilion, Animal, Dust, Bonk, Beam, Glow, FlyingStone, Moon} from '../../engine/kits/elah/elah';
import {HX, SX, GOL_HEAD, STONES, TABLE, TALLY, RACK, PILE, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '03_david_goliath/voice.wav', bed: '03_david_goliath/sfx.wav'};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

/** ridge height of a Hill at (x, z) (same maths as the flattened half-sphere) */
const ridge = (c: [number, number, number], w: number, h: number, d: number, x: number, z: number) => { const r = Math.hypot((x - c[0]) / (w / 2), (z - c[2]) / (d / 2)); return r >= 1 ? 0 : h * Math.sqrt(1 - r * r); };
const ISR: [number, number, number] = [0, 0, 52], PHI: [number, number, number] = [0, 0, -52];
const RW = 160, RH = 9, RD = 48;
const campOn = (c: [number, number, number], z: number) => [c[0], ridge(c, RW, RH, RD, 0, z) - 0.3, z] as [number, number, number];

const Valley: React.FC<P> = ({f, st, cam}) => (<group>
  <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
  <Ground at={[0, 0, 0]} />
  <GrassPatch p={[-6, 0, 3]} w={8} d={6} /><GrassPatch p={[7, 0, 4]} w={9} d={7} /><GrassPatch p={[0, 0, -9]} w={20} d={6} /><GrassPatch p={[-9, 0, -4]} w={8} d={6} />
  <Hill p={ISR} w={RW} h={RH} d={RD} c="#b39660" /><Hill p={PHI} w={RW} h={RH} d={RD} c="#a88c58" />
  <Hill p={[-70, 0, 0]} w={60} h={14} d={90} c="#9a845a" /><Hill p={[70, 0, 0]} w={60} h={12} d={90} c="#a08a5c" />
  <Camp c={campOn(PHI, -32)} n={14} spread={40} seed={11} a="#2f5f73" b="#c8b890" />
  <Camp c={campOn(ISR, 34)} n={12} spread={36} seed={29} />
  {[[-5.5, 13.5, 0.4], [-2.4, 15, 1.2], [2.2, 14.4, 2.0], [5.4, 13.2, 2.9]].map(([x, z, r], i) => <Tent key={i} p={[x, 0, z]} ry={r} s={0.95} />)}
  <Brook x0={-30} x1={30} z={0} />
  <FiveStones p={STONES} n={st.stones} />
  <TallyPost p={TALLY} n={st.tally} ry={-0.35} />
  <SpearRack p={RACK} ry={0.4} />
  {[[-8, -2, 1.1], [9, -3, 1.0], [-11, 6, 1.2], [12, 7, 0.9], [-5, -12, 1.0], [6, -13, 1.1]].map(([x, z, s], i) => <Terebinth key={i} p={[x, 0, z]} s={s} />)}
  {[[-3.2, -2.6, 1], [4.2, 1.8, 0.8], [-6.5, 1.2, 1.3], [3.0, -8.5, 1.2], [-2.6, -9.6, 0.9], [7.5, -6, 1.4]].map(([x, z, s], i) => <Rock key={i} p={[x, 0, z]} s={s} />)}
  {[[-4.4, 3.4], [5.6, 3.1], [-7.2, -6.5], [4.6, -4.4], [1.8, 8.6]].map(([x, z], i) => <Bush key={i} p={[x, 0, z]} s={0.9 + (i % 3) * 0.15} />)}
  {st.stone && <FlyingStone p={st.stone} />}
  <Bonk p={[GOL_HEAD[0] + 0.15, GOL_HEAD[1] + 0.25, GOL_HEAD[2] + 0.3]} k={st.bonk} cam={cam} />
  <Dust p={[0, 0, -4.6]} k={st.dust} cam={cam} s={1.3} />
  {void f}
</group>);

const Home: React.FC<P> = ({f, st, cam}) => {
  const night = st.night > 0.5;
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    {night && <Moon p={[HX - 30, 24, -55]} cam={cam} />}
    <Ground at={[HX, 0, 0]} base="#b8a06a" />
    <GrassPatch p={[HX + 3, 0, 1]} w={9} d={6} base="#9aa04a" /><GrassPatch p={[HX - 3, 0, 4]} w={10} d={6} base="#9aa04a" /><GrassPatch p={[HX, 0, 9]} w={22} d={6} base="#8f9644" />
    <Hill p={[HX, 0, -45]} w={120} h={10} d={40} c="#a8955c" /><Hill p={[HX - 40, 0, -20]} w={50} h={8} d={40} c="#9e8a58" />
    <StoneHouse p={[HX - 1.2, 0, -4.2]} ry={0.05} />
    <StoneFence a={[HX + 2.6, 0, -2.6]} b={[HX + 8.5, 0, -2.0]} /><StoneFence a={[HX - 4.5, 0, -1.6]} b={[HX - 8.5, 0, 0.6]} />
    <Terebinth p={[HX + 5.5, 0, -5]} s={1.1} /><Terebinth p={[HX - 6.5, 0, -6]} s={0.9} /><Terebinth p={[HX - 4.8, 0, 7.5]} s={1.0} />
    {[[HX - 3.5, 1.6], [HX + 6.2, 3.4], [HX + 1.5, 6.8]].map(([x, z], i) => <Rock key={i} p={[x, 0, z]} s={0.8 + i * 0.2} />)}
    {!night && <CheeseTable p={TABLE} cheeses={st.cheeses} loaves={st.loaves} sack={st.sack} />}
    {st.animals.map((a, i) => <Animal key={i} k={a.k} p={a.p} face={a.face} s={a.s} cam={cam} f={f} walk={a.walk} />)}
    {st.beam > 0.01 && <><Beam p={[HX - 0.6, 0, 4.0]} k={st.beam} cam={cam} /><Glow p={[HX - 0.6, 0.8, 4.05]} s={2.4} col="255,230,160" op={0.6 * st.beam} cam={cam} /></>}
  </group>);
};

const Tentroom: React.FC<P> = ({st, cam}) => (<group>
  <Sky k="day" at={[cam.x, 0, cam.z]} />
  <Ground at={[SX, 0, 0]} />
  <Hill p={[SX, 0, -40]} w={120} h={9} d={40} c="#b39660" />
  <Pavilion p={[SX, 0, 0]} />
  {st.pile && <group position={PILE}>
    <mesh position={[0, 0.12, 0]} scale={[0.55, 0.24, 0.4]} castShadow><sphereGeometry args={[0.5, 16, 10]} /><meshToonMaterial color="#9a9ea6" /></mesh>
    <mesh position={[0.28, 0.13, 0.12]} rotation={[0.3, 0, 0.6]} scale={[0.36, 0.36, 0.36]} castShadow><sphereGeometry args={[0.5, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshToonMaterial color="#8f939c" side={THREE.DoubleSide} /></mesh>
    <mesh position={[-0.25, 0.04, 0.15]} rotation={[0, 0.6, Math.PI / 2]} scale={[0.04, 0.8, 0.04]}><cylinderGeometry args={[0.5, 0.5, 1, 8]} /><meshToonMaterial color="#c8ccd4" /></mesh>
  </group>}
</group>);

export const SetBefore: React.FC<P> = (p) => (p.st.loc === 'home' ? <Home {...p} /> : p.st.loc === 'tent' ? <Tentroom {...p} /> : <Valley {...p} />);
export const SetAfter: React.FC<P> = () => null;
