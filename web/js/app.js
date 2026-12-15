// ================= App: screens, progress, campaign map, camp, encyclopedia =================
const SKEY = 'powstania_pl_v1';
let S = load();
function load() { try { return Object.assign({ lang: 'pl', snd: true, diff: 1, c: {}, seen: {} }, JSON.parse(localStorage.getItem(SKEY) || '{}')); } catch (e) { return { lang: 'pl', snd: true, diff: 1, c: {}, seen: {} }; } }
function save() { try { localStorage.setItem(SKEY, JSON.stringify(S)); } catch (e) { } }
LANG = S.lang; sndOn = S.snd;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
let CUR = null, CB = null, stack = [];

function show(id, push) {
  document.querySelectorAll('.scr').forEach(e => e.classList.toggle('on', e.id === id));
  if (push !== false) stack.push(id);
  const f = { menu: drawMenu, camps: drawCamps, cmap: drawCmap, camp: drawCamp, ency: drawEncy, help: drawHelp, settings: drawSettings }[id];
  if (f) f();
}
function back() {
  if ($('mod').classList.contains('on')) { if (modalCancel) modalCancel(); else closeModal(); return true; }
  const cur = stack[stack.length - 1];
  if (cur === 'battle') { battleMenu(); return true; }
  if (stack.length <= 1) return false;
  stack.pop(); show(stack[stack.length - 1], false); return true;
}
window.goBack = back;
document.querySelectorAll('[data-back]').forEach(b => b.onclick = back);

// ---------- modal ----------
let modalCancel = null;
function modal(html, btns, cancel) {
  $('modBody').innerHTML = html; const bb = $('modBtns'); bb.innerHTML = '';
  for (const [t, f] of btns) { const b = document.createElement('button'); b.textContent = t; b.onclick = () => { closeModal(); f && f(); }; bb.appendChild(b); }
  modalCancel = cancel || null; $('mod').classList.add('on');
}
function closeModal() { $('mod').classList.remove('on'); modalCancel = null; }

// ---------- static labels ----------
function labels() {
  document.documentElement.lang = LANG === 'uk' ? 'uk' : LANG;
  $('mTitle').textContent = T('title'); $('mSub').textContent = T('subtitle');
  $('bCamp').textContent = T('campaigns'); $('bEncy').textContent = T('ency'); $('bHelp').textContent = T('help'); $('bSet').textContent = T('settings');
  document.querySelectorAll('[data-back]').forEach(b => b.textContent = '‹ ' + T('back'));
  $('campsTitle').textContent = T('campaigns'); $('encyTitle').textContent = T('ency'); $('helpTitle').textContent = T('help'); $('setTitle').textContent = T('settings');
  $('cmCamp').textContent = '⛺ ' + T('camp'); $('brGo').textContent = '⚔ ' + T('startBattle');
  $('bwait').textContent = '⏳ ' + T('wait'); $('bdef').textContent = '🛡 ' + T('defend'); $('bauto').textContent = '⚙ ' + T('auto');
  $('langs').innerHTML = ['pl', 'en', 'uk'].map(l => `<button class="small ${l === LANG ? 'on' : ''}" data-l="${l}">${l === 'uk' ? 'UA' : l.toUpperCase()}</button>`).join('');
  $('langs').querySelectorAll('button').forEach(b => b.onclick = () => setLang(b.dataset.l));
}
function setLang(l) { LANG = S.lang = l; save(); labels(); const cur = stack[stack.length - 1]; show(cur, false); }

