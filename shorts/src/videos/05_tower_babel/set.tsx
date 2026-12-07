// "The Tower of Babel" set: the building site on the plain of Shinar (tower, brick yard, kiln, tar, mud-brick town)
// and the travellers' camp by the river.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Sky, Ground, GrassPatch, Hill, Rock, Bush, Tent, Glow} from '../../engine/kits/elah/elah';
import {Cloud} from '../../engine/kits/carmel/carmel';
import {Tower, MudHouse, BrickStack, MudPit, Kiln, TarPot, Palm, River, Bubble, LightDown} from '../../engine/kits/babel/babel';
import {AX, TP, STACK, PIT, KILN, TAR, FIRE, TOPY, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '05_tower_babel/voice.wav', bed: '05_tower_babel/sfx.wav'};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Bubbles: React.FC<{st: Stage; cam: THREE.Vector3}> = ({st, cam}) => <>{st.bubbles.map((b, i) => <Bubble key={i} p={b.p} k={b.k} life={b.life} s={b.s} cam={cam} />)}</>;

const Site: React.FC<P> = ({f, st, cam}) => {
  const topY = Math.max(2, st.levels * 2.4);
  return (<group>
    <Sky k={st.sky} at={[cam.x, 0, cam.z]} />
    <Ground at={[0, 0, 0]} size={120} base={st.sky === 'evening' ? '#c8946a' : '#d2b07a'} />
    <Hill p={[0, 0, -80]} w={200} h={6} d={30} c="#c0a070" /><Hill p={[-70, 0, -20]} w={40} h={5} d={80} c="#b89a68" /><Hill p={[70, 0, -20]} w={40} h={5} d={80} c="#b89a68" />
    <Tower p={TP} levels={st.levels} />
    <MudPit p={PIT} />
    <BrickStack p={STACK} n={st.bricks} ry={0.3} />
    <BrickStack p={[STACK[0] - 1.6, 0, STACK[2] - 1.2]} n={st.levels > 0.5 ? 32 : 0} ry={-0.2} />
    <Kiln p={KILN} cam={cam} f={f} />
    <TarPot p={TAR} />
    {[[-12, -6, 0.2], [-13, 1, -0.2], [12, -7, -0.3], [13, 0.5, 0.25], [-9, 7, 0.1], [10, 8, -0.15]].map(([x, z, r], i) => <MudHouse key={i} p={[x, 0, z]} ry={r} />)}
    {[[-16, -12, 1.1], [16, -13, 1.0], [-7, 11, 0.9], [8, 12, 1.0]].map(([x, z, s], i) => <Palm key={i} p={[x, 0, z]} s={s} cam={cam} />)}
    {[[-6.5, 3.5, 0.8], [6.8, 2.8, 0.9]].map(([x, z, s], i) => <Rock key={i} p={[x, 0, z]} s={s} />)}
    {/* clouds round the top: "a tower whose top is in the heavens" */}
    <Cloud p={[TP[0] - 6, topY + 4, TP[2] - 4]} s={7} cam={cam} op={0.9} /><Cloud p={[TP[0] + 7, topY + 6, TP[2] - 6]} s={8} cam={cam} op={0.9} />
    <LightDown p={[TP[0], TOPY, TP[2]]} top={TOPY + 30} k={st.light} cam={cam} />
    {st.glowTop > 0 && <Glow p={[TP[0], TOPY + 3, TP[2]]} s={6 * st.glowTop} col="255,240,200" op={0.5} cam={cam} />}
    <Bubbles st={st} cam={cam} />
  </group>);
};

const Camp: React.FC<P> = ({f, st, cam}) => (<group>
  <Sky k="day" at={[cam.x, 0, cam.z]} />
  <Ground at={[AX, 0, 0]} size={120} base="#cdb27a" />
  <GrassPatch p={[AX - 4, 0, 3]} w={6} d={3} base="#a8a058" /><GrassPatch p={[AX + 5, 0, -2]} w={5} d={3} base="#a8a058" />
  <River x0={AX - 60} x1={AX + 60} z={-9} w={5} />
  <Hill p={[AX, 0, -60]} w={200} h={5} d={30} c="#c0a070" />
  {[[AX - 5, -4.5, 1.1], [AX + 4.5, -5.5, 1.0], [AX - 8, -6.5, 0.9], [AX + 8, -4, 1.2], [AX + 1, -7, 0.95]].map(([x, z, s], i) => <Palm key={i} p={[x, 0, z]} s={s} cam={cam} />)}
  <Tent p={[AX - 3.6, 0, -2.6]} s={1.1} ry={0.5} /><Tent p={[AX + 3.4, 0, -2.4]} s={1.0} ry={-0.4} a="#6a4a2a" b="#9a7a50" />
  <group position={FIRE}>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} rotation={[0, i * 1.2, 0]} position={[Math.cos(i * 1.2) * 0.35, 0.08, Math.sin(i * 1.2) * 0.35]}><boxGeometry args={[0.28, 0.16, 0.22]} /><meshStandardMaterial color="#8a8070" /></mesh>)}</group>
  <Glow p={[FIRE[0], 0.4, FIRE[2]]} s={1.2 + 0.1 * Math.sin(f * 0.8)} col="255,160,70" op={0.9} cam={cam} />
  {[[AX - 6, 2.5, 0.9], [AX + 6.5, 1.5, 1.0]].map(([x, z, s], i) => <Bush key={i} p={[x, 0, z]} s={s} />)}
  <Bubbles st={st} cam={cam} />
</group>);

export const SetBefore: React.FC<P> = (p) => (p.st.loc === 'camp' ? <Camp {...p} /> : <Site {...p} />);
export const SetAfter: React.FC<P> = () => null;
