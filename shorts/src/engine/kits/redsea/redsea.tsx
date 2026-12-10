// ENGINE kit "redsea": Exodus 13-15 for the flat-character / 3D-toon look.
//   The Red Sea that parts into two walls of water, Egyptian chariots (a wheel can come off), the pillar of cloud / fire, a far-off crowd.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {Card, Glow} from '../elah/elah';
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
void Flames; void basic; void mixC; void yawTo; void R; void Box; void Cyl;

// ---------------- the sea ----------------
/** the sea from the near shore z0 back to the far shore z1 (z1 < z0), centred on x = cx, w wide.
 *  k 0..1 opens a dry channel ch wide along z with a wall of water on each side; crash 0..1 throws foam as it closes. */
export const Sea: React.FC<{cx: number; z0: number; z1: number; w?: number; ch?: number; k: number; crash?: number; f: number; night?: boolean}> =
  ({cx, z0, z1, w = 140, ch = 6, k, crash = 0, f, night}) => {
  const d = z0 - z1, zc = (z0 + z1) / 2, hw = ch / 2, side = (w - ch) / 2, H = 3.4 * k;
  const deep = col(night ? '#2c4278' : '#3f7fc0'), shallow = col(night ? '#3a5690' : '#5a9ad0'), lite = col(night ? '#6a82b8' : '#9ccbec'), foam = col(night ? '#c8d4ec' : '#eef8ff');
  const open = k > 0.2;
  return (<group>
    {[-1, 1].map((s) => <mesh key={s} geometry={G.plane} material={deep} rotation={[-Math.PI / 2, 0, 0]} position={[cx + s * (hw + side / 2), -0.12, zc]} scale={[side, d, 1]} />)}
    {/* the near and far shallows */}
    {[-1, 1].map((s) => <mesh key={'n' + s} geometry={G.plane} material={shallow} rotation={[-Math.PI / 2, 0, 0]} position={[cx + s * (hw + side / 2), -0.115, z0 - 1.4]} scale={[side, 2.8, 1]} />)}
    {open ? <mesh geometry={G.plane} material={col('#a88c60')} rotation={[-Math.PI / 2, 0, 0]} position={[cx, -0.1, zc]} scale={[ch + 1.6, d, 1]} receiveShadow />
      : <mesh geometry={G.plane} material={deep} rotation={[-Math.PI / 2, 0, 0]} position={[cx, -0.12, zc]} scale={[ch + 0.02, d, 1]} />}
    {/* banks */}
    <mesh geometry={G.box} material={col('#a88a5a')} position={[cx, -0.09, z0 + 0.1]} rotation={[0.08, 0, 0]} scale={[w, 0.1, 0.8]} receiveShadow />
    <mesh geometry={G.box} material={col('#a88a5a')} position={[cx, -0.09, z1 - 0.1]} rotation={[-0.08, 0, 0]} scale={[w, 0.1, 0.8]} receiveShadow />
    {/* the two walls of water */}
    {H > 0.05 && [-1, 1].map((s) => { const x = cx + s * (hw + 0.5);
      return (<group key={'w' + s}>
        <mesh geometry={G.box} material={deep} position={[x, H / 2 - 0.1, zc]} scale={[1.0, H, d]} />
        {[0.25, 0.5, 0.75].map((y, i) => <mesh key={i} geometry={G.box} material={lite} position={[x - s * 0.505, H * y + 0.06 * Math.sin(f * 0.1 + i), zc]} scale={[0.02, 0.07, d]} />)}
        <mesh geometry={G.box} material={foam} position={[x, H - 0.05, zc]} scale={[1.1, 0.16, d]} />
        <mesh geometry={G.box} material={shallow} position={[x + s * 3, H * 0.4 - 0.1, zc]} scale={[5, H * 0.8, d]} />
      </group>); })}
    {/* foam thrown up as the sea crashes back */}
    {crash > 0.01 && crash < 0.99 && Array.from({length: 26}, (_, i) => { const z = z0 - 2 - (i / 25) * (d - 4), x = cx + ((i * 37) % 10 - 5) * 0.5, up = Math.sin(crash * Math.PI);
      return <mesh key={'f' + i} geometry={G.sph} material={foam} position={[x, 0.6 + up * (1.6 + (i % 4) * 0.5), z]} scale={[1.4 * up + 0.2, 0.8 * up + 0.1, 1.4 * up + 0.2]} />; })}
    {/* ripples */}
    {Array.from({length: 18}, (_, i) => { const x = cx - w / 2 + ((i * 41 + f * 0.05) % w), z = z0 - 2 - (i % 6) * (d / 6);
      if (open && Math.abs(x - cx) < hw + 4) return null;
      return <mesh key={'r' + i} geometry={G.plane} material={lite} rotation={[-Math.PI / 2, 0, 0]} position={[x, -0.105, z]} scale={[1.4, 0.09, 1]} />; })}
  </group>);
};

