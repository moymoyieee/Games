// ENGINE kit "manna": Exodus 16 for the flat-character / 3D-toon look.
//   Manna lying on the ground like frost, manna falling at dawn, a hoarded jar full of worms (with stink lines), an empty cooking pot.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {Card, Glow} from '../elah/elah';

export type V3 = [number, number, number];

// ---------------- materials / geometry ----------------
const MC = new Map<string, THREE.Material>();
const mat = (k: string, f: () => THREE.Material) => { let m = MC.get(k); if (!m) { m = f(); MC.set(k, m); } return m; };
const toon = (k: string, o: THREE.MeshToonMaterialParameters) => mat(k, () => lookToon({side: THREE.DoubleSide, ...o}));
const basic = (k: string, o: THREE.MeshBasicMaterialParameters) => mat(k, () => new THREE.MeshBasicMaterial({side: THREE.DoubleSide, ...o}));
const col = (c: string) => toon('c' + c, {color: c});
const G = {box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 18), plane: new THREE.PlaneGeometry(1, 1), sph: new THREE.SphereGeometry(0.5, 20, 14),
  circ: new THREE.CircleGeometry(0.5, 40), ring: new THREE.RingGeometry(0.36, 0.5, 48), jar: new THREE.SphereGeometry(0.5, 16, 12)};
const yawTo = (p: V3, cam: THREE.Vector3) => Math.atan2(cam.x - p[0], cam.z - p[2]);
const mixC = (a: string, b: string, k: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, k))).getHexString();

// ---------------- painted textures ----------------
export const INK = '#241726';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; g.lineJoin = 'round'; g.lineCap = 'round'; return [c, g] as const; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const R = (s: number) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const memo = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = memo.get(k); if (!t) { t = f(); memo.set(k, t); } return t; };
type Gx = CanvasRenderingContext2D;
const fillInk = (g: Gx, c: string, lw = 7) => { g.fillStyle = c; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); };
const ell = (g: Gx, x: number, y: number, rx: number, ry: number, r = 0) => g.ellipse(x, y, rx, ry, r, 0, Math.PI * 2);
const Box: React.FC<{p: V3; s: V3; m: THREE.Material; r?: V3}> = ({p, s, m, r = [0, 0, 0]}) => <mesh geometry={G.box} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Cyl: React.FC<{p: V3; r: number; h: number; m: THREE.Material; rot?: V3}> = ({p, r, h, m, rot = [0, 0, 0]}) => <mesh geometry={G.cyl} material={m} position={p} scale={[r * 2, h, r * 2]} rotation={rot} castShadow />;
void Glow; void basic; void mixC; void yawTo; void Box; void Cyl;

/** manna lying on the ground like frost: k 0..1 how much; w x d around c */
export const MannaGround: React.FC<{c: V3; w: number; d: number; k?: number; seed?: number}> = ({c, w, d, k = 1, seed = 3}) => {
  if (k <= 0.01) return null;
  const rnd = R(seed * 97 + 11), m = col('#f6f4ea'), n = Math.round(420 * k);
  const pts = Array.from({length: 420}, () => [rnd() - 0.5, rnd() - 0.5, 0.7 + rnd() * 0.6]);
  return (<group>{pts.slice(0, n).map(([x, z, s], i) => <mesh key={i} geometry={G.sph} material={m} position={[c[0] + x * w, 0.015, c[2] + z * d]} scale={[0.13 * s, 0.045, 0.11 * s]} />)}</group>);
};
/** manna falling softly (looping) over an area w x d around c, from height top */
export const MannaFall: React.FC<{c: V3; w: number; d: number; f: number; k?: number; top?: number}> = ({c, w, d, f, k = 1, top = 6}) => {
  if (k <= 0.01) return null;
  const m = col('#fbfaf2');
  return (<group>{Array.from({length: Math.round(220 * k)}, (_, i) => { const x = c[0] + (((i * 37) % 100) / 100 - 0.5) * w, z = c[2] + (((i * 61) % 100) / 100 - 0.5) * d, ph = ((f * 0.008 + i * 0.137) % 1);
    return <mesh key={i} geometry={G.sph} material={m} position={[x + 0.25 * Math.sin(f * 0.05 + i), top * (1 - ph), z]} scale={[0.12, 0.05, 0.12]} />; })}</group>);
};

