// ---------- boot ----------
cfgTexts(); labels(); show('menu');
if (!window.USER_CONFIG) modal('<h2>powstania.config.js</h2><p>The file has a mistake (a missing comma, quote or bracket), so the default settings are used.</p>', [['OK', null]]);
// dev: #battle=<id>[,auto] opens a battle directly (used for screenshots/tests)
(() => { const m = location.hash.match(/battle=([\w]+)(,auto)?/); if (!m) return;
  for (const cp of CAMPAIGNS) { const i = cp.battles.findIndex(b => b.id === m[1]); if (i >= 0) { CUR = cp; show('cmap'); CB = i; launch(); if (m[2]) B.auto = true; return; } }
  const c = location.hash.match(/cmap=([\w]+)/); })();
(() => { const c = location.hash.match(/cmap=([\w]+)/); if (!c) return; const cp = CAMPAIGNS.find(x => x.id === c[1]); if (cp) { S.seen['c_' + cp.id] = 1; openCampaign(cp); } })();
