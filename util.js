import * as THREE from 'three';
export const rng = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), a = x - xi, b = y - yi, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (hash(xi, yi) * (1 - u) + hash(xi + 1, yi) * u) * (1 - v) + (hash(xi, yi + 1) * (1 - u) + hash(xi + 1, yi + 1) * u) * v; };
export const fbm = (x, y, o = 5) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * vn(x, y); x = x * 2.03 + 17; y = y * 2.03 + 9; a *= .5; } return s; };
export const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
export function tex(w, h, draw, srgb = true) { const t = new THREE.CanvasTexture(canvas(w, h, draw)); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; return t; }
export function lotus(g, x, y, r, cols = ['#fff1f6', '#ff9ec2', '#e23b77']) {
  g.save(); g.translate(x, y); g.lineWidth = r * .045; g.strokeStyle = '#7a0f38';
  [[-72, .85], [72, .85], [-46, 1.02], [46, 1.02], [-22, 1.12], [22, 1.12], [0, 1.2]].forEach(([a, l]) => { g.save(); g.rotate(a * Math.PI / 180); const gr = g.createLinearGradient(0, 0, 0, -r * l); gr.addColorStop(0, cols[0]); gr.addColorStop(.5, cols[1]); gr.addColorStop(1, cols[2]); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-r * .42, -r * .4, -r * .28, -r * .85, 0, -r * l); g.bezierCurveTo(r * .28, -r * .85, r * .42, -r * .4, 0, 0); g.fill(); g.stroke(); g.lineWidth = r * .02; g.beginPath(); g.moveTo(0, -r * .15); g.lineTo(0, -r * l * .8); g.stroke(); g.lineWidth = r * .045; g.restore(); });
  g.fillStyle = '#ffc220'; g.beginPath(); g.arc(0, 0, r * .13, Math.PI, 0); g.fill(); g.restore();
}
// Paint wear: chips showing metal and rust, scratches, and grime toward the bottom.
export function wear(c, w, h, R, { chips = 60, edge = 1, grime = .25, scale = 1 } = {}) {
  const blob = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); const n = 9; for (let i = 0; i <= n; i++) { const a = i / n * 7, k = r * (.6 + R() * .6); c.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k * .8); } c.fill(); };
  for (let i = 0; i < chips; i++) { const e = R() < .72 * edge, side = Math.floor(R() * 4); let x = R() * w, y = R() * h; if (e) { if (side === 0) y = R() * 14 * scale; if (side === 1) y = h - R() * 14 * scale; if (side === 2) x = R() * 14 * scale; if (side === 3) x = w - R() * 14 * scale; } const r = (1.5 + R() * R() * 9) * scale; blob(x, y, r * 1.35, 'rgba(60,24,10,.55)'); blob(x, y, r, ['#7a3516', '#8f4a22', '#5a2a14', '#a45a2a'][Math.floor(R() * 4)]); if (R() < .3) { const g = c.createLinearGradient(0, y, 0, y + 50 * scale); g.addColorStop(0, 'rgba(120,58,22,.45)'); g.addColorStop(1, 'rgba(120,58,22,0)'); c.fillStyle = g; c.fillRect(x - r * .5, y, r, 50 * scale); } }
  for (let i = 0; i < 26; i++) { c.strokeStyle = `rgba(255,255,255,${.05 + R() * .12})`; c.lineWidth = (.5 + R()) * scale; const x = R() * w, y = R() * h, a = R() * 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 60 * scale, y + Math.sin(a) * 30 * scale); c.stroke(); }
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,.08)'); g.addColorStop(.5, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(40,24,8,${grime})`); c.fillStyle = g; c.fillRect(0, 0, w, h);
}
