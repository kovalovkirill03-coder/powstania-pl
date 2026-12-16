// ================= Hex battle view: pixel-art rendering, animation playback, input, HUD =================
const HV = { W: 28, RS: 24, H: 32, M: 14, TOP: 46, K: 3 };   // K: scene supersampling for the painted art   // hex pixel size, row step, margins
const BV = { cv: null, ctx: null, sc: null, sctx: null, terr: null, own: null, SW: 0, SH: 0, s: 2, ox: 0, oy: 0, raf: 0, last: 0, ptrs: new Map(), pinch: null, onEnd: null,
  ds: new Map(), evq: [], anim: null, fx: [], corpses: [], hover: -1, pend: null, R: null, Rkey: '', spd: 1, aiT: 0, endT: 0, ended: false, qKey: '', banner: null, userCam: false };

// ---------- geometry ----------
function hxX(i) { return hC(i) * HV.W + HV.W / 2 + (hR(i) & 1) * HV.W / 2 + HV.M; }
function hxY(i) { return hR(i) * HV.RS + HV.H / 2 + HV.M + HV.TOP; }
function buildOwn() {
  const C = B.map.C, R = B.map.R; BV.SW = C * HV.W + HV.W / 2 + HV.M * 2; BV.SH = (R - 1) * HV.RS + HV.H + HV.M * 2 + HV.TOP;
  const own = new Int32Array(BV.SW * BV.SH).fill(-1);
  for (let y = 0; y < BV.SH; y++) for (let x = 0; x < BV.SW; x++) {
    const r0 = Math.round((y - HV.M - HV.TOP - HV.H / 2) / HV.RS); let best = -1, bd = 1e9;
    for (let r = r0 - 1; r <= r0 + 1; r++) { if (r < 0 || r >= R) continue; const c0 = Math.round((x - HV.M - HV.W / 2 - (r & 1) * HV.W / 2) / HV.W);
      for (let c = c0 - 1; c <= c0 + 1; c++) { if (c < 0 || c >= C) continue; const i = r * C + c, dx = x + .5 - hxX(i), dy = (y + .5 - hxY(i)); const d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } } }
    if (best >= 0) { const dx = Math.abs(x + .5 - hxX(best)), dy = Math.abs(y + .5 - hxY(best)); if (dx <= HV.W / 2 && dy <= HV.H / 2 - dx * (HV.H / 4) / (HV.W / 2) + .01) own[y * BV.SW + x] = best; }
  }
  BV.own = own;
  // one hex shape (relative pixel offsets) for highlights
  const mid = hIdx(C >> 1, (R >> 1) | 1), px = [], cx = Math.floor(hxX(mid)), cy = Math.floor(hxY(mid));
  for (let y = cy - 18; y <= cy + 18; y++) for (let x = cx - 16; x <= cx + 16; x++) if (own[y * BV.SW + x] === mid) px.push([x - cx, y - cy]);
  BV.shape = px; BV.shapeSet = new Set(px.map(([x, y]) => x + ',' + y));
  BV.edge = px.filter(([x, y]) => !BV.shapeSet.has((x + 1) + ',' + y) || !BV.shapeSet.has((x - 1) + ',' + y) || !BV.shapeSet.has(x + ',' + (y + 1)) || !BV.shapeSet.has(x + ',' + (y - 1)));
  BV.hexC = new Map();
}
function hexSprite(fill, edge, edgeOnly) {
  const key = fill + '|' + edge + '|' + edgeOnly; let cv = BV.hexC.get(key); if (cv) return cv;
  cv = document.createElement('canvas'); cv.width = 34; cv.height = 38; const c = cv.getContext('2d');
  if (!edgeOnly && fill) { c.fillStyle = fill; for (const [x, y] of BV.shape) c.fillRect(x + 17, y + 19, 1, 1); }
  if (edge) { c.fillStyle = edge; for (const [x, y] of BV.edge) c.fillRect(x + 17, y + 19, 1, 1); }
  BV.hexC.set(key, cv); return cv;
}
function drawHex(c, i, fill, edge, edgeOnly) { c.drawImage(hexSprite(fill, edge, edgeOnly), Math.floor(hxX(i)) - 17, Math.floor(hxY(i)) - 19); }

