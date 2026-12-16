// ================= Hex battle engine: turn-based, one stack per hex, initiative order =================
// The tile maps of the battle specs (≈40×26) are halved into a ≈20×13 hex field (odd rows shifted right).
// Old real-time timings (s) map to rounds: one round ≈ ROUND_S seconds.
const ROUND_S = 20;
const HCOST = { g: 1, f: 1, r: 1, b: 1, t: 1, R: 1, H: 1, F: 2, h: 2, o: 2, u: 2, s: 3, w: Infinity, W: Infinity };

function hexDown(m) {
  const C = Math.ceil(m.W / 2), R = Math.ceil(m.H / 2), g = new Array(C * R);
  const PRI = ['h', 'u', 'F', 'H', 't', 's', 'f', 'g'];
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const n = {}; let tot = 0;
    for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) { const x = c * 2 + dx, y = r * 2 + dy; if (x >= m.W || y >= m.H) continue; const k = m.g[y * m.W + x]; n[k] = (n[k] || 0) + 1; tot++; }
    let k;
    if (n.b) k = 'b'; else if (n.W) k = 'W'; else if (n.w) k = n.s ? 's' : 'w'; else if (n.o) k = 'o'; else if (n.R) k = 'R';
    else if (n.r && (n.r || 0) + (n.g || 0) + (n.f || 0) === tot) k = 'r';
    else { let best = 0; for (const p of PRI) if ((n[p] || 0) > best) { best = n[p]; k = p; } if (!k) k = Object.keys(n)[0]; }
    g[r * C + c] = k;
  }
  return { C, R, g, winter: m.winter, urban: m.urban };
}
// ---------- hex geometry (odd-r offset) ----------
const hC = i => i % B.map.C, hR = i => (i / B.map.C) | 0;
function hIdx(c, r) { return (c < 0 || r < 0 || c >= B.map.C || r >= B.map.R) ? -1 : r * B.map.C + c; }
const NB_E = [[1, 0], [-1, 0], [0, -1], [-1, -1], [0, 1], [-1, 1]], NB_O = [[1, 0], [-1, 0], [1, -1], [0, -1], [1, 1], [0, 1]];
function hNb(i) { const c = hC(i), r = hR(i), out = []; for (const [dc, dr] of (r & 1 ? NB_O : NB_E)) { const j = hIdx(c + dc, r + dr); if (j >= 0) out.push(j); } return out; }
function hCube(i) { const c = hC(i), r = hR(i), x = c - (r - (r & 1)) / 2; return [x, r]; }
function hDist(a, b) { const [x1, z1] = hCube(a), [x2, z2] = hCube(b); const dx = x1 - x2, dz = z1 - z2; return Math.max(Math.abs(dx), Math.abs(dz), Math.abs(dx + dz)); }
const hTer = i => B.map.g[i];
function hOf(x, y) { return hIdx(Math.max(0, Math.min(B.map.C - 1, Math.floor(x / 2))), Math.max(0, Math.min(B.map.R - 1, Math.floor(y / 2)))); }
function onEdge(i, e) { const c = hC(i), r = hR(i); return (e === 'w' && c === 0) || (e === 'e' && c === B.map.C - 1) || (e === 'n' && r === 0) || (e === 's' && r === B.map.R - 1); }
function edgeDist(i, e) { const c = hC(i), r = hR(i); return e === 'w' ? c : e === 'e' ? B.map.C - 1 - c : e === 'n' ? r : B.map.R - 1 - r; }

// ---------- unit stats on the hex field ----------
function hexStats(d) {
  const veh = d.cls === 'tank' || d.cls === 'train';
  return { mp: d.spd <= 0 ? 0 : Math.max(2, Math.round(d.spd * 5)) + (veh ? 1 : 0), hr: d.rng > 0 ? Math.max(2, Math.round(d.rng * .75)) : 0, ini: d.spd * 10 + (d.cls === 'cmd' ? 1 : 0) };
}
function hCost(u, code) {
  const cls = u.d.cls; let c = HCOST[code];
  if (cls === 'train') return code === 'R' || code === 'b' ? 1 : Infinity;
  if (c === Infinity) return c;
  if (cls === 'tank') { if (code === 'h' || code === 's') return Infinity; if (code === 'F') return 3; }
  if (cls === 'art' && (code === 's' || code === 'F')) return c + 1;
  if (cls === 'cav' && (code === 'F' || code === 'h')) return c + 1;
  return c;
}
const hasTr = (u, t) => !!(u.d.tr && u.d.tr.includes(t));
const fortOf = (t) => B.forts && B.forts.get(t.i) === t.side ? .6 : 0;   // wagon fort (tabor) cover
const isRanged = u => u.hr > 0 && !['melee', 'cav'].includes(u.d.cls);
const isShock = u => ['melee', 'cav'].includes(u.d.cls) || u.k === 'zuawi';
const pointBlank = u => ['mg', 'tank', 'train'].includes(u.d.cls);
const alive = u => u && !u.gone;
function uname(u) { return u.name ? L(u.name) : L(u.d.n); }
function msg(text, cls) { B.msgs.push({ text, r: B.round, cls: cls || '', id: ++B.msgN }); if (B.msgs.length > 7) B.msgs.shift(); }
function ev(e) { if (!B.headless) B.ev.push(e); }
const uAt = i => B.occ[i] ? B.byId.get(B.occ[i]) : null;
function place(u, i) { if (u.i >= 0 && B.occ[u.i] === u.id) B.occ[u.i] = 0; u.i = i; if (i >= 0) B.occ[i] = u.id; }
function unplace(u) { if (u.i >= 0 && B.occ[u.i] === u.id) B.occ[u.i] = 0; }
function foesOf(u) { return B.units.filter(o => alive(o) && o.side !== u.side); }
function adjFoes(u) { return hNb(u.i).map(uAt).filter(o => o && o.side !== u.side && alive(o)); }