// ---------- map drawing (shared) ----------
function proj(bb, W, H) {
  const [lo0, la0, lo1, la1] = bb, k = Math.cos((la0 + la1) / 2 * Math.PI / 180);
  const sx = W / ((lo1 - lo0) * k), sy = H / (la1 - la0), s = Math.min(sx, sy);
  const ox = (W - (lo1 - lo0) * k * s) / 2, oy = (H - (la1 - la0) * s) / 2;
  return (lat, lon) => [ox + (lon - lo0) * k * s, oy + (la1 - lat) * s];
}
function drawGeo(c, P, W, H, hl, opt) {
  opt = opt || {};
  // sea
  const sea = c.createLinearGradient(0, 0, 0, H); sea.addColorStop(0, '#24506e'); sea.addColorStop(1, '#173a54');
  c.fillStyle = sea; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(200,230,255,.18)'; c.lineWidth = 1;
  for (let i = 0; i < W * H / 9000; i++) { const x = hash2(i, 7, 3) * W, y = hash2(i, 8, 3) * H; c.beginPath(); c.arc(x, y, 4, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
  // land
  const land = new Path2D(), hot = new Path2D();
  for (const [iso, polys] of Object.entries(GEO.c)) for (const poly of polys) {
    const pp = new Path2D(); poly.forEach(([lo, la], i) => { const [x, y] = P(la, lo); i ? pp.lineTo(x, y) : pp.moveTo(x, y); }); pp.closePath();
    land.addPath(pp); if (hl.includes(iso)) hot.addPath(pp);
  }
  c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 10; c.fillStyle = '#5f7a38'; c.fill(land); c.restore();
  c.save(); c.clip(land);
  c.fillStyle = c.createPattern(groundPattern('#6a8a3e', 11, false), 'repeat'); c.fillRect(0, 0, W, H);
  // shore sand
  c.strokeStyle = 'rgba(214,196,140,.55)'; c.lineWidth = 5; c.stroke(land);
  c.restore();
  // scenery inside the land: forests, hills, Carpathian mountains
  const props = [], step = Math.max(26, Math.min(W, H) / 22);
  for (let gy = -step; gy < H + step; gy += step * .8) for (let gx = -step; gx < W + step; gx += step) {
    const x = gx + (hash2(gx | 0, gy | 0, 1) - .5) * step * .9 + ((gy / step | 0) % 2) * step / 2, y = gy + (hash2(gx | 0, gy | 0, 2) - .5) * step * .7;
    if (!c.isPointInPath(land, x, y)) continue;
    const r = hash2(gx | 0, gy | 0, 3), v = (hash2(gx | 0, gy | 0, 4) * 8) | 0;
    const ll = opt.inv ? opt.inv(x, y) : null, mtn = ll && ll[0] < 49.7 && ll[0] > 47 && ll[1] > 18.8 && ll[1] < 26.5;
    if (mtn && r < .75) props.push({ x, y, t: 'mtn', v, s: 1.1 + r * .6 });
    else if (r < .28) { for (let i = 0; i < 3; i++) props.push({ x: x + (hash2(i, v, 5) - .5) * step * .6, y: y + (hash2(i, v, 6) - .5) * step * .4, t: hash2(i, v, 7) < .45 ? 'pine' : 'oak', v: (v + i) % 8, s: .8 + hash2(i, v, 8) * .3 }); }
    else if (r < .40) props.push({ x, y, t: 'hill', v, s: 1 });
  }
  props.sort((p, q) => p.y - q.y);
  const k = step / 26;
  for (const p of props) {
    if (p.t === 'mtn') { const w = 40 * k * p.s, h = w * 26 / 40; c.drawImage(mountainSprite(p.v, p.v % 3 === 0), p.x - w / 2, p.y - h * .92, w, h); }
    else if (p.t === 'hill') { const w = 30 * k, h = w * 14 / 30; c.drawImage(hillSprite(p.v, false), p.x - w / 2, p.y - h, w, h); }
    else { const w = 15 * k * p.s, h = w * 30 / 22; c.drawImage(treeSprite(p.t, false, p.v), p.x - w / 2, p.y - h * .93, w, h); }
  }
  // rivers
  for (const l of GEO.r) { const pp = new Path2D(); l.forEach(([lo, la], i) => { const [x, y] = P(la, lo); i ? pp.lineTo(x, y) : pp.moveTo(x, y); });
    c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#1e3e58'; c.lineWidth = 4.6; c.stroke(pp); c.strokeStyle = '#3f7ea8'; c.lineWidth = 3; c.stroke(pp); c.strokeStyle = 'rgba(190,225,250,.5)'; c.lineWidth = 1; c.stroke(pp); }
  // shroud over foreign lands (land minus ours, even-odd)
  const shroud = new Path2D(); shroud.addPath(land); shroud.addPath(hot);
  c.fillStyle = 'rgba(12,16,24,.45)'; c.fill(shroud, 'evenodd');
  c.strokeStyle = 'rgba(30,18,6,.8)'; c.lineWidth = 3.4; c.stroke(hot);
  c.setLineDash([6, 4]); c.strokeStyle = '#e0b848'; c.lineWidth = 1.6; c.stroke(hot); c.setLineDash([]);
  // vignette
  const vg = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.45)');
  c.fillStyle = vg; c.fillRect(0, 0, W, H);
}
// ---------- pixel-art map: geography rendered at low resolution, then scaled up without smoothing ----------
// Carpathian arc (lat, lon): mountains are drawn within about half a degree of it
const CARP = [[49.5, 18.9], [49.25, 20.1], [49.2, 21.5], [48.95, 22.7], [48.5, 23.8], [48.05, 24.6], [47.5, 25.1], [46.6, 25.6]];
function inCarpathians(la, lon) {
  const k = .66;
  for (let i = 1; i < CARP.length; i++) {
    const [a0, o0] = CARP[i - 1], [a1, o1] = CARP[i], dx = (o1 - o0) * k, dy = a1 - a0, px = (lon - o0) * k, py = la - a0;
    const t = Math.max(0, Math.min(1, (px * dx + py * dy) / (dx * dx + dy * dy)));
    if (Math.hypot(px - t * dx, py - t * dy) < .36 + .14 * vnoise(lon * 3, la * 3, 5)) return true;
  }
  return false;
}
function geoPx(W, H, P, hl, opt) {
  opt = opt || {};
  const ps = opt.ps || Math.max(2, Math.round(Math.min(W, H) / 220)), w = Math.ceil(W / ps), h = Math.ceil(H / ps);
  const mk = () => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; };
  const mask = (draw, thr) => { const cv = mk(), mc = cv.getContext('2d'); mc.fillStyle = '#fff'; mc.strokeStyle = '#fff'; mc.scale(1 / ps, 1 / ps); draw(mc); const d = mc.getImageData(0, 0, w, h).data, m = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) m[i] = d[i * 4 + 3] >= (thr || 128) ? 1 : 0; return m; };
  const polyPath = poly => { const pp = new Path2D(); poly.forEach(([lo, la], i) => { const [x, y] = P(la, lo); i ? pp.lineTo(x, y) : pp.moveTo(x, y); }); pp.closePath(); return pp; };
  const land = mask(mc => { for (const polys of Object.values(GEO.c)) for (const poly of polys) mc.fill(polyPath(poly)); });
  const hot = mask(mc => { for (const [iso, polys] of Object.entries(GEO.c)) if (hl.includes(iso)) for (const poly of polys) mc.fill(polyPath(poly)); });
  const riv = mask(mc => { mc.lineWidth = ps * 1.15; mc.lineJoin = 'round'; for (const l of GEO.r) { const pp = new Path2D(); l.forEach(([lo, la], i) => { const [x, y] = P(la, lo); i ? pp.lineTo(x, y) : pp.moveTo(x, y); }); mc.stroke(pp); } }, 70);
  const lo = mk(), g = lo.getContext('2d'), id = g.createImageData(w, h), d = id.data;
  if (opt.hd && typeof PART !== 'undefined' && PART.ready) return geoHD(W, H, P, hl, opt, { land, hot, riv, w, h, ps, lo, g, polyPath });
  const at = (m, x, y) => x >= 0 && y >= 0 && x < w && y < h && m[y * w + x];
  const isMtn = (x, y) => { if (!opt.inv) return false; const [la, lon] = opt.inv(x * ps, y * ps); return inCarpathians(la, lon); };
  const SEA = ['#173a60', '#1b446e', '#1f4c7a'], GR = ['#3e6a26', '#47752a', '#50822e', '#5a8c34'], MT = ['#6a6048', '#7a6e54', '#5e5642', '#86795c'];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, n = vnoise(x / 8, y / 8, 11) * .8 + pxH(x, y, 2) * .3; let col;
    if (!land[i]) {
      col = SEA[Math.min(2, (n * 2.6) | 0)];
      if (at(land, x + 1, y) || at(land, x - 1, y) || at(land, x, y + 1) || at(land, x, y - 1)) col = '#3a6aa0';
      else if (pxH(x >> 2, y, 7) < .05 && (x & 3) < 2) col = '#5a8ac0';
    } else {
      col = GR[Math.min(3, (n * 3.6) | 0)];
      if (isMtn(x, y)) col = MT[Math.min(3, (n * 3.6) | 0)];
      if (!at(land, x + 1, y) || !at(land, x - 1, y) || !at(land, x, y + 1) || !at(land, x, y - 1)) col = '#c8b070';
      else if (riv[i]) col = pxH(x, y, 5) < .3 ? '#4a8ac0' : '#2e6aa0';
    }
    const [r, gg, b] = pxHex(col); d[i * 4] = r; d[i * 4 + 1] = gg; d[i * 4 + 2] = b; d[i * 4 + 3] = 255;
  }
  g.putImageData(id, 0, 0);
  // scenery
  const props = [], step = Math.max(9, Math.min(w, h) / 20);
  for (let gy = -step; gy < h + step; gy += step * .8) for (let gx = -step; gx < w + step; gx += step) {
    const x = Math.round(gx + (hash2(gx | 0, gy | 0, 1) - .5) * step * .9 + ((gy / step | 0) % 2) * step / 2), y = Math.round(gy + (hash2(gx | 0, gy | 0, 2) - .5) * step * .7);
    if (!at(land, x, y) || at(riv, x, y)) continue;
    const r = hash2(gx | 0, gy | 0, 3), v = (hash2(gx | 0, gy | 0, 4) * 8) | 0;
    if (isMtn(x, y)) { if (r < .8) props.push({ x, y, s: pxMountain(v, v % 3 !== 0) }); }
    else if (r < .26) for (let k = 0; k < 4; k++) { const tx = Math.round(x + (hash2(k, v, 5) - .5) * step * .7), ty = Math.round(y + (hash2(k, v, 6) - .5) * step * .45); if (at(land, tx, ty) && !at(riv, tx, ty)) props.push({ x: tx, y: ty, s: pxMapTree(hash2(k, v, 7) < .45, v + k) }); }
    else if (r < .36) props.push({ x, y, s: pxHill(v) });
  }
  props.sort((a, b) => a.y - b.y);
  for (const q of props) g.drawImage(q.s, q.x - (q.s.width >> 1), q.y - q.s.height + 1);
  // foreign lands in shadow, golden dashed border of ours, pixel vignette
  const id2 = g.getImageData(0, 0, w, h), e = id2.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, o = i * 4;
    if (land[i] && !hot[i]) { const l = (e[o] + e[o + 1] + e[o + 2]) / 3; for (let k = 0; k < 3; k++) e[o + k] = (e[o + k] * .45 + l * .2) * .85; }
    if (hot[i] && ((x > 0 && land[i - 1] && !hot[i - 1]) || (x < w - 1 && land[i + 1] && !hot[i + 1]) || (y > 0 && land[i - w] && !hot[i - w]) || (y < h - 1 && land[i + w] && !hot[i + w]))) { const [r, gg, b] = pxHex(((x + y) >> 1) % 2 ? '#e8c048' : '#3a2408'); e[o] = r; e[o + 1] = gg; e[o + 2] = b; }
    const ed = Math.min(x, y, w - 1 - x, h - 1 - y), vg = ed < 3 ? .55 : ed < 6 ? .72 : ed < 10 ? .86 : 1;
    if (vg < 1 && ((x + y) % 2 || ed < 3)) for (let k = 0; k < 3; k++) e[o + k] *= vg;
  }
  g.putImageData(id2, 0, 0);
  return { g, ps, w, h, blit(c) { c.imageSmoothingEnabled = false; c.drawImage(lo, 0, 0, w * ps, h * ps); c.imageSmoothingEnabled = true; } };
}
function projInv(bb, W, H) {
  const [lo0, la0, lo1, la1] = bb, k = Math.cos((la0 + la1) / 2 * Math.PI / 180);
  const sx = W / ((lo1 - lo0) * k), sy = H / (la1 - la0), s = Math.min(sx, sy);
  const ox = (W - (lo1 - lo0) * k * s) / 2, oy = (H - (la1 - la0) * s) / 2;
  return (x, y) => [la1 - (y - oy) / s, lo0 + (x - ox) / (k * s)];
}
// parchment ribbon label
function ribbon(c, txt, x, y, size, bold) {
  c.font = `${bold ? 'bold ' : ''}${size}px Georgia,serif`; const w = c.measureText(txt).width + 14, h = size + 7;
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x - w / 2 + 2, y - h / 2 + 2, w, h);
  const g = c.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, '#f2e2b4'); g.addColorStop(1, '#c8ae74');
  c.fillStyle = g; c.beginPath(); c.moveTo(x - w / 2 - 5, y - h / 2); c.lineTo(x + w / 2 + 5, y - h / 2); c.lineTo(x + w / 2, y); c.lineTo(x + w / 2 + 5, y + h / 2); c.lineTo(x - w / 2 - 5, y + h / 2); c.lineTo(x - w / 2, y); c.closePath(); c.fill();
  c.strokeStyle = '#5a3a14'; c.lineWidth = 1; c.stroke();
  c.fillStyle = '#2a1806'; c.textAlign = 'center'; c.fillText(txt, x, y + size * .36); c.textAlign = 'left';
}
// HoMM-like movement arrows along a segment
function arrows(c, x0, y0, x1, y1, col) {
  const d = Math.hypot(x1 - x0, y1 - y0), n = Math.floor((d - 30) / 15), a = Math.atan2(y1 - y0, x1 - x0);
  for (let i = 1; i <= n; i++) {
    const t = (i * 15 + 8) / d, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
    c.save(); c.translate(x, y); c.rotate(a);
    c.beginPath(); c.moveTo(-5, -5); c.lineTo(2, 0); c.lineTo(-5, 5); c.lineTo(-2.4, 0); c.closePath();
    c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(0,0,0,.75)'; c.lineWidth = 1; c.stroke(); c.restore();
  }
}
function fitCanvas(cv) { const dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); return [c, W, H]; }

