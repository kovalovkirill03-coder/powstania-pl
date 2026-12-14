// ================= Pixel art: every sprite is drawn pixel by pixel, then outlined =================
// Sprites are tiny canvases (1 art pixel = 1 canvas pixel) scaled up with nearest-neighbour.
const PX = { cache: new Map() };
const PXI = '#140c06';   // outline ink

function pxHex(c) {   // any css colour -> [r,g,b]
  if (c[0] === '#') { if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  const m = c.match(/\d+/g); return [+m[0], +m[1], +m[2]];
}
function pxSh(col, f) {   // shade, returns #rrggbb
  let [r, g, b] = pxHex(col);
  if (f < 0) { r *= 1 + f; g *= 1 + f; b *= 1 + f; } else { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; }
  return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, v | 0)).toString(16).padStart(2, '0')).join('');
}
function pxH(x, y, s) { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }

// pen: integer pixel drawing on a small canvas
function pxPen(c) {
  const P = (x, y, col) => { if (!col) return; c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), 1, 1); };
  const R = (x, y, w, h, col) => { if (!col) return; c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const Ln = (x0, y0, x1, y1, col) => {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
    for (let i = 0; i < 200; i++) { P(x0, y0, col); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
  };
  const Circ = (cx, cy, r, col, ring) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = x * x + y * y; if (d <= r * r + r * .8 && (!ring || d >= (r - 1) * (r - 1) + (r - 1) * .8)) P(cx + x, cy + y, col); } };
  return { c, P, R, Ln, Circ };
}
// alpha threshold + 1px dark outline around opaque pixels
function pxOutline(cv, ink) {
  const c = cv.getContext('2d'), w = cv.width, h = cv.height, id = c.getImageData(0, 0, w, h), d = id.data;
  const a = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) { a[i] = d[i * 4 + 3] >= 110 ? 1 : 0; d[i * 4 + 3] = a[i] ? 255 : 0; }
  const [r, g, b] = pxHex(ink || PXI);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (a[i]) continue;
    if ((x > 0 && a[i - 1]) || (x < w - 1 && a[i + 1]) || (y > 0 && a[i - w]) || (y < h - 1 && a[i + w])) { d[i * 4] = r; d[i * 4 + 1] = g; d[i * 4 + 2] = b; d[i * 4 + 3] = 255; }
  }
  c.putImageData(id, 0, 0);
}
function pxCached(key, w, h, draw, opt) {
  let cv = PX.cache.get(key); if (cv) return cv;
  cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d'); c.imageSmoothingEnabled = false;
  draw(pxPen(c), w, h);
  if (!opt || opt.outline !== false) pxOutline(cv, opt && opt.ink);
  PX.cache.set(key, cv); return cv;
}
// white silhouette (hit flash) of a sprite
function pxFlash(spr) {
  const key = spr; let cv = PX.cache.get(key); if (cv) return cv;
  cv = document.createElement('canvas'); cv.width = spr.width; cv.height = spr.height; const c = cv.getContext('2d');
  c.drawImage(spr, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#fff4d8'; c.fillRect(0, 0, cv.width, cv.height);
  PX.cache.set(key, cv); return cv;
}

const SKIN = '#e2b088', SKIND = '#b47a52', BOOT = '#2a1a10', WOOD = '#7a4c26', WOODD = '#4e2e14', STEEL = '#d4d8dc', IRON = '#5a5e62', GOLD = '#e8c048';

// ---------- hats: (hx,hy) = top-left of the 4×5 head box ----------
function pxHat(p, hat, col, hx, hy) {
  const { R, P } = p, dk = pxSh(col, -.4), lt = pxSh(col, .3);
  switch (hat) {
    case 'kolpak': R(hx - 1, hy - 2, 6, 3, '#4a3220'); R(hx - 1, hy - 2, 6, 1, '#5e4230'); R(hx + 1, hy - 3, 4, 1, col); R(hx + 4, hy - 2, 2, 1, col); P(hx + 5, hy - 1, dk); break;
    case 'papakha': R(hx - 1, hy - 3, 6, 4, '#3a2a1e'); R(hx, hy - 3, 4, 1, col); P(hx - 1, hy - 2, '#4e3a2a'); break;
    case 'tricorn': R(hx - 2, hy - 1, 8, 1, '#1e1a16'); R(hx - 1, hy - 2, 6, 1, '#1e1a16'); R(hx + 1, hy - 3, 2, 1, '#1e1a16'); R(hx - 2, hy - 1, 8, 1, '#2a2420'); P(hx - 2, hy - 1, GOLD); P(hx + 5, hy - 1, GOLD); break;
    case 'shako': R(hx - 1, hy - 4, 6, 4, '#1a1610'); R(hx - 1, hy - 4, 6, 1, '#2e2a22'); P(hx + 2, hy - 2, GOLD); R(hx + 1, hy - 6, 1, 2, col); R(hx - 1, hy, 7, 1, '#100c08'); break;
    case 'czapka': R(hx - 2, hy - 4, 8, 1, col); R(hx - 1, hy - 3, 6, 1, col); R(hx, hy - 2, 4, 1, col); R(hx - 2, hy - 4, 8, 1, lt); R(hx - 1, hy - 1, 6, 1, '#141010'); P(hx + 3, hy - 2, '#e8e8e0'); break;
    case 'krakow': R(hx - 1, hy - 2, 6, 2, '#c03030'); R(hx, hy - 3, 5, 1, '#c03030'); R(hx - 1, hy - 1, 6, 1, '#e8e0d0'); P(hx + 5, hy - 4, '#3a8a5a'); P(hx + 6, hy - 5, '#3a8a5a'); P(hx + 6, hy - 6, '#5aaa7a'); break;
    case 'peasant': R(hx - 2, hy - 1, 8, 1, '#b09858'); R(hx, hy - 3, 4, 2, '#a08848'); R(hx, hy - 3, 4, 1, '#c0a868'); break;
    case 'tatar': P(hx + 1, hy - 4, col); R(hx, hy - 3, 3, 1, col); R(hx - 1, hy - 2, 5, 1, col); R(hx - 1, hy - 1, 6, 1, '#5a4030'); break;
    case 'hussar': R(hx - 1, hy - 2, 6, 2, '#b8bcc0'); R(hx, hy - 3, 4, 1, '#d0d4d8'); P(hx + 1, hy - 4, '#e0e4e8'); R(hx - 1, hy, 1, 3, '#9aa0a6'); break;
    case 'misiurka': R(hx - 1, hy - 2, 6, 2, '#9aa0a6'); R(hx, hy - 3, 4, 1, '#b8bcc0'); R(hx - 1, hy, 1, 4, '#7a7f86'); break;
    case 'brim': R(hx - 3, hy - 1, 10, 1, '#2a2420'); R(hx - 1, hy - 3, 6, 2, '#2a2420'); P(hx + 4, hy - 4, col); P(hx + 5, hy - 5, col); break;
    case 'fez': R(hx, hy - 3, 4, 3, '#b02020'); R(hx, hy - 3, 4, 1, '#c83030'); P(hx - 1, hy - 2, '#222'); P(hx - 1, hy - 1, '#222'); break;
    case 'helmet': R(hx - 1, hy - 2, 6, 2, pxSh(col, -.15)); R(hx, hy - 3, 4, 1, pxSh(col, .05)); R(hx - 2, hy, 8, 1, pxSh(col, -.4)); break;
    case 'cap': R(hx - 1, hy - 2, 5, 2, pxSh(col, -.05)); R(hx - 1, hy - 3, 6, 1, pxSh(col, .1)); R(hx + 2, hy - 0, 4, 1, '#1a1410'); break;
    case 'budenovka': P(hx + 1, hy - 5, '#5a5a48'); R(hx, hy - 4, 3, 1, '#5a5a48'); R(hx - 1, hy - 3, 6, 3, '#5a5a48'); P(hx + 2, hy - 2, '#c02020'); break;
    default: R(hx, hy - 1, 4, 1, '#3a2a1a');
  }
}
// weapons: held in front hand at (hx,hy); f = attack frame
function pxWeapon(p, w, hx, hy, f) {
  const { R, P, Ln } = p;
  switch (w) {
    case 'musket': if (f) { Ln(hx - 4, hy + 1, hx - 1, hy, WOOD); Ln(hx, hy, hx + 6, hy - 1, IRON); P(hx + 7, hy - 1, STEEL); }
      else { R(hx + 1, hy - 1, 1, 6, WOOD); R(hx + 1, hy - 11, 1, 10, IRON); R(hx + 1, hy - 13, 1, 2, STEEL); } break;
    case 'rifle': if (f) { Ln(hx - 4, hy + 1, hx - 1, hy, '#4a3018'); Ln(hx, hy, hx + 5, hy - 1, '#3a3a3a'); }
      else { R(hx + 1, hy - 1, 1, 5, '#4a3018'); R(hx + 1, hy - 8, 1, 7, '#3a3a3a'); } break;
    case 'smg': Ln(hx - 2, hy, hx + 3, hy - (f ? 0 : 1), '#2a2a2a'); P(hx, hy + 1, '#2a2a2a'); P(hx, hy + 2, '#2a2a2a'); break;
    case 'tube': Ln(hx - 4, hy - 1, hx + 4, hy - 2, '#4a5040'); R(hx + 3, hy - 3, 2, 2, '#5a6050'); break;
    case 'pike': if (f) { Ln(hx - 5, hy + 2, hx + 8, hy - 3, WOOD); P(hx + 9, hy - 3, STEEL); P(hx + 10, hy - 4, STEEL); }
      else { R(hx + 1, hy - 15, 1, 20, WOOD); R(hx + 1, hy - 18, 1, 3, STEEL); } break;
    case 'scythe': if (f) { Ln(hx - 5, hy + 3, hx + 6, hy - 5, WOOD); Ln(hx + 6, hy - 5, hx + 9, hy - 10, STEEL); P(hx + 8, hy - 10, STEEL); }
      else { R(hx + 1, hy - 12, 1, 17, WOOD); R(hx + 1, hy - 17, 1, 5, STEEL); P(hx + 2, hy - 16, STEEL); P(hx + 2, hy - 15, '#b0b4b8'); } break;
    case 'fork': if (f) { Ln(hx - 5, hy + 2, hx + 6, hy - 3, WOOD); R(hx + 7, hy - 5, 1, 4, '#888'); R(hx + 8, hy - 5, 2, 1, '#888'); R(hx + 8, hy - 3, 2, 1, '#888'); }
      else { R(hx + 1, hy - 10, 1, 15, WOOD); R(hx, hy - 11, 3, 1, '#888'); P(hx, hy - 13, '#888'); P(hx, hy - 12, '#888'); P(hx + 2, hy - 13, '#888'); P(hx + 2, hy - 12, '#888'); P(hx + 1, hy - 13, '#888'); P(hx + 1, hy - 12, '#888'); } break;
    case 'saber': if (f) { Ln(hx, hy, hx + 4, hy - 6, STEEL); P(hx + 5, hy - 7, '#fff'); R(hx - 1, hy, 2, 1, GOLD); }
      else { Ln(hx + 1, hy, hx + 2, hy - 7, STEEL); R(hx, hy, 3, 1, GOLD); } break;
    case 'bow': R(hx + 2, hy - 4, 1, 1, WOOD); R(hx + 3, hy - 3, 1, 6, WOOD); R(hx + 2, hy + 3, 1, 1, WOOD); R(hx + 2, hy - 3, 1, 6, '#d8d0b8'); break;
  }
}

// ---------- foot soldier 18×26, feet on row 25, faces right; fr 0 idle, 1/2 walk, 3 attack ----------
function pxSoldier(k, cls, col, era, fr, wpnOver) {
  const eraK = era >= 1900 ? 2 : era >= 1880 ? 1 : era;
  return pxCached(`ps|${k}|${cls}|${col}|${eraK}|${fr}|${wpnOver || ''}`, 18, 26, p => {
    const { R, P } = p, L = artLook(k, cls, era), w = wpnOver || L.wpn;
    const coat = (L.coat === 'smock') ? pxSh(col, .15) : col, cL = pxSh(coat, .28), cD = pxSh(coat, -.35);
    const pants = L.pants || pxSh(col, -.2), pD = pxSh(pants, -.25);
    const s = fr === 1 ? 1 : fr === 2 ? -1 : 0, bob = fr === 1 || fr === 2 ? 0 : 0;
    const X = 6, top = 5 + bob;
    // legs (back darker), boots
    for (let y = 17; y <= 24; y++) { const o = y >= 21 ? s : 0; R(X + 1 - o, y, 2, 1, y >= 23 ? BOOT : pD); R(X + 3 + o, y, 2, 1, y >= 23 ? BOOT : pants); }
    if (L.pants === null) { R(X + 1 - s, 22, 2, 1, '#5a4a30'); R(X + 3 + s, 22, 2, 1, '#6a5a3a'); }   // puttees
    // coat
    const cb = L.coat === 'long' ? 18 : L.coat === 'smock' ? 18 : 16;
    R(X, top + 5, 6, cb - top - 4, coat); R(X, top + 5, 1, cb - top - 4, cL); R(X + 5, top + 5, 1, cb - top - 4, cD); R(X + 1, top + 5, 4, 1, cD);
    if (L.coat === 'long') { R(X - 1, 16, 1, 2, coat); P(X - 1, 17, cD); }
    if (L.coat === 'smock') { R(X, 13, 6, 1, '#7a5a30'); }
    else R(X, 13, 6, 1, pxSh(coat, -.55));
    if (L.belts) { for (let i = 0; i < 5; i++) { P(X + i, top + 5 + i, '#e8e0c8'); P(X + 5 - i, top + 5 + i, '#e8e0c8'); } }
    if (L.cmd) { P(X, top + 5, GOLD); P(X + 5, top + 5, GOLD); R(X, 13, 6, 1, GOLD); }
    // back arm
    R(X - 1, top + 6, 1, 4, cD); P(X - 1, top + 10, SKIND);
    // head
    const hx = X + 1, hy = top;
    R(hx, hy, 4, 5, SKIN); R(hx, hy, 1, 5, SKIND); P(hx + 3, hy + 2, '#2a1a10'); R(hx, hy, 4, 1, '#3a2414'); P(hx, hy + 1, '#3a2414');
    if (L.hat === 'kolpak' || L.hat === 'papakha') { P(hx + 2, hy + 4, '#3a2414'); P(hx + 3, hy + 4, '#3a2414'); }   // moustache
    pxHat(p, L.hat, col, hx, hy);
    // front arm + weapon
    const atk = fr === 3;
    if (w === 'none' || w === 'saber' && !atk) { R(X + 5, top + 6, 2, 3, coat); P(X + 6, top + 9, SKIN); if (w === 'saber') pxWeapon(p, w, X + 6, top + 9, 0); }
    else if (atk && (w === 'musket' || w === 'rifle' || w === 'smg' || w === 'tube')) { R(X + 4, top + 6, 3, 1, coat); P(X + 7, top + 6, SKIN); pxWeapon(p, w, X + 7, top + 6, 1); }
    else if (atk) { R(X + 5, top + 6, 2, 2, coat); P(X + 7, top + 7, SKIN); pxWeapon(p, w, X + 7, top + 7, 1); }
    else { R(X + 5, top + 6, 2, 4, coat); P(X + 6, top + 10, SKIN); pxWeapon(p, w, X + 6, top + 10, 0); }
  });
}

// ---------- horse + rider 30×30, hooves on row 29 ----------
const PXHORSES = ['#6a4426', '#3a2a1e', '#8a6a4a', '#d8d0c0', '#2a2420', '#9a5a2a'];
function pxHorse(p, hc, fr, ox, oy, tack) {
  const { R, P } = p, hL = pxSh(hc, .22), hD = pxSh(hc, -.35), mane = pxSh(hc, -.55);
  const g = fr === 1 || fr === 3;
  // legs
  const leg = (x, y0, len, off, c) => { R(x + off, y0, 2, len - 1, c); R(x + off, y0 + len - 1, 2, 1, '#1a120a'); };
  leg(ox + 3, oy + 21, 8, g ? -1 : 0, hD); leg(ox + 7, oy + 21, 8, g ? 1 : 0, hc);
  leg(ox + 16, oy + 21, 8, g ? 1 : 0, hD); leg(ox + 20, oy + 21, 8, g ? -1 : 0, hc);
  // body
  R(ox + 3, oy + 15, 20, 7, hc); R(ox + 3, oy + 15, 20, 1, hL); R(ox + 4, oy + 21, 18, 1, hD); R(ox + 2, oy + 16, 1, 5, hc);
  // tail
  R(ox, oy + 15, 2, 1, mane); R(ox - 1, oy + 16, 2, 5, mane); P(ox, oy + 21, mane);
  // neck + head
  R(ox + 20, oy + 10, 4, 6, hc); R(ox + 22, oy + 8, 4, 4, hc); R(ox + 25, oy + 10, 2, 3, hc); P(ox + 26, oy + 12, hD);
  R(ox + 19, oy + 9, 2, 6, mane); P(ox + 22, oy + 7, hc); P(ox + 24, oy + 9, '#100a06');
  if (tack) { R(ox + 9, oy + 14, 7, 5, tack); R(ox + 9, oy + 18, 7, 1, pxSh(tack, -.4)); P(ox + 25, oy + 11, '#3a2a1a'); }
}
function pxRider(k, col, era, fr, hv) {
  const cmd = k === 'cmd', eraK = era >= 1900 ? 2 : era >= 1880 ? 1 : era;
  return pxCached(`pr|${k}|${col}|${eraK}|${fr}|${hv}`, 32, 31, p => {
    const { R, P, Ln } = p, L = artLook(k, cmd ? 'cmd' : 'cav', era);
    const hc = cmd ? '#e8e4dc' : PXHORSES[hv % PXHORSES.length];
    const coat = col, cL = pxSh(coat, .28), cD = pxSh(coat, -.35), atk = fr === 3;
    if (L.wings) { for (let i = 0; i < 9; i++) { P(9 - (i > 5 ? i - 5 : 0), 3 + i, '#f0ece0'); P(10 - (i > 6 ? 1 : 0), 2 + i, '#d8d0c0'); } P(10, 1, '#b02a30'); P(9, 2, '#b02a30'); }
    pxHorse(p, hc, fr === 3 ? 1 : fr, 2, 1, cmd ? '#b02020' : pxSh(col, -.15));
    // rider
    const X = 11, Y = 6;
    R(X, Y + 5, 5, 6, coat); R(X, Y + 5, 1, 6, cL); R(X + 4, Y + 5, 1, 6, cD); R(X, Y + 9, 5, 1, pxSh(coat, -.55));
    if (L.cmd) { P(X, Y + 5, GOLD); P(X + 4, Y + 5, GOLD); R(X, Y + 9, 5, 1, GOLD); }
    R(X + 1, Y + 11, 2, 5, L.pants || pxSh(col, -.25)); R(X + 1, Y + 15, 2, 2, BOOT);
    const hx = X + 1, hy = Y;
    R(hx, hy, 4, 5, SKIN); R(hx, hy, 1, 5, SKIND); P(hx + 3, hy + 2, '#2a1a10'); R(hx, hy, 4, 1, '#3a2414');
    if (L.hat === 'kolpak' || L.hat === 'papakha') { P(hx + 2, hy + 4, '#3a2414'); P(hx + 3, hy + 4, '#3a2414'); }
    pxHat(p, L.hat, col, hx, hy);
    const w = L.wpn;
    if (w === 'lance') {
      if (atk) { Ln(X - 4, Y + 9, X + 19, Y + 6, WOOD); P(X + 20, Y + 6, STEEL); P(X + 21, Y + 6, STEEL); R(X + 14, Y + 7, 3, 2, col); P(X + 15, Y + 8, '#f0ece0'); }
      else { Ln(X + 2, Y + 14, X + 9, Y - 6, WOOD); P(X + 10, Y - 7, STEEL); P(X + 10, Y - 8, STEEL); R(X + 10, Y - 5, 3, 1, col); R(X + 10, Y - 4, 3, 1, '#f0ece0'); }
      R(X + 4, Y + 6, 2, 3, coat); P(X + 5, Y + 9, SKIN);
    } else if (w === 'bow') { R(X + 4, Y + 6, 3, 1, coat); P(X + 7, Y + 6, SKIN); pxWeapon(p, 'bow', X + 7, Y + 6, atk); }
    else { R(X + 4, Y + 5, 2, 3, coat); P(X + 5, Y + 4, SKIN); if (atk) { Ln(X + 6, Y + 4, X + 11, Y - 1, STEEL); P(X + 12, Y - 2, '#fff'); } else Ln(X + 5, Y + 3, X + 6, Y - 4, STEEL); R(X + 4, Y + 4, 3, 1, GOLD); }
  });
}
// ---------- guns ----------
function pxCannon(era, col) {
  const modern = era >= 1880;
  return pxCached(`pc|${modern}|${col}`, 28, 18, p => {
    const { R, P, Ln, Circ } = p, wood = modern ? '#5a5e4a' : WOOD, metal = modern ? '#4a5048' : '#b08838', mL = pxSh(metal, .3);
    Ln(2, 15, 12, 10, pxSh(wood, -.3)); Ln(2, 16, 12, 11, wood);   // trail
    R(8, 8, 18, 3, metal); R(8, 8, 18, 1, mL); R(25, 7, 2, 5, pxSh(metal, -.2)); R(6, 7, 3, 5, pxSh(metal, -.2));
    if (modern) { R(14, 2, 2, 9, '#5a6050'); R(14, 2, 1, 9, '#6e7464'); }
    Circ(12, 12, 4, wood); Circ(12, 12, 4, pxSh(wood, -.4), true); P(12, 12, '#2a1a0a'); P(12, 9, pxSh(wood, -.4)); P(12, 15, pxSh(wood, -.4)); P(9, 12, pxSh(wood, -.4)); P(15, 12, pxSh(wood, -.4));
  });
}
function pxMG(era) {
  return pxCached(`pm|${era >= 1930}`, 20, 12, p => {
    const { R, P } = p, m = '#3e423a';
    if (era >= 1930) { R(3, 6, 15, 2, '#2a2a28'); R(5, 5, 5, 2, '#3a3a36'); P(9, 8, '#2a2a28'); P(10, 9, '#2a2a28'); P(4, 9, '#2a2a28'); R(1, 7, 3, 2, '#4a3018'); }
    else { R(4, 4, 11, 4, m); R(4, 4, 11, 1, '#5a6056'); R(15, 5, 4, 1, '#2a2a28'); R(1, 5, 3, 2, '#2a2a28'); R(7, 1, 4, 3, '#4a5048'); P(5, 9, m); P(6, 10, m); P(13, 9, m); P(12, 10, m); P(9, 8, m); P(9, 9, m); }
  });
}
function pxTank(k, col) {
  return pxCached(`pt|${k}|${col}`, 40, 24, p => {
    const { R, P, Circ } = p, cL = pxSh(col, .25), cD = pxSh(col, -.35);
    if (k === 'pociag' || k === 'hetm_poc') {
      R(1, 6, 38, 12, col); R(1, 6, 38, 1, cL); R(1, 16, 38, 2, cD); for (let x = 3; x < 38; x += 4) P(x, 8, cD);
      R(13, 1, 12, 5, col); R(13, 1, 12, 1, cL); R(25, 2, 12, 2, '#2a2a28'); R(4, 10, 3, 2, '#141410'); R(32, 10, 3, 2, '#141410');
      for (const x of [5, 12, 27, 34]) { Circ(x, 20, 2, '#2a2a28'); P(x, 20, '#6a6a60'); }
      return;
    }
    if (k === 'panc_auto' || k === 'sow_panc') {
      R(4, 9, 30, 8, col); R(4, 9, 30, 1, cL); R(4, 15, 30, 2, cD); R(30, 11, 6, 5, col); R(12, 4, 11, 5, col); R(12, 4, 11, 1, cL); R(23, 6, 10, 2, '#2a2a28');
      for (const x of [9, 28]) { Circ(x, 19, 3, '#1e1e1c'); P(x, 19, '#7a7a70'); }
      return;
    }
    const long = k === 'pantera';
    R(2, 15, 34, 6, '#2a2a26'); R(3, 21, 32, 1, '#1a1a18'); for (let x = 5; x < 35; x += 5) { Circ(x, 18, 2, '#4a4a44'); P(x, 18, '#6a6a60'); }
    R(1, 10, 37, 5, col); R(1, 10, 37, 1, cL); R(2, 14, 35, 1, cD);
    R(10, 4, 15, 6, col); R(10, 4, 15, 1, cL); R(10, 9, 15, 1, cD); R(12, 2, 5, 2, pxSh(col, -.1));
    R(25, 6, long ? 15 : 11, 2, pxSh(col, -.2)); if (long) R(38, 5, 2, 4, pxSh(col, -.3));
    if (k === 'pantera') { R(14, 6, 2, 2, '#e8e8e0'); P(15, 6, '#c02020'); }
  });
}
function pxPlane(col) {
  return pxCached(`pp|${col}`, 30, 14, p => {
    const { R, P } = p, cL = pxSh(col, .25), cD = pxSh(col, -.35);
    R(4, 6, 22, 3, col); R(4, 6, 22, 1, cL); R(26, 5, 2, 5, '#2a2a28'); P(28, 4, '#888'); P(28, 10, '#888');
    R(12, 1, 6, 5, cD); R(12, 9, 6, 4, cD); R(11, 3, 8, 1, col); R(1, 3, 4, 3, col); R(1, 8, 4, 1, col); P(20, 5, '#9ac8e8');
  });
}
function pxTachanka(col, fr) {
  return pxCached(`pk|${col}|${fr}`, 40, 31, p => {
    const { R, P, Circ } = p;
    pxHorse(p, PXHORSES[1], fr === 3 ? 1 : fr, 12, 1, null);
    R(0, 15, 14, 6, '#6a4a2a'); R(0, 15, 14, 1, '#8a6a42'); Circ(4, 23, 3, '#3a2a18'); Circ(4, 23, 3, '#1a120a', true); P(4, 23, '#8a6a42');
    R(1, 11, 9, 3, '#3e423a'); R(10, 12, 3, 1, '#2a2a28');
    R(4, 7, 4, 4, SKIN); R(4, 6, 4, 1, pxSh(col, -.2)); R(3, 11, 6, 4, col);
  });
}
// lying casualty / wreck
function pxCorpse(col, arm) {
  return pxCached(`pd|${col}|${arm}`, 20, 8, p => {
    const { R, P } = p;
    if (arm) { R(2, 2, 16, 5, '#2a2a26'); R(4, 1, 8, 2, '#3a3a34'); P(8, 0, '#6a6a60'); P(12, 0, '#4a4a44'); return; }
    R(3, 4, 7, 3, col); R(3, 4, 7, 1, pxSh(col, .25)); R(10, 4, 4, 3, pxSh(col, -.2)); R(14, 5, 3, 2, BOOT); R(0, 4, 3, 3, SKIN); R(5, 2, 9, 1, WOOD);
  });
}

// ---------- unit figure for battle: returns {spr, ax, ay} (anchor = feet centre) ----------
function pxUnitSprite(u, fr, era) {
  const d = u.d, cls = d.cls, k = u.k, col = d.col;
  if (cls === 'tank' || cls === 'train') return { spr: pxTank(k, col), ax: 20, ay: 22 };
  if (k === 'samolot') return { spr: pxPlane(col), ax: 15, ay: 22 };
  if (k === 'taczanka') return { spr: pxTachanka(col, fr), ax: 20, ay: 29 };
  if (cls === 'cav' || (cls === 'cmd' && era < 1900)) return { spr: pxRider(cls === 'cmd' ? 'cmd' : k, col, era, fr, u.seed % 6), ax: 16, ay: 30 };
  return { spr: pxSoldier(k, cls, col, era, fr, cls === 'at' ? 'tube' : null), ax: 9, ay: 25 };
}
// a cannon / MG unit = gun + one or two crewmen (composited)
function pxCrewSprite(u, fr, era) {
  const d = u.d, cls = d.cls, key = `cw|${u.k}|${d.col}|${era >= 1900 ? 2 : era >= 1880 ? 1 : era}|${fr}`;
  let cv = PX.cache.get(key); if (cv) return { spr: cv, ax: 17, ay: 25 };
  cv = document.createElement('canvas'); cv.width = 36; cv.height = 26; const c = cv.getContext('2d');
  const man = pxSoldier(u.k, 'inf', d.col, era, fr === 3 ? 0 : fr, 'none');
  if (cls === 'art') { c.drawImage(man, 0, 0); c.drawImage(pxCannon(era, d.col), 8, 8); }
  else { c.drawImage(man, 2, 0); c.drawImage(man, -4, 1); c.drawImage(pxMG(era), 14, 14); }
  PX.cache.set(key, cv); return { spr: cv, ax: 17, ay: 25 };
}

// ---------- scenery ----------
function pxTree(kind, winter, v) {
  return pxCached(`tr|${kind}|${winter}|${v % 4}`, 12, 16, p => {
    const { R, P } = p, g = winter ? ['#d8e2e6', '#b8c8ce', '#f4f8fa'] : v % 2 ? ['#2e5a22', '#244a1a', '#3e7a2e'] : ['#36662a', '#2a5220', '#4a8a36'];
    if (kind === 'pine') {
      R(5, 12, 2, 4, WOODD);
      for (let i = 0; i < 4; i++) { const y = 1 + i * 3, w = 2 + i * 2; R(6 - w / 2, y, w, 3, g[0]); R(6 - w / 2, y + 2, w, 1, g[1]); P(6 - w / 2, y, g[2]); }
      if (winter) { R(4, 4, 2, 1, '#fff'); R(3, 7, 2, 1, '#fff'); R(2, 10, 3, 1, '#fff'); }
    } else {
      R(5, 11, 2, 5, WOODD);
      R(2, 3, 8, 7, g[0]); R(1, 5, 10, 4, g[0]); R(3, 1, 6, 2, g[0]); R(3, 8, 7, 2, g[1]); R(9, 5, 2, 4, g[1]); R(3, 2, 3, 2, g[2]); P(2, 5, g[2]);
      if (!winter && v % 3 === 0) { P(4, 6, '#c03030'); P(7, 4, '#c03030'); }
    }
  });
}
function pxHouse(v, winter, urban) {
  return pxCached(`ho|${v % 8}|${winter}|${urban}`, 18, 18, p => {
    const { R, P } = p, h = i => pxH(v, i, 9);
    if (urban) {
      const wall = ['#b8a088', '#c8b8a0', '#a88870', '#c0b0a0'][v % 4], roof = winter ? '#e8eef2' : ['#8a3a2a', '#5a4a40', '#7a4a3a'][v % 3];
      R(2, 5, 14, 12, wall); R(2, 5, 1, 12, pxSh(wall, .2)); R(15, 5, 1, 12, pxSh(wall, -.3)); R(1, 2, 16, 3, roof); R(3, 1, 12, 1, roof); R(1, 4, 16, 1, pxSh(roof, -.3));
      for (const x of [4, 8, 12]) for (const y of [7, 11]) { R(x, y, 2, 2, '#2a3a4a'); P(x, y, '#5a7a9a'); }
      R(8, 14, 2, 3, '#3a2418');
      return;
    }
    const wall = winter ? '#d8d0c0' : '#e0d4b0', roof = winter ? '#eef2f4' : h(1) < .5 ? '#a08848' : '#6a5a3a';
    R(3, 9, 12, 8, wall); R(3, 9, 1, 8, '#f0e8cc'); R(14, 9, 1, 8, '#a89a78'); R(3, 16, 12, 1, '#8a7a5a');
    for (let i = 0; i < 6; i++) R(2 + i, 8 - i, 14 - i * 2, 1, i === 0 ? pxSh(roof, -.3) : roof);
    R(5, 3, 8, 1, pxSh(roof, .2)); R(7, 12, 2, 5, '#4a2e18'); R(11, 11, 2, 2, '#3a4a5a'); P(11, 11, '#8ab0d0');
    if (h(2) < .5) { R(12, 1, 2, 4, '#7a5a4a'); P(12, 0, '#9a9a9a'); }
  });
}
function pxRuin(v, winter) {
  return pxCached(`ru|${v % 4}|${winter}`, 18, 16, p => {
    const { R, P } = p, st = winter ? '#b8b4ac' : '#8e887c', sd = pxSh(st, -.3), h = i => pxH(v, i, 4);
    for (let x = 1; x < 9; x++) { const t = 4 + (h(x) * 6 | 0); R(x, t, 1, 15 - t, st); }
    for (let x = 9; x < 17; x++) { const t = 6 + (h(x + 9) * 6 | 0); R(x, t, 1, 15 - t, sd); }
    R(3, 9, 2, 2, '#2a2420'); R(12, 10, 2, 2, '#2a2420');
    for (let i = 0; i < 6; i++) P(1 + h(i + 30) * 16, 13 + h(i + 40) * 2, pxSh(st, .2));
  });
}
function pxStake(winter) { return pxCached(`st|${winter}`, 3, 8, p => { p.R(1, 1, 1, 7, '#8a6438'); p.P(1, 0, '#c8a070'); p.R(0, 2, 1, 5, '#5a3e20'); }, { outline: true }); }
function pxBags(winter) { return pxCached(`sb|${winter}`, 8, 5, p => { const c = winter ? '#c8c0a8' : '#a89468'; p.R(0, 2, 4, 3, c); p.R(4, 2, 4, 3, pxSh(c, -.1)); p.R(2, 0, 4, 2, pxSh(c, .1)); }, { outline: true }); }
function pxReed() { return pxCached('reed', 4, 6, p => { p.P(0, 2, '#5a7a3a'); p.P(0, 3, '#5a7a3a'); p.R(1, 0, 1, 6, '#6a8a42'); p.R(2, 1, 1, 5, '#4e6a32'); p.P(1, 0, '#6a4a2a'); }, { outline: false }); }
function pxRock(winter) { return pxCached(`rk|${winter}`, 6, 4, p => { p.R(0, 1, 6, 3, '#7a7a74'); p.R(1, 0, 3, 1, '#9a9a94'); p.P(1, 1, '#aaa'); if (winter) p.R(1, 0, 3, 1, '#fff'); }); }
function pxMountain(v, snow) {
  return pxCached(`mt|${v % 4}|${snow}`, 18, 13, p => {
    const { R, P } = p, h = pxH(v, 1, 7);
    for (let y = 0; y < 12; y++) { const hw = Math.round((y + 1) * .75); const cx = 9 + (h < .5 ? 0 : 1); R(cx - hw, y + 1, hw, 1, '#8a7a66'); R(cx, y + 1, hw, 1, '#5e5244'); if (y < 3 && snow) { R(cx - hw, y + 1, hw * 2, 1, y === 2 ? '#d8dce0' : '#f4f6f8'); } }
  });
}
function pxHill(v) { return pxCached(`hl|${v % 3}`, 14, 6, p => { const { R } = p; R(2, 2, 10, 4, '#6a8a3a'); R(4, 1, 6, 1, '#7a9a48'); R(1, 4, 12, 2, '#5a7a30'); R(3, 2, 4, 1, '#8aaa58'); }); }
function pxCastle(big, flag) {
  return pxCached(`cs|${big}|${flag || ''}`, 18, 17, p => {
    const { R, P } = p, s = '#c8b898', sd = '#8a7a5a';
    R(2, 9, 14, 7, s); R(2, 9, 14, 1, '#e0d4b4'); R(15, 9, 1, 7, sd); for (let x = 2; x < 16; x += 2) P(x, 8, s);
    R(1, 5, 4, 11, s); R(13, 5, 4, 11, sd); R(1, 3, 4, 2, '#8a3a2a'); R(13, 3, 4, 2, '#8a3a2a'); P(2, 2, '#8a3a2a'); P(14, 2, '#8a3a2a');
    if (big) { R(7, 3, 4, 13, s); R(6, 1, 6, 2, '#3a5a8a'); P(8, 0, '#3a5a8a'); P(9, 0, '#3a5a8a'); }
    R(8, 12, 2, 4, '#3a2618'); P(3, 7, '#2a1a10'); P(15, 7, '#2a1a10');
    if (flag) { const cols = flag.split(','); R(9, -1, 1, 1, '#000'); cols.forEach((cc, i) => R(10, 0 + i, 4, 1, cc)); }
  });
}
function pxFlagPole(flag, lost) {
  return pxCached(`fp|${flag}|${lost}`, 12, 16, p => {
    const { R, P } = p, cols = flag.split(',');
    if (lost) { R(2, 6, 1, 10, '#6a4a2a'); cols.forEach((cc, i) => { R(3, 9 + i * 2, 6, 2, pxSh(cc, -.3)); }); P(9, 12, '#000'); }
    else { R(2, 1, 1, 15, '#6a4a2a'); P(2, 0, GOLD); cols.forEach((cc, i) => { R(3, 1 + i * 3, 8, 3, cc); }); P(10, 1, pxSh(cols[0], -.2)); }
  });
}
function pxTent() { return pxCached('tent', 14, 11, p => { const { R } = p; for (let i = 0; i < 9; i++) { R(6 - i * .7, 1 + i, 1 + i * 1.4, 1, '#d8ccac'); R(6, 1 + i, i * .7, 1, '#a89a78'); } R(6, 6, 2, 4, '#3a2a1a'); R(6, 0, 1, 2, '#6a4a2a'); }); }
function pxHero(col, flag, fr) {
  const key = `hero|${col}|${flag}|${fr}`; let cv = PX.cache.get(key); if (cv) return cv;
  cv = document.createElement('canvas'); cv.width = 34; cv.height = 40; const c = cv.getContext('2d');
  c.drawImage(pxRider('cmd', col, 1700, fr ? 1 : 0, 0), 2, 9);
  const cols = flag.split(','); c.fillStyle = '#4a2e14'; c.fillRect(9, 1, 1, 22);
  cols.forEach((cc, i) => { c.fillStyle = cc; c.fillRect(fr ? 1 : 2, 2 + i * 2, 8, 2); }); c.fillStyle = GOLD; c.fillRect(9, 0, 1, 1);
  pxOutline(cv); PX.cache.set(key, cv); return cv;
}
function pxArrow(col, ang) {   // 7×7 arrow, 8 directions
  const a8 = ((Math.round(ang / (Math.PI / 4)) % 8) + 8) % 8;
  return pxCached(`ar|${col}|${a8}`, 9, 9, p => {
    const pts = [[0, -2], [1, -1], [2, 0], [1, 1], [0, 2], [-1, 0], [-2, -1], [-2, 1], [-1, -1], [-1, 1], [0, -1], [0, 1], [0, 0], [1, 0]];
    const ca = Math.cos(a8 * Math.PI / 4), sa = Math.sin(a8 * Math.PI / 4);
    for (const [x, y] of pts) p.P(4 + Math.round(x * ca - y * sa), 4 + Math.round(x * sa + y * ca), col);
  });
}

// ---------- tiny pixel font for numbers (3×5) ----------
const PXF = { '0': '111101101101111', '1': '010110010010111', '2': '111001111100111', '3': '111001111001111', '4': '101101111001001', '5': '111100111001111', '6': '111100111101111', '7': '111001010010010', '8': '111101111101111', '9': '111101111001111', '%': '101001010100101', '-': '000000111000000', '+': '000010111010000', '/': '001001010100100', ':': '000010000010000' };
function pxText(c, s, x, y, col, sh) {
  s = String(s); let cx = x;
  for (const ch of s) { const g = PXF[ch]; if (g) for (let i = 0; i < 15; i++) if (g[i] === '1') { const px = cx + i % 3, py = y + (i / 3 | 0); if (sh) { c.fillStyle = sh; c.fillRect(px + 1, py + 1, 1, 1); } c.fillStyle = col; c.fillRect(px, py, 1, 1); } cx += 4; }
  return cx - x - 1;
}
const pxTextW = s => String(s).length * 4 - 1;

// ---------- portrait for briefing lists (data URL) ----------
const PXPORT = {};
function unitPortrait(k, d, era, side, name) {
  const key = k + '|' + era + '|' + (side || 'P') + '|' + JSON.stringify(name || ''); if (PXPORT[key]) return PXPORT[key];
  if (typeof puPortrait === 'function' && typeof PU !== 'undefined' && PU.done) { try { const hd = puPortrait(k, d, era, side || 'P', name); if (hd) return PXPORT[key] = hd; } catch (e) { PU.noRead = true; } }   // a tainted canvas (file:// WebView) falls back to pixel art
  const lo = document.createElement('canvas'); lo.width = lo.height = 32; const c = lo.getContext('2d');
  for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
    const sky = y < 20, n = pxH(x, y, 5);
    c.fillStyle = sky ? (y < 8 ? '#5a7aa8' : y < 14 ? ((x + y) % 2 ? '#6a8ab4' : '#7a9ac0') : '#a8bcc8') : (n < .5 ? '#4f7a2e' : (n < .8 ? '#5a8a34' : '#466e28'));
    c.fillRect(x, y, 1, 1);
  }
  const u = { k, d, seed: 1 }, cls = d.cls;
  const f = (cls === 'art' || cls === 'mg') ? pxCrewSprite(u, 0, era) : pxUnitSprite(u, 0, era);
  const sc = f.spr.width > 34 ? .8 : 1;
  c.imageSmoothingEnabled = false;
  c.drawImage(f.spr, Math.round(16 - f.ax * sc), Math.round(29 - f.ay * sc), Math.round(f.spr.width * sc), Math.round(f.spr.height * sc));
  const cv = document.createElement('canvas'); cv.width = cv.height = 96; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
  g.drawImage(lo, 0, 0, 96, 96);
  g.fillStyle = '#3a2208'; g.fillRect(0, 0, 96, 3); g.fillRect(0, 93, 96, 3); g.fillRect(0, 0, 3, 96); g.fillRect(93, 0, 3, 96);
  g.fillStyle = '#d8b050'; g.fillRect(3, 3, 90, 3); g.fillRect(3, 90, 90, 3); g.fillRect(3, 3, 3, 90); g.fillRect(90, 3, 3, 90);
  g.fillStyle = '#f6dc8a'; g.fillRect(3, 3, 90, 1); g.fillRect(3, 3, 1, 90);
  const url = cv.toDataURL(); if (typeof PU === 'undefined' || PU.done) PXPORT[key] = url; return url;
}
function unitIcon(u, era) {   // small canvas for the initiative bar
  const cls = u.d.cls; return (cls === 'art' || cls === 'mg') ? pxCrewSprite(u, 0, era) : pxUnitSprite(u, 0, era);
}