// ---------- setup ----------
function mkUnit(side, sp, extra) {
  const [k, x, y, o] = sp; const d = U[k]; if (!d) { console.warn('unknown unit', k); return null; }
  const opt = o || {}, men = opt.rid ? opt.men : Math.max(1, Math.round((opt.men || d.men) * (side === 'P' ? CF.menP : CF.menE))), st = hexStats(d);
  if (st.mp > 0) st.mp = Math.max(1, st.mp + (side === 'P' ? CF.mpP : CF.mpE));
  const morMax = Math.max(1, Math.min(100, (opt.mor || d.mor) + (extra && extra.mor || 0) + (side === 'E' && B.legend ? CF.legMor : 0) + (side === 'P' ? CF.morP : CF.morE)));
  return {
    id: ++B.nid, k, d, side, i: -1, x, y, men, max: men, mor: morMax, morMax, rout: false, gone: null, name: opt.name || null, isCmd: d.cls === 'cmd',
    ai: side === 'E' && CF.aiAll ? 'attack' : opt.ai || (side === 'E' ? 'defend' : null), wakeH: opt.wake != null ? Math.max(1, Math.round(opt.wake / 2)) : null, wakeR: opt.wakeT != null ? Math.max(1, Math.ceil(opt.wakeT / ROUND_S)) : null,
    goal: opt.goal || null, post: -1, arm: d.arm || 0, armMax: d.arm || 0, fireM: (extra && extra.fire) || 1, seed: Math.floor(Math.random() * 1e6), rid: opt.rid || null,
    mp: st.mp, hr: st.hr, ini: st.ini + Math.random() * .01, retal: CF.retalN, def: false, waited: false, lastHitR: -9, face: side === 'P' ? 1 : -1,
  };
}
function addUnit(u, i) {
  i = freeNear(u, i); if (i < 0) return false;
  place(u, i); if (u.post < 0) u.post = i; B.units.push(u); B.byId.set(u.id, u);
  return true;
}
function freeNear(u, i) {
  if (i >= 0 && !B.occ[i] && hCost(u, hTer(i)) < Infinity) return i;
  const seen = new Set([i]), q = [i];
  while (q.length) { const a = q.shift(); for (const b of hNb(a)) { if (seen.has(b)) continue; seen.add(b); if (!B.occ[b] && hCost(u, hTer(b)) < Infinity) return b; q.push(b); } if (seen.size > 400) break; }
  return -1;
}
// Hard/Hell can also change the battle itself: spec.hard = [forHard, forHell], each { E, R: units added to the enemy; limit: seconds }
function hardSpec(b, diff) {
  b = cfgLimits(b); const h = CF.hardExtra && b.hard && diff >= 2 && b.hard[diff - 2]; if (!h) return b;
  return Object.assign({}, b, { hard: null, E: b.E.concat(h.E || []), R: (b.R || []).concat(h.R || []), obj: h.limit && CF.limOn ? Object.assign({}, b.obj, { limit: h.limit * CF.limK }) : b.obj });
}
// round limits and holding times scaled by the config
function cfgLimits(b) {
  const o = b.obj; if (!o || (CF.limOn && CF.limK === 1 && CF.holdK === 1)) return b;
  const q = Object.assign({}, o); if (q.limit) { if (CF.limOn) q.limit *= CF.limK; else delete q.limit; } if (q.time) q.time *= CF.holdK; if (q.hold || q.type === 'capture') q.hold = (q.hold || 30) * CF.holdK;
  return Object.assign({}, b, { obj: q });
}
function startBattle(spec, opt) {
  cfgRules(); spec = hardSpec(spec, opt.diff);
  const tile = genMap(spec.map);
  B = {
    spec, opt, tile, map: null, units: [], byId: new Map(), nid: 0, round: 0, queue: [], qi: 0, cur: null, over: null, msgs: [], msgN: 0, ev: [], auto: false,
    home: spec.home || 'w', obj: spec.obj || { type: 'rout' }, diff: diffOf(opt.diff == null ? 1 : opt.diff), legend: !!spec.legend,
    escaped: 0, startMen: 0, lostE: 0, lostP: 0, hold: 0, lostT: 0, events: (spec.ev || []).map(e => Object.assign({ done: false }, e)),
    reinf: (spec.R || []).map(r => Object.assign({ done: false }, r)), flags: opt.flags || {}, captured: 0, headless: !!opt.headless,
  };
  B.forts = new Map(); B.map = hexDown(tile); B.occ = new Int32Array(B.map.C * B.map.R);
  if (B.legend) B.diff.e *= CF.legDmg;
  if (CF.dkOn && spec.dk && opt.diff >= 2) { const k = spec.dk[opt.diff - 2]; B.diff.e = 1 + (B.diff.e - 1) * k; B.diff.p = 1 + (B.diff.p - 1) * k; }   // per-battle tuning of Hard/Hell: as hard as possible while some line of play still wins
  const o = B.obj;
  if (o.x != null) { B.zone = { i: hOf(o.x, o.y), r: Math.max(1, Math.floor(o.r / 2 + .25)) }; }
  B.ex = { fire: 1 + CF.trainPct / 100 * (opt.train || 0), mor: CF.supMor * (opt.supply || 0) };
  for (const s of spec.P || []) { const u = mkUnit('P', s, B.ex); if (u && addUnit(u, hOf(s[1] + .5, s[2] + .5))) B.startMen += u.men; }
  for (const s of spec.E || []) { const u = mkUnit('E', s); if (u) addUnit(u, hOf(s[1] + .5, s[2] + .5)); }
  const P0 = B.units.filter(u => u.side === 'P');
  if (opt.reserve && opt.reserve.length && P0.length) {
    let cx = 0, cy = 0; P0.forEach(u => { cx += u.x; cy += u.y; }); cx /= P0.length; cy /= P0.length;
    const back = { w: [-1, 0], e: [1, 0], n: [0, -1], s: [0, 1] }[B.home], side = [back[1], -back[0]];
    opt.reserve.forEach((r, i) => {
      const off = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 2.2;
      const x = Math.max(0, Math.min(tile.W - 1, cx + back[0] * 4 + side[0] * off)), y = Math.max(0, Math.min(tile.H - 1, cy + back[1] * 4 + side[1] * off));
      const u = mkUnit('P', [r.k, x, y, { men: r.men, rid: r.rid }], B.ex);
      if (u) { u.res = true; if (addUnit(u, hOf(x, y))) B.startMen += u.men; }
    });
  }
  for (const u of B.units) faceFoes(u);
  startRound();
  return B;
}
function faceFoes(u) {
  const f = foesOf(u); if (!f.length) return;
  let cx = 0; f.forEach(o => cx += hCube(o.i)[0] + hR(o.i) / 2); cx /= f.length;
  const my = hCube(u.i)[0] + hR(u.i) / 2; if (Math.abs(cx - my) > .5) u.face = cx > my ? 1 : -1;
}

