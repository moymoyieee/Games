// ENGINE kit "babel": Genesis 11 for the flat-character / 3D-toon look (reuses the "elah" sky, ground, hills, cards, glow).
//   The plain of Shinar: a stepped mud-brick tower that grows level by level (with a ramp and scaffold), a mud-brick town,
//   brick stacks, a mud pit, a kiln, a tar pot, date palms, the river. Story cards: speech bubbles (picture / "?" / scribbles).
// Sizes in metres for the short-legged cast (adult head top ~1.35 m). Everything people stand on is at y = 0.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {Card, Glow} from '../elah/elah';
export type V3 = [number, number, number];

const MC = new Map<string, THREE.Material>();
const mat = (k: string, f: () => THREE.Material) => { let m = MC.get(k); if (!m) { m = f(); MC.set(k, m); } return m; };
const toon = (k: string, o: THREE.MeshToonMaterialParameters) => mat(k, () => lookToon({side: THREE.DoubleSide, ...o}));
const col = (c: string) => toon('c' + c, {color: c});
/** brick-textured toon material (texture cloned once per key) */
const brickMat = (base: string, rx: number, ry: number) => mat(`bm${base}${rx}${ry}`, () => { const t = brickTex(base).clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return lookToon({side: THREE.DoubleSide, map: t}); });
const G = {box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 18), plane: new THREE.PlaneGeometry(1, 1), sph: new THREE.SphereGeometry(0.5, 20, 14),
  hemi: new THREE.SphereGeometry(0.5, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), cone: new THREE.ConeGeometry(0.5, 1, 7)};

// ---------------- painted textures ----------------
export const INK = '#241726';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; g.lineJoin = 'round'; g.lineCap = 'round'; return [c, g] as const; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const R = (s: number) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const memo = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = memo.get(k); if (!t) { t = f(); memo.set(k, t); } return t; };
type Gx = CanvasRenderingContext2D;
const fillInk = (g: Gx, c: string, lw = 7) => { g.fillStyle = c; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); };

/** mud-brick wall pattern (tileable) */
export const brickTex = (base = '#c8885a') => once('brk' + base, () => { const [c, g] = cv(256, 256), rnd = R(31);
  g.fillStyle = '#8a5a3a'; g.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 8; r++) for (let k = -1; k < 5; k++) { const x = k * 64 + (r % 2) * 32 + 2, y = r * 32 + 2; const v = (rnd() - 0.5) * 24;
    const cc = new THREE.Color(base); cc.offsetHSL(0, 0, v / 255); g.fillStyle = '#' + cc.getHexString(); g.fillRect(x, y, 60, 28); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; });