// ---------- menu ----------
function drawMenu() {
  labels();
  const cv = $('menuMap'); const [c, W, H] = fitCanvas(cv), BBm = [14, 44.3, 40.3, 55];
  const P = proj(BBm, W, H), M = geoPx(W, H, P, ['POL', 'UKR'], { inv: projInv(BBm, W, H) });
  for (const cp of CAMPAIGNS) for (const b of cp.battles) { const [x, y] = P(b.ll[0], b.ll[1]); M.g.drawImage(pxMapFlag(cp.flagP.join(',')), Math.round(x / M.ps) - 1, Math.round(y / M.ps) - 9); }
  M.blit(c);
}
$('bCamp').onclick = () => show('camps'); $('bEncy').onclick = () => { CUR = null; show('ency'); }; $('bHelp').onclick = () => show('help'); $('bSet').onclick = () => show('settings');

// ---------- progress helpers ----------
function cs(cp) {
  if (!S.c[cp.id]) S.c[cp.id] = { done: {}, gold: cp.gold0 || 300, reserve: [], train: 0, supply: 0, rid: 0 };
  const st = S.c[cp.id]; if (!Number.isFinite(st.gold)) st.gold = cp.gold0 || 300;   // repair saves whose treasury became NaN/null (units without a price, v2.0.0)
  for (const id in st.done) if (!st.done[id].won) { S.seen['b_' + id] = 1; delete st.done[id]; }   // old saves: battles skipped after a defeat no longer open the next one
  return st;
}
function unlocked(cp, i) { const done = cs(cp).done; return i === 0 || !!done[cp.battles[i - 1].id] || !!done[cp.battles[i].id]; }   // only a victory opens the next battle; won ones stay replayable
function dateStr(d) { if (!d) return ''; const [y, m, dd] = d.split('-'); const M = { pl: ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], uk: ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'] }[LANG];
  if (!m) return y; if (!dd) return M[+m - 1].replace(/a$/, 'iec') + ' ' + y; return LANG === 'en' ? `${M[+m - 1]} ${+dd}, ${y}` : `${+dd} ${M[+m - 1]} ${y}`; }