// ---------- rounds & turns ----------
function startRound() {
  B.round++;
  for (const r of B.reinf) if (!r.done && B.round >= Math.max(1, Math.ceil(r.t / ROUND_S))) {
    r.done = true;
    for (const s of r.u) { const u = mkUnit(r.side, s, r.side === 'P' ? B.ex : null); if (u && addUnit(u, hOf(s[1] + .5, s[2] + .5))) { faceFoes(u); ev({ k: 'spawn', id: u.id }); if (r.side === 'P') B.startMen += u.men; } }
    if (B.round > 1) msg(r.msg ? L(r.msg) : T(r.side === 'P' ? 'reinfP' : 'reinfE'), r.side === 'P' ? 'good' : 'bad');
  }
  for (const e of B.events) if (!e.done && B.round >= Math.max(1, Math.ceil(e.t / ROUND_S))) {
    e.done = true;
    if (e.type === 'defect') for (const u of B.units) if (alive(u) && u.side === 'E' && u.k === e.k) { u.side = 'P'; u.ai = null; u.mor = u.morMax = 70; u.face = -u.face; B.startMen += Math.round(u.men); }
    if (e.type === 'panic') for (const u of B.units) if (alive(u) && u.side === (e.side || 'E')) { u.mor -= e.v || 25; checkRout(u); }
    if (e.type === 'wake') for (const u of B.units) if (alive(u) && u.side === 'E' && (!e.k || u.k === e.k)) u.ai = 'attack';
    if (e.msg) msg(L(e.msg), e.cls || 'info');
  }
  for (const u of B.units) { u.retal = CF.retalN; u.waited = false; }
  B.queue = B.units.filter(alive).sort((a, b) => (b.ini - a.ini) || (a.side === 'P' ? -1 : 1) || a.id - b.id).map(u => u.id);
  B.qi = -1; ev({ k: 'round', n: B.round });
  nextUnit();
}
function endRound() {
  for (const u of B.units) {
    if (!alive(u) || u.rout) continue;
    if (u.lastHitR < B.round) { let reg = CF.morReg; if (B.units.some(o => o !== u && o.isCmd && alive(o) && o.side === u.side && hDist(o.i, u.i) <= CF.cmdR)) reg += CF.cmdReg; u.mor = Math.min(u.morMax, u.mor + reg); }
  }
  const o = B.obj;
  if (o.type === 'capture' && B.zone) {
    const pin = B.units.some(u => alive(u) && !u.rout && u.side === 'P' && inZone(u)), ein = B.units.some(u => alive(u) && !u.rout && u.side === 'E' && inZone(u));
    if (pin && !ein) B.hold++; else B.hold = Math.max(0, B.hold - 1);
  }
  if (o.type === 'hold' && B.zone) {
    const pin = B.units.some(u => alive(u) && !u.rout && u.side === 'P' && inZone(u)), ein = B.units.some(u => alive(u) && !u.rout && u.side === 'E' && inZone(u));
    if (pin) B.held = true;   // a zone that starts in enemy hands must be taken first; the clock of losing it starts once it was ours
    if (!pin && ein) { if (B.held) B.lostT++; } else B.lostT = 0;
  }
  checkEnd(true);
}
function nextUnit() {
  if (B.over) return;
  for (; ;) {
    B.qi++;
    if (B.qi >= B.queue.length) { endRound(); if (B.over) return; startRound(); return; }
    const u = B.byId.get(B.queue[B.qi]);
    if (!alive(u)) continue;
    B.cur = u; u.def = false; u.moved = 0;
    if (u.rout && u.mor >= CF.rallyAt && u.lastHitR < B.round - 1) { u.rout = false; msg(uname(u) + ' — ' + T('unitRallied'), u.side === 'P' ? 'good' : 'bad'); }
    if (u.mp === 0 && u.hr === 0) { continue; }
    return;
  }
}
function endTurn() { if (B.cur && B.cur.side === 'P' && !B.cur.rout) { B.pTurns = (B.pTurns || 0) + 1; if (B.auto) B.autoTurns = (B.autoTurns || 0) + 1; } checkEnd(false); if (!B.over) nextUnit(); }
function playerControls(u) { return u && u.side === 'P' && !B.auto && !u.rout; }

