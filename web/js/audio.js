// ================= Audio: recorded battle sounds + music (files in music/) =================
let AC = null, SFXB = null, sfxBus = null, musBus = null, sfxSend = null;
function acGet() {
  if (AC || typeof window === 'undefined') return AC;
  const X = window.AudioContext || window.webkitAudioContext; if (!X) return null;
  AC = new X();
  const lim = AC.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 8; lim.attack.value = .002; lim.release.value = .2; lim.connect(AC.destination);
  const room = (sec, dec) => { const n = AC.sampleRate * sec | 0, b = AC.createBuffer(2, n, AC.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, dec); } const c = AC.createConvolver(); c.buffer = b; return c; };
  const bus = (sec, dec, cut) => { const g = AC.createGain(), s = AC.createGain(), f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; g.connect(lim); g.connect(s); s.connect(f); const r = room(sec, dec); f.connect(r); r.connect(lim); return [g, s]; };
  [sfxBus, sfxSend] = bus(2.4, 3.2, 1800); musBus = AC.createGain(); musBus.connect(lim);
  audioLevels(); return AC;
}
function audioLevels() { if (!AC) return; sfxBus.gain.value = CF.sfxVol; sfxSend.gain.value = CF.sfxRev; }

// ---------- battle sounds ----------
function sfxLoad() {
  if (SFXB || !acGet() || typeof SFX_DATA === 'undefined') return; SFXB = {};
  for (const [k, list] of Object.entries(SFX_DATA)) { SFXB[k] = []; for (const s of list) { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); AC.decodeAudioData(a.buffer, x => SFXB[k].push(x), () => { }); } }
}
const SFX_VOL = { cannon: 'vCannon', howitzer: 'vCannon', boom: 'vBoom', musket: 'vMusket', musketV: 'vMusket', rifle: 'vRifle', rifleV: 'vRifle', mg: 'vMg', mg42: 'vMg', smg: 'vMg', arrow: 'vArrow', sword: 'vSword', shout: 'vShout', horse: 'vHorse' };
let sfxLive = 0;
// kind, {n: how many, spread: seconds, pan: -1..1, g: gain}
function sfx(kind, o) {
  if (!CF.sfxOn || !acGet()) return; sfxLoad(); const set = SFXB && SFXB[kind]; if (!set || !set.length || AC.state !== 'running') return;
  o = o || {}; const n = o.n || 1, vol = CF[SFX_VOL[kind]] * (o.g || 1) / Math.pow(n, .4); if (vol <= 0) return;
  let pan = null; if (AC.createStereoPanner) { pan = AC.createStereoPanner(); pan.pan.value = Math.max(-1, Math.min(1, (o.pan || 0) * CF.sfxPan)); pan.connect(sfxBus); }
  for (let i = 0; i < n && sfxLive < 40; i++) {
    const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = set[Math.random() * set.length | 0]; s.playbackRate.value = 1 + (Math.random() * 2 - 1) * CF.sfxPitch;
    g.gain.value = vol * (.75 + Math.random() * .35); s.connect(g); g.connect(pan || sfxBus); sfxLive++; s.onended = () => { sfxLive--; };
    s.start(AC.currentTime + (i ? Math.random() * (o.spread || 0) : 0));
  }
}
// hooves for as long as the unit rides: loops the steady part of the sample; returns a function that fades it out.
// sec = expected length: the sound also ends by itself if the animation is cut short (pause, leaving the battle)
function sfxRide(sec, o) {
  if (!CF.sfxOn || !acGet()) return null; sfxLoad(); const set = SFXB && SFXB.horse; if (!set || !set.length || AC.state !== 'running' || CF.vHorse <= 0) return null;
  const s = AC.createBufferSource(), g = AC.createGain(), t = AC.currentTime; let out = g; s.buffer = set[Math.random() * set.length | 0]; s.loop = true; s.loopStart = .35; s.loopEnd = 1.1;
  if (AC.createStereoPanner) { out = AC.createStereoPanner(); out.pan.value = Math.max(-1, Math.min(1, (o.pan || 0) * CF.sfxPan)); g.connect(out); }
  out.connect(sfxBus); s.connect(g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(CF.vHorse * (o.g || 1), t + .05); s.start(t, .35);
  let done = false; const stop = at => { g.gain.setTargetAtTime(0, at, .035); s.stop(at + .2); };
  stop(t + sec + .1); return () => { if (done) return; done = true; const n = AC.currentTime; g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); stop(n); };
}
const sfxPanOf = x => typeof BV !== 'undefined' && BV.SW ? x / BV.SW * 2 - 1 : 0;
function sfxShot(u, kind, x) {
  const era = B.spec.era || 1800, pan = sfxPanOf(x), cls = u.d.cls;
  if (kind === 'shell') return sfx(era < 1900 ? 'cannon' : 'howitzer', { pan });
  if (kind === 'arrow') return sfx('arrow', { pan, n: Math.max(1, Math.min(7, Math.round(u.men / 9))), spread: .35 });
  if (cls === 'tank') return sfx('howitzer', { pan, g: .8 });
  if (kind === 'burst') return sfx(u.k === 'de_mg' ? 'mg42' : 'mg', { pan });
  if (u.k === 'ak_szt' || u.k === 'de_ss') return sfx('smg', { pan });
  // a company fires one merged volley; scattered single shots would sound like a machine gun
  sfx((era < 1860 ? 'musket' : 'rifle') + (u.men >= 20 ? 'V' : ''), { pan });
}
function sfxMelee(u, x) {
  const pan = sfxPanOf(x), n = Math.max(1, Math.min(u.d.cls === 'cav' ? 3 : 5, Math.round(u.men / 12)));
  sfx('sword', { pan, n, spread: .35 });
}

