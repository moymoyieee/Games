// ENGINE kit "elah": 1 Samuel 17 for the flat-character / 3D-toon look.
//   Valley of Elah: two ridges with camps (tents), terebinth trees, rocks, the brook with smooth stones, a tally post.
//   Bethlehem: stone house, stone pasture wall, sheep. Saul's tent: open pavilion, rug, seat, weapon rack.
//   Story pieces: cheese table (10 cheeses, loaves, grain sack), flying stone, dust cloud, bonk stars, light beam, animals.
// All sizes in metres for the short-legged cast (adult head top ~1.35 m). Everything people stand on is at y = 0.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import * as P from './paint';
export type V3 = [number, number, number];

const MC = new Map<string, THREE.Material>();
const mat = (k: string, f: () => THREE.Material) => { let m = MC.get(k); if (!m) { m = f(); MC.set(k, m); } return m; };
const toon = (k: string, o: THREE.MeshToonMaterialParameters) => mat(k, () => lookToon({side: THREE.DoubleSide, ...o}));
const basic = (k: string, o: THREE.MeshBasicMaterialParameters) => mat(k, () => new THREE.MeshBasicMaterial({side: THREE.DoubleSide, ...o}));
const texRep = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
const tm = (k: string, t: () => THREE.Texture, x: number, y: number, color = '#ffffff') => toon(`${k}:${x}:${y}:${color}`, {map: texRep(t(), x, y), color});
const col = (c: string) => toon('c' + c, {color: c});
const G = {box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 18), plane: new THREE.PlaneGeometry(1, 1), sph: new THREE.SphereGeometry(0.5, 20, 14),
  circ: new THREE.CircleGeometry(0.5, 32), cone4: new THREE.CylinderGeometry(0, 0.5, 1, 4, 1), hemi: new THREE.SphereGeometry(0.5, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2)};
const Box: React.FC<{p: V3; s: V3; m: THREE.Material; r?: V3}> = ({p, s, m, r}) => <mesh geometry={G.box} material={m} position={p} scale={s} rotation={r ?? [0, 0, 0]} castShadow receiveShadow />;
const Cyl: React.FC<{p: V3; r: number; h: number; m: THREE.Material; rot?: V3}> = ({p, r, h, m, rot}) => <mesh geometry={G.cyl} material={m} position={p} scale={[r * 2, h, r * 2]} rotation={rot ?? [0, 0, 0]} castShadow receiveShadow />;
const yawTo = (p: V3, cam: THREE.Vector3) => Math.atan2(cam.x - p[0], cam.z - p[2]);
/** camera-facing card (flipX mirrors it) */
export const Card: React.FC<{p: V3; w: number; h: number; t: THREE.Texture; cam: THREE.Vector3; k?: number; op?: number; flipX?: boolean; add?: boolean; ay?: number; rz?: number}> =
  ({p, w, h, t, cam, k = 1, op = 1, flipX, add, ay = 0.5, rz = 0}) => {
  if (k <= 0.001 || op <= 0.01) return null;
  const o = Math.round(op * 20) / 20;
  const m = basic('card' + t.uuid + o + (add ? 'a' : ''), {map: t, alphaTest: o < 1 || add ? 0 : 0.5, transparent: o < 1 || !!add, opacity: o, depthWrite: !add && o >= 1, toneMapped: false,
    blending: add ? THREE.AdditiveBlending : THREE.NormalBlending});
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><mesh geometry={G.plane} material={m} position={[0, h * k * (ay - 0.5) * -1 + 0, 0]} scale={[w * k * (flipX ? -1 : 1), h * k, 1]} rotation={[0, 0, rz]} /></group>;
};

// ---------------- sky / ground ----------------
export const Sky: React.FC<{k: P.SkyK; at: V3}> = ({k, at}) => {
  const t = P.skyTex(k);
  return <mesh position={at} scale={[160, 160, 160]} material={basic('sky' + k, {map: t, side: THREE.BackSide, toneMapped: false, fog: false})}><sphereGeometry args={[1, 32, 16]} /></mesh>;
};
export const Ground: React.FC<{at: V3; size?: number; base?: string}> = ({at, size = 220, base = '#c9a774'}) =>
  <mesh geometry={G.plane} material={tm('dg' + base, () => P.dryGround(base), size / 5, size / 5)} rotation={[-Math.PI / 2, 0, 0]} position={[at[0], 0, at[2]]} scale={[size, size, 1]} receiveShadow />;
