// Tune Hell (diff 3) per battle against several player policies (rush AI; stand and shoot for N rounds, then go).
// Picks extra enemy units / a round limit and the multiplier scale k so that the BEST policy wins only a few percent, but never zero.
// node tools/sim/tune_hell.js web <battleId>  → JSON line
const fs = require('fs'), vm = require('vm'); const W = process.argv[2], id = process.argv[3], D = +(process.argv[4] || 3);   // 2 = Hard, 3 = Hell
const ctx = { console, Math, performance }; vm.createContext(ctx);
const cs = fs.readdirSync(W + '/js').filter(f => /^c\d/.test(f)).map(f => f.slice(0, -3));
for (const f of ['i18n', 'config', 'units', 'battle', 'hexb', 'c1794', ...cs.filter(c => c !== 'c1794')]) vm.runInContext(fs.readFileSync(W + '/js/' + f + '.js', 'utf8').replace(/^const |^let /gm, 'var '), ctx);
const b = ctx.CAMPAIGNS.flatMap(c => c.battles).find(b => b.id === id), NS = [0, 5, 10, 99];
function game(h, k, N) {
  ctx.startBattle(Object.assign({}, b, { era: +b.date.slice(0, 4), dk: [k, k], hard: [h, h] }), { diff: D, train: 0, supply: 0, reserve: [], headless: true });
  const B = ctx.B; B.auto = true; let q = 0;
  while (!B.over && B.round <= 60 && q++ < 9000) {
    const u = B.cur;
    if (u.side === 'P' && !u.rout && B.round <= N) {
      const a = ctx.adjFoes(u).filter(t => ctx.canHurtMelee(u, t)), t = ctx.bestShot(u, ctx.foesOf(u));
      if (t) ctx.actShoot(u, t); else if (a.length) ctx.actAttack(u, a[0], u.i); else ctx.aiStand(u);
    } else ctx.aiTurn(u);
  }
  return B.over && B.over.win ? 1 : 0;
}
const rates = (h, k, runs) => NS.map(N => { let w = 0; for (let i = 0; i < runs; i++) w += game(h, k, N); return w / runs; });
const best = (h, k, runs) => Math.max(...rates(h, k, runs));
const o = b.obj || { type: 'rout' }, home = b.home || 'w', esc = o.type === 'escape';
const keys = b.E.map(e => e[0]), kind = ['cav', 'inf', 'skirm', 'melee'].map(c => keys.find(k => ctx.U[k].cls === c)).find(Boolean);
const foot = keys.find(k => ctx.U[k].cls === 'inf') || kind;
const far = { w: 'e', e: 'w', n: 's', s: 'n' }, at = (s, v) => s === 'e' ? [39, v] : s === 'w' ? [0, v] : s === 'n' ? [Math.round(v * 1.5), 0] : [Math.round(v * 1.5), 25];
const R = (k, t, v) => ({ t, side: 'E', u: [[k, ...at(esc ? home : far[home], v), { ai: 'attack' }]] });
const lim = !o.limit && ['rout', 'guns', 'capture'].includes(o.type) ? { limit: 480 } : {};
const cfg = [Object.assign({ R: [R(kind, 60, 4), R(foot, 120, 22)] }, lim), Object.assign({ R: [R(kind, 60, 4)] }, lim), Object.assign({ R: [R(foot, 140, 4)] }, lim), lim, {}];
if (D === 2) cfg.splice(0, 2);   // Hard: at most one extra unit
const T = D === 2 ? .3 : .07, MAX = D === 2 ? .45 : .12, MIN = D === 2 ? .15 : .03; let pick = null;
for (const h of cfg) { if (best(h, 0, 30) >= T) { pick = h; break; } }
let k = 0; if (!pick) pick = {};
else { let lo = 0, hi = 4; if (best(pick, 4, 30) >= T) lo = 4; else for (let i = 0; i < 5; i++) { const m = (lo + hi) / 2; if (best(pick, m, 30) >= T) lo = m; else hi = m; } k = +lo.toFixed(2); }
let r = rates(pick, k, 100);
for (let i = 0; i < 8 && Math.max(...r) > MAX; i++) { k = +Math.min(8, k * 1.2 + .1).toFixed(2); r = rates(pick, k, 100); }   // still too easy
 while (Math.max(...r) < MIN && k > 0) { k = k < .15 ? 0 : +(k * .8).toFixed(2); r = rates(pick, k, 100); }
console.log(JSON.stringify({ id, D, k, hard: pick, r: r.map(x => Math.round(x * 100)) }));
