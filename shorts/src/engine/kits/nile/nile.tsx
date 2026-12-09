// ENGINE kit "nile": Exodus 2 for the flat-character / 3D-toon look (reuses the "elah" cards / glow and the "babel" palms / mud houses).
//   The Nile with reeds and bathing steps, the little basket (ark of bulrushes) that floats with the baby inside,
//   a Hebrew mud-brick home, Pharaoh's columned hall with a throne, pyramids far away.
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
const G = {box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 18), plane: new THREE.PlaneGeometry(1, 1), sph: new THREE.SphereGeometry(0.5, 20, 14),
  cone: new THREE.ConeGeometry(0.5, 1, 4), hemi: new THREE.SphereGeometry(0.5, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2)};

export const INK = '#241726';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; g.lineJoin = 'round'; g.lineCap = 'round'; return [c, g] as const; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const memo = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = memo.get(k); if (!t) { t = f(); memo.set(k, t); } return t; };
type Gx = CanvasRenderingContext2D;
const fillInk = (g: Gx, c: string, lw = 7) => { g.fillStyle = c; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); };

/** papyrus clump (card, base at the bottom) */
const reedTex = (v: number) => once('reed' + v, () => { const [c, g] = cv(256, 384); g.translate(128, 378);
  for (let i = 0; i < 7; i++) { const x = (i - 3) * 22 + (v * 7) % 11, h = 230 + ((i * 53 + v * 31) % 110), lean = (i - 3) * 9;
    g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + lean * 0.3, -h * 0.5, x + lean, -h); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.lineWidth = 6; g.strokeStyle = i % 2 ? '#5e8a34' : '#6b9a3a'; g.stroke();
    g.save(); g.translate(x + lean, -h); for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(k * 9, -26 + Math.abs(k) * 4); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.lineWidth = 4; g.strokeStyle = '#8ab04a'; g.stroke(); } g.restore(); }
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-70 + i * 28, 0); g.quadraticCurveTo(-64 + i * 28, -50, -50 + i * 26, -80); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.lineWidth = 5; g.strokeStyle = '#7a9a3a'; g.stroke(); }
  return tex(c); });