function starStr(n) { return '★'.repeat(n) + '☆'.repeat(3 - n); }

// ---------- campaign list ----------
function drawCamps() {
  labels();
  $('campList').innerHTML = CAMPAIGNS.map((cp, i) => {
    const st = cs(cp); const n = cp.battles.filter(b => st.done[b.id]).length; const stars = cp.battles.reduce((s, b) => s + ((st.done[b.id] || {}).stars || 0), 0);
    const fl = cp.region === 'UA' ? 'linear-gradient(#2f6fd0 50%,#f2cc30 50%)' : cp.region === 'PLUA' ? 'linear-gradient(90deg,#fff 0 50%,#2f6fd0 50%) top/100% 50% no-repeat,linear-gradient(90deg,#d22 0 50%,#f2cc30 50%) bottom/100% 50% no-repeat' : 'linear-gradient(#fff 50%,#d22 50%)';
    return `<div class="card" data-i="${i}"><div class="fl" style="background:${fl}"></div><div class="yr">${cp.years}</div><div class="tt">${esc(L(cp.title))}</div><div class="pr">${cp.region === 'UA' ? T('ukraine') : cp.region === 'PLUA' ? T('poland') + ' + ' + T('ukraine') : T('poland')} · ${n}/${cp.battles.length} ${T('battles')} · <span class="stars">${'★'.repeat(stars)}</span></div></div>`;
  }).join('');
  $('campList').querySelectorAll('.card').forEach(e => e.onclick = () => openCampaign(CAMPAIGNS[+e.dataset.i]));
}
function openCampaign(cp) {
  CUR = cp; show('cmap');
  if (!S.seen['c_' + cp.id]) { S.seen['c_' + cp.id] = 1; save(); modal(`<h2>${esc(L(cp.title))}</h2><p style="line-height:1.55">${L(cp.intro)}</p>`, [[T('next'), null]]); }
}