// ---------- terrain (painted once) ----------
const TPAL = {
  g: ['#47712a', '#4c7a2c', '#55862f', '#5e9034'], f: ['#98883e', '#a89848', '#b8a654'], F: ['#365a20', '#3c6424', '#44702a'], s: ['#3e5e40', '#4a6a46', '#557650'],
  w: ['#2c5688', '#34619a', '#3d6ca6'], b: ['#2c5688', '#34619a'], H: ['#6c9a40', '#78a64a', '#84b052'], o: ['#7a6240', '#8a7048', '#9a8050'],
  u: ['#6a645c', '#7a746a', '#86806f'], t: ['#7c766c', '#8a8478', '#969082'], W: ['#3a3430', '#4a4440'],
};
const TPALW = {
  g: ['#d2dade', '#dde4e8', '#e8eef2', '#f2f6f8'], f: ['#cfd4d0', '#d8dcd8', '#e2e6e2'], F: ['#c8d2d6', '#d4dce0', '#dee6ea'], s: ['#a8b8b8', '#b8c4c0', '#c4d0cc'],
  w: ['#7a9ab0', '#8aa8bc', '#9ab4c6'], b: ['#7a9ab0', '#8aa8bc'], H: ['#e4eaee', '#eef2f4', '#f8fafb'], o: ['#988a78', '#a89a88', '#b8aa98'],
  u: ['#989488', '#a8a49c', '#b4b0a8'], t: ['#aaa69e', '#b8b4ac', '#c4c0b8'], W: ['#4a4440', '#5a544e'],
};
function vnoise(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, sm = t => t * t * (3 - 2 * t);
  const a = pxH(xi, yi, s), b = pxH(xi + 1, yi, s), c = pxH(xi, yi + 1, s), d = pxH(xi + 1, yi + 1, s), u = sm(xf), v = sm(yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function paintTerrain() {
  const m = B.map, win = m.winter, PAL = win ? TPALW : TPAL, SW = BV.SW, SH = BV.SH, own = BV.own;
  const cv = document.createElement('canvas'); cv.width = SW; cv.height = SH; const c = cv.getContext('2d');
  const id = c.createImageData(SW, SH), d = id.data, seed = (B.spec.map && B.spec.map.seed) || 1;
  const base = k => (k === 'r' || k === 'R') ? 'g' : k === 'h' ? (m.urban ? 't' : 'g') : k;
  const set = (x, y, col) => { const [r, g, b] = pxHex(col), o = (y * SW + x) * 4; d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255; };
  const terAt = (x, y) => { if (x < 0 || y < 0 || x >= SW || y >= SH) return null; const i = own[y * SW + x]; return i < 0 ? null : m.g[i]; };
  const HZ = HV.M + HV.TOP - 8, mix = (a, b, t) => { const A = pxHex(a), Bc = pxHex(b); return '#' + A.map((v, q) => Math.round(v + (Bc[q] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const SKY = m.urban ? ['#7c7a76', '#d8c4a0', '#8a8480', '#5a5450', '#4a4440'] : win ? ['#8496a8', '#dde4ea', '#8c9fb4', '#cdd8e2', '#5e7078'] : ['#5f8fc4', '#cfe0dc', '#7c98a4', '#5a7a4c', '#3c5a2e'];
  const shade = (col, f) => { const [r, g, b] = pxHex(col); return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v * f))).toString(16).padStart(2, '0')).join(''); };
  const nearest = (x, y) => { for (let r = 1; r < 60; r += 2) for (const [dx, dy] of [[0, r], [0, -r], [r, 0], [-r, 0], [r, r], [-r, r], [r, -r], [-r, -r]]) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < SW && yy < SH && own[yy * SW + xx] >= 0) return own[yy * SW + xx]; } return -1; };
  for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) {
    // sky, distant hills and a tree line above the field
    if (y < HZ) {
      let col = mix(SKY[0], SKY[1], Math.pow(y / HZ, 1.4));
      const cl = vnoise(x / 26, y / 7, seed + 61) * .7 + vnoise(x / 9, y / 4, seed + 62) * .3; if (y < HZ - 16 && cl > .6) col = mix(col, win ? '#f4f6f8' : '#f6f4ec', Math.min(1, (cl - .6) * 4));
      const far = HZ - 20 + vnoise(x / 46, 0, seed + 3) * 14, near = HZ - 9 + vnoise(x / 23, 1, seed + 4) * 8;
      if (y > far) col = mix(SKY[2], SKY[1], .25 * (1 - (y - far) / 20));
      if (m.urban) {   // city skyline: blocks of houses, now and then a church spire, smoke over modern battles
        const bx = x >> 3, top = HZ - 7 - Math.floor(pxH(bx, 0, seed + 8) * 11), spire = pxH(bx, 1, seed + 8) < .12, sx = bx * 8 + 4;
        if (y >= top) col = (y - top) % 4 === 2 && (x & 3) === 1 && pxH(x, y, 9) < .5 ? '#c8a860' : shade(SKY[3], .85 + pxH(bx, 2, seed) * .3);
        if (spire && y >= top - 9 && y < top && Math.abs(x - sx) <= (y - top + 9) / 4) col = SKY[4];
        if ((B.spec.era || 1800) >= 1900 && y < top && vnoise(x / 7, y / 5 - x / 40, seed + 70) > .62) col = mix(col, '#4a4644', .55);
      } else {
        if (y > near) col = shade(SKY[3], .9 + vnoise(x / 6, y / 3, seed + 5) * .2);
        if (y > HZ - 4 && pxH(x >> 1, (y - HZ) >> 1, seed + 6) < .55) col = SKY[4];
      }
      set(x, y, col); continue;
    }
    let i = own[y * SW + x];
    const jx = x + Math.round((vnoise(x / 8, y / 8, seed + 21) - .5) * 12), jy = y + Math.round((vnoise(x / 8, y / 8, seed + 37) - .5) * 12);
    const j = jx >= 0 && jy >= 0 && jx < SW && jy < SH ? own[jy * SW + jx] : -1, rim = i < 0;
    if (j >= 0 && m.g[j] !== 'w' && m.g[j] !== 'b' && (i < 0 || (m.g[i] !== 'w' && m.g[i] !== 'b'))) i = j;
    if (i < 0) i = nearest(x, y); if (i < 0) { set(x, y, '#2a2418'); continue; }
    const k = base(m.g[i]), pal = PAL[k] || PAL.g, n = vnoise(x / 9, y / 6, seed) * .7 + vnoise(x / 3, y / 2, seed + 7) * .22 + pxH(x, y, seed) * .12;
    let col = pal[Math.min(pal.length - 1, Math.floor(n * pal.length * .92))];
    if (k === 'f') col = pal[((x + (y >> 1) * 3) >> 1) % 3 === 0 ? 0 : (y & 3) === 0 ? 2 : 1];
    if (k === 't') col = ((x >> 2) + (y >> 1) * 0 + ((y >> 2) & 1) * 2) % 4 === 0 || (y & 3) === 0 ? pxSh(pal[1], -.18) : pal[(pxH(x >> 2, y >> 2, 1) * 3) | 0];
    if (k === 'w' || k === 'b') { if (pxH(x >> 2, y, seed + 2) < .06 && (x & 3) !== 3) col = win ? '#c8dce8' : '#6a9ac8'; }
    if (k === 's' && vnoise(x / 3, y / 3, seed + 5) > .62) col = win ? '#9ab0c0' : '#3a5a6a';
    if (k === 'g' && !win && pxH(x, y, seed + 9) < .012) col = ['#e8d050', '#e8e8e0', '#c85a8a'][(pxH(x, y, 4) * 3) | 0];
    // hill shading: dark lower rim, light top rim
    if (k === 'H') { const dn = terAt(x, y + 2), up = terAt(x, y - 2); if (dn && dn !== 'H') col = win ? '#c8d0d6' : '#4e7a2c'; else if (up && up !== 'H') col = win ? '#ffffff' : '#9cc066'; }
    // shoreline
    if (k !== 'w' && k !== 'b') { for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const t = terAt(x + dx, y + dy); if (t === 'w') { col = win ? '#e8eef0' : '#c8b070'; break; } } }
    if ((k === 'g' || k === 'H') && !win) { const tf = pxH(x, y, seed + 13); if (tf < .05) col = shade(col, .78); else if (pxH(x, y + 1, seed + 13) < .05) col = shade(col, 1.18); }
    let f = .84 + vnoise(x / 52, y / 40, seed + 50) * .28;            // broad patches of light and shade
    f *= 1 - .22 * Math.max(0, 1 - Math.min(x, SW - 1 - x, SH - 1 - y) / 30);   // soft vignette at the edges
    if (rim) f *= .9;
    set(x, y, shade(col, f));
  }
  // hex grid (soft)
  for (let y = 1; y < SH - 1; y++) for (let x = 1; x < SW - 1; x++) {
    const i = own[y * SW + x]; if (i < 0) continue;
    if ((own[y * SW + x + 1] !== i || own[(y + 1) * SW + x] !== i) ) { const o = (y * SW + x) * 4, g = ((x + y) & 1) ? .8 : .88; d[o] *= g; d[o + 1] *= g; d[o + 2] *= g; }
  }
  c.putImageData(id, 0, 0);
  const p = pxPen(c);
  // roads, bridges, rails: thick pixel strokes between neighbouring cells
  const stamp = (x0, y0, x1, y1, r, col) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let k = 0; k <= n; k++) { const x = Math.round(x0 + (x1 - x0) * k / n), y = Math.round(y0 + (y1 - y0) * k / n); p.R(x - r, y - r + (r > 1 ? 0 : 0), r * 2 + 1, r * 2 + 1, col); } };
  // roads, bridges and rails follow the finer tile map so they run smoothly across the hexes
  const N = m.C * m.R, tm = B.tile, TX = x => HV.M + 14 * x + 14, TY = y => HV.M + HV.TOP + 12 * y + 10;
  const tat0 = (x, y) => (x < 0 || y < 0 || x >= tm.W || y >= tm.H) ? null : tm.g[y * tm.W + x];
  const drop = new Set();   // thin two-tile-wide railways to a single track
  for (let y = 0; y < tm.H; y++) for (let x = 0; x < tm.W; x++) if (tat0(x, y) === 'R') {
    if (tat0(x, y - 1) === 'R' && !drop.has((y - 1) * tm.W + x) && (tat0(x - 1, y - 1) === 'R' || tat0(x + 1, y - 1) === 'R')) drop.add(y * tm.W + x);
  }
  const tat = (x, y) => { const k = tat0(x, y); return k === 'R' && drop.has(y * tm.W + x) ? 'g' : k; };
  const segs = [];
  for (let y = 0; y < tm.H; y++) for (let x = 0; x < tm.W; x++) {
    const k = tat(x, y); if (k !== 'r' && k !== 'b' && k !== 'R') continue;
    const fam = k === 'R' ? ['R'] : ['r', 'b'];
    for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
      if (!fam.includes(tat(x + dx, y + dy))) continue;
      if (dx && dy && (fam.includes(tat(x + dx, y)) || fam.includes(tat(x, y + dy)))) continue;
      segs.push([TX(x), TY(y), TX(x + dx), TY(y + dy), k === 'R' ? 'R' : (k === 'b' || tat(x + dx, y + dy) === 'b') ? 'b' : 'r']);
    }
    if (k !== 'R') for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (!tat(x + dx, y + dy)) segs.push([TX(x), TY(y), TX(x + dx * .6), TY(y + dy * .6), 'r']);
  }
  const road = win ? ['#8a8070', '#a89c88', '#b8ae9a'] : ['#7a5e38', '#9a7c4c', '#ae9060'];
  for (const [x0, y0, x1, y1, k] of segs) if (k !== 'R') stamp(x0, y0, x1, y1, k === 'b' ? 4 : 3, k === 'b' ? '#3a2614' : road[0]);
  for (const [x0, y0, x1, y1, k] of segs) if (k !== 'R') stamp(x0, y0, x1, y1, k === 'b' ? 3 : 2, k === 'b' ? '#8a6a40' : road[1]);
  for (let y = 0; y < tm.H - 1; y++) for (let x = 0; x < tm.W - 1; x++) {   // two-tile-wide roads: fill the gap between the lanes
    const q = [tat(x, y), tat(x + 1, y), tat(x, y + 1), tat(x + 1, y + 1)];
    if (q.every(k => k === 'r' || k === 'b')) p.R(TX(x), TY(y), TX(x + 1) - TX(x) + 1, TY(y + 1) - TY(y) + 1, q.includes('b') ? '#8a6a40' : road[1]);
  }
  for (const [x0, y0, x1, y1, k] of segs) {
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0));
    if (k === 'r') { for (let q = 0; q <= n; q++) if (pxH(Math.round(x0 + q), Math.round(y0), 3) < .3) p.P(Math.round(x0 + (x1 - x0) * q / n), Math.round(y0 + (y1 - y0) * q / n), road[2]); }
    if (k === 'b') { const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l, ny = (x1 - x0) / l; for (let q = 0; q <= n; q += 2) { const x = x0 + (x1 - x0) * q / n, y = y0 + (y1 - y0) * q / n; p.Ln(x - nx * 3, y - ny * 3, x + nx * 3, y + ny * 3, '#5a3e20'); } }
  }
  for (const [x0, y0, x1, y1, k] of segs) if (k === 'R') stamp(x0, y0, x1, y1, 2, win ? '#a09a90' : '#7a7266');
  for (const [x0, y0, x1, y1, k] of segs) if (k === 'R') {
    const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l, ny = (x1 - x0) / l;
    for (let q = 0; q < l; q += 3) { const x = x0 + (x1 - x0) * q / l, y = y0 + (y1 - y0) * q / l; p.Ln(x - nx * 3, y - ny * 3, x + nx * 3, y + ny * 3, '#4a3420'); }
    for (const o of [-1.6, 1.6]) p.Ln(x0 + nx * o, y0 + ny * o, x1 + nx * o, y1 + ny * o, '#2a2622');
  }
  // upright scenery, back to front
  const props = [], modern = (B.spec.era || 1800) >= 1900;
  for (let i = 0; i < N; i++) {
    const k = m.g[i], x = Math.round(hxX(i)), y = Math.round(hxY(i)), h = q => pxH(i, q, seed);
    if (k === 'F') { props.push({ x: x - 8, y: y - 3, s: pxTree(h(1) < .4 ? 'pine' : 'oak', win, i) }, { x: x + 7, y: y - 5, s: pxTree(h(2) < .4 ? 'pine' : 'oak', win, i + 1) }, { x: x - 1 + (h(3) - .5) * 4, y: y - 9, s: pxTree(h(4) < .5 ? 'pine' : 'oak', win, i + 2) }); if (h(5) < .5) props.push({ x: x + 10, y: y + 6, s: pxTree('pine', win, i + 3) }); }
    else if (k === 'h') props.push({ x: x - 2, y: y + 1, s: pxHouse((h(1) * 8) | 0, win, !!m.urban) });
    else if (k === 'u') props.push({ x: x - 1, y: y + 2, s: pxRuin((h(1) * 4) | 0, win) });
    else if (k === 'o') { for (let q = 0; q < 6; q++) props.push({ x: x - 10 + q * 4, y: y - 2 + (q & 1), s: modern ? pxBags(win) : pxStake(win) }); }
    else if (k === 's' && !win) { for (let q = 0; q < 4; q++) props.push({ x: x + (h(q) - .5) * 20, y: y + (h(q + 9) - .5) * 14, s: pxReed() }); }
    else if ((k === 'g' || k === 'H') && h(7) < .07) props.push({ x: x + (h(8) - .5) * 14, y: y + (h(9) - .5) * 10, s: h(12) < .5 ? pxBoulder(win, (h(13) * 3) | 0) : pxRock(win) });
    else if (k === 'g' && !m.urban && h(10) < .05) props.push({ x: x + (h(11) - .5) * 12, y: y - 4, s: pxTree('oak', win, i) });
    else if (k === 'g' && !m.urban && h(10) < .13) props.push({ x: x + (h(11) - .5) * 16, y: y + (h(14) - .5) * 10, s: pxBush(win, (h(15) * 3) | 0) });
    else if ((k === 'g' || k === 'f') && h(10) < .17) props.push({ x: x + (h(11) - .5) * 16, y: y + (h(14) - .5) * 10, s: h(16) < .5 ? pxStump(win) : pxLog(win) });
    if (k === 'F' && h(17) < .5) props.push({ x: x + (h(18) - .5) * 18, y: y + 9, s: pxBush(win, 2) });
  }
  props.sort((a, b) => a.y - b.y);
  for (const q of props) c.drawImage(q.s, Math.round(q.x - q.s.width / 2), Math.round(q.y - q.s.height + 2));
  return cv;
}

