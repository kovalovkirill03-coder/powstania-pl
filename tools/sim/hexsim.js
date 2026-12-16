// Headless auto-battle of every campaign battle on the hex engine: node tools/sim/hexsim.js web [battleId] [runs]
const fs = require('fs'), vm = require('vm');
const W = process.argv[2] || 'web', only = process.argv[3], runs = +(process.argv[4] || 6);
const ctx = { console, Math, performance: { now: () => Date.now() }, module: undefined }; vm.createContext(ctx);
const camps = fs.readdirSync(W + '/js').filter(f => /^c\d/.test(f)).map(f => f.replace('.js', ''));
const order = ['c1794', ...camps.filter(c => c !== 'c1794')];
for (const f of ['i18n', 'config', 'units', 'battle', 'hexb', ...order]) vm.runInContext(fs.readFileSync(W + '/js/' + f + '.js', 'utf8').replace(/^const |^let /gm, 'var '), ctx, { filename: f });
let tot = 0, won = 0;
for (const cp of ctx.CAMPAIGNS) for (const b of cp.battles) {
  if (only && only !== 'all' && b.id !== only && cp.id !== only) continue;
  const res = []; let w = 0;
  for (let run = 0; run < runs; run++) {
    const spec = Object.assign({}, b, { era: +b.date.slice(0, 4) });
    ctx.startBattle(spec, { diff: +(process.env.DIFF ?? 1), train: 0, supply: 0, reserve: [], headless: true }); const B = ctx.B; B.auto = true; if (process.env.PLAYERAUTO) B.headless = false;   // PLAYERAUTO=1: simulate the in-game Auto button (with its penalty)
    let n = 0;
    while (!B.over && B.round <= 60 && n++ < 20000) ctx.aiTurn(B.cur);
    if (B.over && B.over.win) w++;
    res.push((B.over ? (B.over.win ? 'W' : 'L') : 'T') + B.round + ' ' + (B.over ? B.over.lossP + '/' + B.over.startMen : '') + ' E' + Math.round(B.lostE));
  }
  tot += runs; won += w;
  console.log((cp.id + ' ' + b.id).padEnd(26), (b.legend ? '☠' : ' '), (w + '/' + runs).padEnd(5), res.join(' | '));
}
console.log('total win rate', (won / tot * 100).toFixed(0) + '%');