// ---------- reachability (Dijkstra; units block) ----------
function reach(u, limit, avoid) {
  const N = B.map.C * B.map.R, cost = new Float32Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1);
  cost[u.i] = 0; const open = [u.i]; limit = limit == null ? u.mp : limit;
  while (open.length) {
    let bi = 0; for (let k = 1; k < open.length; k++) if (cost[open[k]] < cost[open[bi]]) bi = k;
    const a = open.splice(bi, 1)[0];
    for (const b of hNb(a)) {
      if (B.occ[b]) continue;
      const c = cost[a] + hCost(u, hTer(b)) + (avoid && avoid.has(b) ? 2 : 0); if (c > limit || c >= cost[b]) continue;
      cost[b] = c; prev[b] = a; open.push(b);
    }
  }
  return { cost, prev };
}
function pathTo(R, i) { const p = []; while (i >= 0 && R.cost[i] > 0) { p.push(i); i = R.prev[i]; } return p.reverse(); }

// ---------- combat maths ----------
function sideMul(u) { return (u.side === 'P' ? B.diff.p : B.diff.e) * u.fireM * (u.side === 'P' ? CF.dmgP : CF.dmgE) * (.5 + Math.min(Math.max(u.mor, 0), 100) / 200); }
const maxRange = u => 99;   // every shooter can reach across the whole field; distance lowers the hit chance instead
// hit chance by distance as a share of the field width: 25% → 75%, 50% → 40%, 100% → 10% (point blank 95%)
function hitP(u, t, from) {
  const f = hDist(from == null ? u.i : from, t.i) / Math.max(1, B.map.C - 1), P = [[0, CF.hit0], [.25, CF.hit25], [.5, CF.hit50], [1, CF.hit100]];
  for (let k = 1; k < P.length; k++) if (f <= P[k][0]) { const [x0, y0] = P[k - 1], [x1, y1] = P[k]; return y0 + (y1 - y0) * (f - x0) / (x1 - x0); }
  return CF.hit100;
}
function effRange(u) { return u.hr + (hTer(u.i) === 'H' ? 1 : 0); }
function canShoot(u, t) {
  if (!isRanged(u) || u.rout || !alive(t) || t.side === u.side) return false;
  if (u.k === 'cmd' && false) return false;
  if (!pointBlank(u) && adjFoes(u).length) return false;
  if (t.arm && !u.d.at && u.d.cls !== 'art') return false;
  return hDist(u.i, t.i) <= maxRange(u) && canSee(u, t);
}
// line of sight: woods, houses and ruins hide a unit beyond 2 hexes unless it fired lately; they also block the line
function hLine(a, b) {
  const [x1, z1] = hCube(a), [x2, z2] = hCube(b), n = hDist(a, b), out = [];
  for (let k = 1; k < n; k++) {
    const t = k / n, x = x1 + (x2 - x1) * t + 1e-6, z = z1 + (z2 - z1) * t + 1e-6, y = -x - z;
    let rx = Math.round(x), rz = Math.round(z), ry = Math.round(y); const dx = Math.abs(rx - x), dz = Math.abs(rz - z), dy = Math.abs(ry - y);
    if (dx > dz && dx > dy) rx = -ry - rz; else if (dz > dy) rz = -rx - ry;
    out.push(hIdx(rx + (rz - (rz & 1)) / 2, rz));
  }
  return out;
}
function canSee(u, t) {
  if (u.k === 'samolot' || !CF.losOn) return true;
  const d = hDist(u.i, t.i); if (d <= 2) return true;
  const tt = hTer(t.i);
  if (tt === 'F' && d > 2 && !(t.firedR >= B.round - 1)) return false;   // a quiet unit in a forest is spotted only up close
  if (u.d.cls === 'art') return true;   // guns lob over trees and roofs
  let blk = 0; for (const j of hLine(u.i, t.i)) if (j >= 0 && hTer(j) === 'F') blk++;   // only forest blocks sight; houses and rubble give cover, not invisibility
  return blk < (hTer(u.i) === 'H' ? 3 : 2);
}
function shootWhyNot(u, t) {   // reason a shot is impossible (for the UI)
  if (!isRanged(u)) return null;
  if (!pointBlank(u) && adjFoes(u).length) return 'engaged';
  if (t.arm && !u.d.at && u.d.cls !== 'art') return 'noEffect';
  if (hDist(u.i, t.i) > maxRange(u)) return 'outOfRange';
  if (!canSee(u, t)) return 'noSight';
  return null;
}
const canStartMelee = u => u.d.mel > 0 && !['art', 'mg', 'tank', 'train'].includes(u.d.cls);
function canHurtMelee(u, t) { return t.arm ? !!u.d.at : u.d.mel > 0; }
function shotCas(u, t, rf) {
  const d = hDist(u.i, t.i), hr = effRange(u); if (d > maxRange(u)) return 0;
  const acc = hTer(u.i) === 'H' ? CF.hillAcc : 1, cls = u.d.cls, mul = sideMul(u) * (t.def ? CF.defShot : 1) * (cls === 'art' ? CF.kArt : ['mg', 'tank', 'train'].includes(cls) ? CF.kMg : CF.kFire);
  const cover = Math.min(.8, Math.max(TER[hTer(t.i)].cv, fortOf(t)) + (t.marchR === B.round || t.marchR === B.round - 1 && t.marchQ > B.qi ? .2 : 0));   // units on the march are harder to hit
  if (t.arm) { if (cls === 'art') return u.d.fire * 10 * acc * rf * mul; return u.d.at ? u.d.at * 1.2 * acc * rf * mul : 0; }
  if (cls === 'art') return u.d.fire * 3.2 * acc * (1 - cover * .6) * rf * mul;
  let cas;
  if (cls === 'mg' || cls === 'tank' || cls === 'train') { cas = u.d.fire * 42 * acc * (1 - cover) * rf * mul * Math.min(1, u.men / 3); if (cls !== 'mg') cas *= 1.2; }
  else cas = Math.min(u.men, 60) * u.d.fire * 4.2 * acc * (1 - cover) * rf * mul * (hasTr(u, 'volley') ? 1.3 : 1);   // volley: three ranks, one fires while two reload
  return cas * Math.min(1, Math.sqrt(t.men / 30));   // small, dispersed groups are harder to hit
}
function meleeCas(u, t, moved, rf, retal) {
  if (t.arm) return u.d.at ? u.d.at * .6 * rf * sideMul(u) * CF.kMelee : 0;
  if (u.d.mel <= 0) return 0;
  const fort = fortOf(t), cv = Math.max(TER[hTer(t.i)].cv, fort), ch = fort ? 1 : chargeF(u, moved);
  return Math.min(u.men, 50) * u.d.mel * .32 * CF.kMelee * sideMul(u) * ch * (cv >= .45 && !t.rout ? .75 : 1) * (t.rout ? 1.6 : 1) * (t.def ? CF.defMel : 1) * (fort ? .75 : 1) * rf * (retal ? (hasTr(t, 'lava') ? .5 : 1) * CF.retal : 1);
}
function chargeF(u, moved) { return isShock(u) && moved >= 2 ? 1 + Math.min(CF.chMax, moved * CF.chStep) : 1; }
function applyCas(t, cas, src, kind) {
  if (!alive(t) || cas <= 0) return 0;
  if (t.arm) return 0;
  if (t.isCmd) cas *= CF.cmdShield;   // the commander's escort shields him
  cas = Math.min(cas, t.men); t.men -= cas; t.lastHitR = B.round;
  if (t.side === 'P') B.lostP += cas; else B.lostE += cas;
  t.mor -= cas / t.max * CF.morHit + (kind === 'art' ? 3 : 0);
  ev({ k: 'hit', id: t.id, cas, men: t.men });
  if (t.men < 1) {
    if (t.d.cls === 'art' && kind === 'melee' && src && src.side !== t.side && src.d.cls !== 'art') { captureGun(t, src); return cas; }
    kill(t);
  } else checkRout(t);
  return cas;
}
function dmgArm(t, v) {
  if (!alive(t) || !t.arm || v <= 0) return; v = Math.min(v, t.arm); t.arm -= v; t.lastHitR = B.round; t.mor -= v / t.armMax * 30;
  ev({ k: 'hit', id: t.id, arm: v, men: t.men });
  if (t.arm <= 0) { if (t.side === 'P') B.lostP += t.max; else B.lostE += t.max; t.men = 0; kill(t); ev({ k: 'boom', i: t.i }); }
  else checkRout(t);
}
function kill(u) {
  u.gone = 'dead'; u.men = 0; unplace(u); ev({ k: 'die', id: u.id, i: u.i });
  msg(uname(u) + ' — ' + T('unitDestroyed'), u.side === 'P' ? 'bad' : 'good');
  if (u.isCmd) cmdLost(u.side);
}
function cmdLost(side) {
  msg(side === 'P' ? T('cmdDead') : '★ ' + T('cmdDead').split('!')[0] + '!', side === 'P' ? 'bad' : 'good');
  for (const o of B.units) if (alive(o) && o.side === side) { o.mor -= CF.cmdLoss; checkRout(o); }
}
function captureGun(t, src) {
  t.side = src.side; t.men = 6; t.max = 14; t.mor = 50; t.morMax = 66; t.rout = false; t.ai = src.side === 'E' ? 'defend' : null; t.face = src.face;
  t.captured = true; B.captured++; ev({ k: 'capture', id: t.id });
  if (src.side === 'P') { B.lostE += 8; msg(T('gunsCaptured'), 'good'); }
}
function checkRout(u) {
  if (!alive(u) || u.rout || u.mor >= CF.routAt) return;
  u.rout = true; msg(uname(u) + ' ' + T('routing'), u.side === 'P' ? 'bad' : 'good'); ev({ k: 'rout', id: u.id });
  for (const o of B.units) if (o !== u && alive(o) && o.side === u.side && !o.rout && hDist(o.i, u.i) <= 1) { o.mor -= 3; }
}

