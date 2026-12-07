// ENGINE kit "elah": Canvas2D painted textures for 1 Samuel 17 (Valley of Elah, Bethlehem pasture, Saul's tent) + flat 2D
// animal / effect cards (sheep, lion, bear, dust, bonk stars, light beam, tally marks). Same rules as the barrio kit:
// flat colours, dark warm ink (#241726), medium brightness, no crushed blacks.
import * as THREE from 'three';
export const INK = '#241726';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; g.lineJoin = 'round'; g.lineCap = 'round'; return [c, g] as const; };
const tex = (c: HTMLCanvasElement, aniso = 4) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; };
const rep = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t; };
const R = (s: number) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const memo = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = memo.get(k); if (!t) { t = f(); memo.set(k, t); } return t; };
type G = CanvasRenderingContext2D;
const fillInk = (g: G, col: string, lw = 7) => { g.fillStyle = col; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); };
const ell = (g: G, x: number, y: number, rx: number, ry: number, r = 0) => g.ellipse(x, y, rx, ry, r, 0, Math.PI * 2);

// ---------- ground / surfaces (tileable) ----------
export const dryGround = (base = '#c9a774') => once('dg' + base, () => { const [c, g] = cv(256, 256), rnd = R(7);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i++) { g.fillStyle = rnd() > 0.5 ? 'rgba(110,80,40,.14)' : 'rgba(255,240,200,.16)'; g.beginPath(); ell(g, rnd() * 256, rnd() * 256, 2 + rnd() * 6, 1 + rnd() * 3, rnd() * 3); g.fill(); }
  for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(140,120,100,.55)'; g.beginPath(); ell(g, rnd() * 256, rnd() * 256, 2 + rnd() * 3, 1.5 + rnd() * 2); g.fill(); }
  return rep(tex(c)); });
export const dryGrass = (base = '#a89a52') => once('dgr' + base, () => { const [c, g] = cv(256, 256), rnd = R(17);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 700; i++) { const x = rnd() * 256, y = rnd() * 256, h = 5 + rnd() * 9; g.strokeStyle = ['rgba(90,80,30,.5)', 'rgba(230,210,130,.55)', 'rgba(120,130,50,.45)'][i % 3]; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 4, y - h); g.stroke(); }
  return rep(tex(c)); });
export const water = () => once('wt', () => { const [c, g] = cv(256, 256), rnd = R(41);
  g.fillStyle = '#5aa6b8'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 2.5; const x = rnd() * 256, y = rnd() * 256; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - 4, x + 22, y); g.stroke(); }
  return rep(tex(c)); });
export const stoneWall = () => once('sw', () => { const [c, g] = cv(256, 256), rnd = R(23);
  g.fillStyle = '#8a7e6a'; g.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 8; row++) for (let x = -20 + (row % 2) * 18; x < 256; x += 34 + rnd() * 10) {
    const y = row * 32 + 2, w = 30 + rnd() * 8, h = 27; g.beginPath(); g.roundRect(x, y, w, h, 8);
    g.fillStyle = ['#cbbd9c', '#bfb090', '#d6c9a8', '#b8a888'][Math.floor(rnd() * 4)]; g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(36,23,38,.6)'; g.stroke();
    g.fillStyle = 'rgba(255,250,230,.25)'; g.fillRect(x + 4, y + 3, w - 10, 4); }
  return rep(tex(c)); });
export const tentCloth = (a: string, b: string) => once('tc' + a + b, () => { const [c, g] = cv(256, 256);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(i * 32, 0, 32, 256); }
  g.fillStyle = 'rgba(36,23,38,.15)'; for (let i = 0; i < 8; i++) g.fillRect(i * 32, 0, 2, 256);
  g.fillStyle = 'rgba(255,255,255,.08)'; for (let y = 0; y < 256; y += 6) g.fillRect(0, y, 256, 2);
  return rep(tex(c)); });
export const rug = () => once('rug', () => { const [c, g] = cv(512, 320);
  g.fillStyle = '#8a2a22'; g.fillRect(0, 0, 512, 320); g.fillStyle = '#e8b83a'; g.fillRect(16, 16, 480, 288); g.fillStyle = '#a8332a'; g.fillRect(30, 30, 452, 260);
  g.fillStyle = '#2f5f73'; for (let x = 60; x < 460; x += 70) { g.beginPath(); g.moveTo(x, 160); g.lineTo(x + 30, 110); g.lineTo(x + 60, 160); g.lineTo(x + 30, 210); g.closePath(); g.fill(); }
  g.strokeStyle = '#f2e3c0'; g.lineWidth = 4; g.strokeRect(44, 44, 424, 232);
  return tex(c); });