// ---------- small sprites for the campaign map ----------
function pxMapTree(pine, v) {
  return pxCached(`mtr|${pine}|${v % 3}`, 6, 8, p => {
    const g = ['#2a5220', '#36662a', '#4a8a36'];
    if (pine) { p.P(2, 0, g[1]); p.R(1, 1, 2, 2, g[1]); p.R(0, 3, 4, 2, g[0]); p.P(1, 1, g[2]); p.P(0, 3, g[2]); p.R(1, 5, 1, 2, WOODD); }
    else { p.R(0, 1, 5, 3, g[1]); p.R(1, 0, 3, 1, g[1]); p.R(1, 4, 3, 1, g[0]); p.P(1, 1, g[2]); p.P(2, 0, g[2]); p.R(2, 5, 1, 2, WOODD); }
  });
}
function pxMapTown() {
  return pxCached('mtown', 11, 9, p => {
    const { R, P } = p; R(1, 4, 9, 4, '#d0c4a4'); R(1, 4, 9, 1, '#e8dcc0'); R(0, 2, 3, 6, '#c8b898'); R(8, 2, 3, 6, '#b0a080'); P(1, 1, '#a03a2a'); P(9, 1, '#a03a2a'); R(0, 2, 3, 1, '#a03a2a'); R(8, 2, 3, 1, '#a03a2a');
    R(4, 1, 3, 7, '#d8ccb0'); R(4, 0, 3, 1, '#3a5a8a'); R(5, 6, 1, 2, '#3a2618');
  });
}
function pxMapFlag(flag, lost) {
  return pxCached(`mfl|${flag}|${lost}`, 7, 10, p => {
    const cols = flag.split(',');
    if (lost) { p.R(0, 4, 1, 6, '#6a4a2a'); cols.forEach((cc, i) => p.R(1, 6 + i, 5, 1, pxSh(cc, -.3))); }
    else { p.R(0, 0, 1, 10, '#6a4a2a'); cols.forEach((cc, i) => p.R(1, i * 2, 5, 2, cc)); }
  });
}
function pxMapHero(col, flag, fr) {
  return pxCached(`mhero|${col}|${flag}|${fr}`, 16, 18, p => {
    const { R, P } = p, hc = '#e8e4dc', hD = '#a8a49c', cols = flag.split(',');
    R(2, 9, 10, 4, hc); R(2, 12, 10, 1, hD); R(11, 6, 3, 4, hc); R(13, 5, 2, 2, hc); P(14, 6, '#100a06'); R(1, 9, 1, 3, '#6a6458');
    const g = fr ? 1 : 0; R(3 - g, 13, 1, 4, hD); R(5 + g, 13, 1, 4, hc); R(9 + g, 13, 1, 4, hD); R(11 - g, 13, 1, 4, hc);
    R(5, 8, 4, 2, '#b02020'); R(6, 3, 3, 5, col); R(6, 0, 3, 3, SKIN); R(6, 0, 3, 1, '#3a2414'); R(7, 8, 1, 3, '#2a1a10');
    R(4, 0, 1, 9, '#4a2e14'); cols.forEach((cc, i) => R(fr ? 0 : 1, 1 + i * 2, 4 - (fr ? 0 : 1), 2, cc));
  });
}

// wagon of a tabor (wagon fort)
function pxWagon(flip) {
  return pxCached(`wag|${flip}`, 14, 9, p => {
    const { R, P, Circ } = p;
    R(1, 2, 12, 3, '#8a6438'); R(1, 2, 12, 1, '#aa8450'); R(0, 1, 1, 4, '#5a3e20'); R(13, 1, 1, 4, '#5a3e20');
    for (let x = 2; x < 13; x += 3) P(x, 3, '#5a3e20');
    Circ(3, 6, 2, '#4a3018'); Circ(10, 6, 2, '#4a3018'); P(3, 6, '#aa8450'); P(10, 6, '#aa8450');
    if (flip) R(4, 0, 6, 2, '#d8ccac');
  });
}
