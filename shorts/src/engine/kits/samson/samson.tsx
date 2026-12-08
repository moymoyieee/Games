// ENGINE kit "samson": Judges 14-16 for the flat-character / 3D-toon look (reuses the "elah" cards, glow, dust and the "babel" bricks).
//   A vineyard (the lion), Delilah's courtyard house in the valley of Sorek (couch, loom, lamp, silver), the Gaza prison
//   (stone cell, barred window, grinding mill), Dagon's temple (two middle pillars, roof, idol) that falls down.
// Sizes in metres for the short-legged cast (adult head top ~1.35 m). Everything people stand on is at y = 0.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {Card, Glow} from '../elah/elah';
import {brickTex} from '../babel/babel';
export type V3 = [number, number, number];

const MC = new Map<string, THREE.Material>();
const mat = (k: string, f: () => THREE.Material) => { let m = MC.get(k); if (!m) { m = f(); MC.set(k, m); } return m; };
const toon = (k: string, o: THREE.MeshToonMaterialParameters) => mat(k, () => lookToon({side: THREE.DoubleSide, ...o}));
const col = (c: string) => toon('c' + c, {color: c});
const stoneMat = (base: string, rx: number, ry: number) => mat(`sm${base}${rx}${ry}`, () => { const t = brickTex(base).clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return lookToon({side: THREE.DoubleSide, map: t}); });
const G = {box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 18), plane: new THREE.PlaneGeometry(1, 1), sph: new THREE.SphereGeometry(0.5, 20, 14),
  torus: new THREE.TorusGeometry(0.5, 0.06, 8, 28), cone: new THREE.ConeGeometry(0.5, 1, 8)};

export const INK = '#241726';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; g.lineJoin = 'round'; g.lineCap = 'round'; return [c, g] as const; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const memo = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = memo.get(k); if (!t) { t = f(); memo.set(k, t); } return t; };
type Gx = CanvasRenderingContext2D;
const fillInk = (g: Gx, c: string, lw = 7) => { g.fillStyle = c; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); };

/** Dagon: a seated idol with a fish tail (painted card, base at the bottom) */
export const dagonTex = () => once('dagon', () => { const [c, g] = cv(320, 512); g.translate(160, 500);
  g.beginPath(); g.moveTo(-70, 0); g.quadraticCurveTo(-80, -120, -50, -200); g.lineTo(50, -200); g.quadraticCurveTo(80, -120, 70, 0); g.closePath(); fillInk(g, '#4f8a8c');   // fish body
  for (let y = -30; y > -190; y -= 26) for (let x = -50; x <= 50; x += 26) { g.beginPath(); g.arc(x + ((y / 26) % 2) * 13, y, 12, 0, Math.PI); g.lineWidth = 3; g.strokeStyle = 'rgba(36,23,38,.45)'; g.stroke(); }
  g.beginPath(); g.moveTo(-60, -10); g.lineTo(-120, 10); g.lineTo(-100, -40); g.closePath(); fillInk(g, '#3f7a7c'); g.beginPath(); g.moveTo(60, -10); g.lineTo(120, 10); g.lineTo(100, -40); g.closePath(); fillInk(g, '#3f7a7c');
  g.beginPath(); g.moveTo(-55, -200); g.lineTo(-48, -330); g.lineTo(48, -330); g.lineTo(55, -200); g.closePath(); fillInk(g, '#c8943e');   // chest
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 48, -320); g.quadraticCurveTo(s * 95, -280, s * 70, -220); g.lineWidth = 26; g.strokeStyle = INK; g.stroke(); g.lineWidth = 17; g.strokeStyle = '#c8943e'; g.stroke(); }
  g.beginPath(); g.ellipse(0, -380, 46, 54, 0, 0, 7); fillInk(g, '#d0a050');
  g.beginPath(); g.moveTo(-48, -400); g.lineTo(-40, -470); g.lineTo(40, -470); g.lineTo(48, -400); g.closePath(); fillInk(g, '#e8b83a');   // tall cap
  g.beginPath(); g.arc(-16, -385, 6, 0, 7); g.arc(16, -385, 6, 0, 7); g.fillStyle = INK; g.fill();
  g.beginPath(); g.moveTo(-14, -352); g.quadraticCurveTo(0, -342, 14, -352); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(-40, -350); g.quadraticCurveTo(0, -300, 40, -350); g.lineTo(30, -330); g.quadraticCurveTo(0, -310, -30, -330); g.closePath(); fillInk(g, '#3a2a22', 4);   // beard
  return tex(c); });
