const fs = require('fs'), vm = require('vm'); const W=process.argv[4]||'web', id=process.argv[2];
const ctx = { console, Math, performance: { now: () => Date.now() }, module: undefined }; vm.createContext(ctx);
const camps = fs.readdirSync(W + '/js').filter(f => /^c\d/.test(f)).map(f => f.replace('.js', ''));
for (const f of ['i18n', 'config', 'units', 'battle', 'hexb', 'c1794', ...camps.filter(c=>c!=='c1794')]) vm.runInContext(fs.readFileSync(W + '/js/' + f + '.js', 'utf8').replace(/^const |^let /gm, 'var '), ctx, { filename: f });
const b = ctx.CAMPAIGNS.flatMap(c=>c.battles).find(b=>b.id===id);
ctx.startBattle(Object.assign({}, b, { era: +b.date.slice(0, 4) }), { diff: 1, reserve: [] }); const B = ctx.B; B.auto = true;
console.log('map', B.map.C, B.map.R); for (let r=0;r<B.map.R;r++){ let s=(r&1?' ':''); for(let c=0;c<B.map.C;c++){const i=r*B.map.C+c; const u=B.byId.get(B.occ[i]); s+=(u?(u.side==='P'?'P':'E'):B.map.g[i])+' ';} console.log(s);}
let lastM=0, n=0;
while (!B.over && B.round <= 60 && n++<5000) { const u=B.cur, r0=B.round; const before=new Map(B.units.map(x=>[x.id,x.men])); ctx.aiTurn(u); if(process.argv[3]) for(const x of B.units){const d=before.get(x.id)-x.men; if(d>0.5) console.log("  R"+B.round, u.side,u.k,"->",x.side,x.k,d.toFixed(1),"left",x.men.toFixed(0));} for(const m of B.msgs) if(m.id>lastM){console.log('R'+m.r, m.text); lastM=m.id;} }
console.log(B.over, 'esc', B.escaped, B.startMen);
for (const u of B.units) if (ctx.alive(u)) console.log(u.side, u.k, Math.round(u.men), 'mor', Math.round(u.mor), u.rout?'ROUT':'', 'hex', u.i%B.map.C, (u.i/B.map.C|0), u.ai||'');