// ---------------- chariots ----------------
/** an Egyptian war chariot with its horse and driver, side view facing +x, feet at y = 300 of 320 */
export const chariotTex = (frame: number, wheel: boolean) => once('char' + frame + wheel, () => { const [c, g] = cv(512, 320); g.translate(256, 300);
  const legs = frame ? [[-30, 20], [10, -18], [-14, 16], [26, -22]] : [[-10, -16], [30, 18], [6, -20], [-24, 14]];
  // horse
  for (const [i, [a, b]] of legs.entries()) { const x0 = i < 2 ? 70 : 170; g.beginPath(); g.moveTo(x0 + (i % 2) * 14, -120); g.lineTo(x0 + a, -60); g.lineTo(x0 + a + b, 0); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#7a4a2a'; g.stroke(); }
  g.beginPath(); ell(g, 120, -150, 86, 40); fillInk(g, '#8a5a3a');
  g.beginPath(); g.moveTo(170, -175); g.lineTo(215, -245); g.lineTo(245, -230); g.lineTo(205, -150); g.closePath(); fillInk(g, '#8a5a3a');
  g.beginPath(); ell(g, 238, -240, 34, 18, 0.5); fillInk(g, '#8a5a3a');
  g.beginPath(); g.arc(240, -250, 4, 0, 7); g.fillStyle = INK; g.fill();
  g.beginPath(); g.moveTo(205, -255); g.lineTo(190, -290); g.lineTo(220, -270); g.closePath(); fillInk(g, '#c8302a', 5);   // plume
  g.beginPath(); g.moveTo(36, -160); g.quadraticCurveTo(10, -150, 14, -100); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  // pole + chariot
  g.beginPath(); g.moveTo(-60, -95); g.lineTo(70, -140); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  // driver
  g.beginPath(); g.moveTo(-110, -150); g.lineTo(-90, -230); g.lineTo(-70, -150); g.closePath(); fillInk(g, '#f4f0e4', 6);
  g.beginPath(); g.arc(-90, -250, 22, 0, 7); fillInk(g, '#a86a42', 6);
  g.beginPath(); g.moveTo(-114, -258); g.quadraticCurveTo(-90, -290, -66, -258); g.lineTo(-62, -236); g.lineTo(-118, -236); g.closePath(); fillInk(g, '#2f5aa8', 6);
  g.beginPath(); g.moveTo(-84, -200); g.lineTo(-30, -185); g.lineTo(170, -175); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(-160, -150); g.lineTo(-40, -150); g.lineTo(-50, -80); g.lineTo(-150, -80); g.closePath(); fillInk(g, '#d8a83a');
  g.beginPath(); g.moveTo(-150, -130); g.lineTo(-48, -130); g.lineWidth = 6; g.strokeStyle = '#2f5aa8'; g.stroke();
  if (wheel) { g.beginPath(); g.arc(-100, -58, 56, 0, 7); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#b8862a'; g.stroke();
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + frame * 0.5; g.beginPath(); g.moveTo(-100, -58); g.lineTo(-100 + Math.cos(a) * 52, -58 + Math.sin(a) * 52); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); } }
  return tex(c); });
export const wheelTex = () => once('wheel', () => { const [c, g] = cv(128, 128); g.translate(64, 64);
  g.beginPath(); g.arc(0, 0, 56, 0, 7); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#b8862a'; g.stroke();
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 52, Math.sin(a) * 52); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  return tex(c); });
/** a chariot (p = ground point under its middle); run animates the gallop; wheel false = the wheel came off (tilts, sinks a little) */
export const Chariot: React.FC<{p: V3; cam: THREE.Vector3; f: number; face?: 1 | -1; s?: number; run?: boolean; wheel?: boolean; tilt?: number}> = ({p, cam, f, face = 1, s = 1, run = true, wheel = true, tilt = 0}) => {
  const w = 2.8 * s, h = w * 320 / 512, fr = run ? Math.floor(f / 4) % 2 : 0, bob = run ? 0.03 * Math.sin(f * 0.8) : 0;
  return <Card p={[p[0], p[1] + h * (0.5 - 20 / 320) + bob - (wheel ? 0 : 0.12 * s), p[2]]} w={w} h={h} t={chariotTex(fr, wheel)} cam={cam} flipX={face < 0} rz={tilt * face} />;
};
/** a loose chariot wheel (rolling: roll = rotation in radians) */
export const Wheel: React.FC<{p: V3; cam: THREE.Vector3; roll: number; s?: number}> = ({p, cam, roll, s = 1}) => <Card p={[p[0], p[1] + 0.32 * s, p[2]]} w={0.64 * s} h={0.64 * s} t={wheelTex()} cam={cam} rz={roll} />;