const vineTex = () => once('vine', () => { const [c, g] = cv(256, 256);
  for (let i = 0; i < 9; i++) { const x = 40 + (i % 3) * 88 + (i * 13) % 20, y = 60 + Math.floor(i / 3) * 70; g.beginPath(); g.ellipse(x, y, 44, 34, i * 0.6, 0, 7); fillInk(g, i % 2 ? '#5e8a34' : '#6b9a3a', 5); }
  for (const [x, y] of [[70, 150], [180, 110], [130, 200]]) for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(x + (k % 3) * 11 - 11, y + Math.floor(k / 3) * 11, 7, 0, 7); fillInk(g, '#6a3a7a', 3); }
  return tex(c); });

// ---------------- vineyard ----------------
export const Vines: React.FC<{c: V3; rows?: number; cam: THREE.Vector3}> = ({c, rows = 4, cam}) => (<group>
  {Array.from({length: rows}, (_, r) => Array.from({length: 5}, (_, k) => { const x = c[0] - 8 + k * 4, z = c[2] - 6 - r * 3;
    return <group key={r + '-' + k}>
      <mesh geometry={G.cyl} material={col('#7a5a3a')} position={[x, 0.6, z]} scale={[0.08, 1.2, 0.08]} />
      <Card p={[x, 1.1, z]} w={1.9} h={1.5} t={vineTex()} cam={cam} />
    </group>; }))}
</group>);

// ---------------- Delilah's house (courtyard) ----------------
export const House: React.FC<{c: V3; night?: boolean; cam: THREE.Vector3; f: number}> = ({c, night, cam, f}) => {
  const wall = stoneMat('#d8c4a0', 4, 1.2), [x, , z] = c;
  return (<group>
    <mesh geometry={G.box} material={wall} position={[x, 1.6, z - 4]} scale={[12, 3.2, 0.4]} receiveShadow />
    <mesh geometry={G.box} material={wall} position={[x - 6, 1.6, z - 1]} scale={[0.4, 3.2, 6]} receiveShadow />
    <mesh geometry={G.box} material={wall} position={[x + 6, 1.6, z - 1]} scale={[0.4, 3.2, 6]} receiveShadow />
    <mesh geometry={G.plane} material={col('#4a2a1a')} position={[x + 3.2, 1.0, z - 3.78]} scale={[1.1, 2.0, 1]} />
    {/* awning over the couch */}
    <mesh geometry={G.box} material={col('#a8332a')} position={[x - 1.2, 2.7, z - 2.9]} rotation={[0.25, 0, 0]} scale={[4.4, 0.06, 2.2]} castShadow />
    {[-1, 1].map((s) => <mesh key={s} geometry={G.cyl} material={col('#8a6a48')} position={[x - 1.2 + s * 2.1, 1.3, z - 1.9]} scale={[0.09, 2.6, 0.09]} />)}
    {/* couch with cushions */}
    <mesh geometry={G.box} material={col('#8a5a3a')} position={[x - 1.2, 0.22, z - 3.1]} scale={[2.6, 0.44, 0.9]} castShadow receiveShadow />
    <mesh geometry={G.box} material={col('#d8a838')} position={[x - 1.2, 0.5, z - 3.1]} scale={[2.5, 0.14, 0.86]} />
    {[-0.8, 0.4].map((dx) => <mesh key={dx} geometry={G.sph} material={col('#a8332a')} position={[x - 1.2 + dx, 0.66, z - 3.4]} scale={[0.5, 0.3, 0.22]} />)}
    {/* pots and a lamp stand */}
    {[[4.8, -3.2], [5.2, -2.6], [-5.2, -3.3]].map(([dx, dz], i) => <mesh key={i} geometry={G.sph} material={col(i % 2 ? '#b8643a' : '#a8582e')} position={[x + dx, 0.32, z + dz]} scale={[0.5, 0.64, 0.5]} castShadow />)}
    <mesh geometry={G.cyl} material={col('#6b4a2a')} position={[x + 1.4, 0.6, z - 3.4]} scale={[0.06, 1.2, 0.06]} />
    <mesh geometry={G.sph} material={col('#c8913e')} position={[x + 1.4, 1.24, z - 3.4]} scale={[0.22, 0.12, 0.16]} />
    {night && <Glow p={[x + 1.4, 1.4, z - 3.3]} s={1.6 + 0.08 * Math.sin(f * 0.5)} col="255,180,90" op={0.95} cam={cam} />}
  </group>);
};
/** a standing loom (the third lie: "weave my seven locks into the web") */
export const Loom: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  {[-0.6, 0.6].map((x) => <mesh key={x} geometry={G.box} material={col('#7a5a3a')} position={[x, 0.85, 0]} scale={[0.1, 1.7, 0.1]} castShadow />)}
  <mesh geometry={G.box} material={col('#7a5a3a')} position={[0, 1.65, 0]} scale={[1.4, 0.1, 0.1]} />
  <mesh geometry={G.box} material={col('#7a5a3a')} position={[0, 0.35, 0]} scale={[1.3, 0.08, 0.08]} />
  <mesh geometry={G.plane} material={toon('loomweb', {color: '#e9dcc0', transparent: true, opacity: 0.85})} position={[0, 1.0, 0.01]} scale={[1.1, 1.2, 1]} />
  {Array.from({length: 6}, (_, i) => <mesh key={i} geometry={G.box} material={col(i % 2 ? '#a8332a' : '#2f6f73')} position={[0, 0.55 + i * 0.16, 0.02]} scale={[1.1, 0.04, 0.01]} />)}