// ---------- actions (each ends the unit's turn) ----------
function doMove(u, i, R) {
  R = R || reach(u); if (i === u.i) return 0; if (!(R.cost[i] <= u.mp)) return -1;
  const path = pathTo(R, i), from = u.i; place(u, i);
  const dc = hCube(i)[0] + hR(i) / 2 - (hCube(from)[0] + hR(from) / 2); if (Math.abs(dc) > .1) u.face = dc > 0 ? 1 : -1;
  u.lastPath = [from].concat(path); ev({ k: 'move', id: u.id, path: u.lastPath }); u.moved = path.length;
  if (path.length >= 2) { u.marchR = B.round; u.marchQ = B.qi; }
  return path.length;
}
function afterMove(u) {
  const o = B.obj;
  if (o.type === 'escape' && u.side === 'P' && !u.rout && onEdge(u.i, o.edge)) { u.gone = 'escaped'; B.escaped += u.men; unplace(u); ev({ k: 'leave', id: u.id }); msg(uname(u) + ' — ' + T('escaped'), 'good'); return true; }
  return false;
}
function actMove(u, i) { const n = doMove(u, i); if (n < 0) return false; afterMove(u); endTurn(); return true; }
function actWait(u) { if (u.waited) return false; u.waited = true; B.queue.splice(B.qi, 1); B.queue.push(u.id); B.qi--; nextUnit(); return true; }
function actDefend(u) { u.def = true; u.mor = Math.min(u.morMax, u.mor + 3); ev({ k: 'defend', id: u.id }); endTurn(); return true; }
function actFort(u) {   // tabor: chain the wagons into a moving fortress on this hex
  if (!hasTr(u, 'tabor') || B.forts.get(u.i) === u.side) return actDefend(u);
  B.forts.set(u.i, u.side); u.def = true; ev({ k: 'fort', i: u.i, id: u.id }); msg(uname(u) + ' — ' + T('taborBuilt'), u.side === 'P' ? 'good' : 'bad');
  endTurn(); return true;
}
function faceTo(u, t) { const dc = hCube(t.i)[0] + hR(t.i) / 2 - (hCube(u.i)[0] + hR(u.i) / 2); if (Math.abs(dc) > .1) u.face = dc > 0 ? 1 : -1; }
function actShoot(u, t) {
  if (!canShoot(u, t)) return false;
  faceTo(u, t); const cls = u.d.cls; u.firedR = B.round;
  ev({ k: 'shot', id: u.id, to: t.i, tid: t.id, kind: cls === 'art' ? 'shell' : (cls === 'mg' || cls === 'tank' || cls === 'train') ? 'burst' : u.k === 'tatar' ? 'arrow' : 'ball' });
  const rf = 1 - CF.spread + Math.random() * 2 * CF.spread;
  if (Math.random() > hitP(u, t)) { ev({ k: 'miss', id: t.id }); endTurn(); return true; }   // missed
  if (t.arm) dmgArm(t, shotCas(u, t, rf));
  else {
    applyCas(t, shotCas(u, t, rf), u, cls === 'art' ? 'art' : 'fire');
    if (cls === 'art') for (const j of hNb(t.i)) { const o = uAt(j); if (o && o.side === t.side && alive(o)) { if (o.arm) dmgArm(o, u.d.fire * 3 * rf * sideMul(u)); else applyCas(o, shotCas(u, o, rf) * CF.splash, u, 'art'); } }
    if ((cls === 'tank' || cls === 'train') && alive(t)) { t.mor -= 2; checkRout(t); }
  }
  endTurn(); return true;
}
// melee: move to hex `from` (adjacent to t), strike, retaliation
function actAttack(u, t, from) {
  if (!alive(t) || t.side === u.side || !canHurtMelee(u, t)) return false;
  let moved = 0;
  const home = u.i;
  if (from != null && from !== u.i) { const R = reach(u); if (!(R.cost[from] <= u.mp)) return false; moved = doMove(u, from, R); }
  if (hDist(u.i, t.i) !== 1) { endTurn(); return true; }
  faceTo(u, t); t.face = -u.face;
  const ch = fortOf(t) ? 1 : chargeF(u, moved);
  ev({ k: 'melee', id: u.id, tid: t.id, charge: ch > 1 });
  if (ch > 1) { const cv = TER[hTer(t.i)].cv; t.mor -= 8 * (u.d.cls === 'cav' ? 1.3 : 1) * (cv >= .45 ? .4 : 1) * (t.d.cls === 'cav' ? .5 : 1); }
  hitMelee(u, t, moved, false);
  if (alive(t) && !t.rout && t.retal > 0 && t.side !== u.side && canHurtMelee(t, u) && alive(u)) { t.retal--; ev({ k: 'melee', id: t.id, tid: u.id, retal: true }); hitMelee(t, u, 0, true); }
  if (alive(t) && t.rout && t.men < 15 && !t.arm) { if (t.side === 'P') B.lostP += t.men; else B.lostE += t.men; t.men = 0; kill(t); }
  if (hasTr(u, 'lava') && !u.stay && alive(u) && !u.rout && moved && u.i !== home && !B.occ[home]) { const from2 = u.i; place(u, home); ev({ k: 'move', id: u.id, path: u.lastPath && u.lastPath[0] === home && u.lastPath[u.lastPath.length - 1] === from2 ? u.lastPath.slice().reverse() : [from2, home], ret: true }); }   // lava: strike and wheel away
  endTurn(); return true;
}
function hitMelee(u, t, moved, retal) {
  const rf = 1 - CF.spread + Math.random() * 2 * CF.spread, v = meleeCas(u, t, moved, rf, retal);
  if (t.arm) dmgArm(t, v); else applyCas(t, v, u, 'melee');
}
// routed units run for their own edge
function flee(u) {
  const side = u.side === 'P' ? (B.obj.type === 'escape' ? B.obj.edge : B.home) : { w: 'e', e: 'w', n: 's', s: 'n' }[B.home];
  if (onEdge(u.i, side)) { leaveField(u, side); endTurn(); return; }
  const R = reach(u); let best = u.i, bd = edgeDist(u.i, side) * 10;
  for (let i = 0; i < R.cost.length; i++) if (R.cost[i] <= u.mp) { const s = edgeDist(i, side) * 10 + R.cost[i] * .1; if (s < bd) { bd = s; best = i; } }
  if (best !== u.i) doMove(u, best, R);
  if (onEdge(u.i, side)) leaveField(u, side);
  else if (u.men < 15 && !u.arm && adjFoes(u).length) { if (u.side === 'P') B.lostP += u.men; else B.lostE += u.men; u.men = 0; kill(u); }
  endTurn();
}
function leaveField(u, side) {
  unplace(u); ev({ k: 'leave', id: u.id });
  if (u.side === 'P' && B.obj.type === 'escape' && side === B.obj.edge) { u.gone = 'escaped'; B.escaped += u.men * .7; }
  else { u.gone = 'fled'; if (u.isCmd) cmdLost(u.side); }
}