// ---------- campaign map ----------
let cmapHit = [];
function drawCmap() {
  labels(); const cp = CUR, st = cs(cp);
  $('cmTitle').textContent = cp.years + ' · ' + L(cp.title); $('cmGold').textContent = '⚜ ' + st.gold;
  const cv = $('cmapCv'); const [c, W, H] = fitCanvas(cv);
  let lo0 = 99, la0 = 99, lo1 = -99, la1 = -99; for (const b of cp.battles) { lo0 = Math.min(lo0, b.ll[1]); lo1 = Math.max(lo1, b.ll[1]); la0 = Math.min(la0, b.ll[0]); la1 = Math.max(la1, b.ll[0]); }
  const mlo = (lo0 + lo1) / 2, mla = (la0 + la1) / 2, slo = Math.max(3.2, (lo1 - lo0) * 1.5), sla = Math.max(2, (la1 - la0) * 1.5);
  const BB = [mlo - slo / 2, mla - sla / 2, mlo + slo / 2, mla + sla / 2], P = proj(BB, W, H);
  const M = geoPx(W, H, P, cp.region === 'UA' ? ['UKR'] : cp.region === 'PLUA' ? ['POL', 'UKR'] : ['POL'], { inv: projInv(BB, W, H), hd: true }), g = M.g, ps = M.ps;
  const fP = cp.flagP.join(','), fE = cp.flagE.join(',');
  const q = (la, lo) => { const [x, y] = P(la, lo); return [Math.round(x / ps), Math.round(y / ps)]; };
  const towns = [];
  for (const [n, la, lo] of CITIES) { const [x, y] = q(la, lo); if (x < 6 || y < 8 || x > M.w - 6 || y > M.h - 4) continue; g.drawImage(pxMapTown(), x - 5, y - 8); towns.push([n, x, y]); }
  // road between battlefields; green arrows on the stretch you can march now, red ones further on
  const pts = cp.battles.map(b => q(b.ll[0], b.ll[1])), pp = pxPen(g);
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; for (const [dx, dy, col] of [[0, 1, '#3a2408'], [1, 0, '#3a2408'], [0, 0, '#b8945a']]) pp.Ln(x0 + dx, y0 + dy, x1 + dx, y1 + dy, col); }
  let nextI = cp.battles.findIndex((b, i) => unlocked(cp, i) && !st.done[b.id]);
  const arrowsPx = (i, col) => { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], dd = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); for (let t = 9; t < dd - 7; t += 7) g.drawImage(pxArrow(col, a), Math.round(x0 + (x1 - x0) * t / dd) - 4, Math.round(y0 + (y1 - y0) * t / dd) - 4); };
  if (nextI > 0) arrowsPx(nextI, '#4ad04a');
  for (let i = Math.max(1, nextI + 1); nextI >= 0 && i < pts.length; i++) arrowsPx(i, '#d04a3a');
  cmapHit = [];
  const frame = ((performance.now() / 400) | 0) % 2;
  cp.battles.forEach((b, i) => {
    const [x, y] = pts[i]; const d = st.done[b.id], un = unlocked(cp, i);
    pp.R(x - 5, y, 11, 2, 'rgba(0,0,0,.35)');
    if (d) g.drawImage(pxMapFlag(d.won ? fP : fE, !d.won), x - 1, y - 10);
    else if (un) g.drawImage(pxMapHero(cp.flagP[0], fP, frame), x - 8, y - 17);
    else g.drawImage(pxTent(), x - 7, y - 10);
    cmapHit.push([x * ps, (y - 4) * ps, i]);
  });
  M.blit(c);
  // labels at full resolution
  for (const [n, x, y] of towns) { const t = n[LANG] || n.pl; c.font = 'bold 12px Georgia,serif'; c.textAlign = 'center'; c.lineWidth = 3; c.strokeStyle = 'rgba(20,12,4,.9)'; c.strokeText(t, x * ps, y * ps + 13); c.fillStyle = '#f4e8c8'; c.fillText(t, x * ps, y * ps + 13); c.textAlign = 'left'; }
  cp.battles.forEach((b, i) => {
    const [x0, y0] = pts[i], x = x0 * ps, y = y0 * ps, d = st.done[b.id], un = unlocked(cp, i);
    const bx = x + 7 * ps, by = y - 2 * ps; c.fillStyle = '#140c06'; c.fillRect(bx - 9, by - 9, 18, 18); c.fillStyle = un ? '#4a3a98' : '#4a4238'; c.fillRect(bx - 8, by - 8, 16, 16); c.fillStyle = un ? '#6a5ab8' : '#5a5248'; c.fillRect(bx - 8, by - 8, 16, 3);
    c.strokeStyle = '#e0b848'; c.lineWidth = 1; c.strokeRect(bx - 7.5, by - 7.5, 15, 15);
    c.fillStyle = '#fff4d0'; c.font = 'bold 11px Georgia,serif'; c.textAlign = 'center'; c.fillText(i + 1, bx, by + 4); c.textAlign = 'left';
    ribbon(c, L(b.name), x, y + (un && !d ? -21 * ps : -14 * ps), 13, un && !d);
    if (d && d.won) { c.font = '12px sans-serif'; c.textAlign = 'center'; c.fillStyle = '#000'; c.fillText(starStr(d.stars), x + 1, y + 7 * ps + 1); c.fillStyle = '#ffd040'; c.fillText(starStr(d.stars), x, y + 7 * ps); c.textAlign = 'left'; }
  });
  // side list
  $('cmSide').innerHTML = `<div style="opacity:.85;margin-bottom:6px">${L(cp.intro)}</div>` + cp.battles.map((b, i) => {
    const d = st.done[b.id], un = unlocked(cp, i), nx = un && !d;
    return `<div class="bl ${un ? '' : 'lock'} ${nx ? 'next' : ''}" data-i="${i}"><b>${i + 1}. ${b.legend ? '☠ ' : ''}${esc(L(b.name))}</b> ${d ? (d.won ? `<span class="stars">${starStr(d.stars)}</span>` : '✗') : ''}<div class="d">${dateStr(b.date)}${un ? '' : ' · ' + T('locked')}</div></div>`;
  }).join('') + (cp.battles.every(b => st.done[b.id]) ? `<div class="hist"><b>${T('campaignEnd')}</b><br>${L(cp.outro)}</div>` : '');
  $('cmSide').querySelectorAll('.bl').forEach(e => e.onclick = () => { const i = +e.dataset.i; if (unlocked(cp, i)) openBrief(i); });
  cv.onclick = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; for (const [hx, hy, i] of cmapHit) if (Math.hypot(hx - x, hy - y) < 30 && unlocked(cp, i)) { openBrief(i); return; } };
}
$('cmCamp').onclick = () => show('camp');
window.addEventListener('resize', () => { const cur = stack[stack.length - 1]; if (cur === 'cmap' || cur === 'menu') show(cur, false); });

