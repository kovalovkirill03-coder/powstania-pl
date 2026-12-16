// ================= Painted battlefield: hand-painted textures and sprites (img/), drawn at HV.K× scene resolution =================
const PART = { img: {}, ready: false, p: null };
const PART_LIST = ['b_church', 'b_cottage', 'b_khata', 'b_manor', 'b_ruin', 'b_tenement', 'b_tenement_ruin', 'b_townhouse', 'b_windmill', 'bw_khata',
  'f_hedgehogs', 'f_hedgehogs2', 'f_mgnest', 'f_rampart', 'f_stakes', 'f_trench', 'f_wreck', 'o_barricade', 'o_wagon', 'o_well',
  'p_boulders', 'p_fence', 'p_haystack', 'p_log', 'p_reeds', 'p_stump', 'pw_boulders', 'pw_haystack',
  't_birch', 't_dead', 't_oak', 't_pine', 't_shrub', 't_willow', 'tw_oak', 'tw_pine', 'tw_shrub'];
const PART_TEX = ['x_cobble', 'x_dirt', 'x_earth', 'x_grass', 'x_marsh', 'x_snow', 'x_water', 'x_wheat'];
PART.p = Promise.all([...PART_LIST.map(n => [n, 'png']), ...PART_TEX.map(n => [n, 'jpg'])].map(([n, e]) => new Promise(res => {
  const im = new Image(); im.onload = () => { PART.img[n] = im; res(); }; im.onerror = () => res(); im.src = `img/${n}.${e}`;
}))).then(() => { PART.ready = PART_LIST.every(n => PART.img[n]) && PART_TEX.every(n => PART.img[n]); if (PART.ready && typeof CUR !== 'undefined' && CUR && document.getElementById('cmap') && document.getElementById('cmap').classList.contains('on')) drawCmap(); });

function hdCanvas(w, h) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }

// which texture covers a terrain kind
function hdTex(k, m) {
  const win = m.winter;
  if (k === 'w' || k === 'b') return 'x_water';
  if (k === 't') return 'x_cobble';
  if (k === 'o' || k === 'u') return win ? 'x_snow' : 'x_earth';
  if (k === 'h') return m.urban ? 'x_cobble' : win ? 'x_snow' : 'x_grass';
  if (k === 's') return win ? 'x_snow' : 'x_marsh';
  if (k === 'f') return win ? 'x_snow' : 'x_wheat';
  return win ? 'x_snow' : 'x_grass';
}

