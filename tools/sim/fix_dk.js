// Safety pass after tune_dk: lower a battle's Hard/Hell scale until the sim player wins at least MIN of RUNS games.
// node tools/sim/fix_dk.js web [battleId|campaignId|all]  → JSON {battleId: [kHard, kHell]} for the battles it changed
const fs = require('fs'), vm = require('vm');
const W = process.argv[2] || 'web', only = process.argv[3] || 'all', RUNS = 32, MIN = +(process.env.MIN || 2);
const ctx = { console, Math, performance: { now: () => Date.now() }, module: undefined }; vm.createContext(ctx);
const camps = fs.readdirSync(W + '/js').filter(f => /^c\d/.test(f)).map(f => f.replace('.js', ''));
for (const f of ['i18n', 'config', 'units', 'battle', 'hexb', 'c1794', ...camps.filter(c => c !== 'c1794')]) vm.runInContext(fs.readFileSync(W + '/js/' + f + '.js', 'utf8').replace(/^const |^let /gm, 'var '), ctx, { filename: f });
function wins(b, diff, k) {
  let w = 0;
  for (let r = 0; r < RUNS && w < MIN; r++) {
    const dk = [k, k], spec = Object.assign({}, b, { era: +b.date.slice(0, 4), dk });
    ctx.startBattle(spec, { diff, train: 0, supply: 0, reserve: [], headless: true }); const B = ctx.B; B.auto = true;
    let n = 0; while (!B.over && B.round <= 60 && n++ < 20000) ctx.aiTurn(B.cur);
    if (B.over && B.over.win) w++;
  }
  return w;
}
const out = {};
for (const cp of ctx.CAMPAIGNS) for (const b of cp.battles) {
  if (only !== 'all' && b.id !== only && cp.id !== only) continue;
  const dk = (b.dk || [0, 0]).slice(); let ch = false;
  for (const diff of [2, 3]) { let k = dk[diff - 2]; while (k > 0 && wins(b, diff, k) < MIN) { k = k > .3 ? +(k * .75).toFixed(2) : 0; ch = true; } dk[diff - 2] = k; }
  if (ch) { out[b.id] = dk; console.error(b.id, (b.dk || []).join(' '), '->', dk.join(' ')); }
}
console.log(JSON.stringify(out));
