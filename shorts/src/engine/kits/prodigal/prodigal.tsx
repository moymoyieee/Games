// ENGINE kit "prodigal": Luke 15 for the flat-character / 3D-toon look (reuses the "elah" sky, ground, cards).
//   Pigs (painted cards) in a muddy pen with a trough of carob pods; a party table under lanterns; a dirt road;
//   a feast table; scattered coins. Sizes in metres for the short-legged cast. Everything people stand on is at y = 0.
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
void basic; void mixC; void yawTo; void R;

/** cartoon pig, side view facing +x, feet at y = 360 of 384; eat = snout down */
export const pigTex = (eat: boolean, fr = 0) => once('pig' + eat + fr, () => { const [c, g] = cv(512, 384); g.translate(256, 360);
  const pink = '#f0a8a8', dark = '#d88a8a';
  const leg = (x: number, d: number) => { g.beginPath(); g.moveTo(x, -70); g.lineTo(x + d, 0); g.lineWidth = 30; g.strokeStyle = INK; g.stroke(); g.lineWidth = 22; g.strokeStyle = dark; g.stroke(); g.fillStyle = '#6b4a3a'; g.fillRect(x + d - 11, -10, 22, 10); };
  const sw = fr ? 8 : -8; leg(-100, sw); leg(-60, -sw); leg(60, sw); leg(100, -sw);
  g.beginPath(); ell(g, 0, -130, 150, 80); fillInk(g, pink);
  g.beginPath(); g.moveTo(-148, -140); g.bezierCurveTo(-180, -170, -170, -110, -195, -130); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();   // curly tail
  const hy = eat ? -70 : -150, hx = eat ? 160 : 150;
  g.beginPath(); ell(g, hx, hy, 62, 54); fillInk(g, pink);
  g.beginPath(); ell(g, hx + 56, hy + 10, 22, 26); fillInk(g, '#f6c0c0', 6);
  g.fillStyle = INK; for (const d of [-8, 8]) { g.beginPath(); ell(g, hx + 60, hy + 10 + d, 4, 6); g.fill(); }
  g.beginPath(); g.arc(hx + 16, hy - 16, 8, 0, 7); g.fill();
  g.beginPath(); g.moveTo(hx - 24, hy - 40); g.lineTo(hx - 6, hy - 84); g.lineTo(hx + 18, hy - 46); g.closePath(); fillInk(g, dark, 6);
  g.fillStyle = 'rgba(120,80,60,.35)'; for (const [x, y, r] of [[-60, -100, 22], [30, -90, 16], [-110, -150, 14]]) { g.beginPath(); ell(g, x, y, r, r * 0.7); g.fill(); }   // mud spots
  g.fillStyle = 'rgba(255,240,240,.3)'; g.beginPath(); ell(g, -20, -175, 80, 18); g.fill();
  return tex(c); });
export const Pig: React.FC<{p: V3; cam: THREE.Vector3; f: number; face?: 1 | -1; s?: number; eat?: boolean}> = ({p, cam, f, face = 1, s = 1, eat = true}) => {
  const w = 0.95 * s, h = w * 0.75, e = eat && Math.floor((f + p[0] * 20) / 40) % 3 !== 0, bob = e ? 0.01 * Math.abs(Math.sin(f * 0.4 + p[2])) : 0;
  return <Card p={[p[0], p[1] + h * (0.5 - 24 / 384) + bob, p[2]]} w={w} h={h} t={pigTex(e)} cam={cam} flipX={face < 0} />;
};
/** muddy pig pen (fence posts + rails) around centre c, w x d, with a trough of pods on the front-left */
export const PigPen: React.FC<{c: V3; w: number; d: number}> = ({c, w, d}) => {
  const wood = col('#8a6a48'), x0 = c[0] - w / 2, x1 = c[0] + w / 2, z0 = c[2] - d / 2, z1 = c[2] + d / 2;
  const side = (a: [number, number], b: [number, number], k: string) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(L / 1.1) + 1), ry = -Math.atan2(b[1] - a[1], b[0] - a[0]);
    return (<group key={k}>{Array.from({length: n}, (_, i) => <Cyl key={i} p={[a[0] + (b[0] - a[0]) * i / (n - 1), 0.4, a[1] + (b[1] - a[1]) * i / (n - 1)]} r={0.05} h={0.8} m={wood} />)}
      {[0.3, 0.62].map((y) => <Box key={y} p={[(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2]} s={[L, 0.07, 0.04]} r={[0, ry, 0]} m={wood} />)}</group>); };
  return (<group>
    <mesh geometry={G.circ} material={col('#7a5a3a')} rotation={[-Math.PI / 2, 0, 0]} position={[c[0], 0.02, c[2]]} scale={[w * 0.95, d * 0.95, 1]} receiveShadow />
    {[[-0.3, 0.2, 0.9], [0.8, -0.4, 0.6]].map(([x, z, r], i) => <mesh key={i} geometry={G.circ} material={col('#5a4028')} rotation={[-Math.PI / 2, 0, 0]} position={[c[0] + x * w / 2, 0.03, c[2] + z * d / 2]} scale={[r * 1.6, r, 1]} />)}
    {side([x0, z0], [x1, z0], 'b')}{side([x0, z0], [x0, z1], 'l')}{side([x1, z0], [x1, z1], 'r')}
  </group>);
};
/** wooden trough with carob pods */
export const Trough: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <Box p={[0, 0.16, 0]} s={[1.3, 0.32, 0.42]} m={col('#7a5a3a')} />
  <Box p={[0, 0.3, 0]} s={[1.18, 0.04, 0.3]} m={col('#4a3020')} />
  {Array.from({length: 9}, (_, i) => <mesh key={i} geometry={G.sph} material={col(i % 2 ? '#5a3020' : '#6b3a22')} position={[-0.5 + i * 0.125, 0.34, (i % 3 - 1) * 0.07]} rotation={[0, i * 0.7, 0.3]} scale={[0.26, 0.05, 0.07]} />)}