</group>);
/** three bags of silver (1,100 pieces from each lord) */
export const SilverBags: React.FC<{p: V3; n: number; cam: THREE.Vector3}> = ({p, n, cam}) => (<group>
  {Array.from({length: n}, (_, i) => { const x = p[0] + (i - (n - 1) / 2) * 0.42, z = p[2] + (i % 2) * 0.12;
    return <group key={i}>
      <mesh geometry={G.sph} material={col('#c8b48a')} position={[x, 0.2, z]} scale={[0.34, 0.38, 0.34]} castShadow />
      <mesh geometry={G.cone} material={col('#c8b48a')} position={[x, 0.45, z]} scale={[0.16, 0.18, 0.16]} />
      <mesh geometry={G.cyl} material={col('#7a4a22')} position={[x, 0.39, z]} scale={[0.15, 0.04, 0.15]} />
      <mesh geometry={G.cyl} material={col('#dfe4ea')} position={[x + 0.12, 0.03, z + 0.2]} rotation={[0.1, 0, 0]} scale={[0.09, 0.02, 0.09]} />
    </group>; })}
  {n > 0 && <Glow p={[p[0], 0.45, p[2] + 0.2]} s={0.9} col="230,240,255" op={0.5} cam={cam} />}
</group>);
/** bonds round a person (kind: thin bowstrings / thick ropes / the loom web strip); k > 0: snapped, pieces fly out */
export const Bonds: React.FC<{p: V3; kind: 'string' | 'rope' | 'web'; k: number}> = ({p, kind, k}) => {
  const c = kind === 'string' ? '#8a6a3a' : kind === 'rope' ? '#d8c08a' : '#e9dcc0', th = kind === 'rope' ? 1.6 : kind === 'web' ? 1.1 : 0.7;
  const hs = kind === 'web' ? [0.7, 0.9] : kind === 'rope' ? [0.66, 0.86] : [0.6, 0.78, 0.96];
  if (k <= 0) return (<group position={p}>{hs.map((h) => <mesh key={h} geometry={G.torus} material={col(c)} position={[0, h, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.66, 0.5, th]} />)}</group>);
  if (k >= 1) return null;
  return (<group position={p}>{hs.flatMap((h, i) => Array.from({length: 6}, (_, j) => { const a = j / 6 * Math.PI * 2 + i, r = 0.35 + k * 1.6, y = h + k * 1.2 - k * k * 2.2;
    return <mesh key={i + '-' + j} geometry={G.box} material={col(c)} position={[Math.cos(a) * r, Math.max(0.03, y), Math.sin(a) * r * 0.6]} rotation={[a, a * 2, k * 6]} scale={[0.28, 0.04 * th, 0.04 * th]} />; }))}</group>);
};
/** cut locks drifting down (k 0..1) */
export const FallingLocks: React.FC<{p: V3; k: number}> = ({p, k}) => (k <= 0 ? null : <group position={p}>
  {Array.from({length: 7}, (_, i) => { const y = Math.max(0.03, 1.2 - k * 1.4 * (0.7 + (i % 3) * 0.15)), x = (i - 3) * 0.12 + Math.sin(k * 6 + i) * 0.08;
    return <mesh key={i} geometry={G.box} material={col('#1e1612')} position={[x, y, 0.2 + (i % 2) * 0.1]} rotation={[0, i, y < 0.05 ? Math.PI / 2 : 0.3 * i]} scale={[0.035, 0.22, 0.035]} />; })}
</group>);