// ---------- music: recordings in web/music/<id>.mp3 ----------
const TRACKS = [
  ['none', cN('— cisza —', '— silence —', '— тиша —')], ['same', cN('— bez zmian —', '— keep playing —', '— без змін —')], ['random', cN('— losowo —', '— random —', '— випадково —')], ['order', cN('— wszystkie po kolei —', '— all in order —', '— усі по черзі —')],
  ['sokoly', cN('Hej, sokoły (akordeon)', 'Hej sokoły (accordion)', 'Гей, соколи (акордеон)')],
  ['cavalry', cN('Suppé: „Lekka kawaleria” (orkiestra)', 'Suppé: Light Cavalry (band)', 'Зуппе: «Легка кавалерія» (оркестр)')], ['etude', cN('Chopin: Etiuda Rewolucyjna (fortepian)', 'Chopin: Revolutionary Étude (piano)', 'Шопен: Революційний етюд (фортепіано)')],
  ['mazurek', cN('Mazurek Dąbrowskiego (orkiestra)', 'Dąbrowski’s Mazurka (band)', 'Мазурка Домбровського (оркестр)')],
  ['shchedryk', cN('Szczedryk (orkiestra)', 'Shchedryk (band)', 'Щедрик (оркестр)')],
  ['brygada', cN('My, Pierwsza Brygada (S. Ratold, archiwalne)', 'We Are the First Brigade (S. Ratold, archival)', 'Ми, Перша бригада (С. Ратольд, архівний)')],
];

// ---------- player ----------
const MUS = { list: false, pos: 0, id: null, want: null, gain: null, el: null, scene: 'musMenu', level: 1 };
const SCENE_VOL = { musMenu: 'volMenu', musMap: 'volMap', musBrief: 'volMap', musBattle: 'volBattle', musWin: 'volBattle', musLose: 'volBattle' };
function musLevel() { return CF.musOn && !(document.hidden && !CF.musHidden) ? CF.musVol * CF[SCENE_VOL[MUS.scene]] : 0; }
function musOff(quick) {
  const { gain, el } = MUS; MUS.id = MUS.gain = MUS.el = null; if (!gain) return;
  const f = quick ? .05 : CF.musFade; gain.gain.cancelScheduledValues(AC.currentTime); gain.gain.setTargetAtTime(0, AC.currentTime, f / 4 + .01);
  setTimeout(() => { if (el) { el.onerror = null; el.pause(); el.removeAttribute('src'); } gain.disconnect(); }, f * 1000 + 100);
}
function musPlay(id) {
  if (id === MUS.id) return; musOff(); if (!id || id === 'none' || !AC) return;
  MUS.id = id; const g = MUS.gain = AC.createGain(); g.gain.value = 0; g.connect(musBus);
  const el = MUS.el = new Audio(), src = 'music/' + encodeURIComponent(/\.\w{2,4}$/.test(id) ? id : id + '.mp3'); el.onerror = () => { console.warn('music not found:', src); if (MUS.el === el) { musOff(true); if (MUS.list) { if (++MUS.miss < musPool().length) musNext(); } else if (id !== 'sokoly') musPlay('sokoly'); } };
  el.loop = CF.musLoop && !MUS.list; el.onended = () => { if (MUS.list && MUS.el === el) musNext(); }; el.src = src;
  MUS.routed = location.protocol !== 'file:'; if (MUS.routed) AC.createMediaElementSource(el).connect(g);   // file:// media cannot go through the mixer: its own volume is used (see musVolume)
  const p = el.play(); if (p) p.catch(() => { });
  musVolume();
}
// "all in order": one list for every scene, so going from the map to a battle does not cut the song
const musPool = () => TRACKS.map(t => t[0]).slice(4);
function musNext() { MUS.pos = (MUS.pos + 1) % musPool().length; musOff(true); musPlay(musPool()[MUS.pos]); }
function musVolume() {
  audioLevels(); if (!MUS.gain) return; const v = musLevel();
  MUS.gain.gain.cancelScheduledValues(AC.currentTime); MUS.gain.gain.setTargetAtTime(v, AC.currentTime, CF.musFade / 4 + .01);
  if (MUS.el) { MUS.el.loop = CF.musLoop && !MUS.list; MUS.el.volume = MUS.routed ? 1 : Math.min(1, v); if (!v) MUS.el.pause(); else if (MUS.el.paused && !MUS.el.ended) { const p = MUS.el.play(); if (p) p.catch(() => { }); } }
}
function musScene(scene, again) {
  if (scene) MUS.scene = scene; if (!AC) return;   // starts after the first click or key: browsers forbid sound before it
  let id = CF[MUS.scene];
  if (!CF.musOn) { musOff(); return; }
  if (id === 'same') { if (MUS.id) { musVolume(); return; } id = CF.musMap === 'same' ? 'none' : CF.musMap; }
  MUS.list = id === 'order'; if (MUS.list) { if (MUS.id && MUS.id === musPool()[MUS.pos]) { musVolume(); return; } MUS.miss = 0; id = musPool()[MUS.pos]; }
  if (id === 'random') { const pool = TRACKS.map(t => t[0]).slice(4); if (MUS.rnd === MUS.scene && MUS.id) { musVolume(); return; } MUS.rnd = MUS.scene; id = pool[Math.random() * pool.length | 0]; } else MUS.rnd = null;
  if (again && id === MUS.id) musOff(true);
  musPlay(id); musVolume();
}
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const wake = () => { const first = !AC; if (!acGet()) return; if (AC.state !== 'running') AC.resume(); sfxLoad(); if (first) musScene(); };
  for (const e of ['pointerdown', 'keydown', 'touchend']) window.addEventListener(e, wake, true);
  document.addEventListener('visibilitychange', () => { if (AC) musVolume(); });
}