// ---------- camp ----------
const TRAIN = [150, 250, 400], SUPPLY = [120, 200, 320];
function drawCamp() {
  labels(); const cp = CUR, st = cs(cp);
  $('campTitle').textContent = T('camp') + ' · ' + L(cp.title); $('campGold').textContent = '⚜ ' + st.gold;
  const up = (k, arr, lbl) => { const lv = st[k]; const c = arr[lv]; return `<div class="row"><div class="grow">${lbl}<br><span style="opacity:.7">${'■'.repeat(lv)}${'□'.repeat(3 - lv)}</span></div>${lv >= 3 ? `<i>${T('maxed')}</i>` : `<button class="small" data-up="${k}" ${st.gold < c ? 'disabled' : ''}>⚜ ${c}</button>`}</div>`; };
  $('campRec').innerHTML = `<h3>${T('upgrades')}</h3>` + up('train', TRAIN, T('train')) + up('supply', SUPPLY, T('supply')) +
    `<h3 style="margin-top:14px">${T('recruit')}</h3>` + (cp.recruit || []).map(k => `<div class="row"><div class="grow">${CLS_ICON[U[k].cls]} ${L(U[k].n)} <span style="opacity:.7">(${U[k].men} ${T('men')})</span></div><button class="small" data-rec="${k}" ${st.gold < U[k].cost || st.reserve.length >= 6 ? 'disabled' : ''}>⚜ ${U[k].cost}</button></div>`).join('');
  $('campRes').innerHTML = `<h3>${T('reserve')} (${st.reserve.length}/6)</h3>` + (st.reserve.length ? st.reserve.map((r, i) => {
    const miss = r.max - r.men, cost = Math.ceil(miss * U[r.k].cost / r.max * .8);
    return `<div class="row"><div class="grow">${CLS_ICON[U[r.k].cls]} ${L(U[r.k].n)}<br><span style="opacity:.7">${r.men}/${r.max} ${T('men')}</span></div>${miss > 0 ? `<button class="small" data-ref="${i}" ${st.gold < cost ? 'disabled' : ''}>${T('refill')} ⚜ ${cost}</button>` : ''}<button class="small" data-dis="${i}">✗</button></div>`;
  }).join('') : '<i style="opacity:.6">—</i>');
  const B_ = (sel, f) => document.querySelectorAll(sel).forEach(b => b.onclick = () => { f(b); save(); drawCamp(); });
  B_('[data-up]', b => { const k = b.dataset.up, c = (k === 'train' ? TRAIN : SUPPLY)[st[k]]; if (st.gold >= c) { st.gold -= c; st[k]++; } });
  B_('[data-rec]', b => { const k = b.dataset.rec; if (st.gold >= U[k].cost && st.reserve.length < 6) { st.gold -= U[k].cost; st.reserve.push({ rid: ++st.rid, k, men: U[k].men, max: U[k].men }); } });
  B_('[data-ref]', b => { const r = st.reserve[+b.dataset.ref], cost = Math.ceil((r.max - r.men) * U[r.k].cost / r.max * .8); if (st.gold >= cost) { st.gold -= cost; r.men = r.max; } });
  B_('[data-dis]', b => { st.reserve.splice(+b.dataset.dis, 1); });
}

// ---------- briefing ----------
function objLabel(o) { return { rout: T('objRout'), guns: T('objGuns'), capture: T('objCapture'), hold: T('objHold') + ` (${Math.ceil(o.time / ROUND_S)} ${T('roundsShort')})`, escape: T('objEscape').replace('{p}', Math.round((o.min || .5) * 100)) }[o.type] + (o.limit ? ` · ${T('roundsLeft')}: ${Math.ceil(o.limit / ROUND_S)}` : ''); }
let BR_ERA = 1800;
function forceList(list, extra, side) {
  const g = {}; for (const s of list) { const k = s[0], o = s[3] || {}; const key = o.name ? L(o.name) + ' — ' + L(U[k].n) : L(U[k].n); g[key] = g[key] || { n: 0, men: 0, icon: unitPortrait(k, U[k], BR_ERA, side, o.name) }; g[key].n++; g[key].men += o.men || U[k].men; }
  return Object.entries(g).map(([k, v]) => `<div class="fu"><img src="${v.icon}" alt=""><span>${v.n > 1 ? v.n + '× ' : ''}${esc(k)} <span style="opacity:.65">(${v.men})</span></span></div>`).join('') + (extra || '');
}
function openBrief(i) {
  if (typeof PU !== 'undefined' && !PU.done) PU.p.then(() => { if (CB === i && CUR) openBrief(i); });
  const cp = CUR, b = hardSpec(cp.battles[i], S.diff), st = cs(cp); CB = i; BR_ERA = +b.date.slice(0, 4);
  $('brTitle').textContent = `${i + 1}. ${L(b.name)}`; $('brDate').textContent = dateStr(b.date) + (b.place ? ' · ' + L(b.place) : '');
  $('brTxt').innerHTML = `<p>${L(b.brief)}</p>`;
  $('brObj').innerHTML = `<b>${T('objective')}:</b> ${objLabel(b.obj || { type: 'rout' })}` + (b.legend ? `<div style="color:#ff8a70;margin-top:6px">${T('legend')}</div>` : '');
  const res = st.reserve.length ? `<br><i>+ ${T('reserve')}: ${st.reserve.map(r => L(U[r.k].n)).join(', ')}</i>` : '';
  const pr = (b.R || []).filter(r => r.side === 'P').flatMap(r => r.u), er = (b.R || []).filter(r => r.side === 'E').flatMap(r => r.u);
  $('brForces').innerHTML = `<div><h3>${T('yourForces')}</h3>${forceList(b.P.concat(pr), res, 'P')}</div><div><h3>${T('enemyForces')}</h3>${b.ec ? `<div style="margin:0 0 4px;color:#ffb0a0">★ ${esc(L(b.ec))}</div>` : ''}${forceList(b.E.concat(er), '', 'E')}</div>`;
  show('brief');
}
$('brGo').onclick = () => launch();
function launch() {
  const cp = CUR, b = cp.battles[CB], st = cs(cp);
  const spec = Object.assign({}, b, { dateStr: dateStr(b.date), era: +b.date.slice(0, 4) });
  show('battle');
  openBattle(spec, { diff: S.diff, train: st.train, supply: st.supply, reserve: st.reserve.map(r => ({ k: r.k, men: r.men, rid: r.rid })), flags: { P: cp.flagP, E: b.flagE || cp.flagE } }, res => battleEnd(res));
}