// ---------- extra scenery sprites ----------
function pxBush(win, v) { return pxCached(`bu|${win}|${v}`, 10, 7, p => { const c = win ? ['#9aa8a0', '#c8d2cc', '#eef2f0'] : [['#2e4c1e', '#41672a', '#5a8638'], ['#34521e', '#4a7028', '#6a9038'], ['#3a4a1e', '#556a2a', '#7a8a3a']][v];
  p.R(1, 3, 8, 4, c[0]); p.R(2, 1, 6, 3, c[1]); p.R(3, 0, 3, 2, c[1]); p.P(3, 1, c[2]); p.P(5, 2, c[2]); p.P(2, 3, c[2]); if (!win && v === 1) { p.P(6, 3, '#c83a3a'); p.P(3, 4, '#c83a3a'); } }); }
function pxStump(win) { return pxCached(`st|${win}`, 7, 6, p => { p.R(1, 2, 5, 4, '#5a3e22'); p.R(1, 1, 5, 1, win ? '#f2f4f6' : '#a88a5a'); p.P(3, 1, '#7a5a34'); p.P(0, 5, '#4a3018'); p.P(6, 5, '#4a3018'); p.R(2, 3, 1, 3, '#4a3018'); }); }
function pxLog(win) { return pxCached(`lg|${win}`, 12, 4, p => { p.R(0, 1, 11, 3, '#5e4226'); p.R(0, 1, 11, 1, '#7a5a34'); p.R(10, 1, 2, 3, '#a88a5a'); p.P(10, 2, '#7a5a34'); if (win) p.R(1, 0, 8, 1, '#f2f4f6'); }); }
function pxBoulder(win, v) { return pxCached(`bo|${win}|${v}`, 10, 7, p => { const w = [9, 8, 10][v]; p.R(0, 3, w, 4, '#6a6862'); p.R(1, 1, w - 2, 3, '#86847c'); p.R(2, 0, w - 5, 2, '#a2a098'); p.P(3, 1, '#bdbbb2'); p.R(1, 6, w - 1, 1, '#4e4c48'); if (win) p.R(2, 0, w - 4, 1, '#ffffff'); if (!win) p.P(w - 2, 4, '#5a7a3a'); }); }

// ---------- unit display state ----------
function dsOf(u) {
  let s = BV.ds.get(u.id);
  if (!s) { s = { x: hxX(u.i), y: hxY(u.i), fr: 0, flash: 0, men: u.men, arm: u.arm, vis: !BV.started, ox: 0, oy: 0, ph: 0, aim: 0, rec: 0, swing: 0, kick: 0, fall: 0, alpha: 1, face: u.face }; BV.ds.set(u.id, s); }
  return s;
}
function syncDS() { for (const u of B.units) { const s = dsOf(u); if (!BV.anim) { s.face = u.face; } } }

