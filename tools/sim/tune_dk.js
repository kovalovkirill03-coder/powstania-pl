// Tune Hard/Hell per battle: find the largest scale k of the difficulty multipliers at which the sim player
// still wins at least the target share (Hard ~20%, Hell ~8%), i.e. as hard as possible while a winning line exists.
// node tools/sim/tune_dk.js web [battleId|campaignId|all] [runs]  → prints JSON {battleId: [kHard, kHell]}
const fs = require('fs'), vm = require('vm');
const W = process.argv[2] || 'web', only = process.argv[3] || 'all', runs = +(process.argv[4] || 24);
const ctx = { console, Math, performance: { now: () => Date.now() }, module: undefined }; vm.createContext(ctx);
const camps = fs.readdirSync(W + '/js').filter(f => /^c\d/.test(f)).map(f => f.replace('.js', ''));
const order = ['c1794', ...camps.filter(c => c !== 'c1794')];
for (const f of ['i18n', 'config', 'units', 'battle', 'hexb', ...order]) vm.runInContext(fs.readFileSync(W + '/js/' + f + '.js', 'utf8').replace(/^const |^let /gm, 'var '), ctx, { filename: f });
const TARGET = { 2: .2, 3: .08 };
function rate(b, diff, k) {
  let w = 0;
  for (let r = 0; r < runs; r++) {
    const spec = Object.assign({}, b, { era: +b.date.slice(0, 4), dk: [k, k] });
    ctx.startBattle(spec, { diff, train: 0, supply: 0, reserve: [], headless: true }); const B = ctx.B; B.auto = true;
    let n = 0; while (!B.over && B.round <= 60 && n++ < 20000) ctx.aiTurn(B.cur);
    if (B.over && B.over.win) w++;
  }
  return w / runs;
}
const out = {};
for (const cp of ctx.CAMPAIGNS) for (const b of cp.battles) {
  if (only !== 'all' && b.id !== only && cp.id !== only) continue;
  const ks = [];
  for (const diff of [2, 3]) {
    const t = TARGET[diff];
    if (rate(b, diff, 0) < t) { ks.push(0); continue; }        // even Normal strength is at the edge for the sim player
    let lo = 0, hi = 4;
    if (rate(b, diff, hi) >= t) { ks.push(hi); continue; }
    for (let i = 0; i < 6; i++) { const m = (lo + hi) / 2; if (rate(b, diff, m) >= t) lo = m; else hi = m; }
    ks.push(+lo.toFixed(2));
  }
  out[b.id] = ks; console.error(b.id, ks.join(' '));
}
console.log(JSON.stringify(out));