export type BubbleK = 'brick' | 'huh' | 'tower' | 'glyph1' | 'glyph2' | 'glyph3' | 'happy' | 'bread' | 'home' | 'egypt';
/** comic speech bubble with a picture inside (no words): tail at the bottom left */
export const bubbleTex = (k: BubbleK) => once('bub' + k, () => { const [c, g] = cv(384, 320), rnd = R(k.length * 97 + 3);
  g.beginPath(); g.ellipse(192, 140, 170, 118, 0, 0, 7); g.moveTo(110, 238); g.lineTo(70, 312); g.lineTo(170, 250); fillInk(g, '#fbf6ec', 9);
  g.beginPath(); g.ellipse(192, 140, 165, 113, 0, 0, 7); g.fillStyle = '#fbf6ec'; g.fill();
  if (k === 'brick') { g.beginPath(); g.moveTo(110, 120); g.lineTo(250, 120); g.lineTo(250, 190); g.lineTo(110, 190); g.closePath(); fillInk(g, '#b8643a', 8);
    g.beginPath(); g.moveTo(110, 120); g.lineTo(140, 92); g.lineTo(280, 92); g.lineTo(250, 120); g.closePath(); fillInk(g, '#d08050', 7);
    g.beginPath(); g.moveTo(250, 120); g.lineTo(280, 92); g.lineTo(280, 162); g.lineTo(250, 190); g.closePath(); fillInk(g, '#9a5030', 7);
    g.beginPath(); g.moveTo(300, 70); g.lineTo(300, 160); g.lineWidth = 18; g.strokeStyle = '#d0532f'; g.stroke(); g.beginPath(); g.arc(300, 192, 10, 0, 7); g.fillStyle = '#d0532f'; g.fill(); }
  else if (k === 'huh') { g.font = 'bold 190px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 12; g.strokeStyle = INK; g.strokeText('?', 150, 150); g.fillStyle = '#f2b234'; g.fillText('?', 150, 150);
    g.font = 'bold 120px sans-serif'; g.strokeText('?', 260, 160); g.fillStyle = '#5b7fb5'; g.fillText('?', 260, 160); }
  else if (k === 'tower') { for (let i = 0; i < 5; i++) { const w = 200 - i * 34, y = 220 - i * 30; g.beginPath(); g.rect(192 - w / 2, y - 30, w, 30); fillInk(g, i % 2 ? '#d09a62' : '#c8885a', 6); }
    g.beginPath(); g.ellipse(250, 52, 50, 22, 0, 0, 7); g.fillStyle = '#e8eef6'; g.fill(); g.beginPath(); g.ellipse(150, 62, 40, 18, 0, 0, 7); g.fill(); }
  else if (k === 'bread') { for (const [x, y] of [[130, 160], [200, 130], [262, 168]] as [number, number][]) { g.beginPath(); g.ellipse(x, y, 62, 36, -0.1, 0, 7); fillInk(g, '#c8823a', 7);
      g.lineWidth = 5; g.strokeStyle = '#8a4a1e'; for (const d of [-24, 0, 24]) { g.beginPath(); g.moveTo(x + d - 8, y - 22); g.lineTo(x + d + 8, y - 6); g.stroke(); } } }
  else if (k === 'home') { g.beginPath(); g.rect(122, 140, 140, 90); fillInk(g, '#d8c8a0', 7); g.beginPath(); g.moveTo(108, 142); g.lineTo(192, 70); g.lineTo(276, 142); g.closePath(); fillInk(g, '#8a5a32', 7);
      g.beginPath(); g.rect(178, 180, 30, 50); fillInk(g, '#4a2a1e', 5); g.beginPath(); g.arc(300, 70, 22, 0, 7); g.fillStyle = '#f2b234'; g.fill(); }
  else if (k === 'egypt') { for (const [x, w, h] of [[150, 150, 110], [250, 110, 80]] as [number, number, number][]) { g.beginPath(); g.moveTo(x - w / 2, 220); g.lineTo(x, 220 - h); g.lineTo(x + w / 2, 220); g.closePath(); fillInk(g, '#e0b868', 7); }
      g.beginPath(); g.arc(290, 80, 24, 0, 7); g.fillStyle = '#f2b234'; g.fill(); g.fillStyle = '#5a4a3a'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(110 + i * 22, 238, 6, 0, 7); g.fill(); } }
  else if (k === 'happy') { for (const [x, y, cc] of [[140, 140, '#d0532f'], [250, 140, '#3f8a8c']] as [number, number, string][]) { g.beginPath(); g.arc(x, y, 42, 0, 7); fillInk(g, cc, 7);
    g.beginPath(); g.arc(x, y + 6, 20, 0.2, Math.PI - 0.2); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); } g.beginPath(); g.moveTo(182, 140); g.lineTo(208, 140); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); }
  else {   // scribbled "foreign" squiggles, a different hand for each glyph set
    const n = k === 'glyph1' ? 0 : k === 'glyph2' ? 1 : 2, colr = ['#d0532f', '#3f8a8c', '#8f6aa8'][n];
    g.strokeStyle = colr; g.lineWidth = 11;
    for (let row = 0; row < 2; row++) for (let i = 0; i < 4; i++) { const x0 = 72 + i * 64, y0 = 100 + row * 80; g.beginPath(); g.moveTo(x0, y0);
      for (let j = 0; j < 4; j++) { if (n === 0) g.quadraticCurveTo(x0 + rnd() * 40, y0 - 30 + rnd() * 60, x0 + 10 + j * 10, y0 + (rnd() - 0.5) * 40); else if (n === 1) g.lineTo(x0 + rnd() * 44, y0 + (rnd() - 0.5) * 50); else g.arc(x0 + 20, y0, 8 + rnd() * 16, rnd() * 6, rnd() * 6 + 3); }
      g.stroke(); } }
  return tex(c); });
/** date palm crown (card) */
const palmTex = () => once('palm', () => { const [c, g] = cv(512, 384); g.translate(256, 200);
  for (let i = 0; i < 9; i++) { const a = -Math.PI + i * Math.PI / 8 + 0.0, L = 200; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(Math.cos(a) * L * 0.6, Math.sin(a) * L * 0.6 - 40, Math.cos(a) * L, Math.sin(a) * L * 0.45 + 60);
    g.lineWidth = 34; g.strokeStyle = INK; g.stroke(); g.lineWidth = 24; g.strokeStyle = i % 2 ? '#6b8a3a' : '#5e7a34'; g.stroke(); }
  for (const x of [-18, 0, 18]) { g.beginPath(); g.arc(x, 22, 13, 0, 7); fillInk(g, '#c8782a', 5); }
  return tex(c); });