// ---------- battle controls ----------
$('bspeed').onclick = () => { BV.spd = BV.spd >= 4 ? 1 : BV.spd * 2; S.bspd = BV.spd; save(); setSpeedBtn(); };
$('bwait').onclick = () => { if (B && !B.over && playerControls(B.cur) && !BV.anim && !BV.evq.length) { BV.pend = null; actWait(B.cur); pullEvents(); hud(true); } };
$('bdef').onclick = () => { if (B && !B.over && playerControls(B.cur) && !BV.anim && !BV.evq.length) { BV.pend = null; if (hasTr(B.cur, 'tabor')) actFort(B.cur); else actDefend(B.cur); pullEvents(); hud(true); } };
$('bauto').onclick = () => { if (B && !B.over) { B.auto = !B.auto; BV.pend = null; hud(true); } };
$('bret').onclick = () => { if (B && B.cur && hasTr(B.cur, 'lava')) { B.cur.stay = !B.cur.stay; hud(true); } };
$('bmel').onclick = () => { if (B && !B.over && playerControls(B.cur) && !BV.anim && !BV.evq.length) { BV.mel = melMode(B.cur) ? null : melKey(B.cur); BV.pend = null; hud(true); } };
$('bmenu').onclick = battleMenu;
function battleMenu() {
  if (!B || B.over) return;
  modal(`<h2>${esc(L(B.spec.name))}</h2><p>${objText()}</p><p style="opacity:.8;font-size:13px">${T('tipHex')}</p>`,
    [[T('surrender'), () => { end(false); }], [T('resume'), null]]);
}

// ---------- results ----------
function battleEnd(r) {
  const cp = CUR, b = cp.battles[CB], st = cs(cp);
  const reward = r.win ? (150 + 60 * r.stars) * (b.legend ? 2 : 1) : 0;
  // reserves: survivors keep men, others lost
  const surv = {}; for (const x of r.reserve) surv[x.rid] = x.men;
  st.reserve = st.reserve.filter(x => surv[x.rid] != null).map(x => Object.assign(x, { men: Math.min(x.max, surv[x.rid]) }));
  const prev = st.done[b.id];
  if (r.win) { st.gold += reward; st.done[b.id] = { won: true, stars: Math.max(r.stars, prev && prev.won ? prev.stars : 0) }; }
  save();
  const hr = { win: T('histWin'), loss: T('histLoss'), draw: T('histDraw') }[b.hres || 'win'];
  const html = `<h2>${r.win ? '🏆 ' + T('victory') : T('defeat')}</h2>${r.win ? `<div class="stars" style="font-size:24px">${starStr(r.stars)}</div>` : ''}
    ${r.autoLoss ? `<p style="color:#ffb0a0">${T('autoLoss')}</p>` : ''}<p>${T('losses')}: ${r.lossP} / ${r.startMen} ${T('men')} · ${T('enemyLosses')}: ${r.lossE}${r.win ? ` · ${T('reward')}: ⚜ ${reward}` : ''}</p>
    <div class="hist"><b>${T('history')}</b> <i>(${T('historical')}: ${hr})</i><p id="resTxt">${L(b.hist)}</p></div>`;
  const btns = [];
  if (!r.win) {
    btns.push([T('retry'), () => launch()]);
    btns.push([T('toMap'), () => toMap()]);
  } else btns.push([T('toMap'), () => toMap()]);
  modal(html, btns, () => { closeModal(); toMap(); });
}
function toMap() {
  closeBattle(); stack = stack.filter(s => s !== 'battle' && s !== 'brief'); show('cmap', false);
  const cp = CUR, st = cs(cp);
  if (cp.battles.every(b => st.done[b.id]) && !S.seen['o_' + cp.id]) { S.seen['o_' + cp.id] = 1; save(); modal(`<h2>${T('campaignEnd')}</h2><h3>${esc(L(cp.title))}</h3><p style="line-height:1.55">${L(cp.outro)}</p>`, [[T('next'), null]]); }
}

