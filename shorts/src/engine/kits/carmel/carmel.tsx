// ENGINE kit "carmel": 1 Kings 18 for the flat-character / 3D-toon look (reuses the "elah" sky, ground, hills, rocks, cards).
//   Mount Carmel top: two stone altars (wood, offering, a trench that fills with water), water jars, the sea far below,
//   the tiny cloud, rain. Drought village: cracked earth, dead tree, dry well, a Baal idol on a pedestal.
//   Story effects: fire falling from heaven, flames, scorch mark, water splash, rain sheets.
// Sizes in metres for the short-legged cast (adult head top ~1.35 m). Everything people stand on is at y = 0.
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

/** cracked dry earth (tileable-ish) */
export const crackTex = (base = '#c8a46a') => once('crack' + base, () => { const [c, g] = cv(256, 256), rnd = R(13);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? '255,240,200' : '90,60,30'},${0.06 + rnd() * 0.08})`; g.fillRect(rnd() * 256, rnd() * 256, 2 + rnd() * 5, 2 + rnd() * 4); }
  g.strokeStyle = 'rgba(80,48,24,.75)'; g.lineWidth = 3;
  for (let i = 0; i < 22; i++) { let x = rnd() * 256, y = rnd() * 256; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 5; j++) { x += (rnd() - 0.5) * 70; y += (rnd() - 0.5) * 70; g.lineTo(x, y); } g.stroke(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; });
/** cartoon bull, side view facing +x, feet at y = 360 of 384 */
export const bullTex = () => once('bull', () => { const [c, g] = cv(512, 384); g.translate(256, 360);
  const leg = (x: number) => { g.beginPath(); g.moveTo(x, -110); g.lineTo(x, 0); g.lineWidth = 30; g.strokeStyle = INK; g.stroke(); g.lineWidth = 22; g.strokeStyle = '#6b3a20'; g.stroke(); g.fillStyle = '#2a1a14'; g.fillRect(x - 11, -12, 22, 12); };
  [-120, -80, 70, 110].forEach(leg);
  g.beginPath(); g.moveTo(-160, -150); g.bezierCurveTo(-170, -250, 120, -270, 150, -190); g.bezierCurveTo(165, -120, 130, -95, 60, -100); g.lineTo(-120, -100); g.bezierCurveTo(-165, -105, -165, -130, -160, -150); g.closePath(); fillInk(g, '#8a4a28');
  g.beginPath(); g.moveTo(-162, -170); g.quadraticCurveTo(-200, -160, -196, -110); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); ell(g, 190, -190, 58, 48, 0.2); fillInk(g, '#8a4a28');
  g.beginPath(); ell(g, 228, -172, 30, 24, 0.2); fillInk(g, '#d8a890', 6);
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(170 + s * 10, -230); g.quadraticCurveTo(150 + s * 40, -290, 130 + s * 50, -280); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#f2e3c0'; g.stroke(); }
  g.beginPath(); g.arc(200, -205, 8, 0, 7); g.fillStyle = INK; g.fill();
  g.fillStyle = 'rgba(255,230,200,.18)'; g.beginPath(); ell(g, -20, -215, 90, 22, -0.05); g.fill();
  return tex(c); });
/** Baal idol: a stiff gold-and-bronze figure raising a lightning bolt (the "storm god"), feet at the bottom */
export const idolTex = () => once('idol', () => { const [c, g] = cv(256, 512); g.translate(128, 500);
  g.beginPath(); g.moveTo(-40, 0); g.lineTo(-34, -250); g.lineTo(34, -250); g.lineTo(40, 0); g.closePath(); fillInk(g, '#b8843a');
  g.beginPath(); g.moveTo(-34, -120); g.lineTo(34, -120); g.lineWidth = 6; g.strokeStyle = '#7a4a1e'; g.stroke();
  g.beginPath(); ell(g, 0, -290, 38, 44); fillInk(g, '#c8943e');
  g.beginPath(); g.moveTo(-26, -320); g.lineTo(0, -410); g.lineTo(26, -320); g.closePath(); fillInk(g, '#d8a838');
  g.beginPath(); g.arc(-13, -294, 5, 0, 7); g.arc(13, -294, 5, 0, 7); g.fillStyle = INK; g.fill();
  g.beginPath(); g.moveTo(30, -230); g.lineTo(90, -330); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.lineWidth = 14; g.strokeStyle = '#c8943e'; g.stroke();
  g.beginPath(); g.moveTo(84, -330); g.lineTo(110, -400); g.lineTo(94, -395); g.lineTo(116, -470); g.lineTo(76, -380); g.lineTo(92, -385); g.lineTo(70, -330); g.closePath(); fillInk(g, '#ffd84a', 5);
  g.beginPath(); g.moveTo(-30, -230); g.lineTo(-56, -150); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.lineWidth = 14; g.strokeStyle = '#c8943e'; g.stroke();
  return tex(c); });
/** flame tongue (frame 0..3), base at the bottom */
export const fireTex = (fr: number) => once('fire' + fr, () => { const [c, g] = cv(256, 384), rnd = R(5 + fr * 31); g.translate(128, 380);
  const tongue = (x: number, w: number, h: number, colr: string) => { const sway = (rnd() - 0.5) * 40; g.beginPath(); g.moveTo(x - w, 0); g.bezierCurveTo(x - w * 1.1, -h * 0.45, x + sway - w * 0.3, -h * 0.7, x + sway, -h);
    g.bezierCurveTo(x + sway + w * 0.3, -h * 0.7, x + w * 1.1, -h * 0.45, x + w, 0); g.closePath(); g.fillStyle = colr; g.fill(); };
  for (let i = 0; i < 5; i++) tongue(-70 + i * 35 + (rnd() - 0.5) * 20, 34, 200 + rnd() * 150, '#e8501e');
  for (let i = 0; i < 4; i++) tongue(-50 + i * 33 + (rnd() - 0.5) * 16, 26, 150 + rnd() * 110, '#ff9a2a');
  for (let i = 0; i < 3; i++) tongue(-30 + i * 30, 18, 90 + rnd() * 70, '#ffe070');
  return tex(c); });
/** rain streaks (repeat + scroll) */
export const rainTex = () => once('rain', () => { const [c, g] = cv(256, 256), rnd = R(77);
  g.strokeStyle = 'rgba(220,232,255,.75)'; g.lineWidth = 2.2;
  for (let i = 0; i < 70; i++) { const x = rnd() * 256, y = rnd() * 256, L = 18 + rnd() * 26; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + L); g.stroke(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; });
/** puffy cloud (white or dark), bottom flat */
export const cloudTex = (dark = false) => once('cloud' + dark, () => { const [c, g] = cv(512, 256);
  const bl = dark ? '#5a6272' : '#fbf6ec', sh = dark ? '#454c5a' : '#d8d4dc';
  const puffs: [number, number, number][] = [[140, 170, 70], [220, 130, 90], [320, 140, 80], [390, 175, 60], [260, 185, 70]];
  for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r + 6, 0, 7); g.fillStyle = INK; g.fill(); }
  for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = bl; g.fill(); }
  g.fillStyle = sh; g.fillRect(70, 200, 380, 40); g.clearRect(0, 236, 512, 20);
  return tex(c); });
/** water splash burst */
export const splashTex = () => once('splash', () => { const [c, g] = cv(256, 256), rnd = R(9); g.translate(128, 230);
  for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + (rnd() - 0.5) * 2.2, L = 60 + rnd() * 120; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(Math.cos(a) * L * 0.6, Math.sin(a) * L * 0.9, Math.cos(a) * L, Math.sin(a) * L * 0.7);
    g.lineWidth = 10 + rnd() * 8; g.strokeStyle = 'rgba(140,200,240,.9)'; g.stroke(); g.beginPath(); g.arc(Math.cos(a) * L, Math.sin(a) * L * 0.7, 7 + rnd() * 6, 0, 7); g.fillStyle = '#cfe8f8'; g.fill(); }
  return tex(c); });
const fallTex = () => once('firefall', () => { const [c, g] = cv(256, 512);
  const gx = g.createLinearGradient(0, 0, 256, 0); gx.addColorStop(0, 'rgba(255,120,40,0)'); gx.addColorStop(0.3, 'rgba(255,150,50,.85)'); gx.addColorStop(0.5, 'rgba(255,240,170,1)'); gx.addColorStop(0.7, 'rgba(255,150,50,.85)'); gx.addColorStop(1, 'rgba(255,120,40,0)');
  g.fillStyle = gx; g.beginPath(); g.moveTo(70, 0); g.lineTo(186, 0); g.lineTo(230, 512); g.lineTo(26, 512); g.closePath(); g.fill(); return tex(c); });

// ---------------- ground / dressing ----------------
export const CrackedGround: React.FC<{p: V3; w: number; d: number; base?: string; wet?: number}> = ({p, w, d, base = '#c8a46a', wet = 0}) => {
  const t = crackTex(base), m = mat('crk' + base + w + d + Math.round(wet * 10), () => { const tt = t.clone(); tt.repeat.set(w / 4, d / 4); tt.needsUpdate = true; return lookToon({map: tt, color: mixC('#ffffff', '#8a8a9a', wet * 0.7)}); });
  return <mesh geometry={G.plane} material={m} rotation={[-Math.PI / 2, 0, 0]} position={[p[0], 0.006, p[2]]} scale={[w, d, 1]} receiveShadow />;
};
export const DeadTree: React.FC<{p: V3; s?: number; ry?: number}> = ({p, s = 1, ry = 0}) => (<group position={p} scale={[s, s, s]} rotation={[0, ry, 0]}>
  <mesh geometry={G.cyl} material={col('#6b5040')} position={[0, 0.9, 0]} scale={[0.26, 1.8, 0.26]} rotation={[0, 0, 0.06]} castShadow />
  {[[0.35, 1.7, 0.7, -0.8], [-0.3, 1.5, 0.6, 0.9], [0.1, 2.0, 0.6, -0.2], [-0.15, 2.05, 0.45, 0.5]].map(([x, y, L, rz], i) =>
    <mesh key={i} geometry={G.cyl} material={col('#6b5040')} position={[x, y, 0]} scale={[0.09, L, 0.09]} rotation={[0, 0, rz]} castShadow />)}
</group>);
export const Well: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh geometry={G.cyl} material={col('#a89a82')} position={[0, 0.3, 0]} scale={[1.3, 0.6, 1.3]} castShadow receiveShadow />
  <mesh geometry={G.circ} material={col('#3a2a20')} position={[0, 0.605, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.0, 1.0, 1]} />
  {[-0.6, 0.6].map((x) => <mesh key={x} geometry={G.box} material={col('#6b4a2a')} position={[x, 0.95, 0]} scale={[0.08, 0.8, 0.08]} />)}
  <mesh geometry={G.box} material={col('#6b4a2a')} position={[0, 1.33, 0]} scale={[1.3, 0.08, 0.08]} />
</group>);
/** Baal idol on a stone pedestal (card yaws to the camera) */
export const Idol: React.FC<{p: V3; cam: THREE.Vector3}> = ({p, cam}) => (<group>
  <mesh geometry={G.box} material={col('#9a8e78')} position={[p[0], 0.4, p[2]]} scale={[0.9, 0.8, 0.9]} castShadow receiveShadow />
  <Card p={[p[0], 0.8 + 0.9, p[2]]} w={0.9} h={1.8} t={idolTex()} cam={cam} />
</group>);
/** the sea far below the mountain (toward -z), with a pale horizon band */
export const Sea: React.FC<{z0: number; y?: number; dark?: number}> = ({z0, y = -6, dark = 0}) => (<group>
  <mesh geometry={G.plane} material={col(mixC('#4f8fc0', '#4a5a6a', dark))} rotation={[-Math.PI / 2, 0, 0]} position={[0, y, z0 - 70]} scale={[400, 140, 1]} />
  <mesh geometry={G.plane} material={col(mixC('#a8d0e8', '#7a8696', dark))} rotation={[-Math.PI / 2, 0, 0]} position={[0, y + 0.01, z0 - 138]} scale={[400, 6, 1]} />
</group>);
export const Jars: React.FC<{p: V3; n: number; ry?: number}> = ({p, n, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  {Array.from({length: n}, (_, i) => <group key={i} position={[(i % 2) * 0.42 - 0.2, 0, Math.floor(i / 2) * 0.42 - 0.2]}>
    <mesh geometry={G.jar} material={col('#c0703a')} position={[0, 0.22, 0]} scale={[0.32, 0.42, 0.32]} castShadow />
    <mesh geometry={G.cyl} material={col('#a8602e')} position={[0, 0.46, 0]} scale={[0.12, 0.1, 0.12]} />
  </group>)}
</group>);

// ---------------- the altars ----------------
/** A stone altar: up to 12 stones (two layers of six), wood, the offering, and (Elijah's) a trench that fills with water.
 *  burn 0..1: fire eats wood + offering, then the stones, the dust and the water (scorch mark stays). */
export const Altar: React.FC<{p: V3; stones?: number; wood?: boolean; offering?: boolean; trench?: boolean; wet?: number; burn?: number; tint?: string}> =
  ({p, stones = 12, wood = true, offering = true, trench = false, wet = 0, burn = 0, tint = '#b0a690'}) => {
  const sc = burn < 0.4 ? 1 : Math.max(0, 1 - (burn - 0.4) / 0.45), stoneC = mixC(mixC(tint, '#7a7a86', wet * 0.6), '#3a2a26', Math.min(1, burn * 2.2));
  const woodVis = wood && burn < 0.3, offVis = offering && burn < 0.25;
  const slots: V3[] = []; for (let l = 0; l < 2; l++) for (let r = 0; r < 2; r++) for (let c2 = 0; c2 < 3; c2++) slots.push([(c2 - 1) * 0.42, 0.18 + l * 0.34, (r - 0.5) * 0.46]);
  return (<group position={p}>
    {burn > 0.3 && <mesh geometry={G.circ} material={col('#2e2420')} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.009, 0]} scale={[2.6, 2.0, 1]} />}
    {trench && <mesh geometry={G.ring} material={col('#7a5a3a')} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.011, 0]} scale={[3.0, 2.5, 1]} />}
    {sc > 0.01 && slots.slice(0, stones).map((q, i) => <mesh key={i} geometry={G.sph} material={col(stoneC)} position={[q[0], q[1] * sc, q[2]]} scale={[0.44 * sc, 0.34 * sc, 0.46 * sc]} castShadow receiveShadow />)}
    {woodVis && stones >= 12 && [[-0.2, 0.3], [0.2, -0.3], [0, 0]].map(([z, r], i) => <mesh key={i} geometry={G.cyl} material={col('#7a4a28')} position={[0, 0.74 + i * 0.07, z * 0.8]} rotation={[0, r, Math.PI / 2]} scale={[0.09, 1.2, 0.09]} castShadow />)}
    {offVis && stones >= 12 && <mesh geometry={G.sph} material={col(mixC('#a85a3a', '#6a6a7a', wet * 0.4))} position={[0, 0.92, 0]} scale={[0.7, 0.26, 0.4]} castShadow />}
    {wet > 0.05 && burn < 0.5 && <mesh geometry={G.circ} material={col('#7a8a96')} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]} scale={[2.2 * wet, 1.7 * wet, 1]} />}
  </group>);
};
/** water level in the trench, drawn as a tinted ring whose opacity grows with the level */
export const TrenchWater: React.FC<{p: V3; level: number}> = ({p, level}) => {
  if (level <= 0.02) return null;
  const o = Math.round(Math.min(1, level) * 10) / 10;
  const m = basic('tw' + o, {color: '#5aa8e0', transparent: true, opacity: 0.25 + 0.75 * o, depthWrite: false});
  return <mesh geometry={G.ring} material={m} rotation={[-Math.PI / 2, 0, 0]} position={[p[0], 0.02, p[2]]} scale={[3.0, 2.5, 1]} />;
};

// ---------------- story effects ----------------
export const Bull: React.FC<{p: V3; cam: THREE.Vector3; face?: 1 | -1; s?: number}> = ({p, cam, face = 1, s = 1}) => {
  const w = 1.5 * s, h = w * 0.75; return <Card p={[p[0], p[1] + h * (0.5 - 24 / 384), p[2]]} w={w} h={h} t={bullTex()} cam={cam} flipX={face < 0} />;
};
export const Flames: React.FC<{p: V3; k: number; f: number; cam: THREE.Vector3; s?: number}> = ({p, k, f, cam, s = 1}) => {
  if (k <= 0.01) return null;
  const fr = Math.floor(f / 3) % 4, h = 1.9 * s * k, w = 1.5 * s * Math.min(1, k * 1.3);
  return (<group>
    <Card p={[p[0], p[1] + h / 2, p[2]]} w={w} h={h} t={fireTex(fr)} cam={cam} />
    <Glow p={[p[0], p[1] + 0.7 * s, p[2] + 0.05]} s={4.2 * s * k} col="255,170,80" op={0.75} cam={cam} />
  </group>);
};
/** the column of fire from heaven (k 0..1 = grows down from the sky, then fades) */
export const FireFall: React.FC<{p: V3; k: number; cam: THREE.Vector3}> = ({p, k, cam}) => {
  if (k <= 0.01 || k >= 0.999) return null;
  const grow = Math.min(1, k / 0.35), op = k < 0.65 ? 1 : 1 - (k - 0.65) / 0.35, H = 22, top = p[1] + 40, bot = top - (top - p[1]) * grow;
  return (<group>
    <Card p={[p[0], (top + bot) / 2, p[2]]} w={3.2} h={Math.max(0.1, top - bot)} t={fallTex()} cam={cam} op={op} add />
    <Glow p={[p[0], bot + 0.6, p[2]]} s={7 * grow} col="255,200,110" op={op} cam={cam} />
  </group>);
};
export const Splash: React.FC<{p: V3; k: number; cam: THREE.Vector3}> = ({p, k, cam}) => {
  if (k <= 0 || k >= 1) return null;
  const sc = 0.5 + 0.7 * Math.sin(Math.PI * k);
  return <Card p={[p[0], p[1] + 0.35 * sc, p[2]]} w={0.9 * sc} h={0.9 * sc} t={splashTex()} cam={cam} op={1 - k * 0.6} />;
};
/** a cloud far out over the sea (s = size, dark = storm cloud) */
export const Cloud: React.FC<{p: V3; s: number; cam: THREE.Vector3; dark?: boolean; op?: number}> = ({p, s, cam, dark, op = 1}) =>
  s <= 0.01 ? null : <Card p={p} w={2 * s} h={s} t={cloudTex(dark)} cam={cam} op={op} />;
const RS = new Map<number, THREE.Texture>();
const rainSheet = (i: number) => { let t = RS.get(i); if (!t) { t = rainTex().clone(); t.repeat.set(3 + i * 2, 3 + i); t.needsUpdate = true; RS.set(i, t); } return t; };
/** rain: a few camera-facing sheets of scrolling streaks around the camera (k = intensity 0..1) */
export const Rain: React.FC<{k: number; f: number; cam: THREE.Vector3; look: THREE.Vector3}> = ({k, f, cam, look}) => {
  if (k <= 0.02) return null;
  const o = Math.round(Math.min(1, k) * 10) / 10, sheets: React.ReactNode[] = [];
  const dir = new THREE.Vector3().subVectors(look, cam).setY(0).normalize();
  [2.2, 4.5, 8].forEach((d, i) => {
    const tx = rainSheet(i); tx.offset.set(i * 0.31, (f * (0.09 - i * 0.02)) % 1);
    const m = basic('rain' + i + o, {map: tx, transparent: true, opacity: o * (0.85 - i * 0.18), depthWrite: false, toneMapped: false});
    const c = new THREE.Vector3().copy(cam).addScaledVector(dir, d);
    sheets.push(<group key={i} position={[c.x, cam.y, c.z]} rotation={[0, yawTo([c.x, 0, c.z], cam), 0]}><mesh geometry={G.plane} material={m} scale={[d * 2.4, d * 3, 1]} /></group>);
  });
  return <group>{sheets}</group>;
};