function paintTerrainHD() {
  const m = B.map, win = m.winter, K = HV.K, SW = BV.SW, SH = BV.SH, own = BV.own, seed = (B.spec.map && B.spec.map.seed) || 1;
  const era = B.spec.era || 1800, region = typeof CUR !== 'undefined' && CUR ? CUR.region : 'PL', N = m.C * m.R;
  const cv = hdCanvas(SW * K, SH * K), c = cv.getContext('2d'); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
  const HZ = HV.M + HV.TOP - 8;
  // ---- terrain kind per scene pixel, with wobbly borders so the land does not look cut into hexagons ----
  const kindAt = new Array(SW * SH);
  for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) {
    let i = own[y * SW + x];
    const jx = x + Math.round((vnoise(x / 8, y / 8, seed + 21) - .5) * 12), jy = y + Math.round((vnoise(x / 8, y / 8, seed + 37) - .5) * 12);
    const j = jx >= 0 && jy >= 0 && jx < SW && jy < SH ? own[jy * SW + jx] : -1;
    if (j >= 0) i = j;
    if (i < 0) { for (let r = 2; r < 60 && i < 0; r += 2) for (const [dx, dy] of [[0, r], [0, -r], [r, 0], [-r, 0], [r, r], [-r, r], [r, -r], [-r, -r]]) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < SW && yy < SH && own[yy * SW + xx] >= 0) { i = own[yy * SW + xx]; break; } } }
    kindAt[y * SW + x] = i < 0 ? 'g' : m.g[i] === 'r' || m.g[i] === 'R' ? 'g' : m.g[i];
  }
  const texOf = new Array(SW * SH); for (let q = 0; q < SW * SH; q++) texOf[q] = hdTex(kindAt[q], m);
  const pat = (n, sc) => { const p = c.createPattern(PART.img[n], 'repeat'); p.setTransform(new DOMMatrix().scale(sc || 1)); return p; };
  const mask = (test, blur) => {
    const mc = hdCanvas(SW, SH), mx = mc.getContext('2d'), id = mx.createImageData(SW, SH);
    for (let q = 0; q < SW * SH; q++) if (test(q)) id.data[q * 4 + 3] = 255;
    mx.putImageData(id, 0, 0);
    const big = hdCanvas(SW * K, SH * K), bx = big.getContext('2d'); bx.imageSmoothingEnabled = true; if (blur) bx.filter = `blur(${blur}px)`;
    bx.drawImage(mc, 0, 0, SW * K, SH * K); return big;
  };
  const layer = (texName, msk, sc, alpha) => {
    const t = hdCanvas(SW * K, SH * K), tx = t.getContext('2d');
    tx.fillStyle = pat(texName, sc); tx.fillRect(0, 0, SW * K, SH * K);
    tx.globalCompositeOperation = 'destination-in'; tx.drawImage(msk, 0, 0);
    c.globalAlpha = alpha || 1; c.drawImage(t, 0, 0); c.globalAlpha = 1;
  };
  // base ground everywhere, then every other texture on top through a soft mask
  const baseTex = m.urban ? 'x_cobble' : win ? 'x_snow' : 'x_grass';
  c.fillStyle = pat(baseTex, .9); c.fillRect(0, 0, SW * K, SH * K);
  if (!m.urban && !win) layer('x_earth', mask(q => kindAt[q] === 'F', 6 * K), .9, .35);                     // forest floor
  if (texOf.includes('x_water')) layer(win ? 'x_snow' : 'x_dirt', mask(q => texOf[q] === 'x_water', 5 * K), .8);   // muddy shore
  for (const tn of ['x_wheat', 'x_marsh', 'x_earth', 'x_cobble', 'x_snow', 'x_grass', 'x_water']) {
    if (tn === baseTex || !texOf.includes(tn)) continue;
    layer(tn, mask(q => texOf[q] === tn, (tn === 'x_water' ? 1.5 : 2.5) * K), tn === 'x_cobble' ? .55 : .9, tn === 'x_marsh' ? .8 : 1);
  }
  if (win && texOf.some((t, q) => kindAt[q] === 's')) { c.globalAlpha = .45; c.drawImage(mask(q => kindAt[q] === 's', 3 * K), 0, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = '#7c8c90'; c.globalAlpha = .25; c.fillRect(0, 0, SW * K, SH * K); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
  // hills: lit tops, shaded southern slopes
  if (kindAt.includes('H')) {
    const hm = mask(q => kindAt[q] === 'H', 5 * K);
    const lit = hdCanvas(SW * K, SH * K), lx = lit.getContext('2d'); lx.drawImage(hm, 0, 0); lx.globalCompositeOperation = 'source-in'; lx.fillStyle = 'rgba(255,250,210,.22)'; lx.fillRect(0, 0, SW * K, SH * K);
    const sh = hdCanvas(SW * K, SH * K), sx = sh.getContext('2d'); sx.drawImage(hm, 0, 0); sx.globalCompositeOperation = 'destination-out'; sx.drawImage(hm, 0, -5 * K); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = 'rgba(30,40,10,.35)'; sx.fillRect(0, 0, SW * K, SH * K);
    c.drawImage(lit, 0, 0); c.drawImage(sh, 0, 0);
  }
  // broad light and shade, and a vignette
  {
    const w = Math.ceil(SW / 4), h = Math.ceil(SH / 4), nc = hdCanvas(w, h), nx = nc.getContext('2d'), id = nx.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = vnoise(x / 12, y / 10, seed + 50), o = (y * w + x) * 4; if (n < .5) { id.data[o + 3] = (.5 - n) * 150; } else { id.data[o] = 255; id.data[o + 1] = 245; id.data[o + 2] = 200; id.data[o + 3] = (n - .5) * 70; } }
    nx.putImageData(id, 0, 0); c.drawImage(nc, 0, 0, SW * K, SH * K);
  }
  // ---- roads, bridges, rails ----
  const tm = B.tile, TX = x => (HV.M + 14 * x + 14) * K, TY = y => (HV.M + HV.TOP + 12 * y + 10) * K;
  const tat = (x, y) => (x < 0 || y < 0 || x >= tm.W || y >= tm.H) ? null : tm.g[y * tm.W + x];
  const segs = [];
  for (let y = 0; y < tm.H; y++) for (let x = 0; x < tm.W; x++) {
    const k = tat(x, y); if (k !== 'r' && k !== 'b' && k !== 'R') continue;
    const fam = k === 'R' ? ['R'] : ['r', 'b'];
    for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
      if (!fam.includes(tat(x + dx, y + dy))) continue;
      if (dx && dy && (fam.includes(tat(x + dx, y)) || fam.includes(tat(x, y + dy)))) continue;
      segs.push([TX(x), TY(y), TX(x + dx), TY(y + dy), k === 'R' ? 'R' : (k === 'b' || tat(x + dx, y + dy) === 'b') ? 'b' : 'r']);
    }
    if (k !== 'R') for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (!tat(x + dx, y + dy)) segs.push([TX(x), TY(y), TX(x + dx * .7), TY(y + dy * .7), 'r']);
  }
  const strokeSegs = (kind, width, style) => { c.beginPath(); for (const [x0, y0, x1, y1, k] of segs) if (kind.includes(k)) { c.moveTo(x0, y0); c.lineTo(x1, y1); } c.lineWidth = width; c.strokeStyle = style; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
  if (segs.length) {
    strokeSegs('r', 15 * K, 'rgba(50,34,16,.22)');
    strokeSegs('r', 13 * K, pat(m.urban ? 'x_cobble' : win ? 'x_snow' : 'x_dirt', .55));
    if (win) strokeSegs('r', 9 * K, 'rgba(120,110,100,.25)');
    strokeSegs('b', 9 * K, '#3a2614'); strokeSegs('b', 7 * K, '#8a6a40');
    for (const [x0, y0, x1, y1, k] of segs) if (k === 'b') { const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l, ny = (x1 - x0) / l; c.strokeStyle = '#5a3e20'; c.lineWidth = K * .7; for (let q = 0; q < l; q += 2.2 * K) { const x = x0 + (x1 - x0) * q / l, y = y0 + (y1 - y0) * q / l; c.beginPath(); c.moveTo(x - nx * 3.5 * K, y - ny * 3.5 * K); c.lineTo(x + nx * 3.5 * K, y + ny * 3.5 * K); c.stroke(); } }
    strokeSegs('R', 6 * K, 'rgba(90,84,76,.9)');
    for (const [x0, y0, x1, y1, k] of segs) if (k === 'R') { const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l, ny = (x1 - x0) / l; c.strokeStyle = '#4a3420'; c.lineWidth = K; for (let q = 0; q < l; q += 3 * K) { const x = x0 + (x1 - x0) * q / l, y = y0 + (y1 - y0) * q / l; c.beginPath(); c.moveTo(x - nx * 3 * K, y - ny * 3 * K); c.lineTo(x + nx * 3 * K, y + ny * 3 * K); c.stroke(); } }
    c.lineWidth = K * .6; c.strokeStyle = '#2a2622'; for (const o of [-1.6, 1.6]) { c.beginPath(); for (const [x0, y0, x1, y1, k] of segs) if (k === 'R') { const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l * o * K, ny = (x1 - x0) / l * o * K; c.moveTo(x0 + nx, y0 + ny); c.lineTo(x1 + nx, y1 + ny); } c.stroke(); }
  }
  // ---- hex grid: thin, translucent ----
  c.beginPath();
  for (let i = 0; i < N; i++) { const x = hxX(i) * K, y = hxY(i) * K, w = HV.W / 2 * K, hh = HV.H / 2 * K, q = HV.H / 4 * K; c.moveTo(x, y - hh); c.lineTo(x + w, y - q); c.lineTo(x + w, y + q); c.lineTo(x, y + hh); c.lineTo(x - w, y + q); c.lineTo(x - w, y - q); c.closePath(); }
  c.lineWidth = .8 * K; c.strokeStyle = win ? 'rgba(60,80,100,.28)' : 'rgba(20,30,10,.3)'; c.stroke();
  c.lineWidth = .4 * K; c.strokeStyle = 'rgba(255,255,220,.12)'; c.stroke();
  // ---- sky and horizon ----
  {
    const g = c.createLinearGradient(0, 0, 0, HZ * K), sky = m.urban && era >= 1900 ? ['#6e6a66', '#c9b08a'] : win ? ['#7f93a8', '#e3e9ee'] : ['#4f86c6', '#d6e6e4'];
    g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]); c.fillStyle = g; c.fillRect(0, 0, SW * K, HZ * K);
    for (let q = 0; q < 14; q++) { const x = pxH(q, 1, seed) * SW * K, y = (4 + pxH(q, 2, seed) * (HZ - 22)) * K, r = (8 + pxH(q, 3, seed) * 14) * K; const cg = c.createRadialGradient(x, y, 0, x, y, r); const col = m.urban && era >= 1900 ? '70,66,64' : '255,255,250'; cg.addColorStop(0, `rgba(${col},.75)`); cg.addColorStop(1, `rgba(${col},0)`); c.fillStyle = cg; c.beginPath(); c.ellipse(x, y, r * 1.8, r * .55, 0, 0, 7); c.fill(); }
    const ridge = (base, amp, fq, s2, col) => { c.beginPath(); c.moveTo(0, HZ * K); for (let x = 0; x <= SW; x += 2) c.lineTo(x * K, (base - vnoise(x / fq, 0, seed + s2) * amp) * K); c.lineTo(SW * K, HZ * K); c.closePath(); c.fillStyle = col; c.fill(); };
    if (m.urban) {
      for (let x = 0; x < SW; x += 7) { const hgt = 8 + pxH(x, 0, seed + 8) * 12, w = 6 + pxH(x, 1, seed) * 3; c.fillStyle = `rgb(${88 + pxH(x, 2, seed) * 20 | 0},${82 + pxH(x, 2, seed) * 18 | 0},${78})`; c.fillRect(x * K, (HZ - hgt) * K, w * K, (hgt + 1) * K); if (pxH(x, 3, seed) < .15) { c.beginPath(); c.moveTo((x + w / 2) * K, (HZ - hgt - 10) * K); c.lineTo((x + w / 2 + 2) * K, (HZ - hgt) * K); c.lineTo((x + w / 2 - 2) * K, (HZ - hgt) * K); c.fill(); } c.fillStyle = 'rgba(230,200,120,.5)'; for (let wy = HZ - hgt + 2; wy < HZ - 1; wy += 3) for (let wx = x + 1; wx < x + w - 1; wx += 2) if (pxH(wx, wy, 5) < .25) c.fillRect(wx * K, wy * K, K * .8, K); }
    } else {
      ridge(HZ - 6, 14, 40, 3, win ? '#9fb0c2' : '#8aa3b0');
      ridge(HZ - 1, 8, 22, 4, win ? '#cfd9e2' : '#5f7f4c');
      for (let x = 0; x < SW; x += 1.6) { const h = 2 + pxH(x * 10 | 0, 0, seed) * 4; c.fillStyle = win ? '#61737a' : '#3b5a2c'; c.beginPath(); c.moveTo(x * K, (HZ - h) * K); c.lineTo((x + 1.2) * K, (HZ + .5) * K); c.lineTo((x - 1.2) * K, (HZ + .5) * K); c.fill(); }
    }
    const fade = c.createLinearGradient(0, HZ * K, 0, (HZ + 10) * K); fade.addColorStop(0, 'rgba(255,255,255,.18)'); fade.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = fade; c.fillRect(0, HZ * K, SW * K, 10 * K);
  }
  // ---- upright scenery, back to front ----
  const props = [], put = (n, x, y, w) => { const im = PART.img[n]; if (im) props.push({ im, x, y, w }); };
  const tree = (i, q) => { const r = pxH(i, q, seed); return win ? (r < .6 ? 'tw_pine' : 'tw_oak') : (r < .4 ? 't_pine' : r < .75 ? 't_oak' : r < .9 ? 't_birch' : 't_willow'); };
  for (let i = 0; i < N; i++) {
    const k = m.g[i], x = hxX(i), y = hxY(i), h = q => pxH(i, q, seed);
    if (k === 'F') { for (let q = 0; q < 6; q++) put(tree(i, q), x + ((q % 3) - 1) * 9 + (h(q + 20) - .5) * 6 + (q > 2 ? 4 : 0), y - 6 + (q > 2 ? 9 : 0) + (h(q + 30) - .5) * 5, 21 + h(q + 40) * 8); if (h(5) < .5) put(win ? 'tw_shrub' : 't_shrub', x + (h(6) - .5) * 18, y + 11, 9); }
    else if (k === 'h') {
      if (m.urban) put(era >= 1880 ? (h(1) < .85 ? 'b_tenement' : 'b_townhouse') : (h(1) < .7 ? 'b_townhouse' : 'b_manor'), x, y + 9, 30);
      else if (win) put('bw_khata', x, y + 8, 28);
      else { const r = h(1); put(r < .08 ? 'b_church' : r < .16 ? 'b_manor' : r < .2 ? 'b_windmill' : region === 'UA' ? (r < .75 ? 'b_khata' : 'b_cottage') : (r < .5 ? 'b_cottage' : 'b_khata'), x, y + 8, r < .2 ? 30 : 27); if (h(2) < .3) put('p_fence', x + 12, y + 10, 10); }
    }
    else if (k === 'u') put(m.urban || era >= 1900 ? 'b_tenement_ruin' : 'b_ruin', x, y + 9, 29);
    else if (k === 'o') { if (era >= 1900) put(h(1) < .8 ? 'f_trench' : 'f_mgnest', x, y + 8, 26); else put(h(1) < .6 ? 'f_rampart' : 'f_stakes', x, y + 8, 26); }
    else if (k === 's' && !win) { put('p_reeds', x + (h(1) - .5) * 14, y + 2, 11); put('p_reeds', x + (h(3) - .5) * 16, y + 10, 10); if (h(2) < .4) put(h(4) < .5 ? 't_willow' : 't_shrub', x + (h(5) - .5) * 12, y + 6, h(4) < .5 ? 18 : 10); }
    else if (k === 'f' && h(7) < .12) put(win ? 'pw_haystack' : 'p_haystack', x + (h(8) - .5) * 12, y + 6, 11);
    else if (k === 'g' || k === 'H') {
      const r = h(10), px = x + (h(11) - .5) * 16, py = y + (h(12) - .5) * 10 + 4;
      if (r < .05) put(win ? 'pw_boulders' : 'p_boulders', px, py, 11);
      else if (r < .09 && !m.urban) put(tree(i, 13), px, py, 22);
      else if (r < .15 && !m.urban) put(win ? 'tw_shrub' : 't_shrub', px, py, 9);
      else if (r < .18 && !m.urban) put(h(14) < .5 ? 'p_stump' : 'p_log', px, py, 9);
      else if (r < .19 && !m.urban) put('t_dead', px, py, 18);
      else if (r < .2 && era >= 1900) put(h(15) < .5 ? 'f_hedgehogs' : 'f_wreck', px, py, 14);
    }
  }
  props.sort((a, b) => a.y - b.y);
  for (const p of props) {
    const w = p.w * K, hgt = w * p.im.height / p.im.width, x = p.x * K - w / 2, y = p.y * K - hgt;
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(p.x * K + w * .08, p.y * K - hgt * .04, w * .44, w * .13, 0, 0, 7); c.fill();
    c.drawImage(p.im, x, y, w, hgt);
  }
  return cv;
}