// ---------- encyclopedia ----------
let encySel = null;
function encyEntries() {
  const out = [];
  for (const cp of CAMPAIGNS) {
    out.push({ id: 'c_' + cp.id, cat: 'up', title: cp.years + ' — ' + L(cp.title), text: `<h2>${esc(L(cp.title))} (${cp.years})</h2>${L(cp.about || cp.intro)}<h3>${T('history')}</h3><p>${L(cp.outro)}</p>`, open: true });
    const st = cs(cp);
    for (const b of cp.battles) out.push({ id: 'b_' + b.id, cat: cp.id, title: L(b.name) + ' (' + b.date.slice(0, 4) + ')', text: `<h2>${esc(L(b.name))}</h2><p style="opacity:.75">${dateStr(b.date)}</p><p>${L(b.hist)}</p>`, open: !!st.done[b.id] || !!S.seen['b_' + b.id] });
  }
  for (const e of ENCY) out.push({ id: 'e_' + e.id, cat: 'other', title: L(e.title), text: `<h2>${esc(L(e.title))}</h2>${L(e.text)}`, open: true });
  return out;
}
function drawEncy() {
  labels(); const E = encyEntries();
  let h = `<div style="font-size:12px;opacity:.7">${T('encyIntro')}</div><div class="ecat">${T('uprisings')}</div>`;
  h += E.filter(e => e.cat === 'up').map(e => `<div class="el ${encySel === e.id ? 'on' : ''}" data-id="${e.id}">${esc(e.title)}</div>`).join('');
  for (const cp of CAMPAIGNS) { h += `<div class="ecat">${cp.years} · ${esc(L(cp.title))}</div>` + E.filter(e => e.cat === cp.id).map(e => `<div class="el ${e.open ? '' : 'lock'} ${encySel === e.id ? 'on' : ''}" data-id="${e.id}">${e.open ? '' : '🔒 '}${esc(e.title)}</div>`).join(''); }
  h += `<div class="ecat">${T('otherEntries')}</div>` + E.filter(e => e.cat === 'other').map(e => `<div class="el ${encySel === e.id ? 'on' : ''}" data-id="${e.id}">${esc(e.title)}</div>`).join('');
  $('encyList').innerHTML = h;
  const cur = E.find(e => e.id === encySel) || E[0];
  $('encyTxt').innerHTML = cur.open ? cur.text : `<h2>🔒 ${esc(cur.title)}</h2><p>${T('locked')}</p>`;
  $('encyList').querySelectorAll('.el').forEach(e => e.onclick = () => { encySel = e.dataset.id; drawEncy(); $('encyTxt').scrollTop = 0; });
}

// ---------- help & settings ----------
function drawHelp() { labels(); $('helpTxt').innerHTML = T('helpText'); }
function drawSettings() {
  labels();
  $('setBody').innerHTML = `<div class="row"><div class="grow">${T('language')}</div>${['pl', 'en', 'uk'].map(l => `<button class="small ${l === LANG ? 'on' : ''}" data-l="${l}">${I18N.langName[l]}</button>`).join('')}</div>
  <div class="row"><div class="grow">${T('sound')}</div><button class="small ${S.snd ? 'on' : ''}" id="sOn">${T('on')}</button><button class="small ${!S.snd ? 'on' : ''}" id="sOff">${T('off')}</button></div>
  <div class="row"><div class="grow">${T('difficulty')}</div>${[0, 1, 2, 3].map(d => `<button class="small ${S.diff === d ? 'on' : ''}" data-d="${d}">${T('diff' + d)}</button>`).join('')}</div>
  <div class="row"><div class="grow"></div><button class="small" id="sReset">${T('resetProgress')}</button></div>`;
  $('setBody').querySelectorAll('[data-l]').forEach(b => b.onclick = () => setLang(b.dataset.l));
  $('setBody').querySelectorAll('[data-d]').forEach(b => b.onclick = () => { S.diff = +b.dataset.d; save(); drawSettings(); });
  $('sOn').onclick = () => { S.snd = sndOn = true; save(); drawSettings(); }; $('sOff').onclick = () => { S.snd = sndOn = false; save(); drawSettings(); };
  $('sReset').onclick = () => modal(`<p>${T('resetConfirm')}</p>`, [[T('no'), null], [T('yes'), () => { S = { lang: LANG, snd: S.snd, diff: S.diff, c: {}, seen: {} }; save(); drawSettings(); }]]);
}

const CITIES = [
  [N('Warszawa', 'Warsaw', 'Варшава'), 52.23, 21.01], [N('Kraków', 'Kraków', 'Краків'), 50.06, 19.94], [N('Poznań', 'Poznań', 'Познань'), 52.41, 16.93],
  [N('Lwów', 'Lviv', 'Львів'), 49.84, 24.03], [N('Kijów', 'Kyiv', 'Київ'), 50.45, 30.52], [N('Katowice', 'Katowice', 'Катовиці'), 50.26, 19.02],
  [N('Lublin', 'Lublin', 'Люблін'), 51.25, 22.57], [N('Kielce', 'Kielce', 'Кельце'), 50.87, 20.63], [N('Czerkasy', 'Cherkasy', 'Черкаси'), 49.44, 32.06],
  [N('Łuck', 'Lutsk', 'Луцьк'), 50.75, 25.33], [N('Równe', 'Rivne', 'Рівне'), 50.62, 26.25], [N('Humań', 'Uman', 'Умань'), 48.75, 30.22],
  [N('Bydgoszcz', 'Bydgoszcz', 'Бидгощ'), 53.12, 18.0], [N('Opole', 'Opole', 'Ополе'), 50.67, 17.93], [N('Wrocław', 'Wrocław', 'Вроцлав'), 51.11, 17.03],
  [N('Białystok', 'Białystok', 'Білосток'), 53.13, 23.16], [N('Żytomierz', 'Zhytomyr', 'Житомир'), 50.25, 28.66], [N('Kamieniec Podolski', 'Kamianets-Podilskyi', 'Кам’янець-Подільський'), 48.68, 26.58],
  [N('Czehryń', 'Chyhyryn', 'Чигирин'), 49.08, 32.66], [N('Biała Cerkiew', 'Bila Tserkva', 'Біла Церква'), 49.8, 30.11], [N('Radom', 'Radom', 'Радом'), 51.4, 21.15],
];

// ---------- boot ----------
labels(); show('menu');
// dev: #battle=<id>[,auto] opens a battle directly (used for screenshots/tests)
(() => { const m = location.hash.match(/battle=([\w]+)(,auto)?/); if (!m) return;
  for (const cp of CAMPAIGNS) { const i = cp.battles.findIndex(b => b.id === m[1]); if (i >= 0) { CUR = cp; show('cmap'); CB = i; launch(); if (m[2]) B.auto = true; return; } }
  const c = location.hash.match(/cmap=([\w]+)/); })();
(() => { const c = location.hash.match(/cmap=([\w]+)/); if (!c) return; const cp = CAMPAIGNS.find(x => x.id === c[1]); if (cp) { S.seen['c_' + cp.id] = 1; openCampaign(cp); } })();