// ---------------- Gaza prison ----------------
export const Prison: React.FC<{c: V3; cam: THREE.Vector3}> = ({c, cam}) => {
  const wall = stoneMat('#8a8478', 5, 1.6), [x, , z] = c;
  return (<group>
    <mesh geometry={G.plane} material={col('#5a5248')} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.005, z]} scale={[14, 14, 1]} receiveShadow />
    <mesh geometry={G.box} material={wall} position={[x, 2, z - 4.5]} scale={[12, 4, 0.5]} receiveShadow />
    <mesh geometry={G.box} material={wall} position={[x - 5.5, 2, z]} scale={[0.5, 4, 9]} receiveShadow />
    <mesh geometry={G.box} material={wall} position={[x + 5.5, 2, z]} scale={[0.5, 4, 9]} receiveShadow />
    {/* barred window high in the back wall, with a shaft of light */}
    <mesh geometry={G.plane} material={col('#f6e6b8')} position={[x + 1.8, 3.0, z - 4.24]} scale={[1.0, 0.8, 1]} />
    {[-0.3, 0, 0.3].map((dx) => <mesh key={dx} geometry={G.box} material={col('#2a2420')} position={[x + 1.8 + dx, 3.0, z - 4.2]} scale={[0.06, 0.8, 0.06]} />)}
    <mesh geometry={G.plane} material={mat('shaft', () => { const [cc, g] = cv(64, 256); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,240,200,.45)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
      return new THREE.MeshBasicMaterial({map: tex(cc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false}); })}
      position={[x + 1.0, 1.6, z - 2.6]} rotation={[-0.75, 0, 0.25]} scale={[1.2, 3.8, 1]} />
    <Glow p={[x + 1.8, 3.0, z - 4.1]} s={1.4} col="255,240,200" op={0.5} cam={cam} />
    {/* chains on the wall */}
    {[-3.5, -2.6].map((dx) => <mesh key={dx} geometry={G.torus} material={col('#4a4440')} position={[x + dx, 1.6, z - 4.22]} scale={[0.2, 0.2, 1]} />)}
  </group>);
};
/** grinding mill: lower stone, turning upper stone, a long push bar at angle a (rad) */
export const Mill: React.FC<{p: V3; a: number}> = ({p, a}) => (<group position={p}>
  <mesh geometry={G.cyl} material={col('#9a948a')} position={[0, 0.25, 0]} scale={[1.6, 0.5, 1.6]} castShadow receiveShadow />
  <group rotation={[0, a, 0]}>
    <mesh geometry={G.cyl} material={col('#aaa498')} position={[0, 0.7, 0]} scale={[1.3, 0.4, 1.3]} castShadow />
    <mesh geometry={G.cyl} material={col('#7a5a3a')} position={[0, 1.0, 0]} scale={[0.16, 0.6, 0.16]} />
    <mesh geometry={G.box} material={col('#7a5a3a')} position={[1.15, 0.95, 0]} scale={[2.0, 0.12, 0.12]} castShadow />
  </group>
  <mesh geometry={G.cyl} material={col('#e9dcc0')} position={[0, 0.505, 0]} scale={[1.75, 0.01, 1.75]} />
</group>);