// ---------- sky ----------
export type SkyK = 'day' | 'morning' | 'evening' | 'night' | 'drought' | 'noon' | 'storm';
const SKIES: Record<SkyK, [string, string, string, number]> = {
  day: ['#4f8fd6', '#9cc8ee', '#f4e6c4', 0], morning: ['#7fa8dc', '#f6c8a0', '#fbe8c0', 0],
  evening: ['#3a3f86', '#d0607a', '#f6a860', 0], night: ['#0a0f2e', '#1b2a5c', '#3a4a78', 1300],
  drought: ['#c8a868', '#f0d8a0', '#f8ecc8', 0], noon: ['#6aa0d8', '#c8e0f4', '#fff4d8', 0], storm: ['#3a4250', '#6a7484', '#9aa2ae', 0],
};
export const skyTex = (k: SkyK) => once('sky' + k, () => { const [top, mid, bot, stars] = SKIES[k], [c, g] = cv(2048, 1024), rnd = R(55);
  const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, top); gr.addColorStop(0.42, mid); gr.addColorStop(0.5, bot); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < stars; i++) { const y = rnd() * 460; g.fillStyle = `rgba(255,250,230,${0.4 + rnd() * 0.6})`; g.beginPath(); g.arc(rnd() * 2048, y, 0.8 + rnd() * 1.6, 0, 7); g.fill(); }
  if (k !== 'night' && k !== 'drought') { g.fillStyle = k === 'storm' ? 'rgba(60,66,80,.7)' : 'rgba(255,255,255,.55)'; for (let i = 0; i < 9; i++) { const x = rnd() * 2048, y = 150 + rnd() * 230, w = 60 + rnd() * 90; for (let j = 0; j < 5; j++) { g.beginPath(); ell(g, x + j * w * 0.35, y - Math.sin(j / 4 * Math.PI) * 14, w * 0.3, 18); g.fill(); } } }
  return tex(c); });
export const glow = (col = '255,190,110') => once('gl' + col, () => { const [c, g] = cv(128, 128), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, `rgba(${col},1)`); gr.addColorStop(0.35, `rgba(${col},.45)`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); });
/** soft vertical light beam (God's help in the flashback) */
export const beam = () => once('beam', () => { const [c, g] = cv(256, 512);
  const gx = g.createLinearGradient(0, 0, 256, 0); gx.addColorStop(0, 'rgba(255,240,190,0)'); gx.addColorStop(0.5, 'rgba(255,240,190,.85)'); gx.addColorStop(1, 'rgba(255,240,190,0)');
  g.fillStyle = gx; g.beginPath(); g.moveTo(90, 0); g.lineTo(166, 0); g.lineTo(240, 512); g.lineTo(16, 512); g.closePath(); g.fill();
  const gy = g.createLinearGradient(0, 0, 0, 512); gy.addColorStop(0, 'rgba(0,0,0,0)'); gy.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gy; g.fillRect(0, 380, 256, 132);
  return tex(c); });

// ---------- story cards ----------
/** tally marks scratched on a post: n strokes (groups of five) */
export const tallyTex = (n: number) => once('tally' + n, () => { const [c, g] = cv(256, 512), rnd = R(3);
  g.fillStyle = '#9a6a3a'; g.fillRect(0, 0, 256, 512); g.fillStyle = 'rgba(60,30,10,.25)'; for (let i = 0; i < 9; i++) g.fillRect(i * 30 + rnd() * 10, 0, 3, 512);
  g.strokeStyle = '#f4e6c8'; g.lineWidth = 7; let k = 0;
  for (let grp = 0; grp < 8 && k < n; grp++) { const gx = grp % 2 ? 140 : 30, gy = 30 + Math.floor(grp / 2) * 118;
    for (let j = 0; j < 5 && k < n; j++, k++) { g.beginPath(); if (j < 4) { g.moveTo(gx + j * 22, gy); g.lineTo(gx + j * 22 + 3, gy + 80); } else { g.moveTo(gx - 10, gy + 70); g.lineTo(gx + 84, gy + 12); } g.stroke(); } }
  return tex(c); });
export const dustTex = () => once('dust', () => { const [c, g] = cv(512, 256), rnd = R(91);
  for (let i = 0; i < 26; i++) { const x = 60 + rnd() * 390, y = 120 + rnd() * 100, r = 26 + rnd() * 46; g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = ['#e0cc9e', '#d2bc8a', '#ead9b0'][i % 3]; g.fill(); }
  g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(36,23,38,.12)'; g.fillRect(0, 190, 512, 66);
  return tex(c); });
export const bonkTex = () => once('bonk', () => { const [c, g] = cv(512, 512);
  const star = (x: number, y: number, r: number, col: string) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); fillInk(g, col, 6); };
  g.strokeStyle = '#fff3b0'; g.lineWidth = 14; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(256 + Math.cos(a) * 70, 256 + Math.sin(a) * 70); g.lineTo(256 + Math.cos(a) * 140, 256 + Math.sin(a) * 140); g.stroke(); }
  star(256, 256, 80, '#ffd84a'); star(120, 130, 40, '#fff3b0'); star(400, 150, 34, '#ffd84a'); star(390, 390, 42, '#fff3b0'); star(110, 380, 30, '#ffd84a');
  return tex(c); });