// ================= Painted units (img/u/): sprite per unit key, procedural animation =================
const PU_ALIAS = { koz_nadw: 'kozak_pie', reg_koz: 'kozak_pie', czeka: 'czerw', niem_km18: 'maxim', km: 'maxim', ua_km: 'maxim', hetm_km: 'maxim',
  czerw_km: 'maxim', nkvd_km: 'maxim', de_mg: 'mg42', upa_km: 'upa', art18: 'art20', niem_art18: 'art20', hetm_poc: 'pociag', hetm_art: 'ua_art',
  karp_km: 'maxim', czes_km: 'maxim', wegr_km: 'maxim', wegr_art: 'art20', de_poc: 'pociag' };
const PU_NO = new Set();   // keys with no period-correct painting (pixel sprite fallback)
const PU = { img: {}, done: false };
const PU_ALL = ['aus_pie', 'chlopi46', 'cmd_aus', 'cmd_fr', 'cmd_wegr', 'czes_pie', 'gorale', 'karp_sicz', 'karp_uczn', 'konf_pie', 'straz46', 'wegr_pie', 'de_mortar', 'sow_art', 'ua_art', 'samolot', 'ak_at','ak_km','ak_strz','ak_szt','art17','art18c','art19','art20','bialy_kaw','bialy','cmd_de19','cmd_de44','cmd_koz','cmd_mos','cmd_ofic20','cmd_pl17','cmd_red','cmd_ros','cmd_tur','czern','czerw_kaw','czerw','de_gren','de_pol','de_ss','de_tank','dragon','gen1831','hajdamak','hetm_ofic','husaria','janczar','jazda63','konfed','kosy','kozak_jaz','kozak_pie','koz_konni','krakusi','maxim','mg42','mieszczanie','milicja','mos_jaz','niem18','nkvd','ofic1794','panc_auto','pancerni','pantera','piech_nm','pociag','pol_pie19','pol_pie20','pol_pie','pow18','pow_sl','powst63','pow_ua','prus_hus','prus_pie19','prus_pie','ros_drag','ros_gwar','ros_kozak','ros_pie19','ros_pie63','ros_pie','ros_strz','serdiuk','sicz','sipah','sow_panc','strzelcy','strzelec_mos','taczanka','tatar','ulani','unr_pie','upa_at','upa','zuawi'];
PU.p = Promise.all(PU_ALL.map(n => new Promise(res => { const m = new Image(); m.onload = m.onerror = () => res(); m.src = `img/u/${n}.png`; PU.img[n] = m; }))).then(() => { PU.done = true; });
function puName(u, era) {
  const k = u.k; if (PU_NO.has(k)) return null;
  if (k === 'cmd') return puHero(u.side, era, u.name);
  if (u.d.cls === 'art' && era < 1900) return era < 1700 ? 'art17' : era < 1800 ? 'art18c' : 'art19';
  if (era >= 1855 && (k === 'ros_pie' || k === 'ros_pie19' || k === 'ros_strz')) return 'ros_pie63';   // 1863: greatcoat and peaked cap, not the shako of 1831
  if (era >= 1846 && k === 'strzelcy') return 'powst63';   // 1848/1863 insurgent riflemen, not the 1831 army
  return PU_ALIAS[k] || k;
}
// the commander painting for a side: by campaign and era
function puHero(side, era, name) {
  const cid = typeof CUR !== 'undefined' && CUR ? CUR.id : '', nm = JSON.stringify(name || '');
  if (side === 'P') {
    if (era < 1700) return cid === '1596' || cid === '1648' || cid === '1659' || /Saha|Сагай/.test(nm) ? 'cmd_koz' : 'cmd_pl17';
    if (cid === '1770') return /Dumouriez|Choisy/.test(nm) ? 'cmd_fr' : 'cmd_pl17';   // Dumouriez, Choisy: French officers
    if (era < 1780) return 'cmd_koz';
    if (era < 1840) return 'gen1831';
    if (era < 1900) return 'jazda63';
    if (cid === '1943upa') return 'upa';
    if (cid === '1939ku') return 'karp_sicz';
    if (/ua|unr/.test(cid)) return 'koz_konni';
    return 'cmd_ofic20';
  }
  if (era < 1700) return cid === '1596' || cid === '1648' ? 'cmd_pl17' : cid === '1659' ? 'cmd_mos' : 'cmd_tur';
  if (era < 1840) return 'cmd_ros';
  if (cid === '1846') return typeof B !== 'undefined' && B && B.spec.id === 'chocholow' ? 'straz46' : 'cmd_aus';
  if (era < 1860) return 'cmd_de19';
  if (cid === '1939ku') return typeof B !== 'undefined' && B && B.spec.id === 'chust1939' ? 'czes_pie' : 'cmd_wegr';
  if (era < 1900) return 'cmd_ros';
  if (era < 1940) return cid === '1918ua' || typeof B !== 'undefined' && B && B.spec.id === 'zasadzka1919' ? 'bialy_kaw' : /ua|unr/.test(cid) ? 'cmd_red' : 'cmd_de19';
  if (cid === '1943upa' && typeof B !== 'undefined' && B && B.spec.id !== 'kolki') return 'nkvd';
  return 'cmd_de44';
}
function puImg(n) {
  if (!n) return null;
  const im = PU.img[n]; if (im) return im.complete && im.naturalWidth ? im : null;
  const m = new Image(); m.src = `img/u/${n}.png`; PU.img[n] = m; return null;
}
function puPreload(units, era) { for (const u of units) puImg(puName(u, era));  }
const PU_LEFT = new Set(['cmd_tur', 'cmd_mos', 'cmd_ros', 'cmd_de19', 'cmd_red', 'cmd_de44']);   // painted facing left
function puSize(u, im) { const [w, h] = puSize1(u, im); return [w * CF.gUnit, h * CF.gUnit]; }
function puSize1(u, im) {
  const cls = u.d.cls, ar = im.width / im.height;
  if (cls === 'tank' || cls === 'train' || u.k === 'panc_auto' || u.k === 'taczanka') { const w = 40; return [w, w / ar]; }
  if (ar > 1.45) { const w = 38; return [w, w / ar]; }
  const h = ar > .9 ? 32 : 29; return [h * ar, h];
}
// x of the middle between the feet (0..1), read once from the painting; .5 when the canvas cannot be read (file://)
function puFeet(cv) {
  if (cv.feet) return cv.feet; cv.feet = .5;
  try { const y = cv.height * .84 | 0, d = cv.getContext('2d').getImageData(0, y, cv.width, cv.height - y).data; let a = cv.width, b = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 120) { const x = (i >> 2) % cv.width; if (x < a) a = x; if (x > b) b = x; } if (b > a) cv.feet = (a + b) / 2 / cv.width; } catch (e) { }
  return cv.feet;
}
// a walking figure: everything above the hip is drawn as painted, the legs below are bent strip by strip, the two halves in opposite phase
function drawGait(c, im, X, Y, W, H, hip, ph, swing, lift) {
  const iw = im.width, ih = im.height, hy = Math.round(ih * hip), mx = Math.round(iw * puFeet(im)), N = 12, k = H / ih;
  for (const [x0, x1, dir] of [[0, mx, 1], [mx, iw, -1]]) {
    const sw = Math.sin(ph) * dir * swing, up = Math.max(0, Math.cos(ph) * dir) * lift;
    for (let i = 0; i < N; i++) {
      const a = hy + (ih - hy) * i / N, b = hy + (ih - hy) * (i + 1) / N, t = (i + .5) / N;
      c.drawImage(im, x0, a, x1 - x0, b - a, X + x0 * k + sw * t * t, Y + a * k - up * t, (x1 - x0) * k, (b - a) * k + .35);
    }
  }
  c.drawImage(im, 0, 0, iw, hy + 1, X, Y, W, (hy + 1) * k);
}
// returns false when no painting is ready, so the caller falls back to pixel art
function drawUnitHD(c, u, s, now, era) {
  const name = puName(u, era), im = puImg(name); if (!im) return false;
  const [w, h] = puSize(u, im), cls = u.d.cls, ar = im.width / im.height, fly = u.k === 'samolot';
  const veh = cls === 'tank' || cls === 'train' || u.k === 'panc_auto', gun = cls === 'art' || cls === 'mg', cart = u.k === 'taczanka', mount = !veh && !gun && !cart && !fly && ar > .78 && (cls === 'cav' || cls === 'cmd' || ar > .9);
  const moving = (s.fr === 1 || s.fr === 2) && !s.fall, t = now / 1000 + u.seed % 100, K = CF.gBob, kick = unitKick(s);
  // one stride: ~13 px on foot, ~30 px for a horse
  const ph = s.ph / (mount ? 30 : 13) * Math.PI * 2; let bob = 0, rot = 0, sx = 1, sy = 1, dx = 0;
  if (moving) {
    if (veh || gun || cart) { bob = -Math.abs(Math.sin(s.ph * .55)) * .5 * K; rot = Math.sin(s.ph * .4) * .012 * K; }
    else if (mount) { bob = (-1.1 + Math.cos(ph) * 1.3) * K; rot = (Math.sin(ph + .6) * .055 + .015) * K; }
    else { bob = -Math.abs(Math.sin(ph)) * 1.1 * K; rot = (.035 + Math.sin(ph) * .022) * K; }
    if (Math.random() < (mount || veh ? .22 : .08)) addFx({ k: 'dust', x: s.x - s.face * (mount || veh ? 10 : 4), y: s.y + 7, t: 0, d: 420, vx: -s.face * .01, vy: -.012 });
  } else if (!veh && !gun && !cart && !u.rout && !s.fall) { sy = 1 + Math.sin(t * 2.1) * .011; rot = Math.sin(t * .9) * .006; }
  if (fly) { bob += Math.sin(t * 2) * 1.2; rot += Math.sin(t * 1.3) * .03; }
  // aiming and recoil: guns roll back, riflemen are pushed in the shoulder
  const G = CF.gKick; if (s.rec) { dx -= s.face * s.rec * (cls === 'art' ? 7 : veh ? 3 : 2.2) * G; rot -= s.rec * (cls === 'art' ? .05 : veh ? .015 : .07) * G; }
  if (s.aim && !veh && !gun) rot += s.aim * .03;
  if (s.swing) { rot += s.swing * (mount ? .13 : .2) * G; sx = 1 + Math.max(0, s.swing) * .05; }
  if (s.kick) rot -= Math.sin(s.kick * Math.PI) * .14 * G * (Math.sign(s.kx || -s.face) === s.face ? -1 : 1);
  if (u.rout && !moving) rot += Math.sin(t * 7) * .025;
  const x = s.x + s.ox + dx + kick[0], gy = s.y + 9 + s.oy + kick[1], y = gy + bob - (fly ? 12 : 0), F = s.fall || 0;
  c.fillStyle = `rgba(0,0,0,${.3 * (1 - F * .5) * s.alpha})`; c.beginPath(); c.ellipse(x, s.y + 9 + s.oy, w * (.42 + bob * .012), 2.6, 0, 0, 7); c.fill();
  c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
  c.globalAlpha = s.alpha * (u.rout ? .88 : 1) * (veh ? 1 : 1 - Math.max(0, F - .75) * .9);
  c.translate(x, y); c.scale(s.face, 1);
  if (F && !veh) { const q = F * F * (1.6 - .6 * F); c.scale(1, 1 - .42 * q); c.rotate(-Math.PI / 2 * .92 * q); }   // falls on the back, ends where the corpse is drawn
  else if (F) c.rotate(Math.sin(F * 30) * .03 * (1 - F));
  c.rotate(rot); c.scale((PU_LEFT.has(name) ? -1 : 1) * sx, sy);
  if (s.flash > 0) c.filter = 'brightness(1.7) saturate(.7)'; else if (u.rout) c.filter = 'saturate(.5) brightness(.85)'; else if (F && veh) c.filter = `brightness(${1 - F * .6})`;
  const ol = puOutline(name, im, u.side), k = w / im.width, X = -w / 2 - PU_PAD * k, Y = -h - PU_PAD * k, W = ol.width * k, H = ol.height * k;
  if (moving && CF.gGait > 0 && !veh && !gun && !cart && !fly) drawGait(c, ol, X, Y, W, H, mount ? .66 : .6, ph, (mount ? 3.4 : 2.6) * CF.gGait, (mount ? 1.6 : 1.3) * CF.gGait);
  else c.drawImage(ol, X, Y, W, H);
  c.restore();
  return true;
}
function corpseHD(u, s, era) {
  const im = puImg(puName(u, era)); if (!im) return null;
  const [w, h] = puSize(u, im); return { x: s.x, y: s.y, im, w, h, face: s.face * (PU_LEFT.has(puName(u, era)) ? -1 : 1), veh: !!u.armMax };
}
function drawCorpseHD(c, k) {
  c.save(); c.imageSmoothingEnabled = true; c.translate(k.x, k.y + 8); c.globalAlpha = .75; c.filter = k.veh ? 'brightness(.35) sepia(.4)' : 'brightness(.55) saturate(.5)';
  if (k.veh) { c.scale(k.face, 1); c.drawImage(k.im, -k.w / 2, -k.h, k.w, k.h); }
  else { c.scale(k.face, .55); c.rotate(-Math.PI / 2 * .92); c.drawImage(k.im, -k.w / 2, -k.h * .9, k.w, k.h); }
  c.restore();
}
// Heroes-style commanders in the upper corners of the screen: player left, enemy right
function drawHeroes(g, W, H, now) {
  const era = B.spec.era || 1800, sz = Math.round(Math.min(H * .3, W * .2));
  for (const side of ['P', 'E']) {
    const cmd = B.units.find(u => u.isCmd && u.side === side), dead = cmd && !alive(cmd);
    const n = puHero(side, era, cmd && cmd.name), im = puImg(n); if (!im) continue;
    const h = sz, w = h * im.width / im.height, left = side === 'P', top = Math.round(H * .085);
    const x = left ? 6 : W - 6 - w, flip = left === PU_LEFT.has(n);
    g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.globalAlpha = dead ? .45 : 1; if (dead) g.filter = 'grayscale(1)';
    const breathe = Math.sin(now / 700 + (left ? 0 : 2)) * h * .006;
    g.translate(x + w / 2, top + h); if (flip) g.scale(-1, 1);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, -2, w * .38, h * .04, 0, 0, 7); g.fill();
    g.drawImage(im, -w / 2, -h + breathe, w, h - breathe);
    g.restore();
    const nm = cmd ? uname(cmd) : side === 'E' && B.spec.ec ? L(B.spec.ec) : '';
    if (nm) { const fs = Math.max(10, Math.round(h * .075)); g.font = `bold ${fs}px Georgia,serif`; g.textAlign = left ? 'left' : 'right';
      g.lineWidth = 3; g.strokeStyle = '#1a0e04'; g.strokeText(nm, left ? 8 : W - 8, top + h + fs + 2); g.fillStyle = dead ? '#a09080' : side === 'P' ? '#f6dc8a' : '#ffb0a0'; g.fillText(nm, left ? 8 : W - 8, top + h + fs + 2); g.textAlign = 'left'; }
  }
}