// ---------------- the tower ----------------
/** Stepped mud-brick tower (ziggurat): `levels` (may be fractional: the top level grows up) of LH m each, base W m, shrinking 0.8 per level.
 *  A ramp runs up the front (+z) face; scaffold poles stand on the growing top. */
export const LH = 2.4, TW = 12;
export const levelW = (i: number) => TW * Math.pow(0.8, i);
export const Tower: React.FC<{p: V3; levels: number; scaffold?: boolean}> = ({p, levels, scaffold = true}) => {
  const full = Math.floor(levels), part = levels - full, n = Math.min(9, Math.ceil(levels));
  const mats = [brickMat('#c8885a', 4, 1), brickMat('#d09a62', 4, 1)];
  const out: React.ReactNode[] = []; let y = 0;
  for (let i = 0; i < n; i++) {
    const h = i < full ? LH : LH * part, w = levelW(i);
    if (h < 0.02) break;
    out.push(<mesh key={'l' + i} geometry={G.box} material={mats[i % 2]} position={[0, y + h / 2, 0]} scale={[w, h, w]} castShadow receiveShadow />);
    out.push(<mesh key={'c' + i} geometry={G.box} material={col('#8a5a3a')} position={[0, y + h - 0.06, 0]} scale={[w + 0.12, 0.12, w + 0.12]} />);
    if (i < full) out.push(<mesh key={'r' + i} geometry={G.box} material={col('#b07850')} position={[w * 0.22, y + LH / 2, w / 2 + 0.35]} rotation={[-Math.atan2(LH, w * 0.45), 0, 0]} scale={[1.1, 0.14, Math.hypot(LH, w * 0.45)]} castShadow />);
    y += h;
  }
  if (scaffold && part > 0.02) { const w = levelW(full), y0 = full * LH;
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) out.push(<mesh key={'s' + x + z} geometry={G.cyl} material={col('#8a6a48')} position={[x * w / 2, y0 + LH * 0.75, z * w / 2]} scale={[0.1, LH * 1.5, 0.1]} castShadow />);
    out.push(<mesh key="sb" geometry={G.box} material={col('#8a6a48')} position={[0, y0 + LH * 1.4, w / 2]} scale={[w, 0.08, 0.08]} />); }
  return <group position={p}>{out}</group>;
};

// ---------------- town / brick yard ----------------
export const MudHouse: React.FC<{p: V3; s?: [number, number, number]; ry?: number}> = ({p, s = [3, 2.2, 2.6], ry = 0}) => {
  const m = brickMat('#c8a070', 2, 1);
  return (<group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={G.box} material={m} position={[0, s[1] / 2, 0]} scale={s} castShadow receiveShadow />
    <mesh geometry={G.box} material={col('#a8805a')} position={[0, s[1] + 0.06, 0]} scale={[s[0] + 0.2, 0.12, s[2] + 0.2]} />
    <mesh geometry={G.plane} material={col('#3a2418')} position={[s[0] * 0.15, 0.7, s[2] / 2 + 0.01]} scale={[0.7, 1.4, 1]} />
  </group>);
};
/** a stack of mud bricks: n bricks (up to 40) */
export const BrickStack: React.FC<{p: V3; n: number; ry?: number}> = ({p, n, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  {Array.from({length: Math.min(40, n)}, (_, i) => { const layer = Math.floor(i / 8), k = i % 8, x = (k % 4) * 0.34 - 0.51, z = Math.floor(k / 4) * 0.24 - 0.12;
    return <mesh key={i} geometry={G.box} material={col(i % 3 ? '#b8643a' : '#c87448')} position={layer % 2 ? [z * 1.4, 0.07 + layer * 0.14, x * 0.7] : [x, 0.07 + layer * 0.14, z]} scale={layer % 2 ? [0.22, 0.12, 0.32] : [0.32, 0.12, 0.22]} castShadow />; })}
</group>);
export const MudPit: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh geometry={G.cyl} material={col('#7a5034')} position={[0, 0.06, 0]} scale={[2.2, 0.12, 1.6]} receiveShadow />
  <mesh geometry={G.cyl} material={col('#5a3a24')} position={[0, 0.125, 0]} scale={[1.9, 0.02, 1.3]} />
  {[[-0.9, 0.2], [0.8, -0.3]].map(([x, z], i) => <mesh key={i} geometry={G.box} material={col('#8a6a48')} position={[x, 0.18, z]} scale={[0.4, 0.08, 0.26]} />)}
</group>);
/** domed brick kiln with a fire mouth ("bake them thoroughly", v.3) */
export const Kiln: React.FC<{p: V3; cam: THREE.Vector3; f: number}> = ({p, cam, f}) => (<group>
  <group position={p}>
    <mesh geometry={G.hemi} material={col('#a8683e')} scale={[2.0, 2.4, 2.0]} castShadow receiveShadow />
    <mesh geometry={G.plane} material={col('#2a1408')} position={[0, 0.35, 1.0]} scale={[0.6, 0.55, 1]} />
    <mesh geometry={G.cyl} material={col('#8a5434')} position={[0, 1.35, 0]} scale={[0.3, 0.5, 0.3]} />
  </group>
  <Glow p={[p[0], p[1] + 0.4, p[2] + 1.05]} s={1.1 + 0.1 * Math.sin(f * 0.7)} col="255,150,60" op={0.9} cam={cam} />
</group>);
/** black tar (bitumen) pot over embers ("asphalt for mortar", v.3) */
export const TarPot: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh geometry={G.sph} material={col('#3a2a24')} position={[0, 0.3, 0]} scale={[0.7, 0.5, 0.7]} castShadow />
  <mesh geometry={G.cyl} material={col('#141010')} position={[0, 0.53, 0]} scale={[0.5, 0.02, 0.5]} />
  {[-0.25, 0, 0.25].map((x) => <mesh key={x} geometry={G.box} material={col('#d0532f')} position={[x, 0.04, 0.3]} scale={[0.18, 0.06, 0.08]} />)}