export const GrassPatch: React.FC<{p: V3; w: number; d: number; base?: string}> = ({p, w, d, base = '#a89a52'}) =>
  <mesh geometry={G.plane} material={tm('dgr' + base, () => P.dryGrass(base), w / 3, d / 3)} rotation={[-Math.PI / 2, 0, 0]} position={[p[0], 0.004, p[2]]} scale={[w, d, 1]} receiveShadow />;
/** a long smooth ridge (flattened half-sphere) far in the background */
export const Hill: React.FC<{p: V3; w: number; h: number; d: number; c?: string}> = ({p, w, h, d, c = '#b89a64'}) =>
  <mesh geometry={G.hemi} material={col(c)} position={p} scale={[w, h * 2, d]} receiveShadow />;
export const Rock: React.FC<{p: V3; s?: number; c?: string}> = ({p, s = 1, c = '#a8a090'}) =>
  <mesh geometry={G.sph} material={col(c)} position={[p[0], 0.18 * s, p[2]]} scale={[0.9 * s, 0.5 * s, 0.7 * s]} castShadow receiveShadow />;
export const Bush: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => (<group position={p}>
  {[[-0.2, 0.25, 0, 0.5], [0.2, 0.28, 0.05, 0.55], [0, 0.4, -0.05, 0.5]].map(([x, y, z, r], i) => <mesh key={i} geometry={G.sph} material={col(i % 2 ? '#7a8a42' : '#6b7a3a')} position={[x * s, y * s, z * s]} scale={[r * s, r * 0.8 * s, r * s]} castShadow />)}
</group>);
/** terebinth ("elah") tree: short crooked trunk, wide clumpy canopy */
export const Terebinth: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <Cyl p={[0, 0.9, 0]} r={0.16} h={1.8} m={col('#6b4a2a')} rot={[0, 0, 0.08]} />
  <Cyl p={[0.35, 1.8, 0]} r={0.09} h={0.9} m={col('#6b4a2a')} rot={[0, 0, -0.7]} />
  {[[0, 2.5, 0, 1.6], [0.9, 2.3, 0.2, 1.2], [-0.9, 2.35, -0.1, 1.25], [0.2, 2.9, -0.3, 1.2], [-0.3, 2.6, 0.6, 1.1]].map(([x, y, z, r], i) =>
    <mesh key={i} geometry={G.sph} material={col(['#6b7a3a', '#7a8a42', '#5e6c34'][i % 3])} position={[x, y, z]} scale={[r, r * 0.7, r]} castShadow />)}
</group>);
/** army tent: four-sided pyramid, striped goat-hair cloth, dark door flap */
export const Tent: React.FC<{p: V3; s?: number; ry?: number; a?: string; b?: string}> = ({p, s = 1, ry = 0.4, a = '#5a3a2a', b = '#8a6a48'}) => (<group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}>
  <mesh geometry={G.cone4} material={tm('tent' + a + b, () => P.tentCloth(a, b), 2, 1)} position={[0, 1.1, 0]} scale={[3, 2.2, 3]} rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow />
  <mesh geometry={G.plane} material={col('#2a1a14')} position={[0, 0.45, 1.07]} scale={[0.7, 0.9, 1]} rotation={[-0.45, 0, 0]} />
  <Cyl p={[0, 2.35, 0]} r={0.04} h={0.4} m={col('#5a3a24')} />