// briefing / info portrait from the painting; null when not loaded
function puPortrait(k, d, era, side, name) {
  if (PU.noRead) return null;
  const n = puName({ k, d, side, name }, era), im = puImg(n); if (!im) return null;
  const cv = hdCanvas(96, 96), g = cv.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  const sky = g.createLinearGradient(0, 0, 0, 96); sky.addColorStop(0, '#6f8fb8'); sky.addColorStop(.55, '#b8c8cc'); sky.addColorStop(.62, '#6a8a40'); sky.addColorStop(1, '#3e5e24'); g.fillStyle = sky; g.fillRect(0, 0, 96, 96);
  const ar = im.width / im.height, w = ar > 1.3 ? 92 : ar > .9 ? 108 : 122 * ar, h = w / ar;
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(48, 88, w * .4, 4, 0, 0, 7); g.fill();
  g.save(); g.translate(48, 0); if (PU_LEFT.has(n) && side !== 'E' || !PU_LEFT.has(n) && side === 'E') g.scale(-1, 1); g.drawImage(im, -w / 2, ar > 1.3 ? 89 - h : 10, w, h); g.restore();
  g.fillStyle = '#3a2208'; g.fillRect(0, 0, 96, 3); g.fillRect(0, 93, 96, 3); g.fillRect(0, 0, 3, 96); g.fillRect(93, 0, 3, 96);
  g.fillStyle = '#d8b050'; g.fillRect(3, 3, 90, 2); g.fillRect(3, 91, 90, 2); g.fillRect(3, 3, 2, 90); g.fillRect(91, 3, 2, 90);
  return cv.toDataURL();
}