// ---------- AI ----------
function aiTurn(u) {
  if (u.rout) return flee(u);
  const foes = foesOf(u);
  if (u.side === 'E' && (u.ai === 'hold' || u.ai === 'defend')) {
    if ((u.wakeH != null && foes.some(o => hDist(o.i, u.i) <= u.wakeH)) || (u.wakeR != null && B.round >= u.wakeR)) u.ai = 'attack';
  }
  const mode = u.side === 'E' ? u.ai : 'attack';
  const adj = adjFoes(u).filter(t => canHurtMelee(u, t));
  // objective-minded player autopilot
  if (u.side === 'P') {
    const o = B.obj;
    if (o.type === 'escape' && !adj.length) { const near = new Set(); for (const t of foes) for (const j of hNb(t.i)) near.add(j); return aiGoTo(u, i => onEdge(i, o.edge), i => edgeDist(i, o.edge) + (near.has(i) ? 3 : 0), near) || aiStand(u); }
    if ((o.type === 'capture' || o.type === 'hold') && B.zone && !inZone(u) && !adj.length && !(isRanged(u) && bestShot(u, foes))) return aiGoTo(u, i => hDist(i, B.zone.i) <= B.zone.r, i => hDist(i, B.zone.i)) || aiStand(u);
  }
  const shot0 = bestShot(u, foes), shot = shot0 && (hitP(u, shot0) >= .35 || mode !== 'attack' || u.mp === 0 || u.d.cls === 'art') ? shot0 : null;   // long shots only when there is nothing better to do
  if (u.d.cls === 'cmd') {
    if (adj.length) return actAttack(u, bestMelee(u, adj, null).t, u.i);
    if (shot) return actShoot(u, shot);
    return aiStand(u);
  }
  if (isRanged(u) && shot && (!isShock(u) || mode !== 'attack')) return actShoot(u, shot);
  if (adj.length && (!isRanged(u) || !pointBlank(u))) { const m = bestMelee(u, adj, null); return actAttack(u, m.t, u.i); }
  if (mode === 'hold') return shot ? actShoot(u, shot) : aiStand(u);
  const R = reach(u);
  if (canMeleeAny(u)) {
    const range = mode === 'defend' ? u.mp + 1 : 99;
    const m = bestMelee(u, foes.filter(t => hDist(t.i, u.i) <= range && canHurtMelee(u, t)), R);
    if (m && m.from != null) return actAttack(u, m.t, m.from);
  }
  if (mode === 'defend') {
    if (shot) return actShoot(u, shot);
    if (u.post >= 0 && hDist(u.i, u.post) > 1 && !B.occ[u.post]) return aiGoTo(u, i => i === u.post, i => hDist(i, u.post)) || aiStand(u);
    return aiStand(u);
  }
  // attack: close in
  if (!foes.length) { const g = aiGoal(); return aiGoTo(u, i => hDist(i, g) <= 1, i => hDist(i, g)) || aiStand(u); }
  if (isRanged(u) && !isShock(u)) {
    const hr = u.hr;
    const seeFrom = (i, t) => { const s0 = u.i; u.i = i; const ok = canSee(u, t); u.i = s0; return ok; };
    return aiGoTo(u, i => foes.some(t => hDist(i, t.i) <= hr && (!t.arm || u.d.at || u.d.cls === 'art') && seeFrom(i, t)), i => Math.min(...foes.map(t => hDist(i, t.i))) - hr) || (shot0 ? actShoot(u, shot0) : aiStand(u));
  }
  return aiGoTo(u, i => foes.some(t => hDist(i, t.i) === 1 && canHurtMelee(u, t)), i => Math.min(...foes.filter(t => canHurtMelee(u, t)).map(t => hDist(i, t.i)).concat([99]))) || aiStand(u);
}
function aiStand(u) { return hasTr(u, 'tabor') && B.forts.get(u.i) !== u.side && foesOf(u).some(t => hDist(t.i, u.i) <= 6) ? actFort(u) : actDefend(u); }
function canMeleeAny(u) { return u.d.mel > 0 && !['art', 'mg', 'tank', 'train'].includes(u.d.cls) && (isShock(u) || !isRanged(u)); }   // riflemen do not charge across the field: they move to a firing position (melee only when the foe is already adjacent)
function bestShot(u, foes) {
  if (!isRanged(u)) return null; let best = null, bs = 0;
  for (const t of foes) { if (!canShoot(u, t)) continue; let s = (t.arm ? shotCas(u, t, 1) / t.armMax * 60 : shotCas(u, t, 1) / Math.max(10, t.men) * 60) * hitP(u, t); if (t.rout) s *= .4; if (t.isCmd) s *= 1.3; if (u.side === 'E' && B.opt.diff >= 3) s *= t.isCmd ? 1.5 : ['art', 'mg'].includes(t.d.cls) ? 1.5 : 1; if (u.d.cls === 'art') s += hNb(t.i).filter(j => { const o = uAt(j); return o && o.side === t.side; }).length * .8; if (s > bs) { bs = s; best = t; } }
  return best;
}
function bestMelee(u, cands, R) {
  let best = null;
  for (const t of cands) {
    let from = null, moved = 0;
    if (hDist(u.i, t.i) === 1) { from = u.i; }
    if (R) { let bm = -1; for (const j of hNb(t.i)) { if (!(R.cost[j] <= u.mp) || B.occ[j]) continue; const m = pathTo(R, j).length; const sc = isShock(u) ? m : -m; if (from === null || sc > bm) { bm = sc; from = j; moved = m; } } }
    if (from === null) continue;
    const give = meleeCas(u, t, moved, 1, false), take = t.retal > 0 && !t.rout ? meleeCas(t, Object.assign({}, u, { men: Math.max(1, u.men) }), 0, 1, true) : 0;
    let s = give / Math.max(8, t.men) * 100 - take / Math.max(8, u.men) * 50 + (t.d.cls === 'art' ? 25 : 0) + (t.rout ? 10 : 0) - hDist(u.i, t.i) * .5 + (u.side === 'E' && B.opt.diff >= 3 && (t.isCmd || ['art', 'mg'].includes(t.d.cls)) ? 20 : 0);   // Hell: the enemy hunts the commander and the guns
    if (!best || s > best.s) best = { t, from, s };
  }
  return best;
}
// move toward hexes satisfying goal(i); score(i) guides when the goal is out of reach this turn
function aiGoTo(u, goal, score, avoid) {
  if (u.mp <= 0) return false;
  const far = reach(u, 999, avoid); let tgt = -1, tc = Infinity;
  for (let i = 0; i < far.cost.length; i++) if (far.cost[i] < Infinity && goal(i)) { const c = far.cost[i]; if (c < tc) { tc = c; tgt = i; } }
  let dest = -1;
  if (tgt >= 0) { if (tgt === u.i) return false; let i = tgt; while (i >= 0 && far.cost[i] > u.mp) i = far.prev[i]; dest = i; }
  else { let bs = score(u.i); const R = reach(u); for (let i = 0; i < R.cost.length; i++) if (R.cost[i] <= u.mp) { const s = score(i) + R.cost[i] * .01; if (s < bs) { bs = s; dest = i; } } }
  if (dest < 0 || dest === u.i) return false;
  doMove(u, dest); afterMove(u); endTurn(); return true;
}
function aiGoal() {
  if (B.zone) return B.zone.i;
  const P = B.units.filter(o => alive(o) && o.side === 'P'); if (!P.length) return hIdx(B.map.C >> 1, B.map.R >> 1);
  return P[0].i;
}