/** the baby lying in the basket, seen from above-front (crying: open mouth, tears) */
export const babyTex = (cry: boolean) => once('baby' + cry, () => { const [c, g] = cv(256, 192); g.translate(128, 100);
  g.beginPath(); g.ellipse(-20, 20, 92, 52, 0, 0, 7); fillInk(g, '#f2ead6', 6);
  g.lineWidth = 4; g.strokeStyle = 'rgba(36,23,38,.35)'; for (const x of [-80, -50, -20]) { g.beginPath(); g.moveTo(x, -20); g.quadraticCurveTo(x + 18, 20, x, 62); g.stroke(); }
  g.beginPath(); g.arc(50, -6, 48, 0, 7); fillInk(g, '#b07a4e', 6);
  g.beginPath(); g.arc(50, -12, 52, Math.PI * 1.05, Math.PI * 1.95); g.lineWidth = 16; g.strokeStyle = '#f2ead6'; g.stroke(); g.lineWidth = 4; g.strokeStyle = INK; g.beginPath(); g.arc(50, -12, 60, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
  if (cry) {
    for (const x of [34, 66]) { g.beginPath(); g.moveTo(x - 9, -14); g.quadraticCurveTo(x, -6, x + 9, -14); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
    g.beginPath(); g.ellipse(50, 16, 13, 11, 0, 0, 7); fillInk(g, '#7a2a2a', 4);
    for (const x of [28, 72]) { g.beginPath(); g.moveTo(x, -6); g.quadraticCurveTo(x - 6, 10, x, 18); g.quadraticCurveTo(x + 6, 10, x, -6); g.fillStyle = '#8ac8f0'; g.fill(); }
  } else {
    for (const x of [34, 66]) { g.beginPath(); g.arc(x, -10, 6, 0, 7); g.fillStyle = INK; g.fill(); }
    g.beginPath(); g.arc(50, 10, 9, 0.2, Math.PI - 0.2); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  }
  g.fillStyle = 'rgba(232,110,100,.3)'; for (const x of [22, 78]) { g.beginPath(); g.ellipse(x, 6, 9, 6, 0, 0, 7); g.fill(); }
  return tex(c); });
const pyramidTex = () => once('pyr', () => { const [c, g] = cv(512, 256);
  for (const [x, w, h, cc] of [[150, 240, 180, '#d8b878'], [360, 180, 130, '#d0b070'], [460, 100, 70, '#c8a868']] as [number, number, number, string][]) {
    g.beginPath(); g.moveTo(x - w / 2, 250); g.lineTo(x, 250 - h); g.lineTo(x + w / 2, 250); g.closePath(); fillInk(g, cc, 5);
    g.beginPath(); g.moveTo(x, 250 - h); g.lineTo(x + w / 2, 250); g.lineTo(x + w * 0.1, 250); g.closePath(); g.fillStyle = 'rgba(120,80,40,.25)'; g.fill(); }
  return tex(c); });
const glyphTex = () => once('glyph', () => { const [c, g] = cv(512, 128); g.fillStyle = '#e8d8b0'; g.fillRect(0, 0, 512, 128);
  g.fillStyle = '#2f5aa8'; g.fillRect(0, 0, 512, 14); g.fillRect(0, 114, 512, 14); g.fillStyle = '#a8332a'; g.fillRect(0, 16, 512, 6); g.fillRect(0, 106, 512, 6);
  g.lineWidth = 5; g.strokeStyle = INK;
  for (let i = 0; i < 8; i++) { const x = 30 + i * 62; g.save(); g.translate(x, 64);
    if (i % 4 === 0) { g.beginPath(); g.ellipse(0, 0, 18, 10, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fillStyle = INK; g.fill(); }
    else if (i % 4 === 1) { g.beginPath(); g.moveTo(-14, 24); g.lineTo(0, -24); g.lineTo(14, 24); g.stroke(); g.beginPath(); g.moveTo(-8, 4); g.lineTo(8, 4); g.stroke(); }
    else if (i % 4 === 2) { g.beginPath(); g.arc(0, -10, 10, 0, 7); g.stroke(); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 26); g.moveTo(-12, 10); g.lineTo(12, 10); g.stroke(); }
    else { g.beginPath(); g.moveTo(-16, 16); g.quadraticCurveTo(0, -30, 16, 16); g.stroke(); g.beginPath(); g.moveTo(-18, 22); g.lineTo(18, 22); g.stroke(); }
    g.restore(); }
  const t = tex(c); t.wrapS = THREE.RepeatWrapping; return t; });
const glyphMat = (rx: number) => mat('gm' + rx, () => { const t = glyphTex().clone(); t.repeat.set(rx, 1); t.needsUpdate = true; return lookToon({side: THREE.DoubleSide, map: t}); });

// ---------------- the river ----------------
export const RIVER_Z = -4;   // the near bank (water toward -z)
export const Nile: React.FC<{x0: number; x1: number; f: number; dusk?: boolean; blood?: number}> = ({x0, x1, f, dusk, blood = 0}) => {
  const w = x1 - x0, cx = (x0 + x1) / 2, bk = Math.round(Math.max(0, Math.min(1, blood)) * 10) / 10;
  const bl = (c: string, r: string) => (bk > 0 ? '#' + new THREE.Color(c).lerp(new THREE.Color(r), bk).getHexString() : c);
  return (<group>
    <mesh geometry={G.plane} material={col(bl(dusk ? '#6a78b0' : '#5a9ac8', '#9a1a1a'))} rotation={[-Math.PI / 2, 0, 0]} position={[cx, -0.12, RIVER_Z - 16]} scale={[w, 32, 1]} />
    <mesh geometry={G.plane} material={col(bl(dusk ? '#8a96c4' : '#7ab4d8', '#b8302a'))} rotation={[-Math.PI / 2, 0, 0]} position={[cx, -0.115, RIVER_Z - 1.6]} scale={[w, 3.2, 1]} />
    {/* sloping mud bank */}
    <mesh geometry={G.box} material={col('#a88a5a')} position={[cx, -0.09, RIVER_Z + 0.1]} rotation={[0.08, 0, 0]} scale={[w, 0.1, 0.8]} receiveShadow />
    {/* ripples */}
    {Array.from({length: 14}, (_, i) => { const x = x0 + ((i * 37 + f * 0.04) % w), z = RIVER_Z - 2 - (i % 5) * 2.6;
      return <mesh key={i} geometry={G.plane} material={col(bl(dusk ? '#c8b8d8' : '#a8d4ee', '#d85a4a'))} rotation={[-Math.PI / 2, 0, 0]} position={[x, -0.11, z]} scale={[1.2, 0.08, 1]} />; })}
  </group>);
};
export const Reeds: React.FC<{p: V3; n?: number; s?: number; cam: THREE.Vector3}> = ({p, n = 4, s = 1, cam}) => (<group>
  {Array.from({length: n}, (_, i) => <Card key={i} p={[p[0] + (i - (n - 1) / 2) * 0.9 * s, (1.25 - 0.18) * s, p[2] - (i % 2) * 0.4]} w={1.5 * s} h={2.25 * s} t={reedTex(i + Math.round(p[0]))} cam={cam} />)}
</group>);
/** the basket (ark of bulrushes): p at the water line; float bobs it; lid 0..1 opens; baby: none / asleep / crying */
export const Ark: React.FC<{p: V3; f: number; float?: boolean; lid?: number; baby?: 'sleep' | 'cry' | null; cam: THREE.Vector3; s?: number}> = ({p, f, float, lid = 0, baby = 'sleep', cam, s = 1}) => {
  const bob = float ? 0.03 * Math.sin(f * 0.12) : 0, rz = float ? 0.04 * Math.sin(f * 0.09) : 0;
  return (<>{baby && lid > 0.4 && <Card p={[p[0], p[1] + bob + 0.34 * s, p[2] + 0.02]} w={0.56 * s} h={0.42 * s} t={babyTex(baby === 'cry')} cam={cam} />}
  <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, 0.2, rz]} scale={[s, s, s]}>
    <mesh geometry={G.sph} material={col('#b8924a')} position={[0, 0.12, 0]} scale={[0.78, 0.36, 0.48]} castShadow />
    <mesh geometry={G.cyl} material={col('#3a2a1e')} position={[0, 0.2, 0]} scale={[0.66, 0.04, 0.38]} />
    {[-0.24, -0.08, 0.08, 0.24].map((x) => <mesh key={x} geometry={G.box} material={col('#9a7a3a')} position={[x, 0.2, 0]} scale={[0.03, 0.1, 0.46]} />)}
    {/* lid hinged at the back */}
    <group position={[0, 0.24, -0.2]} rotation={[-lid * 1.6, 0, 0]}><mesh geometry={G.hemi} material={col('#c8a058')} position={[0, 0, 0.2]} scale={[0.74, 0.22, 0.44]} castShadow /></group>
  </group></>);
};