// side-coloured outline so the figures stand out against busy terrain (cities, forests)
const PU_PAD = 7, PU_OL = new Map();
function puOutline(n, im, side) {
  const key = n + '|' + side + CF.cP + CF.cE, tint = side === 'P' ? CF.cP === '#5a4aa8' ? 'rgba(140,190,255,.9)' : CF.cP : CF.cE === '#b03a2a' ? 'rgba(255,110,90,.9)' : CF.cE; let cv = PU_OL.get(key); if (cv) return cv;
  cv = hdCanvas(im.width + PU_PAD * 2, im.height + PU_PAD * 2); const g = cv.getContext('2d');
  for (let a = 0; a < 16; a++) { const r = a % 2 ? 3.5 : 4; g.drawImage(im, PU_PAD + Math.cos(a * Math.PI / 8) * r, PU_PAD + Math.sin(a * Math.PI / 8) * r); }
  g.globalCompositeOperation = 'source-in'; g.fillStyle = tint; g.fillRect(0, 0, cv.width, cv.height);
  g.globalCompositeOperation = 'source-over'; g.filter = 'brightness(1.08) contrast(1.08)'; g.drawImage(im, PU_PAD, PU_PAD); g.filter = 'none';
  PU_OL.set(key, cv); return cv;
}

// ================= Painted campaign map: textures + painted trees; pixel overlays (towns, flags, heroes) stay on the low-res layer =================
function geoHD(W, H, P, hl, opt, m) {
  const { land, hot, riv, w, h, ps, lo, g, polyPath } = m;
  const hi = hdCanvas(W, H), c = hi.getContext('2d'); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
  const pat = (n, sc) => { const p = c.createPattern(PART.img[n], 'repeat'); p.setTransform(new DOMMatrix().scale(sc)); return p; };
  const landP = new Path2D(), hotP = new Path2D();
  for (const [iso, polys] of Object.entries(GEO.c)) for (const poly of polys) { const pp = polyPath(poly); landP.addPath(pp); if (hl.includes(iso)) hotP.addPath(pp); }
  // sea
  c.fillStyle = pat('x_water', .5); c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(10,30,60,.35)'; c.fillRect(0, 0, W, H);
  // shore glow, then land
  c.save(); c.shadowColor = 'rgba(210,190,130,.9)'; c.shadowBlur = 6; c.fillStyle = '#c8b070'; c.fill(landP); c.restore();
  c.fillStyle = pat('x_grass', .55); c.fill(landP); c.fillStyle = 'rgba(255,245,200,.12)'; c.fill(landP);
  // broad light / dark patches for relief
  c.save(); c.clip(landP);
  for (let y = 0; y < h; y += 3) for (let x = 0; x < w; x += 3) { const n = vnoise(x / 18, y / 18, 11); if (n > .62 || n < .3) { c.fillStyle = n > .62 ? `rgba(255,240,190,${(n - .62) * .5})` : `rgba(20,30,10,${(.3 - n) * .35})`; c.fillRect(x * ps, y * ps, ps * 3, ps * 3); } }
  // mountains (Carpathians): bare earth with snow-dusted pines
  const isMtn = (x, y) => { if (!opt.inv) return false; const [la, lon] = opt.inv(x * ps, y * ps); return inCarpathians(la, lon); };
  c.fillStyle = pat('x_earth', .5);
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (land[y * w + x] && isMtn(x, y)) c.fillRect(x * ps - ps, y * ps - ps, ps * 4, ps * 4);
  c.restore();
  // rivers
  c.save(); c.clip(landP); c.lineJoin = c.lineCap = 'round';
  for (const [lw, st] of [[ps * 2.6, 'rgba(200,190,140,.55)'], [ps * 1.7, '#3c78b0']]) { c.lineWidth = lw; c.strokeStyle = st || pat('x_water', .35);
    for (const l of GEO.r) { const pp = new Path2D(); l.forEach(([lon, la], i) => { const [x, y] = P(la, lon); i ? pp.lineTo(x, y) : pp.moveTo(x, y); }); c.stroke(pp); } }
  c.restore();
  // scenery: painted forests, hills, mountain pines
  const props = [], step = Math.max(9, Math.min(w, h) / 20), at = (mm, x, y) => x >= 0 && y >= 0 && x < w && y < h && mm[y * w + x];
  for (let gy = -step; gy < h + step; gy += step * .8) for (let gx = -step; gx < w + step; gx += step) {
    const x = Math.round(gx + (hash2(gx | 0, gy | 0, 1) - .5) * step * .9 + ((gy / step | 0) % 2) * step / 2), y = Math.round(gy + (hash2(gx | 0, gy | 0, 2) - .5) * step * .7);
    if (!at(land, x, y) || at(riv, x, y)) continue;
    const r = hash2(gx | 0, gy | 0, 3), v = (hash2(gx | 0, gy | 0, 4) * 8) | 0;
    if (isMtn(x, y)) { if (r < .85) for (let k = 0; k < 3; k++) props.push({ x: x + (hash2(k, v, 8) - .5) * step * .6, y: y + (hash2(k, v, 9) - .5) * step * .4, n: k % 2 ? 'tw_pine' : 't_pine', s: 1.1 }); }
    else if (r < .16) for (let k = 0; k < 7; k++) { const tx = x + (hash2(k, v, 5) - .5) * step * .8, ty = y + (hash2(k, v, 6) - .5) * step * .5; if (at(land, tx | 0, ty | 0) && !at(riv, tx | 0, ty | 0)) props.push({ x: tx, y: ty, n: ['t_oak', 't_pine', 't_birch'][(hash2(k, v, 7) * 3) | 0], s: .9 + hash2(k, v, 10) * .3 }); }
    else if (r < .185) props.push({ x, y, n: 'p_haystack', s: .55 });
    else if (r < .2) props.push({ x, y, n: 'b_windmill', s: .8 });
  }
  props.sort((a, b) => a.y - b.y);
  const tw = Math.max(12, Math.min(W, H) / 26);
  for (const q of props) { const im = PART.img[q.n]; if (!im) continue; const ww = tw * q.s, hh = ww * im.height / im.width, X = q.x * ps, Y = q.y * ps;
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(X, Y, ww * .35, ww * .1, 0, 0, 7); c.fill(); c.drawImage(im, X - ww / 2, Y - hh * .95, ww, hh); }
  // foreign lands in shadow; golden dashed border of ours
  const shade = hdCanvas(W, H), sc = shade.getContext('2d'); sc.fillStyle = 'rgba(15,10,5,.55)'; sc.fill(landP); sc.globalCompositeOperation = 'destination-out'; sc.fill(hotP);
  c.drawImage(shade, 0, 0);
  c.lineJoin = 'round'; c.strokeStyle = 'rgba(30,18,6,.85)'; c.lineWidth = Math.max(3, ps * 1.6); c.stroke(hotP);
  c.setLineDash([ps * 3, ps * 2]); c.strokeStyle = '#e8c048'; c.lineWidth = Math.max(1.5, ps * .8); c.stroke(hotP); c.setLineDash([]);
  const vg = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .4, W / 2, H / 2, Math.max(W, H) * .72); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
  return { hd: true, g, ps, w, h, blit(cc) { cc.imageSmoothingEnabled = true; cc.drawImage(hi, 0, 0, W, H); cc.imageSmoothingEnabled = false; cc.drawImage(lo, 0, 0, w * ps, h * ps); cc.imageSmoothingEnabled = true; } };
}