</group>);
/** a camp: tents scattered on a ridge (y = ridge height) */
export const Camp: React.FC<{c: V3; n: number; spread: number; seed: number; a?: string; b?: string}> = ({c, n, spread, seed, a, b}) => {
  let r = seed; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
  return <group>{Array.from({length: n}, (_, i) => { const x = c[0] + (rnd() - 0.5) * spread, z = c[2] + (rnd() - 0.5) * spread * 0.25; return <Tent key={i} p={[x, c[1], z]} s={0.8 + rnd() * 0.5} ry={rnd() * 3} a={a} b={b} />; })}</group>;
};
/** the brook: water strip along x with banks and smooth stones */
export const Brook: React.FC<{x0: number; x1: number; z: number; w?: number}> = ({x0, x1, z, w = 1.2}) => (<group>
  <mesh geometry={G.plane} material={tm('water', P.water, (x1 - x0) / 2, w / 2)} rotation={[-Math.PI / 2, 0, 0]} position={[(x0 + x1) / 2, 0.012, z]} scale={[x1 - x0, w, 1]} />
  {[-1, 1].map((sgn) => <mesh key={sgn} geometry={G.plane} material={col('#9a8a6a')} rotation={[-Math.PI / 2, 0, 0]} position={[(x0 + x1) / 2, 0.008, z + sgn * (w / 2 + 0.2)]} scale={[x1 - x0, 0.45, 1]} />)}
  {Array.from({length: 22}, (_, i) => { const x = x0 + 0.5 + (i * 0.618 % 1) * (x1 - x0 - 1), dz = ((i * 0.37) % 1 - 0.5) * (w + 0.5);
    return <mesh key={i} geometry={G.sph} material={col(i % 3 ? '#a8a294' : '#bcb6a6')} position={[x, 0.03, z + dz]} scale={[0.22, 0.09, 0.17]} />; })}
</group>);
/** five smooth stones on the bank (n left: they disappear as David picks them up) */
export const FiveStones: React.FC<{p: V3; n: number}> = ({p, n}) => (<group position={p}>
  {[[-0.16, 0.02], [-0.07, -0.06], [0.03, 0.03], [0.12, -0.05], [0.19, 0.04]].slice(0, n).map(([x, z], i) =>
    <mesh key={i} geometry={G.sph} material={col('#c8c2b0')} position={[x * 1.4, 0.05, z * 1.4]} scale={[0.13, 0.09, 0.1]} castShadow />)}
</group>);
/** wooden post with tally marks (n of 40) */
export const TallyPost: React.FC<{p: V3; n: number; ry?: number}> = ({p, n, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <Box p={[0, 0.9, 0]} s={[0.26, 1.8, 0.14]} m={col('#7a4a28')} />
  <mesh geometry={G.plane} material={toon('tally' + n, {map: P.tallyTex(n)})} position={[0, 0.95, 0.072]} scale={[0.24, 0.48 * 2, 1]} />
</group>);
/** a stack of shields + spears leaning on a rack (camp dressing) */
export const SpearRack: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <Box p={[0, 0.7, 0]} s={[1.4, 0.06, 0.06]} m={col('#6b4a2a')} />
  {[-0.6, 0.6].map((x) => <Box key={x} p={[x, 0.35, 0]} s={[0.06, 0.7, 0.06]} m={col('#6b4a2a')} />)}
  {[-0.45, -0.15, 0.15, 0.45].map((x, i) => <group key={x}><Cyl p={[x, 0.95, -0.05]} r={0.02} h={1.9} m={col('#8a5a32')} rot={[0.12, 0, 0.05 * (i - 1.5)]} />
    <mesh geometry={G.cone4} material={col('#b8bcc6')} position={[x + 0.05 * (i - 1.5) * -0.9, 1.95, -0.17]} scale={[0.07, 0.16, 0.07]} /></group>)}
  {[-0.35, 0.3].map((x) => <mesh key={x} geometry={G.cyl} material={col('#c8913e')} position={[x, 0.3, 0.12]} rotation={[Math.PI / 2 - 0.25, 0, 0]} scale={[0.5, 0.04, 0.5]} castShadow />)}
</group>);

