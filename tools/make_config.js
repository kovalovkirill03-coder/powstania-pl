// Writes web/powstania.config.js: every setting, unit and historical text with its current value.
// Values already changed in the file are kept, so it is safe to run again after adding settings to js/config.js or units to js/units.js.
// node tools/make_config.js [--reset]
const fs = require('fs'), vm = require('vm'), path = require('path');
const W = path.join(__dirname, '..', 'web'), F = path.join(W, 'powstania.config.js'), ctx = { console, window: {} }; vm.createContext(ctx);
if (fs.existsSync(F) && !process.argv.includes('--reset')) vm.runInContext(fs.readFileSync(F, 'utf8'), ctx);
const camps = [...fs.readFileSync(`${W}/index.html`, 'utf8').matchAll(/src="js\/(c\d\w+)\.js/g)].map(m => m[1]);
for (const f of ['i18n', 'config', 'units', ...camps, 'ency']) vm.runInContext(fs.readFileSync(`${W}/js/${f}.js`, 'utf8').replace(/^const |^let /gm, 'var '), ctx);
const tr = fs.readFileSync(`${W}/js/audio.js`, 'utf8').match(/const TRACKS = (\[[\s\S]*?\n\]);/); vm.runInContext('var CFG_TRACKS = ' + tr[1], ctx);
const { CFG_SCHEMA, CFG_FILE, CF, U, UNIT_FIELDS } = ctx, q = v => typeof v === 'string' ? `'${v.replace(/'/g, "\\'")}'` : String(v);
let o = `// ============================================================================
//  GAME CONFIG: music, sounds, graphics, balance, units, historical texts (at the end of the file).
//  Change the value after the colon, save the file and reload the game (F5).
//  true = yes, false = no. Keep the commas.
//  [from … to] is the allowed range, then the default value.
//  The player can change music, sound and volume in the game: their choice then applies on their device.
//
//  Build the APK:     sh tools/build_android.sh
//  Restore defaults:  node tools/make_config.js --reset
//
//  MUSIC
${ctx.CFG_TRACKS.map(([id, n]) => `//    ${q(id).padEnd(14)}${n.en}\n`).join('')}//    'my song.mp3' your own file in web/music
// ============================================================================
window.USER_CONFIG = {
`;
for (const g of CFG_SCHEMA) {
  o += `\n  // ---------- ${g.t.en} ----------\n`;
  for (const [k, t, d, r, , en] of g.r) { const line = `  ${k}: ${q(CF[k])},`, lim = t === 'n' ? `  [${r[0]} … ${r[1]}], ${d}` : t === 's' ? `  (${r.map(x => `'${x[0]}'`).join(' ')})` : t === 'k' ? `  (key code, '' = none)` : ''; o += line.padEnd(26) + `// ${en}${lim}\n`; }
}
o += `\n  // ---------- Units ----------
${[['men', 'men'], ['fire', 'fire'], ['mel', 'melee'], ['rng', 'range'], ['spd', 'speed'], ['mor', 'morale'], ['at', 'anti-tank'], ['arm', 'armour'], ['cost', 'recruiting cost']].map(([k, n]) => `  //   ${k.padEnd(5)} ${n}\n`).join('')}  units: {
`;
for (const k in U) { const f = Object.assign({}, U[k], CFG_FILE.units[k]), n = U[k].n; o += `    ${(k + ':').padEnd(14)}{ ${Object.keys(UNIT_FIELDS).filter(x => f[x] !== undefined).map(x => `${x}: ${f[x]}`).join(', ')} },  // ${n.en}\n`; }
ctx.cfgTexts();
const bt = v => '`' + v.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`';
const txt = (key, v, p) => ['pl', 'en', 'uk'].every(l => (v[l] || '').length < 70) ? `${p}${key}{ ${['pl', 'en', 'uk'].map(l => `${l}: ${bt(v[l] || '')}`).join(', ')} },\n`
  : `${p}${key}{\n${['pl', 'en', 'uk'].map(l => `${p}  ${l}: ${bt(v[l] || '')},\n`).join('')}${p}},\n`;
o += `  },

  // ---------- Historical texts ----------
  //   Each text has three versions: pl, en, uk. The game shows the one of the chosen language.
  //   Text stands between two backticks \`...\`; quotes and apostrophes inside are fine, backticks are not. <p>...</p> is a paragraph.
  //   title, intro (shown at the start), about (encyclopedia), outro (shown at the end)
  //   battles: name, enemy (commander), brief (before the battle), hist (what really happened),
  //            messages (during the battle), people (commanders on the field)
  texts: {
`;
for (const cp of ctx.CAMPAIGNS) {
  const s = ctx.cfgTextSlots(cp); o += `\n    // ===== ${cp.years} · ${cp.title.en} =====\n    '${cp.id}': {\n`;
  for (const k in s.main) o += txt(k + ': ', s.main[k], '      ');
  o += '      battles: {\n';
  for (const b of cp.battles) {
    const t = s.battles[b.id]; o += `        // ${b.date}\n        '${b.id}': {\n`;
    for (const k of ['name', 'enemy', 'brief', 'hist']) if (t[k]) o += txt(k + ': ', t[k], '          ');
    for (const k of ['messages', 'people']) if (t[k].length) o += `          ${k}: [\n${t[k].map(v => txt('', v, '            ')).join('')}          ],\n`;
    o += '        },\n';
  }
  o += '      },\n    },\n';
}
o += `\n    // ===== Other encyclopedia entries =====\n    encyclopedia: {\n`;
for (const e of ctx.ENCY) o += `      '${e.id}': {\n${txt('title: ', e.title, '        ')}${txt('text: ', e.text, '        ')}      },\n`;
fs.writeFileSync(F, o + '    },\n  },\n};\n'); console.log('wrote', F);