// ---------- objectives ----------
function inZone(u) { return B.zone && hDist(u.i, B.zone.i) <= B.zone.r; }
function pending(side) { return B.reinf.some(r => !r.done && r.side === side); }
const roundsFor = s => Math.max(1, Math.ceil(s / ROUND_S));
function checkEnd(roundEnd) {
  if (B.over) return;
  const P = B.units.filter(u => alive(u) && u.side === 'P'), E = B.units.filter(u => alive(u) && u.side === 'E');
  const Pa = P.filter(u => !u.rout), Ea = E.filter(u => !u.rout), o = B.obj;
  const lose = () => end(false), win = () => end(true);
  if (o.type === 'escape') { if (B.escaped >= (o.min || .5) * B.startMen) return win(); }
  if (roundEnd) B.noAct = Pa.length ? 0 : (B.noAct || 0) + 1;
  if (!Pa.length && !pending('P') && (!P.length || B.noAct >= 2)) return lose();
  if (o.limit && roundEnd && B.round >= roundsFor(o.limit) && o.type !== 'hold') return lose();
  const allE = !Ea.length && !pending('E');
  if (o.type === 'rout') { if (allE) return win(); }
  else if (o.type === 'guns') { const g = E.filter(u => u.d.cls === 'art'); const pendArt = B.reinf.some(r => !r.done && r.side === 'E' && r.u.some(s => U[s[0]].cls === 'art')); if ((!g.length && !pendArt) || allE) return win(); }
  else if (o.type === 'capture') { if (B.hold >= Math.max(2, Math.round((o.hold || 30) / 15)) || allE) return win(); }
  else if (o.type === 'hold') { if (B.lostT >= 3) return lose(); if (allE) return win(); if (roundEnd && B.round >= roundsFor(o.time)) return B.held ? win() : lose(); }
  else if (o.type === 'escape') { if (allE) return win(); }   // nobody left to stop the column: the way out is open
}
function end(win) {
  let autoLoss = false; if (win && !CF.autoWin && !B.headless && (B.autoTurns || 0) * 2 > (B.pTurns || 0)) { win = false; autoLoss = true; }   // the autopilot fought most of the battle: no victory without a human commander
  B.over = { win, round: B.round, autoLoss };
  const surv = B.units.filter(u => u.side === 'P' && (alive(u) || u.gone === 'fled' || u.gone === 'escaped')).reduce((s, u) => s + u.men, 0);
  B.over.lossP = Math.max(0, Math.round(B.startMen - surv)); B.over.startMen = B.startMen; B.over.lossE = Math.round(B.lostE);
  const lr = B.over.lossP / Math.max(1, B.startMen);
  B.over.stars = win ? (lr < CF.star3 ? 3 : lr < CF.star2 ? 2 : 1) : 0;
  B.over.reserve = B.units.filter(u => u.res && u.side === 'P' && (alive(u) || u.gone === 'fled' || u.gone === 'escaped')).map(u => ({ rid: u.rid, men: Math.max(1, Math.round(u.men)) }));
}
// expected damage range for the UI
function preview(u, t, from) {
  if (canShoot(u, t) && from == null) { const a = shotCas(u, t, 1 - CF.spread), b = shotCas(u, t, 1 + CF.spread); return { kind: 'shot', a, b, arm: !!t.arm, hit: hitP(u, t) }; }
  const R = from != null && from !== u.i ? reach(u) : null, moved = R ? pathTo(R, from).length : 0;
  const save = u.i; if (from != null) u.i = from;
  const a = meleeCas(u, t, moved, 1 - CF.spread, false), b = meleeCas(u, t, moved, 1 + CF.spread, false); u.i = save;
  return { kind: 'melee', a, b, arm: !!t.arm, charge: chargeF(u, moved) > 1 };
}
function objRoundsLeft() {
  const o = B.obj;
  if (o.type === 'hold') return roundsFor(o.time) - B.round + 1;
  if (o.limit) return roundsFor(o.limit) - B.round + 1;
  return null;
}

if (typeof module !== 'undefined') module.exports = { startBattle, get B() { return B; } };