// ---------------- Bethlehem ----------------
export const StoneHouse: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => {
  const wall = tm('sw', P.stoneWall, 3, 1.4);
  return (<group position={p} rotation={[0, ry, 0]}>
    <Box p={[0, 1.1, 0]} s={[4, 2.2, 3]} m={wall} />
    <Box p={[0, 2.28, 0]} s={[4.3, 0.16, 3.3]} m={col('#8a6a48')} />
    <Box p={[0.6, 0.75, 1.51]} s={[0.8, 1.5, 0.02]} m={col('#4a2a1e')} />
    <Box p={[-1.0, 1.35, 1.51]} s={[0.5, 0.5, 0.02]} m={col('#2a1a14')} />
    {[-1.6, -0.6, 0.4, 1.4].map((x) => <Cyl key={x} p={[x, 2.33, 1.62]} r={0.06} h={0.08} m={col('#6b4a2a')} rot={[Math.PI / 2, 0, 0]} />)}
  </group>);
};
export const StoneFence: React.FC<{a: V3; b: V3}> = ({a, b}) => {
  const dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz);
  return <Box p={[(a[0] + b[0]) / 2, 0.32, (a[2] + b[2]) / 2]} s={[L, 0.64, 0.4]} r={[0, -Math.atan2(dz, dx), 0]} m={tm('swf' + Math.round(L), P.stoneWall, L / 1.5, 0.45)} />;
};
/** Jesse's table: 10 cheese wheels stacked, bread loaves, a grain sack (the hero props of the errand) */
export const CheeseTable: React.FC<{p: V3; cheeses: number; loaves?: number; sack?: boolean}> = ({p, cheeses, loaves = 10, sack = true}) => {
  const ch = col('#f2c94a'), top = col('#f8dc78');
  return (<group position={p}>
    <Box p={[0, 0.42, 0]} s={[1.3, 0.06, 0.6]} m={col('#8a5a32')} />
    {[[-0.58, -0.24], [0.58, -0.24], [-0.58, 0.24], [0.58, 0.24]].map(([x, z]) => <Box key={x + ',' + z} p={[x, 0.2, z]} s={[0.06, 0.4, 0.06]} m={col('#6b4a2a')} />)}
    {Array.from({length: cheeses}, (_, i) => { const col5 = i % 5, row = Math.floor(i / 5); return <group key={i} position={[-0.42 + col5 * 0.13 + row * 0.065, 0.48 + row * 0.085, 0.1]}>
      <mesh geometry={G.cyl} material={ch} scale={[0.12, 0.08, 0.12]} castShadow /><mesh geometry={G.circ} material={top} position={[0, 0.041, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.12, 0.12, 1]} /></group>; })}
    {Array.from({length: Math.min(loaves, 10)}, (_, i) => <mesh key={i} geometry={G.sph} material={col('#c8823a')} position={[-0.45 + (i % 5) * 0.2, 0.49 + Math.floor(i / 5) * 0.05, -0.16 + Math.floor(i / 5) * 0.06]} scale={[0.17, 0.08, 0.1]} castShadow />)}
    {sack && <group position={[0.85, 0, 0.1]}><mesh geometry={G.sph} material={col('#d8c8a0')} position={[0, 0.22, 0]} scale={[0.36, 0.46, 0.32]} castShadow /><Cyl p={[0, 0.47, 0]} r={0.06} h={0.08} m={col('#8a6a48')} /></group>}
  </group>);
};

// ---------------- Saul's tent (open-front pavilion, front toward +z) ----------------
export const Pavilion: React.FC<{p: V3}> = ({p}) => {
  const cloth = tm('pav', () => P.tentCloth('#a8332a', '#f2e3c0'), 3, 1), inner = tm('pavi', () => P.tentCloth('#8a2a22', '#e0cfa8'), 3, 1);
  return (<group position={p}>
    <mesh geometry={G.plane} material={inner} position={[0, 1.4, -2.2]} scale={[6, 2.8, 1]} />
    {[-3, 3].map((x) => <mesh key={x} geometry={G.plane} material={inner} position={[x, 1.4, -0.7]} rotation={[0, Math.PI / 2, 0]} scale={[3, 2.8, 1]} />)}
    <mesh geometry={G.plane} material={cloth} position={[0, 3.05, -0.7]} rotation={[-Math.PI / 2 + 0.25, 0, 0]} scale={[6.2, 3.3, 1]} />
    {[[-2.9, 0.75], [2.9, 0.75]].map(([x, z]) => <Cyl key={x} p={[x, 1.45, z]} r={0.06} h={2.9} m={col('#6b4a2a')} />)}
    <mesh geometry={G.plane} material={toon('rug', {map: P.rug()})} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -0.6]} scale={[3.6, 2.2, 1]} receiveShadow />
    {/* seat for the king */}
    <Box p={[-0.9, 0.24, -1.5]} s={[0.7, 0.48, 0.5]} m={col('#7a4a28')} />
    <Box p={[-0.9, 0.75, -1.73]} s={[0.7, 0.6, 0.06]} m={col('#7a4a28')} />
    <Box p={[-0.9, 0.5, -1.5]} s={[0.66, 0.05, 0.46]} m={col('#2f5f73')} />
    {/* armour stand */}
    <Cyl p={[1.9, 0.6, -1.6]} r={0.04} h={1.2} m={col('#6b4a2a')} />
    <mesh geometry={G.cyl} material={col('#9a9ea6')} position={[1.9, 0.95, -1.6]} scale={[0.5, 0.55, 0.32]} castShadow />
    <mesh geometry={G.hemi} material={col('#9a9ea6')} position={[1.9, 1.28, -1.6]} scale={[0.28, 0.3, 0.28]} castShadow />
  </group>);
};