</group>);
/** a dirt road strip from a to b (on the ground) */
export const Road: React.FC<{a: V3; b: V3; w?: number}> = ({a, b, w = 1.8}) => {
  const L = Math.hypot(b[0] - a[0], b[2] - a[2]), ry = -Math.atan2(b[2] - a[2], b[0] - a[0]);
  return <mesh geometry={G.plane} material={col('#d8bc88')} rotation={[-Math.PI / 2, 0, ry]} position={[(a[0] + b[0]) / 2, 0.005, (a[2] + b[2]) / 2]} scale={[L, w, 1]} receiveShadow />;
};
/** long low table with food, gold cups, fruit; empty = bare (after the money ran out) */
export const FeastTable: React.FC<{p: V3; w?: number; empty?: boolean; cloth?: string}> = ({p, w = 3, empty, cloth = '#b2391f'}) => (<group position={p}>
  <Box p={[0, 0.45, 0]} s={[w, 0.06, 0.8]} m={col('#8a5a32')} />
  <Box p={[0, 0.49, 0]} s={[w * 0.96, 0.02, 0.84]} m={col(cloth)} />
  {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => <Box key={x + ',' + z} p={[x * (w / 2 - 0.1), 0.22, z * 0.32]} s={[0.07, 0.44, 0.07]} m={col('#6b4a2a')} />)}
  {!empty && <>
    {Array.from({length: Math.round(w * 2)}, (_, i) => { const x = -w / 2 + 0.25 + i * 0.5; return <group key={i} position={[x, 0.5, (i % 2) * 0.2 - 0.1]}>
      {i % 3 === 0 && <mesh geometry={G.sph} material={col('#c8823a')} position={[0, 0.05, 0]} scale={[0.26, 0.11, 0.16]} castShadow />}
      {i % 3 === 1 && <>{[0, 1, 2].map((k) => <mesh key={k} geometry={G.sph} material={col(['#8a2a6a', '#d0532f', '#9ac040'][k])} position={[(k - 1) * 0.08, 0.05, 0]} scale={[0.1, 0.1, 0.1]} />)}</>}
      {i % 3 === 2 && <><Cyl p={[0, 0.1, 0]} r={0.035} h={0.2} m={col('#e8b83a')} /><Cyl p={[0, 0.02, 0]} r={0.05} h={0.02} m={col('#e8b83a')} /></>}
    </group>; })}
    <mesh geometry={G.cyl} material={col('#c0703a')} position={[w / 2 - 0.3, 0.64, -0.2]} scale={[0.22, 0.3, 0.22]} castShadow />
  </>}
  {empty && <mesh geometry={G.cyl} material={col('#e8b83a')} position={[0.3, 0.51, 0.1]} rotation={[0, 0, Math.PI / 2]} scale={[0.07, 0.2, 0.07]} />}
</group>);
/** string of glowing lanterns between two poles */
export const Lanterns: React.FC<{a: V3; b: V3; n?: number; cam: THREE.Vector3; on?: number}> = ({a, b, n = 7, cam, on = 1}) => (<group>
  {[a, b].map((q, i) => <Cyl key={i} p={[q[0], q[1] / 2, q[2]]} r={0.05} h={q[1]} m={col('#6b4a2a')} />)}
  {Array.from({length: n}, (_, i) => { const t = (i + 1) / (n + 1), y = a[1] + (b[1] - a[1]) * t - 0.45 * Math.sin(Math.PI * t), p: V3 = [a[0] + (b[0] - a[0]) * t, y - 0.12, a[2] + (b[2] - a[2]) * t];
    return <group key={i}><mesh geometry={G.sph} material={col(['#f2b234', '#d0532f', '#f2e3c0'][i % 3])} position={p} scale={[0.16, 0.2, 0.16]} />
      {on > 0 && <Glow p={[p[0], p[1], p[2] + 0.05]} s={0.9} col="255,210,130" op={0.7 * on} cam={cam} />}</group>; })}
</group>);
/** scattered coins on the ground / table (gold discs) */
export const Coins: React.FC<{p: V3; n?: number; r?: number}> = ({p, n = 8, r = 0.35}) => (<group>
  {Array.from({length: n}, (_, i) => { const a = i * 2.4, d = r * ((i * 37) % 10) / 10; return <mesh key={i} geometry={G.cyl} material={col(i % 2 ? '#e8b83a' : '#f2cc5a')} position={[p[0] + Math.cos(a) * d, p[1] + 0.01 + (i % 3) * 0.004, p[2] + Math.sin(a) * d]} scale={[0.08, 0.012, 0.08]} />; })}
</group>);