const wormTex = (fr: number) => once('worm' + fr, () => { const [c, g] = cv(160, 64); g.beginPath();
  for (let x = 14; x <= 146; x += 4) { const y = 32 + Math.sin(x / 18 + fr * 1.6) * 12; if (x === 14) g.moveTo(x, y); else g.lineTo(x, y); }
  g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.lineWidth = 13; g.strokeStyle = '#e89a9a'; g.stroke();
  g.beginPath(); g.arc(146, 32 + Math.sin(146 / 18 + fr * 1.6) * 12, 3, 0, 7); g.fillStyle = INK; g.fill();
  return tex(c); });
const stinkTex = () => once('stink', () => { const [c, g] = cv(128, 256);
  for (const x0 of [34, 64, 94]) { g.beginPath(); for (let y = 240; y >= 16; y -= 4) { const x = x0 + Math.sin(y / 22 + x0) * 12; if (y === 240) g.moveTo(x, y); else g.lineTo(x, y); }
    g.lineWidth = 12; g.strokeStyle = 'rgba(36,23,38,.8)'; g.stroke(); g.lineWidth = 7; g.strokeStyle = '#8ac040'; g.stroke(); }
  return tex(c); });
/** a clay jar of hoarded manna; worms 0..1 (how many crawl out), stink 0..1 (green stink lines) */
export const WormJar: React.FC<{p: V3; cam: THREE.Vector3; f: number; worms?: number; stink?: number; s?: number}> = ({p, cam, f, worms = 0, stink = 0, s = 1}) => {
  const n = Math.round(7 * worms), fr = Math.floor(f / 5) % 2;
  const spots: [number, number, number][] = [[-0.1, 0.5, 0.12], [0.12, 0.52, 0.1], [0.0, 0.55, 0.14], [-0.2, 0.36, 0.2], [0.22, 0.3, 0.18], [-0.34, 0.02, 0.24], [0.36, 0.02, 0.2]];
  return (<group>
    <group position={p} scale={[s, s, s]}>
      <mesh geometry={G.sph} material={col('#b8643a')} position={[0, 0.24, 0]} scale={[0.4, 0.46, 0.4]} castShadow />
      <mesh geometry={G.cyl} material={col('#a8582e')} position={[0, 0.49, 0]} scale={[0.24, 0.1, 0.24]} />
      <mesh geometry={G.cyl} material={col('#f2efe2')} position={[0, 0.545, 0]} scale={[0.2, 0.02, 0.2]} />
    </group>
    {spots.slice(0, n).map(([x, y, z], i) => <Card key={i} p={[p[0] + x * s, p[1] + y * s, p[2] + z * s]} w={0.2 * s} h={0.08 * s} t={wormTex((fr + i) % 2)} cam={cam} rz={0.4 * Math.sin(f * 0.15 + i * 1.7)} flipX={i % 2 === 1} />)}
    {stink > 0.01 && [-0.12, 0.14].map((x, i) => { const ph = ((f * 0.02 + i * 0.5) % 1);
      return <Card key={'s' + i} p={[p[0] + x * s, p[1] + (0.8 + ph * 0.5) * s, p[2] + 0.05]} w={0.34 * s} h={0.68 * s} t={stinkTex()} cam={cam} op={stink * Math.sin(ph * Math.PI)} />; })}
  </group>);
};
/** an empty cooking pot on three stones */
export const EmptyPot: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  {[0, 2.1, 4.2].map((a) => <mesh key={a} geometry={G.sph} material={col('#9a9488')} position={[Math.cos(a) * 0.3, 0.07, Math.sin(a) * 0.3]} scale={[0.18, 0.14, 0.18]} />)}
  <mesh geometry={G.cyl} material={col('#3a3230')} position={[0, 0.32, 0]} scale={[0.6, 0.36, 0.6]} castShadow />
  <mesh geometry={G.cyl} material={col('#1a1414')} position={[0, 0.505, 0]} scale={[0.5, 0.01, 0.5]} />
</group>);