// ---------------- the pillar of cloud / fire ----------------
export const pillarTex = (k: 'cloud' | 'fire', fr: number) => once('pil' + k + fr, () => { const [c, g] = cv(256, 768), rnd = R(fr * 31 + (k === 'fire' ? 7 : 3));
  for (let i = 0; i < 22; i++) { const y = 740 - i * 33, r = 44 + i * 2.2 + rnd() * 16, x = 128 + (rnd() - 0.5) * 30 + Math.sin(i * 0.7 + fr) * 8;
    g.beginPath(); g.arc(x, y, r, 0, 7);
    if (k === 'cloud') { g.fillStyle = i % 3 ? '#f4f6fa' : '#dfe4ee'; g.fill(); }
    else { const gr = g.createRadialGradient(x, y, 4, x, y, r); gr.addColorStop(0, '#fff2a0'); gr.addColorStop(0.5, '#ffb030'); gr.addColorStop(1, 'rgba(230,80,20,0.0)'); g.fillStyle = gr; g.fill(); } }
  if (k === 'cloud') { g.globalCompositeOperation = 'destination-over'; for (let i = 0; i < 22; i++) { const y = 740 - i * 33, r = 48 + i * 2.2; g.beginPath(); g.arc(128, y, r + 4, 0, 7); g.fillStyle = 'rgba(160,170,190,0.6)'; g.fill(); } }
  return tex(c); });
/** the pillar standing on the ground at p, h metres tall */
export const Pillar: React.FC<{p: V3; kind: 'cloud' | 'fire'; cam: THREE.Vector3; f: number; h?: number; op?: number}> = ({p, kind, cam, f, h = 8, op = 1}) => {
  if (op <= 0.01) return null;
  const fr = Math.floor(f / 6) % 3;
  return (<group>
    <Card p={[p[0], p[1] + h / 2 - 0.2, p[2]]} w={h / 2.2} h={h} t={pillarTex(kind, fr)} cam={cam} op={op} add={kind === 'fire'} />
    {kind === 'fire' && <Glow p={[p[0], p[1] + h * 0.45, p[2]]} s={h * 0.9} col="255,170,80" op={0.55 * op} cam={cam} />}
  </group>);
};

// ---------------- a far-off crowd ----------------
export const crowdTex = (seed: number) => once('crowd' + seed, () => { const [c, g] = cv(1024, 256), rnd = R(seed * 13 + 5);
  const robes = ['#c8b89a', '#8a6a4a', '#6a7aa8', '#a85a4a', '#d8c8a0', '#7a8a5a', '#b8904a'];
  for (let row = 0; row < 3; row++) for (let i = 0; i < 26; i++) { const x = 20 + i * 38 + rnd() * 16 + row * 12, y = 250 - row * 14, s = 0.9 - row * 0.12;
    g.beginPath(); g.moveTo(x - 13 * s, y); g.lineTo(x - 9 * s, y - 70 * s); g.lineTo(x + 9 * s, y - 70 * s); g.lineTo(x + 13 * s, y); g.closePath(); fillInk(g, robes[Math.floor(rnd() * robes.length)], 4);
    g.beginPath(); g.arc(x, y - 82 * s, 13 * s, 0, 7); fillInk(g, rnd() > 0.5 ? '#8a5a3a' : '#a8724a', 4); }
  return tex(c); });
/** a row of far-off people (a multitude); p = ground centre, w wide */
export const Crowd: React.FC<{p: V3; cam: THREE.Vector3; w?: number; seed?: number; f?: number; bob?: boolean}> = ({p, cam, w = 7, seed = 1, f = 0, bob}) => {
  const h = w / 4, b = bob ? 0.05 * Math.abs(Math.sin(f * 0.25 + seed)) : 0;
  return <Card p={[p[0], p[1] + h / 2 - 0.03 + b, p[2]]} w={w} h={h} t={crowdTex(seed)} cam={cam} />;
};