// ---------------- Dagon's temple ----------------
export const PILLAR_H = 4.2;
const Pillar: React.FC<{p: V3; tilt: number; c?: string}> = ({p, tilt, c = '#d8c8a8'}) => (<group position={p} rotation={[0, 0, tilt]}>
  <mesh geometry={G.box} material={col('#b8a888')} position={[0, 0.15, 0]} scale={[1.0, 0.3, 1.0]} castShadow />
  <mesh geometry={G.cyl} material={col(c)} position={[0, PILLAR_H / 2, 0]} scale={[0.7, PILLAR_H - 0.5, 0.7]} castShadow receiveShadow />
  <mesh geometry={G.box} material={col('#b8a888')} position={[0, PILLAR_H - 0.12, 0]} scale={[1.1, 0.26, 1.1]} castShadow />
</group>);
/** the temple, centre c (the two middle pillars at x = ±1.1, z = c - 1.5). k: 0 standing, 0.0-0.35 pillars give, 0.35-1 roof falls; ruin: after */
export const Temple: React.FC<{c: V3; k: number; cam: THREE.Vector3}> = ({c, k, cam}) => {
  const [x, , z] = c, give = Math.min(1, k / 0.35), fall = Math.max(0, (k - 0.3) / 0.7), ff = fall * fall;
  const wall = stoneMat('#cbb894', 5, 1.4);
  const roofY = PILLAR_H + 0.2 - ff * (PILLAR_H - 0.3);
  return (<group>
    <mesh geometry={G.box} material={col('#c8b48a')} position={[x, 0.06, z - 2]} scale={[14, 0.12, 9]} receiveShadow />
    <mesh geometry={G.box} material={wall} position={[x, 2.6, z - 6.5]} scale={[14, 5.2 - ff * 2.5, 0.5]} receiveShadow />
    {/* outer colonnade */}
    {[-6, -3.8, 3.8, 6].map((dx, i) => <Pillar key={dx} p={[x + dx, 0, z - 4.5]} tilt={(i < 2 ? 1 : -1) * ff * 0.5} c="#cbb894" />)}
    {/* the two middle pillars Samson pushes apart */}
    <Pillar p={[x - 1.1, 0.12, z - 1.5]} tilt={give * 0.08 + ff * 1.1} />
    <Pillar p={[x + 1.1, 0.12, z - 1.5]} tilt={-(give * 0.08 + ff * 1.1)} />
    {/* roof / gallery slab (people watched from the roof) */}
    {fall < 1 ? <group position={[x, roofY, z - 3]} rotation={[ff * 0.25, 0, ff * 0.15]}>
      <mesh geometry={G.box} material={col('#b8a07a')} scale={[14, 0.5, 6]} castShadow />
      <mesh geometry={G.box} material={col('#a8906a')} position={[0, 0.45, 2.9]} scale={[14, 0.4, 0.2]} />
    </group> : <group>{Array.from({length: 9}, (_, i) => <mesh key={i} geometry={G.box} material={col(i % 2 ? '#b8a07a' : '#a8906a')} position={[x - 5 + i * 1.25, 0.3 + (i % 3) * 0.2, z - 3 + ((i * 37) % 5) - 2]} rotation={[i, i * 0.7, i * 1.3]} scale={[1.6, 0.5, 1.2]} castShadow />)}</group>}
    {/* Dagon at the back */}
    {fall < 0.6 && <><mesh geometry={G.box} material={col('#b8a888')} position={[x, 0.5, z - 6.0]} scale={[1.8, 1.0, 1.0]} /><Card p={[x, 2.7 - ff * 3, z - 5.9]} w={2.2} h={3.5} t={dagonTex()} cam={cam} rz={ff * 1.2} /></>}
    {/* banners */}
    {[-4.9, 4.9].map((dx) => fall < 0.5 && <mesh key={dx} geometry={G.plane} material={col('#2f6f73')} position={[x + dx, 3.0, z - 6.2]} scale={[1.0, 2.2, 1]} />)}
  </group>);
};