// ---------- animals (flat cards, facing +x; anchored at the feet centre) ----------
export type AnimalK = 'sheep' | 'lion' | 'bear' | 'lionleap';
export const animalTex = (k: AnimalK, frame = 0) => once('an' + k + frame, () => { const [c, g] = cv(512, 384); g.translate(256, 360);
  const legs = (xs: number[], top: number, len: number, col: string, w = 16) => xs.forEach((x, i) => { const sw = frame ? (i % 2 ? 10 : -10) : 0; g.beginPath(); g.moveTo(x, top); g.lineTo(x + sw, top + len); g.lineWidth = w + 7; g.strokeStyle = INK; g.stroke(); g.lineWidth = w; g.strokeStyle = col; g.stroke(); });
  if (k === 'sheep') {
    legs([-70, -35, 40, 75], -70, 70, '#3a2a2c', 12);
    g.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; g.moveTo(Math.cos(a) * 110 + 36, -125 + Math.sin(a) * 62); g.arc(Math.cos(a) * 100, -125 + Math.sin(a) * 55, 36, 0, 7); } fillInk(g, '#f6f0e2', 8);
    g.beginPath(); ell(g, 0, -125, 104, 58); g.fillStyle = '#f6f0e2'; g.fill();
    g.fillStyle = 'rgba(200,190,210,.5)'; g.beginPath(); ell(g, 10, -95, 90, 22); g.fill();
    g.beginPath(); ell(g, 118, -150, 34, 44, 0.3); fillInk(g, '#3a2a2c', 7); g.beginPath(); ell(g, 92, -178, 24, 11, -0.6); fillInk(g, '#3a2a2c', 6);
    g.beginPath(); g.arc(128, -160, 6, 0, 7); g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.arc(130, -160, 3, 0, 7); g.fillStyle = INK; g.fill();
    g.beginPath(); for (let i = 0; i < 4; i++) g.arc(112 + i * 6 - 10, -194, 14, 0, 7); g.fillStyle = '#f6f0e2'; g.fill();
  } else if (k === 'lion' || k === 'lionleap') {
    const leap = k === 'lionleap';
    if (leap) { g.rotate(-0.35); g.translate(0, -40); }
    legs(leap ? [-90, -60, 60, 95] : [-80, -45, 45, 80], -80, leap ? 90 : 80, '#d8a050', 20);
    g.beginPath(); g.moveTo(-110, -120); g.quadraticCurveTo(-190, -150, -175, -210); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.lineWidth = 7; g.strokeStyle = '#d8a050'; g.stroke();
    g.beginPath(); ell(g, -178, -214, 14, 18); fillInk(g, '#7a3b1a', 5);
    g.beginPath(); ell(g, -5, -120, 120, 52); fillInk(g, '#d8a050', 8);
    g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 78 : 92; g.lineTo(110 + Math.cos(a) * r, -170 + Math.sin(a) * r); } g.closePath(); fillInk(g, '#9a4a1e', 8);
    g.beginPath(); ell(g, 118, -168, 50, 48); fillInk(g, '#e8b860', 7);
    g.beginPath(); ell(g, 140, -150, 26, 18); fillInk(g, '#f2d8a0', 5); g.beginPath(); ell(g, 156, -158, 9, 7); g.fillStyle = INK; g.fill();
    g.beginPath(); g.moveTo(118, -188); g.lineTo(140, -194); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(130, -182, 6, 0, 7); g.fillStyle = INK; g.fill();
    if (leap) { g.beginPath(); g.moveTo(128, -138); g.lineTo(160, -132); g.lineTo(150, -122); g.closePath(); fillInk(g, '#6a1e2a', 4); }
  } else {
    legs([-80, -40, 45, 85], -85, 85, '#5a3a24', 28);
    g.beginPath(); ell(g, 0, -145, 130, 80); fillInk(g, '#6b4628', 8);
    g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); ell(g, -20, -185, 80, 24); g.fill();
    g.beginPath(); ell(g, 120, -195, 58, 54); fillInk(g, '#6b4628', 7);
    for (const x of [92, 150]) { g.beginPath(); g.arc(x, -240, 18, 0, 7); fillInk(g, '#6b4628', 6); g.beginPath(); g.arc(x, -240, 8, 0, 7); g.fillStyle = '#a87a52'; g.fill(); }
    g.beginPath(); ell(g, 160, -180, 28, 22); fillInk(g, '#b08458', 5); g.beginPath(); ell(g, 182, -186, 10, 8); g.fillStyle = INK; g.fill();
    g.beginPath(); g.moveTo(118, -212); g.lineTo(142, -206); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(132, -200, 6, 0, 7); g.fillStyle = INK; g.fill();
    g.beginPath(); g.moveTo(150, -166); g.lineTo(176, -162); g.lineWidth = 6; g.stroke();
  }
  return tex(c); });