// ---------------- story effects ----------------
export const Animal: React.FC<{k: P.AnimalK; p: V3; cam: THREE.Vector3; s?: number; face?: 1 | -1; f?: number; walk?: boolean}> = ({k, p, cam, s = 1, face = 1, f = 0, walk}) => {
  const fr = walk ? Math.floor(f / 6) % 2 : 0, bob = walk ? 0.015 * Math.abs(Math.sin(f * 0.52)) : 0.006 * Math.sin(f * 0.11 + p[0]);
  const w = (k === 'sheep' ? 0.9 : k === 'bear' ? 1.35 : 1.3) * s, h = w * 0.75;
  // card anchored at the feet: texture feet line is at 360/384 of the height
  return <Card p={[p[0], p[1] + h * (0.5 - 24 / 384) + bob, p[2]]} w={w} h={h} t={P.animalTex(k, fr)} cam={cam} flipX={face < 0} />;
};
export const Dust: React.FC<{p: V3; k: number; cam: THREE.Vector3; s?: number}> = ({p, k, cam, s = 1}) => {
  if (k <= 0 || k >= 1) return null;
  const grow = 0.5 + k * 0.9, op = k < 0.2 ? k / 0.2 : 1 - (k - 0.2) / 0.8;
  return <Card p={[p[0], p[1] + 0.45 * s * grow, p[2]]} w={2.6 * s * grow} h={1.3 * s * grow} t={P.dustTex()} cam={cam} op={op} />;
};
export const Bonk: React.FC<{p: V3; k: number; cam: THREE.Vector3}> = ({p, k, cam}) => {
  if (k <= 0 || k >= 1) return null;
  const sc = 0.4 + 0.9 * Math.sin(Math.PI * Math.min(1, k * 1.6));
  return <Card p={p} w={0.9 * sc} h={0.9 * sc} t={P.bonkTex()} cam={cam} op={k < 0.75 ? 1 : 1 - (k - 0.75) / 0.25} rz={k * 1.2} />;
};
export const Beam: React.FC<{p: V3; k: number; cam: THREE.Vector3}> = ({p, k, cam}) =>
  <Card p={[p[0], p[1] + 2.3, p[2]]} w={2.2} h={4.6} t={P.beam()} cam={cam} op={k} add />;
export const Glow: React.FC<{p: V3; s: number; col?: string; op?: number; cam: THREE.Vector3}> = ({p, s, col: c = '255,190,110', op = 1, cam}) =>
  <Card p={p} w={s} h={s} t={P.glow(c)} cam={cam} op={op} add />;
export const FlyingStone: React.FC<{p: V3}> = ({p}) => <mesh geometry={G.sph} material={col('#b0aa9c')} position={p} scale={[0.07, 0.055, 0.06]} />;
export const Moon: React.FC<{p: V3; cam: THREE.Vector3}> = ({p, cam}) => (<group>
  <Glow p={p} s={6} col="255,244,214" op={0.5} cam={cam} />
  <group position={p} rotation={[0, yawTo(p, cam), 0]}><mesh geometry={G.circ} material={basic('moon', {color: '#fff4d6', toneMapped: false})} scale={[2.2, 2.2, 1]} /></group>
</group>);
