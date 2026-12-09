// ENGINE kit "plagues": Exodus 7-12 for the flat-character / 3D-toon look.
//   Frogs, swarms (lice / flies / locusts), hail with fire, a sick cow lying down, blood on the doorposts, the Passover light, an Egyptian street.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {Card, Glow} from '../elah/elah';
import {Flames, bullTex} from '../carmel/carmel';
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
void Flames;

/** cartoon frog (front-ish view), feet at y = 236 of 256 */
export const frogTex = () => once('frog', () => { const [c, g] = cv(256, 256); g.translate(128, 236);
  g.beginPath(); ell(g, 0, -50, 78, 50); fillInk(g, '#5aa040');
  for (const s of [-1, 1]) { g.beginPath(); ell(g, s * 70, -14, 30, 16, s * 0.4); fillInk(g, '#4a8a34', 6);
    g.beginPath(); ell(g, s * 34, -112, 28, 28); fillInk(g, '#5aa040', 6); g.beginPath(); ell(g, s * 34, -114, 15, 15); fillInk(g, '#fbf6ec', 4);
    g.beginPath(); g.arc(s * 36, -112, 7, 0, 7); g.fillStyle = INK; g.fill(); }
  g.beginPath(); g.arc(0, -52, 40, 0.25, Math.PI - 0.25); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(220,250,180,.5)'; g.beginPath(); ell(g, 0, -34, 44, 16); g.fill();
  return tex(c); });
