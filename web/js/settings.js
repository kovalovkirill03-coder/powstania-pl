// ================= Settings screen for the player. The full set of values is in powstania.config.js =================
// ---------- looks from the config ----------
const UI_FONTS = { georgia: "Georgia,'Times New Roman',serif", palatino: "'Palatino Linotype',Palatino,'Book Antiqua',serif", sans: "system-ui,'Segoe UI',Roboto,sans-serif", mono: "'Courier New',monospace" };
function cfgApply() {
  let css = `.pane,.top,#bhud,#bbot,#campList,#cmapSide,#menu .box{zoom:${CF.uiZoom}}body{font-family:${UI_FONTS[CF.uiFont]}}:root{--gold:${CF.uiGold};--gold2:${CF.uiHead}}#menuMap{opacity:${CF.uiMenuMap}}`;
  const ch = k => CF[k] !== CFG_ROWS.get(k)[2], sh = (c, f) => pxSh(c, f);
  if (ch('uiText')) css += `html,body{color:${CF.uiText}}`;
  if (ch('uiPane')) css += `.pane{background:radial-gradient(ellipse at 30% 0%,${sh(CF.uiPane, .15)} 0%,${CF.uiPane} 70%)}.top{background:linear-gradient(${sh(CF.uiPane, .2)},${CF.uiPane})}#cmapSide,#campList{background:${sh(CF.uiPane, -.2)}}.card{background:linear-gradient(${sh(CF.uiPane, .15)},${CF.uiPane})}#menu .box{background:${CF.uiPane}ea}`;
  if (ch('uiBtn')) css += `button:not(.on){background:linear-gradient(${sh(CF.uiBtn, .2)} 0%,${CF.uiBtn} 48%,${sh(CF.uiBtn, -.25)} 52%,${sh(CF.uiBtn, .08)} 100%)}`;
  if (!CF.uiQueue) css += '#bq{display:none!important}';
  if (ch('gBright') || ch('gContr') || ch('gSat') || ch('gSepia')) css += `#bcv,#cmapCv{filter:brightness(${CF.gBright}) contrast(${CF.gContr}) saturate(${CF.gSat}) sepia(${CF.gSepia})}`;
  let e = $('cfgCss'); if (!e) { e = document.createElement('style'); e.id = 'cfgCss'; document.head.appendChild(e); } if (e.textContent !== css) e.textContent = css;
  QICON.clear(); BV.qKey = ''; audioLevels();
}

// ---------- screen ----------
const musVolT = cN('Głośność muzyki', 'Music volume', 'Гучність музики'), musT = cN('Muzyka', 'Music', 'Музика'), sfxVolT = cN('Głośność dźwięków', 'Sound volume', 'Гучність звуків');
function cfgChanged(k) { audioLevels(); if (k === 'musOn') musScene(); else if (AC) musVolume(); }
const trackName = id => { const t = TRACKS.find(t => t[0] === id); return t ? L(t[1]) : id; };
function drawSettings() {
  labels();
  const song = k => { const r = CFG_ROWS.get(k), t = L(musT) + ': ' + L({ pl: r[4], en: r[5], uk: r[6] }).toLowerCase(), ids = TRACKS.map(t => t[0]); if (!ids.includes(CF[k])) ids.push(CF[k]); return `<div class="row"><div class="grow">${t}</div><select data-s="${k}" aria-label="${t}">${ids.map(i => `<option value="${esc(i)}" ${i === CF[k] ? 'selected' : ''}>${esc(trackName(i))}</option>`).join('')}</select></div>`; };
  const sw = (k, t) => `<div class="row"><div class="grow">${t}</div><button class="small ${CF[k] ? 'on' : ''}" data-b="${k}" aria-pressed="${CF[k]}">${T(CF[k] ? 'on' : 'off')}</button></div>`;
  const vol = (k, t) => `<div class="row"><div class="grow">${t}</div><input type="range" data-n="${k}" min="0" max="1" step=".05" value="${CF[k]}" aria-label="${t}"></div>`;
  $('setBody').innerHTML = `<div class="row"><div class="grow">${T('language')}</div>${['pl', 'en', 'uk'].map(l => `<button class="small ${l === LANG ? 'on' : ''}" data-l="${l}">${I18N.langName[l]}</button>`).join('')}</div>
  <div class="row"><div class="grow">${T('difficulty')}</div>${[0, 1, 2, 3].map(d => `<button class="small ${S.diff === d ? 'on' : ''}" data-d="${d}">${T('diff' + d)}</button>`).join('')}</div>
  ${sw('musOn', L(musT))}${vol('musVol', L(musVolT))}${['musMenu', 'musMap', 'musBattle'].map(song).join('')}${sw('sfxOn', T('sound'))}${vol('sfxVol', L(sfxVolT))}
  <div class="row"><div class="grow"></div><button class="small" id="sReset">${T('resetProgress')}</button></div>`;
  const on = (sel, ev, f) => $('setBody').querySelectorAll(sel).forEach(e => e[ev] = () => f(e));
  on('[data-l]', 'onclick', e => setLang(e.dataset.l));
  on('[data-d]', 'onclick', e => { S.diff = +e.dataset.d; save(); drawSettings(); });
  on('[data-b]', 'onclick', e => { cfgSet(e.dataset.b, !CF[e.dataset.b]); cfgChanged(e.dataset.b); drawSettings(); });
  on('[data-s]', 'onchange', e => { cfgSet(e.dataset.s, e.value); MUS.rnd = null; if (['same', 'random', 'order'].includes(e.value)) musScene(); else { MUS.list = false; musPlay(e.value); if (AC) musVolume(); } });   // heard at once; leaving the screen returns to the music of the scene
  on('[data-n]', 'oninput', e => { cfgSet(e.dataset.n, e.value); cfgChanged(e.dataset.n); });
  on('[data-n="sfxVol"]', 'onchange', () => sfx('rifle'));
  $('sReset').onclick = () => modal(`<p>${T('resetConfirm')}</p>`, [[T('no'), null], [T('yes'), () => { S = { lang: LANG, diff: S.diff, bspd: S.bspd, c: {}, seen: {} }; save(); drawSettings(); }]]);
}

// ---------- hotkeys ----------
window.addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== 'range', c = e.code;
  if (c === CF.kMenu) { if (typing) e.target.blur(); else back(); e.preventDefault(); return; }
  if (typing || !c) return;
  if (c === CF.kMute) { cfgSet('musOn', !CF.musOn); cfgChanged('musOn'); if (stack[stack.length - 1] === 'settings') drawSettings(); return; }
  if (stack[stack.length - 1] !== 'battle' || $('mod').classList.contains('on')) return;
  const b = { [CF.kWait]: 'bwait', [CF.kDef]: 'bdef', [CF.kMel]: 'bmel', [CF.kAuto]: 'bauto', [CF.kSpeed]: 'bspeed' }[c]; if (b && !$(b).disabled && $(b).style.display !== 'none') { $(b).click(); e.preventDefault(); }
});
cfgApply();