// ---------- painted markers of the campaign map: road, march arrows, towns, camps, flags, the leader ----------
function hdFlag(c, x, y, h, cols, lost) {   // waving cloth on a pole, (x, y) = foot of the pole
  const w = h * .62, fh = h * .42, n = 14;
  c.save(); c.translate(x, y); if (lost) c.rotate(.5);
  c.lineCap = 'round'; c.strokeStyle = '#2a1808'; c.lineWidth = Math.max(2, h * .07); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -h); c.stroke();
  c.strokeStyle = '#9a7038'; c.lineWidth = Math.max(1, h * .035); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -h); c.stroke();
  c.fillStyle = '#e8c048'; c.beginPath(); c.arc(0, -h, Math.max(1.5, h * .05), 0, 7); c.fill();
  const wv = u => Math.sin(u * 5.2) * h * .05 * u, top = -h * .96;
  cols.forEach((col, i) => {
    const a = top + fh * i / cols.length, b = top + fh * (i + 1) / cols.length;
    c.beginPath(); for (let k = 0; k <= n; k++) c.lineTo(w * k / n, a + wv(k / n)); for (let k = n; k >= 0; k--) c.lineTo(w * k / n, b + wv(k / n)); c.closePath(); c.fillStyle = lost ? pxSh(col, -.4) : col; c.fill();
  });
  const path = () => { c.beginPath(); for (let k = 0; k <= n; k++) c.lineTo(w * k / n, top + wv(k / n)); for (let k = n; k >= 0; k--) c.lineTo(w * k / n, top + fh + wv(k / n)); c.closePath(); };
  const g = c.createLinearGradient(0, 0, w, 0); for (const [p, a] of [[0, .28], [.22, 0], [.45, .3], [.68, 0], [1, .32]]) g.addColorStop(p, `rgba(0,0,0,${a})`); path(); c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(30,16,4,.75)'; c.lineWidth = 1; c.stroke();
  c.restore();
}
function hdSprite(c, im, x, y, h, opt) {   // painting with a soft dark rim and a ground shadow; (x, y) = feet
  const w = h * im.width / im.height; opt = opt || {};
  c.fillStyle = 'rgba(0,0,0,.38)'; c.beginPath(); c.ellipse(x, y, w * .42, h * .07, 0, 0, 7); c.fill();
  c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.translate(x, y); if (opt.flip) c.scale(-1, 1); c.shadowColor = opt.glow || 'rgba(15,8,2,.9)'; c.shadowBlur = opt.glow ? 9 : 3; if (opt.dim) c.filter = 'saturate(.55) brightness(.75)';
  c.drawImage(im, -w / 2, -h, w, h); c.restore(); return w;
}
function hdMapMarks(c, cp, st, pts, towns, nextI, size) {
  const u = Math.max(26, Math.min(46, size / 15)), out = [];
  // dirt road, gently curved
  const mid = i => { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], s = (i % 2 ? 1 : -1) * .1; return [(x0 + x1) / 2 - (y1 - y0) * s, (y0 + y1) / 2 + (x1 - x0) * s]; };
  const road = new Path2D(); pts.forEach(([x, y], i) => { if (!i) road.moveTo(x, y); else { const m = mid(i); road.quadraticCurveTo(m[0], m[1], x, y); } });
  c.save(); c.lineCap = c.lineJoin = 'round';
  for (const [w, s] of [[7, 'rgba(40,24,8,.45)'], [5, '#8a6a40'], [3, '#b8966064']]) { c.lineWidth = w * u / 34; c.strokeStyle = s; c.stroke(road); } c.restore();
  if (CF.gMapArrows && nextI >= 0) for (let i = pts.length - 1; i >= Math.max(1, nextI); i--) {   // the stretch to march now is drawn last, on top
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], m = mid(i), len = Math.hypot(x1 - x0, y1 - y0), now = i === nextI, a = u * .24; if (len < u) continue;
    for (let d = u * .7; d < len - u * .5; d += u * .78) { const t = d / len, q = 1 - t, x = q * q * x0 + 2 * q * t * m[0] + t * t * x1, y = q * q * y0 + 2 * q * t * m[1] + t * t * y1, an = Math.atan2(q * (m[1] - y0) + t * (y1 - m[1]), q * (m[0] - x0) + t * (x1 - m[0]));
      c.save(); c.translate(x, y); c.rotate(an); c.beginPath(); c.moveTo(-a, -a * .8); c.quadraticCurveTo(0, -a * .35, a, 0); c.quadraticCurveTo(0, a * .35, -a, a * .8); c.quadraticCurveTo(-a * .45, 0, -a, -a * .8); c.closePath();
      c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 3; c.fillStyle = now ? '#5ec24a' : '#a8382a'; c.globalAlpha = now ? 1 : .8; c.fill(); c.shadowBlur = 0; c.strokeStyle = now ? '#d8f4b8' : '#f0b090'; c.lineWidth = .8; c.stroke(); c.restore(); }
  }
  for (const [x, y] of towns) for (const [n, dx, dy, s] of [['b_townhouse', -.36, -.04, .5], ['b_church', .02, -.1, .78], ['b_cottage', .38, 0, .42]]) if (PART.img[n]) hdSprite(c, PART.img[n], x + dx * u, y + dy * u, u * s * .9);
  const order = pts.map((p, i) => i).sort((a, b) => pts[a][1] - pts[b][1]);
  for (const i of order) {
    const b = cp.battles[i], d = st.done[b.id], un = unlocked(cp, i), [x, y] = pts[i], era = +b.date.slice(0, 4);
    if (un && !d) {
      const n = puHero('P', era), im = puImg(n), h = u * 1.75 * CF.gHero; hdFlag(c, x - u * .5 * CF.gHero, y - 1, h * 1.02, cp.flagP);
      const w = im ? hdSprite(c, im, x, y, h, { glow: i === nextI ? 'rgba(255,225,120,.95)' : null, flip: PU_LEFT.has(n) }) : 0; out[i] = { h: h * 1.02, dx: Math.max(u * .6, w / 2 + 4) };
    } else if (d) { hdFlag(c, x, y, u * 1.05, d.won ? cp.flagP : cp.flagE, !d.won); out[i] = { h: u * 1.1, dx: u * .85 }; }
    else { const im = PART.img.o_wagon; if (im) hdSprite(c, im, x, y, u * .5, { dim: true }); hdFlag(c, x - u * .42, y, u * .75, cp.flagE); out[i] = { h: u * .8, dx: u * .62 }; }
  }
  return out;
}
PU.p.then(() => { const e = document.getElementById('cmap'); if (typeof CUR !== 'undefined' && CUR && e && e.classList.contains('on')) drawCmap(); });
