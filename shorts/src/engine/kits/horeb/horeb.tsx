// ENGINE kit "horeb": Exodus 3-4 for the flat-character / 3D-toon look (reuses elah, carmel flames).
//   The mountain of God (rocky slopes), the burning bush that is not consumed, sandals on the ground, the staff that becomes a snake, desert dunes.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {Card, Glow, Bush, Hill, Rock} from '../elah/elah';
import {Flames} from '../carmel/carmel';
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

/** cartoon snake coiled, raising its head (facing +x), bottom at y = 236 of 256 */
export const snakeTex = (fr = 0) => once('snake' + fr, () => { const [c, g] = cv(384, 256); g.translate(192, 236);
  g.beginPath(); ell(g, -40, -24, 110, 26); fillInk(g, '#6b8a3a');
  g.beginPath(); ell(g, -30, -40, 70, 18); fillInk(g, '#7a9a44');
  const sw = fr ? 10 : -6;
  g.beginPath(); g.moveTo(20, -40); g.bezierCurveTo(90, -50, 60, -130 + sw, 110, -150 + sw); g.lineWidth = 34; g.strokeStyle = INK; g.stroke(); g.lineWidth = 26; g.strokeStyle = '#7a9a44'; g.stroke();
  g.beginPath(); ell(g, 128, -156 + sw, 34, 22, 0.2); fillInk(g, '#7a9a44');
  g.fillStyle = 'rgba(240,220,120,.6)'; for (let i = 0; i < 6; i++) { g.beginPath(); ell(g, -120 + i * 34, -26, 8, 5); g.fill(); }
  g.beginPath(); g.arc(136, -164 + sw, 6, 0, 7); g.fillStyle = INK; g.fill();
  g.beginPath(); g.moveTo(160, -150 + sw); g.lineTo(186, -146 + sw); g.lineTo(178, -138 + sw); g.moveTo(186, -146 + sw); g.lineTo(184, -156 + sw); g.lineWidth = 4; g.strokeStyle = '#d0302a'; g.stroke();
  return tex(c); });
export const Snake: React.FC<{p: V3; cam: THREE.Vector3; f: number; k?: number; face?: 1 | -1}> = ({p, cam, f, k = 1, face = 1}) => {
  if (k <= 0.01) return null;
  const w = 1.1 * k, h = w * 256 / 384;
  return <Card p={[p[0], p[1] + h * (0.5 - 20 / 256), p[2]]} w={w} h={h} t={snakeTex(Math.floor(f / 8) % 2)} cam={cam} flipX={face < 0} />;
};
/** a dropped staff lying on the ground */
export const StaffDown: React.FC<{p: V3; ry?: number}> = ({p, ry = 0.3}) => <Cyl p={[p[0], 0.03, p[2]]} r={0.025} h={1.5} m={col('#9a6a3a')} rot={[0, ry, Math.PI / 2]} />;
/** a pair of sandals on the ground */
export const Sandals: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  {[-0.08, 0.08].map((x) => <group key={x}><Box p={[x, 0.012, 0]} s={[0.1, 0.024, 0.26]} m={col('#8a5a32')} /><Box p={[x, 0.04, -0.02]} s={[0.11, 0.012, 0.03]} m={col('#5a3a22')} /></group>)}
</group>);
/** the mountain of God: a big rocky massif behind the stage (centre c), with boulders */
export const Mountain: React.FC<{c: V3}> = ({c}) => (<group>
  <Hill p={[c[0] + 4, 0, c[2] - 55]} w={70} h={22} d={30} c="#8a7a6a" />
  <Hill p={[c[0] - 22, 0, c[2] - 36]} w={30} h={7} d={14} c="#a89070" />
  <Hill p={[c[0] + 24, 0, c[2] - 38]} w={34} h={8} d={16} c="#9a8466" />
  <Hill p={[c[0] + 1, 0, c[2] - 8]} w={24} h={2.2} d={6} c="#ae9676" />
  {[[-5, -5, 1.6], [4.6, -4.4, 1.2], [-3.2, -6.4, 1.0], [6.4, -6.8, 1.8], [-7.6, -2.6, 1.1], [3.2, 1.4, 0.7]].map(([x, z, s], i) => <Rock key={i} p={[c[0] + x, 0, c[2] + z]} s={s} c={i % 2 ? '#a09684' : '#948a78'} />)}
</group>);
/** the burning bush: k = flames 0..1 (the bush never burns away), pulse = the glow when God speaks */
export const BurningBush: React.FC<{p: V3; k: number; f: number; cam: THREE.Vector3; pulse?: number}> = ({p, k, f, cam, pulse = 0}) => (<group>
  <Bush p={p} s={1.3} />
  <Flames p={[p[0], p[1] + 0.05, p[2] + 0.05]} k={k} f={f} cam={cam} s={0.75} />
  {pulse > 0.01 && <Glow p={[p[0], p[1] + 1.0, p[2] + 0.2]} s={3.5 + 2.5 * pulse} col="255,230,160" op={0.55 * pulse} cam={cam} />}
</group>);
/** soft sand dunes (for the desert road) */
export const Dunes: React.FC<{c: V3}> = ({c}) => (<group>
  {[[-12, -14, 18, 2.4], [6, -18, 24, 3.2], [20, -10, 14, 1.8], [-24, -8, 16, 2.0], [0, -30, 40, 5]].map(([x, z, w, h], i) => <Hill key={i} p={[c[0] + x, 0, c[2] + z]} w={w} h={h} d={w * 0.5} c={i % 2 ? '#dcbc80' : '#d2b076'} />)}
</group>);
