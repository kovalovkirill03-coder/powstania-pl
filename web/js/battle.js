// ================= Battle map: terrain + generator (shared by hex engine) =================
// Terrain: c = movement cost multiplier, cv = cover (0..1), blk = blocks sight, hill = elevation
const TER = {
  g: { c: 1, cv: 0 },          // grass / meadow
  f: { c: 1.1, cv: .1 },       // fields
  F: { c: 1.8, cv: .45, blk: 1 }, // forest
  s: { c: 2.6, cv: 0 },        // swamp / ford
  w: { c: Infinity, cv: 0 },   // water
  b: { c: .8, cv: 0 },         // bridge
  r: { c: .7, cv: 0 },         // road
  h: { c: 2, cv: .55, blk: 1 },// house / farmstead
  H: { c: 1.3, cv: .15, hill: 1 }, // hill
  o: { c: 1.5, cv: .7 },       // earthworks / redoubt / barricade
  u: { c: 1.7, cv: .5, blk: 1 },// ruins
  t: { c: .8, cv: .05 },       // street / square
  R: { c: 1, cv: .05 },        // railway
  W: { c: Infinity, cv: 0 },   // wall (impassable)
};
function rng(seed) { let a = seed >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash2(x, y, s) { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }

function genMap(spec) {
  const W = spec.w || 40, H = spec.h || 26, seed = spec.seed || 1, R = rng(seed);
  const g = new Array(W * H).fill(spec.base || 'g');
  const ok = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  const get = (x, y) => g[y * W + x];
  const set = (x, y, v) => { if (ok(x, y)) g[y * W + x] = v; };
  function blob(cx, cy, r, code, dens, keep) {
    for (let y = Math.floor(cy - r - 2); y <= cy + r + 2; y++) for (let x = Math.floor(cx - r - 2); x <= cx + r + 2; x++) {
      if (!ok(x, y)) continue;
      const d = Math.hypot(x + .5 - cx, y + .5 - cy) / r + (hash2(x, y, seed) - .5) * .55;
      if (d < 1 && (dens == null || hash2(x, y, seed + 7) < dens)) {
        const cur = get(x, y);
        if (keep && keep.includes(cur)) continue;
        set(x, y, code);
      }
    }
  }
  function line(pts, code, wdt, over) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      const n = Math.ceil(Math.hypot(x2 - x1, y2 - y1) * 3);
      for (let k = 0; k <= n; k++) {
        const x = x1 + (x2 - x1) * k / n, y = y1 + (y2 - y1) * k / n;
        const rr = (wdt || 1) / 2;
        for (let yy = Math.floor(y - rr); yy <= Math.floor(y + rr - .01); yy++) for (let xx = Math.floor(x - rr); xx <= Math.floor(x + rr - .01); xx++) {
          if (!ok(xx, yy)) continue;
          over(xx, yy);
        }
      }
    }
  }
  for (const f of (spec.f || [])) {
    const k = f[0];
    if (k === 'forest') blob(f[1], f[2], f[3], 'F', f[4], ['w', 'r', 'b', 'R']);
    else if (k === 'swamp') blob(f[1], f[2], f[3], 's', f[4], ['w', 'r', 'b', 'R']);
    else if (k === 'hill') blob(f[1], f[2], f[3], 'H', null, ['w', 'r', 'b', 'R', 'h', 'F']);
    else if (k === 'field') blob(f[1], f[2], f[3], 'f', null, ['w', 'r', 'b', 'R', 'h', 'F', 'H', 's']);
    else if (k === 'lake') blob(f[1], f[2], f[3], 'w');
    else if (k === 'ruins') blob(f[1], f[2], f[3], 'u', f[4] || .6, ['w', 't', 'r']);
    else if (k === 'village') {
      const [, cx, cy, r, dens] = f;
      for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
        if (!ok(x, y)) continue;
        const d = Math.hypot(x + .5 - cx, y + .5 - cy) / r + (hash2(x, y, seed + 3) - .5) * .5;
        if (d < 1 && !['w', 'r', 'b', 'R'].includes(get(x, y))) set(x, y, hash2(x, y, seed + 11) < (dens || .45) ? 'h' : 'g');
      }
    }
    else if (k === 'river') line(f[1], 'w', f[2] || 1, (x, y) => { if (get(x, y) !== 'b') set(x, y, 'w'); });
    else if (k === 'road') line(f[1], 'r', 1, (x, y) => { const c = get(x, y); set(x, y, c === 'w' || c === 'b' ? 'b' : c === 'R' ? 'R' : 'r'); });
    else if (k === 'street') line(f[1], 't', f[2] || 1, (x, y) => { const c = get(x, y); set(x, y, c === 'w' || c === 'b' ? 'b' : 't'); });
    else if (k === 'rail') line(f[1], 'R', 1, (x, y) => set(x, y, 'R'));
    else if (k === 'ford') blob(f[1], f[2], f[3] || 1, 's');
    else if (k === 'bridge') { for (let d = -2; d <= 2; d++) { const x = f[1] + (f[3] === 'h' ? d : 0), y = f[2] + (f[3] === 'h' ? 0 : d); if (ok(x, y) && get(x, y) === 'w') set(x, y, 'b'); } }
    else if (k === 'town') {
      const [, x1, y1, x2, y2, ruin, sx, sy] = f, gx = sx || 5, gy = sy || 4;
      for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) {
        if (!ok(x, y) || get(x, y) === 'w' || get(x, y) === 'b' || get(x, y) === 'R') continue;
        const street = (x - x1) % gx === 0 || (y - y1) % gy === 0;
        if (street) set(x, y, 't');
        else set(x, y, ruin && hash2(x, y, seed + 5) < ruin ? 'u' : (hash2(x, y, seed + 9) < .08 ? 't' : 'h'));
      }
    }
    else if (k === 'fort') { const [, x1, y1, x2, y2] = f; for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) if (x === x1 || x === x2 || y === y1 || y === y2) set(x, y, 'o'); }
    else if (k === 'trench') line(f[1], 'o', 1, (x, y) => { if (get(x, y) !== 'w') set(x, y, 'o'); });
    else if (k === 'rect') { const [, x1, y1, x2, y2, c] = f; for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) set(x, y, c); }
    else if (k === 'tile') set(f[1], f[2], f[3]);
    else if (k === 'trees') { for (let i = 0; i < f[1]; i++) { const x = Math.floor(R() * W), y = Math.floor(R() * H); if (['g', 'f'].includes(get(x, y))) set(x, y, 'F'); } }
  }
  return { W, H, g, winter: !!spec.winter, urban: !!spec.urban };
}
function tAt(m, x, y) { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= m.W || y >= m.H) return 'W'; return m.g[y * m.W + x]; }