// ---------- event playback ----------
function pullEvents() { if (B.ev.length) { BV.evq.push(...B.ev); B.ev = []; } }
const ANIM_MS = { fort: 300, move: 110, shot: 260, melee: 300, hit: 90, die: 200, boom: 380, round: 450, rout: 160, capture: 300, spawn: 120, leave: 160, defend: 140 };
function animCfg() { ANIM_MS.move = CF.msMove; ANIM_MS.melee = CF.msMelee; ANIM_MS.round = CF.msRound; ANIM_MS.die = CF.msDie; }
const AIM = 220;   // ms between raising the weapon and the shot
function addFx(f) { if (f.k === 'num' ? CF.gNum : f.k === 'dust' ? CF.gDust : CF.gSmoke || f.k === 'boom') BV.fx.push(f); }
function startAnim(e) {
  animCfg();
  const sp = BV.spd, u = e.id ? B.byId.get(e.id) : null, s = u ? dsOf(u) : null;
  const a = { e, t: 0, d: (ANIM_MS[e.k] || 100) / sp };
  switch (e.k) {
    case 'move': a.d = (e.path.length - 1) * ANIM_MS.move / sp + 20; if (e.ret) { a.delay = 250 / sp; a.d += a.delay; } a.pts = e.path.map(i => [hxX(i), hxY(i)]); a.ride = u.d.cls === 'cav' || u.isCmd && e.path.length > 3; break;
    case 'shot': { if (Math.abs(hxX(e.to) - s.x) > 1) s.face = hxX(e.to) > s.x ? 1 : -1; const t = B.byId.get(e.tid); a.from = [s.x + s.face * 9, s.y - 13]; a.to = [hxX(e.to), hxY(e.to) - 10]; const dist = Math.hypot(a.to[0] - a.from[0], a.to[1] - a.from[1]);
      a.fly = (e.kind === 'shell' ? 380 : e.kind === 'arrow' ? 300 : 150) * Math.max(.6, dist / 140) * CF.msFly / sp; a.d = AIM / sp + Math.max(a.fly, 240 / sp); a.u = u; break; }
    case 'melee': { const t = B.byId.get(e.tid), q = t ? dsOf(t) : s; if (Math.abs(q.x - s.x) > 1) s.face = q.x > s.x ? 1 : -1; a.dx = q.x - s.x; a.dy = q.y - s.y; a.ch = e.charge; BV.blow = s; if (e.charge && u.d.cls !== 'cav') sfx('shout', { pan: sfxPanOf(s.x) }); break; }
    case 'hit': { const t = u, ts = s; ts.flash = 110 / sp; if (BV.blow) { const dx = s.x - BV.blow.x, dy = s.y - BV.blow.y, l = Math.hypot(dx, dy) || 1; ts.kx = dx / l; ts.ky = dy / l * .6; } ts.kick = 1;  ts.men = e.men; if (e.arm) ts.arm = t.arm; addFx({ k: 'num', x: ts.x, y: ts.y - 30, t: 0, d: 900, txt: e.arm ? '-' + Math.round(e.arm) : '-' + Math.max(1, Math.round(e.cas)), col: t.side === 'P' ? '#ff6a50' : '#ffe070' });
      for (let q = 0; q < 4; q++) addFx({ k: 'dust', x: ts.x + (Math.random() - .5) * 12, y: ts.y - 4 - Math.random() * 10, t: 0, d: 380, vx: (Math.random() - .5) * .03, vy: -.02 }); break; }
    case 'die': s.fall = .001; break;
    case 'boom': BV.fx.push({ k: 'boom', x: hxX(e.i), y: hxY(e.i) - 6, t: 0, d: 600 }); sfx('boom', { pan: sfxPanOf(hxX(e.i)) }); break;
    case 'round': if (CF.gBanner) BV.banner = { txt: T('round') + ' ' + e.n, t: 0, d: 1100 / Math.min(2, sp) }; a.d = CF.msRound * .55 / sp; break;
    case 'miss': addFx({ k: 'num', x: s.x, y: s.y - 30, t: 0, d: 900, txt: T('miss'), col: '#d8d0c0' }); for (let q = 0; q < 3; q++) addFx({ k: 'dust', x: s.x + (Math.random() - .5) * 30, y: s.y + 4, t: 0, d: 380, vx: 0, vy: -.02 }); break;
    case 'leave': s.vis = false; break;
    case 'spawn': s.vis = true; s.x = hxX(u.i); s.y = hxY(u.i); s.alpha = 0; break;
  }
  BV.anim = a;
}
// accelerate over the first part r of the way, brake over the last one
function easeRun(k, r) { const v = 1 / (1 - r); return k < r ? v * k * k / (2 * r) : k > 1 - r ? 1 - v * (1 - k) * (1 - k) / (2 * r) : v * (k - r / 2); }
// rounded path through the hex centres
function curveAt(p, i, q) {
  const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)], q2 = q * q, q3 = q2 * q;
  return [0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * q + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * q2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * q3));
}
// muzzle flashes and smoke along the line of the squad
function volleyFx(u, s, a) {
  const kind = a.e.kind; if (kind === 'arrow') return; const big = kind === 'shell', n = big || kind === 'burst' ? 1 : Math.max(1, Math.min(4, Math.round(u.men / 20)));
  for (let i = 0; i < n; i++) { const x = a.from[0] + (n > 1 ? (Math.random() - .5) * 9 : s.face * (big ? 6 : 3)), y = a.from[1] + (n > 1 ? (Math.random() - .5) * 8 : big ? 5 : 2), t = -i * 45;
    addFx({ k: 'flash', x, y, t, d: big ? 130 : kind === 'burst' ? 300 : 90, big, burst: kind === 'burst', f: s.face }); addFx({ k: 'smoke', x, y, t, d: big ? 1300 : 900, big, f: s.face }); }
  if (big) for (let i = 0; i < 5; i++) addFx({ k: 'dust', x: s.x + (Math.random() - .5) * 18, y: s.y + 6, t: 0, d: 500, vx: -s.face * Math.random() * .02, vy: -.015 });
}
function stepAnim(dt) {
  for (const q of BV.ds.values()) if (q.kick) { q.kick -= dt * BV.spd / 260; if (q.kick < 0) q.kick = 0; }
  const a = BV.anim; if (!a) return;
  a.t += dt; const e = a.e, u = e.id ? B.byId.get(e.id) : null, s = u ? dsOf(u) : null, k = Math.min(1, a.t / a.d);
  if (e.k === 'move') {
    const kk = Math.min(1, a.delay ? Math.max(0, (a.t - a.delay) / (a.d - a.delay)) : k), n = a.pts.length - 1;
    const f = easeRun(kk, Math.min(.45, .8 / n)) * n, seg = Math.min(n - 1, Math.floor(f)), q = f - seg, A = a.pts[seg], Bp = a.pts[seg + 1], ox = s.x, oy = s.y;
    [s.x, s.y] = curveAt(a.pts, seg, q); s.ph += Math.hypot(s.x - ox, s.y - oy);   // the gait follows the ground covered, so feet do not slide
    if (a.ride && kk > 0 && !a.hoof) { a.ride = false; a.hoof = sfxRide((a.d - a.t) / 1000, { pan: sfxPanOf(s.x), g: e.ret ? .6 : 1 }); }
    if (a.hoof && a.d - a.t < 70) a.hoof();   // silent by the time the horses stand
    if (kk > 0) { if (Math.abs(Bp[0] - A[0]) > 1) s.face = Bp[0] > A[0] ? 1 : -1; s.fr = 1 + (Math.floor(s.ph / 7) % 2); } else s.fr = 0;
  }
  if (e.k === 'shot') {
    const aim = AIM / BV.spd; s.fr = 3; s.aim = Math.min(1, a.t / (aim * .7));
    if (a.t >= aim && !a.fired) { a.fired = true; BV.blow = s; sfxShot(u, e.kind, s.x); volleyFx(u, s, a); }
    if (a.fired) { const r = (a.t - aim) / (260 / BV.spd); s.rec = r < 1 ? Math.exp(-r * 4) * Math.min(1, r * 12) : 0; s.aim = Math.max(0, 1 - Math.max(0, r - .7) * 2); }
  }
  if (e.k === 'melee') {   // wind up, strike toward the enemy, step back
    s.fr = 3; const p = k < .3 ? -.22 * Math.sin(k / .3 * Math.PI / 2) : k < .5 ? -.22 + 1.22 * Math.pow((k - .3) / .2, 2) : Math.cos((k - .5) / .5 * Math.PI / 2);
    const reachK = (a.ch ? .55 : .4) * CF.gKick; s.ox = a.dx * p * reachK; s.oy = a.dy * p * reachK; s.swing = p;
    if (k >= .48 && !a.hitS) { a.hitS = true; sfxMelee(u, s.x); }
  }
  if (e.k === 'die') s.fall = k;
  if (e.k === 'spawn') s.alpha = k;
  if (a.t >= a.d) {
    if (s) { s.fr = 0; s.ox = s.oy = s.swing = s.aim = s.rec = 0; s.alpha = 1; if (e.k === 'die') { s.vis = false; s.fall = 0; if (CF.gCorpse) BV.corpses.push((BV.hd && corpseHD(u, s, B.spec.era || 1800)) || { x: s.x, y: s.y, spr: pxCorpse(u.d.col, !!u.armMax) }); } if (e.k === 'move') { const L = a.pts[a.pts.length - 1]; s.x = L[0]; s.y = L[1]; } }
    if (e.k === 'shot') impactFx(e);
    BV.anim = null;
  }
}
function impactFx(e) {
  const x = hxX(e.to), y = hxY(e.to) - 6;
  if (e.kind === 'shell') { BV.fx.push({ k: 'boom', x, y, t: 0, d: 520 }); sfx('boom', { pan: sfxPanOf(x), g: .7 }); }
  else addFx({ k: 'spark', x, y: y - 6, t: 0, d: 220 });
}