/** a frog that hops in place (seeded phase); s = size in metres */
export const Frog: React.FC<{p: V3; f: number; cam: THREE.Vector3; seed?: number; s?: number}> = ({p, f, cam, seed = 0, s = 0.32}) => {
  const ph = ((f + seed * 17) % 46) / 46, hop = ph < 0.3 ? Math.sin(ph / 0.3 * Math.PI) * 0.35 : 0, dx = ph < 0.3 ? 0 : 0;
  return <Card p={[p[0] + dx, p[1] + s * (0.5 - 20 / 256) + hop, p[2]]} w={s} h={s} t={frogTex()} cam={cam} />;
};
/** a buzzing swarm of dark specks around c (radius r); k = density 0..1; col: flies dark, locusts brown, lice tiny grey */
export const Swarm: React.FC<{c: V3; r: number; f: number; k?: number; n?: number; kind?: 'flies' | 'locusts' | 'lice'}> = ({c, r, f, k = 1, n = 60, kind = 'flies'}) => {
  if (k <= 0.01) return null;
  const m = col(kind === 'locusts' ? '#7a5a22' : kind === 'lice' ? '#4a4040' : '#1e1a1a'), sz = kind === 'locusts' ? 0.07 : kind === 'lice' ? 0.022 : 0.035;
  return (<group>{Array.from({length: Math.round(n * k)}, (_, i) => { const a = i * 2.399 + f * (0.05 + (i % 7) * 0.012), b = i * 1.7 + f * 0.031 * (1 + (i % 3)), rr = r * (0.3 + ((i * 53) % 70) / 100);
    return <mesh key={i} geometry={G.sph} material={m} position={[c[0] + Math.cos(a) * rr, c[1] + Math.sin(b) * r * 0.45, c[2] + Math.sin(a) * rr * 0.6]} scale={[sz * (kind === 'locusts' ? 2.2 : 1), sz, sz]} />; })}</group>);
};
/** hail stones falling from y = top in an area w x d around c (looping), with a few fire flickers on the ground */
export const Hail: React.FC<{c: V3; w: number; d: number; f: number; k?: number; cam: THREE.Vector3}> = ({c, w, d, f, k = 1, cam}) => {
  if (k <= 0.01) return null;
  const m = col('#e8f0f8');
  return (<group>
    {Array.from({length: Math.round(90 * k)}, (_, i) => { const x = c[0] + (((i * 37) % 100) / 100 - 0.5) * w, z = c[2] + (((i * 61) % 100) / 100 - 0.5) * d, ph = ((f * 0.06 + i * 0.137) % 1);
      return <mesh key={i} geometry={G.sph} material={m} position={[x - ph * 0.6, 7 * (1 - ph), z]} scale={[0.1, 0.12, 0.1]} />; })}
    {[[-2.6, -2.8], [2.8, -3.2], [-0.6, -4.6], [4.2, -1.6]].map(([x, z], i) => <Flames key={i} p={[c[0] + x, 0, c[2] + z]} k={k * (0.6 + 0.4 * Math.abs(Math.sin(f * 0.07 + i)))} f={f + i * 5} cam={cam} s={0.5} />)}
  </group>);
};
/** stones of hail lying on the ground */
export const HailGround: React.FC<{c: V3; w: number; d: number; k?: number}> = ({c, w, d, k = 1}) => (<group>
  {Array.from({length: Math.round(70 * k)}, (_, i) => <mesh key={i} geometry={G.sph} material={col('#eef4fa')} position={[c[0] + (((i * 43) % 100) / 100 - 0.5) * w, 0.03, c[2] + (((i * 71) % 100) / 100 - 0.5) * d]} scale={[0.07, 0.05, 0.07]} />)}
</group>);
/** a green field patch that the locusts strip bare (k 0 = green, 1 = bare stubble) */
export const Crops: React.FC<{c: V3; w: number; d: number; k: number}> = ({c, w, d, k}) => {
  const n = 28, green = col('#6a9a3a'), dry = col('#a88a4a');
  return (<group>{Array.from({length: n}, (_, i) => { const x = c[0] + ((i % 7) / 6 - 0.5) * w, z = c[2] + (Math.floor(i / 7) / 3 - 0.5) * d, gone = ((i * 37) % 100) / 100 < k;
    return <mesh key={i} geometry={G.cyl} material={gone ? dry : green} position={[x, gone ? 0.06 : 0.35, z]} scale={[0.14, gone ? 0.12 : 0.7, 0.14]} />; })}</group>);
};
/** blood marks on a MudHouse doorway; p = bottom centre of the door (house p + [0.45, 0, 1.32] for the default size); k 0..1 painted */
export const DoorBlood: React.FC<{p: V3; k: number}> = ({p, k}) => {
  if (k <= 0.01) return null;
  const m = col('#a8201a'), h = 1.4 * Math.min(1, k * 1.5);
  return (<group position={p}>
    {[-0.39, 0.39].map((x) => <mesh key={x} geometry={G.box} material={m} position={[x, 1.4 - h / 2, 0.02]} scale={[0.08, h, 0.03]} />)}
    {k > 0.66 && <mesh geometry={G.box} material={m} position={[0, 1.44, 0.02]} scale={[0.86 * Math.min(1, (k - 0.66) * 3), 0.08, 0.03]} />}
  </group>);
};
/** a sick cow lying down (bull card sunk so the legs are folded under), slight sway */
export const SickCow: React.FC<{p: V3; cam: THREE.Vector3; face?: 1 | -1; s?: number}> = ({p, cam, face = 1, s = 1}) => {
  const w = 1.5 * s, h = w * 0.75;
  return <Card p={[p[0], p[1] + h * (0.5 - 24 / 384) - h * 0.3, p[2]]} w={w} h={h} t={bullTex()} cam={cam} flipX={face < 0} rz={0.06 * face} />;
};
/** the Passover light: a soft glow that sweeps along x from x0 to x1 (k 0..1) at height y over depth z */
export const PassLight: React.FC<{x0: number; x1: number; y: number; z: number; k: number; cam: THREE.Vector3}> = ({x0, x1, y, z, k, cam}) => {
  if (k <= 0.01 || k >= 0.99) return null;
  const x = x0 + (x1 - x0) * k, op = Math.sin(k * Math.PI);
  return (<group>
    <Glow p={[x, y, z]} s={5} col="235,240,255" op={0.75 * op} cam={cam} />
    <Glow p={[x - 1.5, y + 0.3, z]} s={3} col="235,240,255" op={0.4 * op} cam={cam} />
  </group>);
};