</group>);
export const Palm: React.FC<{p: V3; s?: number; cam: THREE.Vector3}> = ({p, s = 1, cam}) => (<group>
  <mesh geometry={G.cyl} material={col('#8a6a48')} position={[p[0], 1.6 * s, p[2]]} scale={[0.22 * s, 3.2 * s, 0.22 * s]} rotation={[0, 0, 0.05]} castShadow />
  <Card p={[p[0], 3.25 * s, p[2]]} w={2.6 * s} h={1.95 * s} t={palmTex()} cam={cam} />
</group>);
export const River: React.FC<{x0: number; x1: number; z: number; w?: number}> = ({x0, x1, z, w = 6}) => (<group>
  <mesh geometry={G.plane} material={col('#5a9ac8')} rotation={[-Math.PI / 2, 0, 0]} position={[(x0 + x1) / 2, 0.01, z]} scale={[x1 - x0, w, 1]} />
  {[-1, 1].map((s) => <mesh key={s} geometry={G.plane} material={col('#9aa860')} rotation={[-Math.PI / 2, 0, 0]} position={[(x0 + x1) / 2, 0.008, z + s * (w / 2 + 0.8)]} scale={[x1 - x0, 1.6, 1]} />)}
</group>);

// ---------------- story cards ----------------
/** speech bubble that pops in (k 0..1 = life) above a speaker's head */
export const Bubble: React.FC<{p: V3; k: BubbleK; life: number; cam: THREE.Vector3; s?: number; flip?: boolean}> = ({p, k, life, cam, s = 1, flip}) => {
  if (life <= 0 || life >= 1) return null;
  const pop = Math.min(1, life * 6), sc = (0.6 + 0.4 * pop) * s, op = life > 0.85 ? 1 - (life - 0.85) / 0.15 : 1;
  return <Card p={p} w={0.95 * sc} h={0.8 * sc} t={bubbleTex(k)} cam={cam} op={op} flipX={flip} />;
};
/** light coming down from the clouds onto a point (k 0..1 = descends, holds) */
export const LightDown: React.FC<{p: V3; top: number; k: number; cam: THREE.Vector3}> = ({p, top, k, cam}) => {
  if (k <= 0.01) return null;
  const bot = top - (top - p[1]) * Math.min(1, k), mid = (top + bot) / 2, h = top - bot;
  const m = mat('ld', () => { const [c, g] = cv(128, 512); const gx = g.createLinearGradient(0, 0, 128, 0); gx.addColorStop(0, 'rgba(255,244,210,0)'); gx.addColorStop(0.5, 'rgba(255,244,210,.45)'); gx.addColorStop(1, 'rgba(255,244,210,0)');
    g.fillStyle = gx; g.fillRect(0, 0, 128, 512); return new THREE.MeshBasicMaterial({map: tex(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide}); });
  const yaw = Math.atan2(cam.x - p[0], cam.z - p[2]);
  return (<group>
    <group position={[p[0], mid, p[2]]} rotation={[0, yaw, 0]}><mesh geometry={G.plane} material={m} scale={[3, Math.max(0.1, h), 1]} /></group>
    <Glow p={[p[0], bot, p[2]]} s={4 * Math.min(1, k)} col="255,240,200" op={0.6} cam={cam} />
  </group>);
};