// ---------------- places ----------------
export const HebrewHome: React.FC<{c: V3; night?: boolean; cam: THREE.Vector3; f: number}> = ({c, night, cam, f}) => {
  const [x, , z] = c;
  return (<group>
    <mesh geometry={G.box} material={col('#c8a070')} position={[x, 1.4, z - 3.5]} scale={[10, 2.8, 0.4]} receiveShadow />
    <mesh geometry={G.box} material={col('#b8905e')} position={[x - 5, 1.4, z - 1]} scale={[0.4, 2.8, 5]} receiveShadow />
    <mesh geometry={G.plane} material={col('#3a2418')} position={[x + 2.6, 0.9, z - 3.28]} scale={[0.9, 1.8, 1]} />
    <mesh geometry={G.plane} material={col('#f6e6b8')} position={[x - 1.6, 1.9, z - 3.28]} scale={[0.7, 0.5, 1]} />
    <mesh geometry={G.box} material={col('#8a6a48')} position={[x - 2.6, 0.2, z - 2.8]} scale={[1.6, 0.4, 0.8]} castShadow />
    {[[-3.8, -2.9], [3.6, -2.8]].map(([dx, dz], i) => <mesh key={i} geometry={G.sph} material={col('#b8643a')} position={[x + dx, 0.3, z + dz]} scale={[0.46, 0.6, 0.46]} castShadow />)}
    {/* a bundle of bulrushes for the basket */}
    {[0, 1, 2, 3, 4].map((i) => <mesh key={i} geometry={G.cyl} material={col(i % 2 ? '#8a9a4a' : '#7a8a3a')} position={[x + 1.4 + i * 0.07, 0.04, z - 1.9 + i * 0.03]} rotation={[0, 0.3, Math.PI / 2]} scale={[0.05, 1.4, 0.05]} />)}
    {night && <Glow p={[x - 1.6, 1.9, z - 3.2]} s={1.2} col="255,190,100" op={0.6} cam={cam} />}
  </group>);
};
/** Pharaoh's hall: painted walls, lotus columns, a gold throne on a dais at the back (seat at (c.x, 0.5, c.z - 3)) */
export const Palace: React.FC<{c: V3}> = ({c}) => {
  const [x, , z] = c;
  return (<group>
    <mesh geometry={G.box} material={col('#d8c8a0')} position={[x, 0.03, z]} scale={[16, 0.06, 12]} receiveShadow />
    <mesh geometry={G.box} material={col('#e8dcc0')} position={[x, 2.4, z - 5]} scale={[16, 4.8, 0.4]} receiveShadow />
    <mesh geometry={G.plane} material={glyphMat(4)} position={[x, 2.9, z - 4.78]} scale={[16, 1.0, 1]} />
    {[-7, -4.4, 4.4, 7].map((dx) => <group key={dx}>
      <mesh geometry={G.cyl} material={col('#e8dcc0')} position={[x + dx, 2.1, z - 3.6]} scale={[0.7, 4.2, 0.7]} castShadow />
      <mesh geometry={G.cyl} material={col('#3f8a8c')} position={[x + dx, 4.0, z - 3.6]} scale={[0.95, 0.4, 0.95]} />
      <mesh geometry={G.cyl} material={col('#e8b83a')} position={[x + dx, 0.6, z - 3.6]} scale={[0.76, 0.14, 0.76]} />
    </group>)}
    {/* dais + throne */}
    <mesh geometry={G.box} material={col('#c8b48a')} position={[x, 0.15, z - 3.2]} scale={[3.4, 0.3, 2.0]} receiveShadow />
    <mesh geometry={G.box} material={col('#e8b83a')} position={[x, 0.55, z - 3.3]} scale={[1.1, 0.5, 0.8]} castShadow />
    <mesh geometry={G.box} material={col('#e8b83a')} position={[x, 1.25, z - 3.7]} scale={[1.1, 1.5, 0.14]} castShadow />
    <mesh geometry={G.box} material={col('#2f5aa8')} position={[x, 1.35, z - 3.62]} scale={[0.8, 1.1, 0.02]} />
    {[-1.4, 1.4].map((dx) => <mesh key={dx} geometry={G.cone} material={col('#3f8a8c')} position={[x + dx, 0.9, z - 2.6]} scale={[0.5, 1.8, 0.5]} />)}
  </group>);
};
export const Pyramids: React.FC<{p: V3; cam: THREE.Vector3; s?: number}> = ({p, cam, s = 1}) => <Card p={p} w={40 * s} h={20 * s} t={pyramidTex()} cam={cam} />;
/** bathing steps down into the water */
export const Steps: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  {[0, 1, 2].map((i) => <mesh key={i} geometry={G.box} material={col('#d8c8a0')} position={[0, -0.04 - i * 0.04, -i * 0.45]} scale={[2.4, 0.08, 0.5]} receiveShadow />)}
</group>);
/** a small bag of pay (wages) */
export const Wages: React.FC<{p: V3; cam: THREE.Vector3}> = ({p, cam}) => (<group>
  <mesh geometry={G.sph} material={col('#c8b48a')} position={[p[0], 0.16, p[2]]} scale={[0.3, 0.32, 0.3]} castShadow />
  <mesh geometry={G.cyl} material={col('#7a4a22')} position={[p[0], 0.32, p[2]]} scale={[0.13, 0.04, 0.13]} />
  <Glow p={[p[0], 0.35, p[2] + 0.1]} s={0.8} col="255,230,140" op={0.6} cam={cam} />
</group>);