let B = null;
const DIFF = [{ e: .75, p: 1.15 }, { e: 1, p: 1 }, { e: 1.25, p: .9 }, { e: 1.5, p: .82 }];

// ---------- sound ----------
let AC = null, sndOn = true, lastSnd = 0;
function sfx(kind, u) {
  if (!sndOn || typeof window === 'undefined' || !window.AudioContext) return;
  if (B && B.headless) return;
  const now = performance.now(); if (kind !== 'cannon' && now - lastSnd < 70) return; lastSnd = now;
  try {
    if (!AC) AC = new AudioContext();
    const len = kind === 'cannon' ? .7 : kind === 'charge' ? .5 : kind === 'mg' ? .35 : .14;
    const buf = AC.createBuffer(1, Math.floor(AC.sampleRate * len), AC.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const t = i / d.length; let env = Math.pow(1 - t, kind === 'cannon' ? 2.5 : 4);
      if (kind === 'mg') env = (Math.floor(t * 7) % 2 ? .15 : 1) * (1 - t);
      d[i] = (Math.random() * 2 - 1) * env;
    }
    const src = AC.createBufferSource(); src.buffer = buf;
    const f = AC.createBiquadFilter(); f.type = kind === 'cannon' ? 'lowpass' : 'bandpass'; f.frequency.value = kind === 'cannon' ? 260 : kind === 'charge' ? 500 : 1400 + Math.random() * 600;
    const gn = AC.createGain(); gn.gain.value = kind === 'cannon' ? .6 : kind === 'charge' ? .12 : .16;
    src.connect(f); f.connect(gn); gn.connect(AC.destination); src.start();
  } catch (e) { }
}