// ---------- render ----------
function render(now) {
  const cv = BV.cv, W = cv.width, H = cv.height, c = BV.sctx, sc = BV.sc;
  c.imageSmoothingEnabled = BV.hd; c.drawImage(BV.terr, 0, 0, BV.SW, BV.SH); c.imageSmoothingEnabled = false;
  const cur = B.cur, mine = !B.over && playerControls(cur) && !BV.anim && !BV.evq.length;
  if (CF.gGrid > 0) for (let i = 0; i < B.map.C * B.map.R; i++) drawHex(c, i, null, `rgba(20,12,4,${CF.gGrid})`, true);
  // objective markings
  if (B.zone) for (let i = 0; i < B.map.C * B.map.R; i++) if (hDist(i, B.zone.i) <= B.zone.r) drawHex(c, i, 'rgba(255,215,90,.13)', (now / 300 | 0) % 2 ? 'rgba(255,215,90,.55)' : 'rgba(255,215,90,.35)', false);
  if (B.obj.type === 'escape') for (let i = 0; i < B.map.C * B.map.R; i++) if (onEdge(i, B.obj.edge)) drawHex(c, i, 'rgba(120,255,120,.14)', null, false);
  // reachable hexes of the active unit
  if (mine) {
    const R = curReach();
    for (let i = 0; i < R.cost.length; i++) if (R.cost[i] <= cur.mp && i !== cur.i) { if (CF.gReach > 0) drawHex(c, i, `rgba(0,0,0,${Math.min(.8, .22 * CF.gReach)})`, `rgba(0,0,0,${Math.min(.9, .3 * CF.gReach)})`, false); }
    const pd = BV.pend || hoverPlan(BV.hover, BV.hx, BV.hy);
    if (pd) {
      if (pd.mode === 'move') { drawHex(c, pd.i, 'rgba(255,240,180,.25)', '#f8e8a0', false); for (const j of pathTo(R, pd.i)) if (j !== pd.i) c.drawImage(hexSprite('rgba(255,240,180,.12)', null), Math.floor(hxX(j)) - 17, Math.floor(hxY(j)) - 19); }
      if (pd.mode === 'melee') { drawHex(c, pd.t.i, 'rgba(255,60,40,.22)', '#ff5a40', false); if (pd.from !== cur.i) drawHex(c, pd.from, 'rgba(255,240,180,.25)', '#f8e8a0', false); }
      if (pd.mode === 'shoot') drawHex(c, pd.t.i, 'rgba(255,60,40,.22)', '#ff5a40', false);
      if (pd.mode === 'no' && pd.t) drawHex(c, pd.t.i, 'rgba(0,0,0,.3)', '#888', false);
    }
  }
  if (cur && alive(cur) && !B.over) { const s = dsOf(cur); const g = (now / 250 | 0) % 2; c.drawImage(hexSprite(null, g ? '#ffe070' : '#c89a30', true), Math.floor(BV.anim && BV.anim.e.id === cur.id ? s.x : hxX(cur.i)) - 17, Math.floor(BV.anim && BV.anim.e.id === cur.id ? s.y : hxY(cur.i)) - 19); }
  for (const k of BV.corpses) if (k.im) drawCorpseHD(c, k); else c.drawImage(k.spr, Math.round(k.x - 10), Math.round(k.y + 1));
  if (B.forts && BV.hd && PART.img.o_wagon) { const im = PART.img.o_wagon, w = 13, h = w * im.height / im.width; c.imageSmoothingEnabled = true; for (const [i] of B.forts) { const x = hxX(i), y = hxY(i); for (const [dx, dy, f] of [[-7, -2, 1], [7, -3, -1], [-7, 9, -1], [7, 8, 1]]) { c.save(); c.translate(x + dx, y + dy); c.scale(f, 1); c.drawImage(im, -w / 2, -h, w, h); c.restore(); } } c.imageSmoothingEnabled = false; }
  else if (B.forts) for (const [i] of B.forts) { const x = Math.round(hxX(i)), y = Math.round(hxY(i)); c.drawImage(pxWagon(0), x - 14, y - 12); c.drawImage(pxWagon(1), x + 1, y - 13); c.drawImage(pxWagon(1), x - 13, y + 5); c.drawImage(pxWagon(0), x + 1, y + 6); }
  // units back to front
  const era = B.spec.era || 1800, list = B.units.filter(u => dsOf(u).vis);   // the view hides a unit only when its death/exit is played
  list.sort((a, b) => dsOf(a).y - dsOf(b).y);
  for (const u of list) drawUnit(c, u, now, era);
  drawFx(c, now);
  // blit scene to screen
  const g = BV.ctx; g.imageSmoothingEnabled = !!BV.hd; g.imageSmoothingQuality = 'high'; g.fillStyle = '#100c08'; g.fillRect(0, 0, W, H);
  g.drawImage(sc, Math.round(BV.ox), Math.round(BV.oy), BV.SW * BV.s, BV.SH * BV.s);
  if (BV.hd && CF.gHeroes) drawHeroes(g, W, H, now);
  if (BV.banner) { const b = BV.banner; const k = b.t / b.d; if (k < 1) { g.globalAlpha = k < .15 ? k / .15 : k > .7 ? (1 - k) / .3 : 1; const fs = Math.round(Math.min(W, H) * .07); g.font = `bold ${fs}px Georgia,serif`; g.textAlign = 'center'; g.lineWidth = Math.max(3, fs / 8); g.strokeStyle = '#1a0e04'; g.strokeText(b.txt, W / 2, H * .42); g.fillStyle = '#f6dc8a'; g.fillText(b.txt, W / 2, H * .42); g.textAlign = 'left'; g.globalAlpha = 1; } }
}
// displacement of a unit that has just been hit: thrown back, then returns
function unitKick(s) { const k = s.kick || 0, v = Math.sin(k * Math.PI) * k * 5 * CF.gKick; return [(s.kx || 0) * v, (s.ky || 0) * v]; }
function drawUnit(c, u, now, era) {
  const s = dsOf(u), cls = u.d.cls, crew = cls === 'art' || cls === 'mg' || cls === 'at' && false;
  const idleFr = s.fr === 0 && !u.rout && cls !== 'tank' && cls !== 'train' && ((now / 600 + u.seed) | 0) % 5 === 0 ? 0 : s.fr;
  const kk = unitKick(s), x = Math.round(s.x + s.ox + kk[0]), y = Math.round(s.y + 8 + s.oy + kk[1]), fly = u.k === 'samolot' ? -10 + Math.round(Math.sin(now / 400 + u.seed) * 2) : 0;
  if (!(BV.hd && drawUnitHD(c, u, s, now, era))) {
    const f = crew ? pxCrewSprite(u, idleFr, era) : pxUnitSprite(u, idleFr, era);
    c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(x - 8, y - 1, 17, 2); c.fillRect(x - 6, y - 2, 13, 4);
    c.globalAlpha = s.alpha * (u.rout ? .8 : 1) * (1 - s.fall * .8);
    const spr = s.flash > 0 ? pxFlash(f.spr) : f.spr;
    if (s.face < 0) { c.save(); c.translate(x, 0); c.scale(-1, 1); c.drawImage(spr, -f.ax, y - f.ay + fly); c.restore(); }
    else c.drawImage(spr, x - f.ax, y - f.ay + fly);
    c.globalAlpha = 1;
  }
  if (!u.armMax && s.men < .5 || u.armMax && s.arm <= 0) return;
  if (!CF.gPlate) return;
  // stack plate with count, hp and morale stripes
  const txt = u.armMax ? Math.round(Math.max(0, s.arm) / u.armMax * 100) + '%' : String(Math.max(1, Math.ceil(s.men)));
  const tw = pxTextW(txt) + 4, px = x + (s.face < 0 ? -tw - 4 : 4), py = y - 6, P = u.side === 'P';
  c.fillStyle = '#120a04'; c.fillRect(px - 1, py - 1, tw + 2, 11);
  const sc_ = P ? CF.cP : CF.cE; c.fillStyle = pxSh(sc_, -.3); c.fillRect(px, py, tw, 7); c.fillStyle = sc_; c.fillRect(px, py, tw, 1);
  pxText(c, txt, px + 2, py + 1, '#fff6d8');
  const hp = u.armMax ? s.arm / u.armMax : s.men / u.max, mor = Math.max(0, Math.min(1, u.mor / 100));
  c.fillStyle = hp > .5 ? '#6ad05a' : hp > .25 ? '#e0c050' : '#e05a40'; c.fillRect(px, py + 7, Math.max(1, Math.round(tw * hp)), 1);
  c.fillStyle = u.rout ? '#ff4040' : '#5ab0ff'; c.fillRect(px, py + 8, Math.max(1, Math.round(tw * mor)), 1);
  if (u.isCmd) { c.fillStyle = GOLD; const sx = px + tw / 2 | 0; c.fillRect(sx - 1, py - 4, 3, 1); c.fillRect(sx, py - 5, 1, 3); }
  if (u.rout) { const fx = x - 2, fy = y - 38 + fly; c.fillStyle = '#4a2e14'; c.fillRect(fx, fy, 1, 9); c.fillStyle = '#f4f0e8'; c.fillRect(fx + 1, fy, 5, 4); c.fillStyle = '#140c06'; c.fillRect(fx + 1, fy + 4, 5, 1); }
  if (u.def) { const fx = x - 12, fy = y - 18; c.fillStyle = '#140c06'; c.fillRect(fx - 1, fy - 1, 7, 8); c.fillStyle = '#8a9ab0'; c.fillRect(fx, fy, 5, 5); c.fillRect(fx + 1, fy + 5, 3, 1); c.fillStyle = '#c8d4e0'; c.fillRect(fx, fy, 5, 1); }
}
function drawFx(c, now) {
  const a = BV.anim;
  if (a && a.e.k === 'shot' && a.fired) {   // projectile in flight
    const k = Math.min(1, (a.t - AIM / BV.spd) / a.fly), [x0, y0] = a.from, [x1, y1] = a.to, kind = a.e.kind;
    const x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k - (kind === 'shell' ? Math.sin(k * Math.PI) * 22 : kind === 'arrow' ? Math.sin(k * Math.PI) * 10 : 0);
    if (kind === 'shell') { c.fillStyle = '#140c06'; c.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 3); }
    else if (kind === 'arrow') { c.fillStyle = '#5a3a1a'; const dx = Math.sign(x1 - x0); c.fillRect(Math.round(x) - 3 * (dx > 0 ? 1 : 0), Math.round(y), 4, 1); }
    else if (kind === 'burst') { c.fillStyle = '#fff0a0'; for (let q = 0; q < 3; q++) { const kk = Math.max(0, k - q * .12); c.fillRect(Math.round(x0 + (x1 - x0) * kk), Math.round(y0 + (y1 - y0) * kk), 2, 1); } }
    else { c.fillStyle = '#20180e'; c.fillRect(Math.round(x), Math.round(y), 2, 2); }
  }
  for (const f of BV.fx) {
    const k = f.t / f.d; if (k >= 1 || k < 0) continue;
    if (f.k === 'flash') { if (f.burst && (f.t / 45 | 0) % 2) continue; const r = (f.big ? 13 : 6) * (1 - k * .5), g = c.createRadialGradient(f.x, f.y, 0, f.x, f.y, r); g.addColorStop(0, 'rgba(255,252,220,.95)'); g.addColorStop(.35, 'rgba(255,200,90,.75)'); g.addColorStop(1, 'rgba(255,120,20,0)'); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.beginPath(); c.ellipse(f.x + f.f * r * .5, f.y, r * 1.3, r * .7, 0, 0, 7); c.fill(); c.restore(); }
    if (f.k === 'smoke') { const r = (f.big ? 5 : 2.5) + Math.sqrt(k) * (f.big ? 13 : 6), x = f.x + f.f * Math.sqrt(k) * (f.big ? 18 : 8), y = f.y - k * 9, a0 = .5 * (1 - k) * Math.min(1, k * 12); if (BV.hd) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(236,232,224,${a0})`); g.addColorStop(.6, `rgba(220,216,208,${a0 * .6})`); g.addColorStop(1, 'rgba(210,206,198,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } else { c.globalAlpha = a0; c.fillStyle = '#e8e4dc'; pxDisc(c, Math.round(x), Math.round(y), Math.round(r * .7)); c.globalAlpha = 1; } }
    if (f.k === 'boom') { const r = Math.round(3 + k * 9); c.globalAlpha = 1 - k; c.fillStyle = k < .3 ? '#fff0a0' : k < .6 ? '#f08a30' : '#6a5a4a'; pxDisc(c, Math.round(f.x), Math.round(f.y - k * 6), r); if (k < .4) { c.fillStyle = '#fff'; pxDisc(c, Math.round(f.x), Math.round(f.y), Math.max(1, r - 4)); } c.globalAlpha = 1; }
    if (f.k === 'spark') { c.fillStyle = k < .5 ? '#fff0a0' : '#e08030'; for (let q = 0; q < 4; q++) c.fillRect(Math.round(f.x + Math.cos(q * 1.6) * k * 6), Math.round(f.y + Math.sin(q * 1.6) * k * 6), 1, 1); }
    if (f.k === 'dust') { c.globalAlpha = 1 - k; c.fillStyle = '#c8b898'; c.fillRect(Math.round(f.x + f.vx * f.t), Math.round(f.y + f.vy * f.t), 2, 2); c.globalAlpha = 1; }
    if (f.k === 'num') { const y = Math.round(f.y - k * 12); c.globalAlpha = k > .7 ? (1 - k) / .3 : 1; if (/^[-+0-9%]+$/.test(f.txt)) pxText(c, f.txt, Math.round(f.x - pxTextW(f.txt) / 2), y, f.col, '#140c06'); else { c.font = 'bold 7px Georgia,serif'; c.textAlign = 'center'; c.lineWidth = 2; c.strokeStyle = '#140c06'; c.strokeText(f.txt, f.x, y + 6); c.fillStyle = f.col; c.fillText(f.txt, f.x, y + 6); c.textAlign = 'left'; } c.globalAlpha = 1; }
  }
}
function pxDisc(c, x, y, r) { for (let dy = -r; dy <= r; dy++) { const w = Math.round(Math.sqrt(r * r - dy * dy)); c.fillRect(x - w, y + dy, w * 2 + 1, 1); } }

// ---------- planning the player's action under the cursor ----------
function curReach() {
  const key = B.cur.id + '|' + B.round + '|' + B.qi + '|' + B.cur.i;
  if (BV.Rkey !== key) { BV.R = reach(B.cur); BV.Rkey = key; }
  return BV.R;
}
// shooters reach the whole field, so a tap on an enemy means "fire"; this per-turn switch makes it "close in and strike" instead
const melKey = u => u.id + '|' + B.round;
const melMode = u => BV.mel === melKey(u);
function canCloseIn(u) {
  if (!isRanged(u) || !canStartMelee(u) || (!pointBlank(u) && adjFoes(u).length)) return false;   // already engaged: it fights hand to hand anyway
  const R = curReach(); return foesOf(u).some(t => canHurtMelee(u, t) && hNb(t.i).some(j => j === u.i || (R.cost[j] <= u.mp && !B.occ[j])));
}
function hoverPlan(i, sx, sy) {
  const u = B.cur; if (i < 0 || !playerControls(u)) return null;
  const R = curReach(), t = uAt(i);
  if (t && t.side !== u.side && alive(t)) {
    if (canShoot(u, t) && !(melMode(u) && canStartMelee(u) && canHurtMelee(u, t))) return { mode: 'shoot', t, pv: preview(u, t) };
    const why = shootWhyNot(u, t);
    if (!canHurtMelee(u, t) || !canStartMelee(u)) return { mode: 'no', t, why: why || 'noEffect' };
    const opts = hNb(t.i).filter(j => j === u.i || (R.cost[j] <= u.mp && !B.occ[j]));
    if (!opts.length) return { mode: 'no', t, why: why || 'tooFar' };
    let from = opts[0];
    if (sx != null) { let bd = 1e9; for (const j of opts) { const d = Math.hypot(hxX(j) - sx, hxY(j) - sy); if (d < bd) { bd = d; from = j; } } }
    else if (opts.includes(u.i)) from = u.i; else from = opts.reduce((a, b) => (R.cost[a] < R.cost[b] ? a : b));
    return { mode: 'melee', t, from, pv: preview(u, t, from) };
  }
  if (t) return { mode: 'info', t };
  if (R.cost[i] <= u.mp) return { mode: 'move', i };
  return null;
}
function execPlan(pd) {
  const u = B.cur; BV.pend = null;
  if (!pd) return;
  if (pd.mode === 'move') actMove(u, pd.i);
  else if (pd.mode === 'shoot') actShoot(u, pd.t);
  else if (pd.mode === 'melee') actAttack(u, pd.t, pd.from);
  else return;
  pullEvents(); hud(true);
}

// ---------- HUD ----------
function objText() {
  const o = B.obj; let s = '';
  if (o.type === 'rout') s = T('objRout');
  else if (o.type === 'guns') s = T('objGuns');
  else if (o.type === 'capture') s = T('objCapture') + ` — ${B.hold}/${Math.max(2, Math.round((o.hold || 30) / 15))} ${T('roundsShort')}`;
  else if (o.type === 'hold') s = T('objHold');
  else if (o.type === 'escape') s = T('objEscape').replace('{p}', Math.round((o.min || .5) * 100)) + ` — ${T('escaped')}: ${Math.round(B.escaped)}/${Math.ceil((o.min || .5) * B.startMen)}`;
  const left = objRoundsLeft(); if (left != null) s += ` · ${T('roundsLeft')}: ${Math.max(0, left)}`;
  return s;
}
function unitInfo(u) {
  const d = u.d, st = u.rout ? T('routing') : u.def ? T('defending') : '';
  return `<b>${CLS_ICON[d.cls] || ''} ${uname(u)}</b>${u.name ? ` <i>(${L(d.n)})</i>` : ''}${st ? ' · <i>' + st + '</i>' : ''}<br>` +
    (u.d.tr ? u.d.tr.map(t => `<span class="tr" title="${T('tr_' + t + '_d')}">${T('tr_' + t)}</span>`).join(' ') + '<br>' : '') +
    `${u.armMax ? T('armour') + ' ' + Math.round(u.arm / u.armMax * 100) + '%' : Math.ceil(u.men) + '/' + u.max + ' ' + T('men')} · ${T('morale')} ${Math.round(u.mor)} · ${T('moves')} ${u.mp}${u.hr ? ' · ' + T('range') + ' ' + u.hr : ''}`;
}
function hud(force) {
  const h = document.getElementById('bhud');
  h.querySelector('.bobj').textContent = objText();
  h.querySelector('.btime').textContent = T('round') + ' ' + B.round;
  const ml = h.querySelector('.bmsgs');
  ml.innerHTML = B.msgs.filter(m => B.round - m.r <= 1).slice(CF.uiMsgs ? -CF.uiMsgs : 99).map(m => `<div class="m ${m.cls}">${m.text}</div>`).join('');
  const p = document.getElementById('bsel'), u = B.cur;
  const pd = BV.pend || hoverPlan(BV.hover, BV.hx, BV.hy);
  let html = '';
  if (u && alive(u) && !B.over) {
    html = (u.side === 'P' && !B.auto ? `<span class="tn">${T('yourMove')}</span> ` : `<span class="tn e">${u.side === 'P' ? T('autoMove') : T('enemyMove')}</span> `) + unitInfo(u);
    if (pd && (pd.mode === 'shoot' || pd.mode === 'melee')) {
      const pv = pd.pv, a = Math.round(pv.a), b = Math.round(pv.b);
      html += `<div class="pv">${pd.mode === 'shoot' ? '➶ ' + T('shoot') + ' · ' + T('hitChance') + ' ' + Math.round(pv.hit * 100) + '%' : '⚔ ' + T('attack') + (pv.charge ? ' · ' + T('charge') + '!' : '')} → ${uname(pd.t)}: ${pv.arm ? T('armour') + ' −' + a + '…' + b : T('kills') + ' ' + a + '–' + b}</div>`;
    } else if (pd && pd.mode === 'no') html += `<div class="pv">✗ ${T(pd.why || 'noEffect')} — ${uname(pd.t)}</div>`;
    else if (pd && pd.mode === 'info') html += `<div class="pv">${unitInfo(pd.t)}</div>`;
  }
  if (p.innerHTML !== html) p.innerHTML = html;
  document.getElementById('bwait').disabled = !(playerControls(u) && !u.waited);
  document.getElementById('bdef').disabled = !playerControls(u);
  const rb = document.getElementById('bret'), lv = u && playerControls(u) && hasTr(u, 'lava');
  rb.style.display = lv ? '' : 'none'; if (lv) { rb.textContent = (u.stay ? '⛔ ' : '↩ ') + T(u.stay ? 'lavaStay' : 'lavaBack'); rb.classList.toggle('on', !u.stay); }
  const mb = document.getElementById('bmel'), mv = u && playerControls(u) && canCloseIn(u);
  mb.style.display = mv ? '' : 'none'; if (mv) { mb.textContent = '⚔ ' + T('closeIn'); mb.classList.toggle('on', melMode(u)); }
  const fortBtn = u && hasTr(u, 'tabor') && B.forts && B.forts.get(u.i) !== u.side;
  document.getElementById('bdef').textContent = fortBtn ? '🛞 ' + T('tabor') : '🛡 ' + T('defend');
  document.getElementById('bauto').classList.toggle('on', !!B.auto);
  queueBar();
}
const QICON = new Map();
function qIcon(u) {
  const era = B.spec.era || 1800, key = u.k + '|' + u.side + '|' + era + '|' + JSON.stringify(u.name || ''); let url = QICON.get(key); if (url) return url;
  const cv = document.createElement('canvas'); cv.width = cv.height = 26; const c = cv.getContext('2d');
  const sc = u.side === 'P' ? CF.cP : CF.cE; c.fillStyle = pxSh(sc, -.3); c.fillRect(0, 0, 26, 26); c.fillStyle = sc; c.fillRect(0, 0, 26, 8);
  const im = BV.hd && !PU.noRead && puImg(puName(u, era));
  if (im) { const ar = im.width / im.height, w = ar > 1 ? 25 : 25 * ar, h = w / ar; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.save(); c.translate(13, 0); if (PU_LEFT.has(puName(u, era)) !== (u.side === 'E')) c.scale(-1, 1); c.drawImage(im, -w / 2, 25 - h, w, h); c.restore(); }
  else { const f = unitIcon(u, era), k = Math.min(1, 24 / f.spr.height, 30 / f.spr.width); c.imageSmoothingEnabled = false;
  c.drawImage(f.spr, Math.round(13 - f.ax * k), Math.round(25 - f.ay * k), Math.round(f.spr.width * k), Math.round(f.spr.height * k)); }
  try { url = cv.toDataURL(); } catch (e) { PU.noRead = true; QICON.delete(key); return qIcon(u); }
  QICON.set(key, url); return url;
}
function queueBar() {
  const q = [], seen = new Set();
  for (let k = Math.max(0, B.qi); k < B.queue.length && q.length < 12; k++) { const u = B.byId.get(B.queue[k]); if (alive(u)) { q.push(u); seen.add(u.id); } }
  const nextR = B.units.filter(alive).sort((a, b) => (b.ini - a.ini) || (a.side === 'P' ? -1 : 1) || a.id - b.id);
  const key = q.map(u => u.id).join(',') + '|' + B.round + '|' + nextR.length;
  if (key === BV.qKey) return; BV.qKey = key;
  let html = q.map((u, n) => `<div class="qi ${u.side} ${n === 0 ? 'cur' : ''}"><img src="${qIcon(u)}"><span>${u.armMax ? '' : Math.ceil(u.men)}</span></div>`).join('');
  if (q.length < 12) html += `<div class="qsep">${B.round + 1}</div>` + nextR.slice(0, 12 - q.length).map(u => `<div class="qi ${u.side} nx"><img src="${qIcon(u)}"><span>${u.armMax ? '' : Math.ceil(u.men)}</span></div>`).join('');
  document.getElementById('bq').innerHTML = html;
}

// ---------- camera & input ----------
function fitCam(keep) {
  const cv = BV.cv, dpr = window.devicePixelRatio || 1, W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; keep = false; BV.userCam = false; }
  else if (keep) return;   // layout is measured only on open/resize, so HUD text changes never move the map
  const bar = document.querySelector('#bhud .bar'), bot = document.getElementById('bbot');
  const top = bar ? (bar.getBoundingClientRect().bottom + 4) * dpr : 0, bh = (H / dpr < 500 ? 46 : 64) * dpr;
  BV.view = [top, H - bh];
  const avH = Math.max(H * .5, H - top - bh), fit = Math.min(W / BV.SW, avH / BV.SH);
  if (!keep || !BV.userCam) { BV.s = fit - Math.floor(fit) < .12 && fit >= 1 ? Math.floor(fit) : fit; BV.ox = (W - BV.SW * BV.s) / 2; BV.oy = top + (avH - BV.SH * BV.s) / 2; }
  clampCam();
}
function clampCam() {
  const W = BV.cv.width, H = BV.cv.height, sw = BV.SW * BV.s, sh = BV.SH * BV.s, [t, b] = BV.view || [0, H];
  BV.ox = sw <= W ? (W - sw) / 2 : Math.min(0, Math.max(W - sw, BV.ox));
  BV.oy = sh <= b - t ? t + (b - t - sh) / 2 : Math.min(t, Math.max(b - sh, BV.oy));
}
function zoomAt(f, cx, cy) {
  const fit = Math.min(BV.cv.width / BV.SW, BV.cv.height / BV.SH), ns = Math.max(Math.min(1, fit), Math.min(10, f > 0 ? Math.floor(BV.s + 1) : Math.ceil(BV.s - 1))); if (ns === BV.s) return;
  const ax = (cx - BV.ox) / BV.s, ay = (cy - BV.oy) / BV.s; BV.s = ns; BV.ox = cx - ax * ns; BV.oy = cy - ay * ns; BV.userCam = true; clampCam();
}
function scenePt(e) { const r = BV.cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1; const dx = (e.clientX - r.left) * dpr, dy = (e.clientY - r.top) * dpr; return [(dx - BV.ox) / BV.s, (dy - BV.oy) / BV.s, dx, dy]; }
function hexAtScene(x, y) {
  x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= BV.SW || y >= BV.SH) return -1;
  const i = BV.own[y * BV.SW + x];
  if (i >= 0 && uAt(i)) return i;
  // pointer over the body of a unit standing in the hex below (sprites are taller than a hex)
  for (const u of B.units) if (alive(u) && u.i >= 0) { const cx = hxX(u.i), cy = hxY(u.i); if (Math.abs(x - cx) <= 7 && y >= cy - 20 && y < cy - 6) return u.i; }
  return i;
}
function bindInput(cv) {
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); BV.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), moved: false, type: e.pointerType, btn: e.button });
    if (BV.ptrs.size === 2) { const [a, b] = [...BV.ptrs.values()]; BV.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: BV.s }; } };
  cv.onpointermove = e => {
    const p = BV.ptrs.get(e.pointerId), dpr = window.devicePixelRatio || 1;
    if (!p) { if (e.pointerType === 'mouse') { const [x, y] = scenePt(e); const i = hexAtScene(x, y); BV.hx = x; BV.hy = y; if (i !== BV.hover || uAt(i)) { BV.hover = i; hud(); } } return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (Math.hypot(p.x - p.sx, p.y - p.sy) > CF.mDrag) p.moved = true;
    if (BV.ptrs.size === 1 && p.moved) { BV.ox += dx * dpr; BV.oy += dy * dpr; BV.userCam = true; clampCam(); }
    else if (BV.ptrs.size === 2 && BV.pinch) { const [a, b] = [...BV.ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y), want = Math.round(BV.pinch.s * d / BV.pinch.d); if (Math.abs(want - BV.s) >= 1) { const r = cv.getBoundingClientRect(); zoomAt(want - BV.s, ((a.x + b.x) / 2 - r.left) * dpr, ((a.y + b.y) / 2 - r.top) * dpr); } }
  };
  const up = e => {
    const p = BV.ptrs.get(e.pointerId); BV.ptrs.delete(e.pointerId); if (BV.ptrs.size < 2) BV.pinch = null;
    if (p && !p.moved && BV.ptrs.size === 0 && !p.wasPinch && performance.now() - p.t < 600) onTap(e, p);
    for (const q of BV.ptrs.values()) q.wasPinch = true;
  };
  cv.onpointerup = up; cv.onpointercancel = e => { BV.ptrs.delete(e.pointerId); BV.pinch = null; };
  cv.onpointerleave = e => { if (e.pointerType === 'mouse') { BV.hover = -1; hud(); } };
  cv.oncontextmenu = e => { e.preventDefault(); const [x, y] = scenePt(e); const t = uAt(hexAtScene(x, y)); if (t) unitModal(t); };
  cv.onwheel = e => { e.preventDefault(); if (!CF.mWheel) return; const [, , dx, dy] = scenePt(e); zoomAt((e.deltaY < 0) !== CF.mInvert ? 1 : -1, dx, dy); };
}
function onTap(e, p) {
  if (B.over || BV.anim || BV.evq.length) return;
  const [x, y] = scenePt(e), i = hexAtScene(x, y);
  if (p.btn === 2) return;
  const u = B.cur;
  if (!playerControls(u)) { const t = uAt(i); if (t) { BV.pend = { mode: 'info', t }; hud(); } return; }
  const pd = hoverPlan(i, x, y);
  if (!pd) { BV.pend = null; hud(); return; }
  if (pd.mode === 'info') { if (BV.pend && BV.pend.mode === 'info' && BV.pend.t === pd.t) { unitModal(pd.t); BV.pend = null; } else BV.pend = pd; hud(); return; }
  if (pd.mode === 'no') { BV.pend = pd; hud(); return; }
  // touch: first tap previews, second tap on the same target confirms; mouse: immediate
  if (p.type !== 'mouse' || CF.mConfirm) {
    const same = BV.pend && BV.pend.mode === pd.mode && (pd.mode === 'move' ? BV.pend.i === pd.i : BV.pend.t === pd.t);
    if (!same) { BV.pend = pd; hud(); return; }
    pd.from = BV.pend.from != null ? BV.pend.from : pd.from;
  }
  execPlan(pd);
}
function unitModal(u) {
  const era = B.spec.era || 1800, d = u.d;
  modal(`<div class="fu" style="align-items:flex-start"><img src="${unitPortrait(u.k, d, era, u.side, u.name)}" style="width:96px;height:96px"><div>${unitInfo(u)}<br><span style="opacity:.8">${T('initiative')} ${Math.round(u.ini)} · ${T('melee')} ${d.mel} · ${T('fire')} ${d.fire}${d.at ? ' · AT ' + d.at : ''}</span></div></div>`, [[T('next'), null]]);
}

// ---------- main loop ----------
function loop(ts) {
  if (!B) return;
  if (!document.getElementById('battle').classList.contains('on')) { BV.last = 0; BV.raf = requestAnimationFrame(loop); return; }   // settings opened during a battle
  const dt = Math.min(100, ts - (BV.last || ts)); BV.last = ts;
  for (const f of BV.fx) f.t += dt * BV.spd; BV.fx = BV.fx.filter(f => f.t < f.d);
  for (const s of BV.ds.values()) if (s.flash > 0) s.flash -= dt;
  if (BV.banner) { BV.banner.t += dt; if (BV.banner.t > BV.banner.d) BV.banner = null; }
  stepAnim(dt);
  if (!BV.anim) {
    if (BV.evq.length) { startAnim(BV.evq.shift()); if (!BV.evq.length) BV.syncPending = true; }
    else if (BV.syncPending) { BV.syncPending = false; syncDS(); }
    else if (B.over) { if (!BV.ended) { BV.endT += dt; if (BV.endT > CF.msEnd) { BV.ended = true; hud(true); BV.onEnd && BV.onEnd(B.over); } } }
    else if (B.cur && !playerControls(B.cur)) {
      BV.aiT += dt;
      if (BV.aiT > CF.msAi / BV.spd) { BV.aiT = 0; aiTurn(B.cur); pullEvents(); hud(true); }
    } else BV.aiT = 0;
  }
  BV.hudT = (BV.hudT || 0) - dt; if (BV.hudT <= 0) { BV.hudT = 250; hud(); }
  fitCam(true);
  render(ts);
  BV.raf = requestAnimationFrame(loop);
}
function openBattle(spec, opt, onEnd) {
  if (typeof PART !== 'undefined' && (!PART.done || !PU.done)) { Promise.all([PART.p, PU.p]).then(() => { PART.done = true; openBattle(spec, opt, onEnd); }); return; }
  startBattle(spec, opt);
  BV.cv = document.getElementById('bcv'); BV.ctx = BV.cv.getContext('2d'); BV.onEnd = onEnd; BV.ended = false; BV.endT = 0; BV.last = 0;
  BV.ds = new Map(); BV.evq = []; BV.anim = null; BV.fx = []; BV.corpses = []; BV.hover = -1; BV.pend = null; BV.Rkey = ''; BV.qKey = ''; BV.userCam = false;
  BV.started = false; for (const u of B.units) dsOf(u); BV.started = true;
  buildOwn(); BV.hd = CF.gPaint && typeof PART !== 'undefined' && PART.ready; HV.K = CF.gK; BV.terr = BV.hd ? paintTerrainHD() : paintTerrain(); if (BV.hd) puPreload(B.units, B.spec.era || 1800);
  const KK = BV.hd ? HV.K : 1;
  BV.sc = document.createElement('canvas'); BV.sc.width = BV.SW * KK; BV.sc.height = BV.SH * KK; BV.sctx = BV.sc.getContext('2d'); BV.sctx.setTransform(KK, 0, 0, KK, 0, 0); BV.sctx.imageSmoothingEnabled = false;
  B.ev = B.ev.filter(e => e.k === 'round');
  pullEvents();
  bindInput(BV.cv);
  document.getElementById('btitle').textContent = L(spec.name) + ' · ' + spec.dateStr;
  BV.spd = CF.spd0 === 'last' ? S.bspd || 1 : +CF.spd0; BV.spd = Math.min(BV.spd, +CF.spdMax); setSpeedBtn();
  fitCam(false); hud(true);
  cancelAnimationFrame(BV.raf); BV.raf = requestAnimationFrame(loop);
}
function closeBattle() { cancelAnimationFrame(BV.raf); B = null; }
function setSpeedBtn() { document.getElementById('bspeed').textContent = '×' + BV.spd; }
