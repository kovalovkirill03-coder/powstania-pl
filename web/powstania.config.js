// ============================================================================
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
//    'none'        — silence —
//    'same'        — keep playing —
//    'random'      — random —
//    'order'       — all in order —
//    'sokoly'      Hej sokoły (accordion)
//    'cavalry'     Suppé: Light Cavalry (band)
//    'etude'       Chopin: Revolutionary Étude (piano)
//    'mazurek'     Dąbrowski’s Mazurka (band)
//    'shchedryk'   Shchedryk (band)
//    'brygada'     We Are the First Brigade (S. Ratold, archival)
//    'my song.mp3' your own file in web/music
// ============================================================================
window.USER_CONFIG = {

  // ---------- Music ----------
  musOn: true,            // Music on
  musVol: 0.5,            // Music volume  [0 … 1], 0.5
  musMenu: 'order',       // Main menu
  musMap: 'order',        // Campaign map and camp
  musBrief: 'same',       // Briefing
  musBattle: 'order',     // Battle
  musWin: 'same',         // After a victory
  musLose: 'same',        // After a defeat
  volMenu: 1,             // Volume: menu  [0 … 2], 1
  volMap: 0.7,            // Volume: map, camp, briefing  [0 … 2], 0.7
  volBattle: 0.7,         // Volume: battle  [0 … 2], 0.7
  musFade: 1,             // Cross-fade (s)  [0 … 5], 1
  musLoop: true,          // Repeat the track
  musHidden: false,       // Keep playing in the background

  // ---------- Battle sounds ----------
  sfxOn: true,            // Sounds on
  sfxVol: 0.8,            // Overall volume  [0 … 1.5], 0.8
  vCannon: 1,             // Cannon  [0 … 2], 1
  vBoom: 0.8,             // Explosions  [0 … 2], 0.8
  vMusket: 0.8,           // Muskets (before 1860)  [0 … 2], 0.8
  vRifle: 0.8,            // Rifles  [0 … 2], 0.8
  vMg: 0.8,               // Machine guns  [0 … 2], 0.8
  vArrow: 0.7,            // Bows  [0 … 2], 0.7
  vSword: 0.6,            // Sabres and scythes  [0 … 2], 0.6
  vShout: 0.6,            // Shouts in a charge  [0 … 2], 0.6
  vHorse: 0.7,            // Hooves  [0 … 2], 0.7
  sfxPitch: 0.08,         // Pitch variation  [0 … 0.4], 0.08
  sfxPan: 0.7,            // Stereo by map position  [0 … 1], 0.7
  sfxRev: 0.2,            // Battlefield echo  [0 … 1], 0.2

  // ---------- Graphics ----------
  gPaint: true,           // Painted art (off = pixel art)
  gK: 3,                  // Battlefield detail  [1 … 4], 3
  gUnit: 1,               // Unit size  [0.6 … 1.6], 1
  gBright: 1,             // Brightness  [0.5 … 1.6], 1
  gContr: 1,              // Contrast  [0.5 … 1.6], 1
  gSat: 1,                // Saturation  [0 … 2], 1
  gSepia: 0,              // Sepia (old photo)  [0 … 1], 0
  gGrid: 0,               // Hex grid  [0 … 1], 0
  gReach: 1,              // Movement highlight  [0 … 2], 1
  gHeroes: true,          // Commanders in the corners
  gPlate: true,           // Strength plates
  gCorpse: true,          // The fallen stay on the field
  gSmoke: true,           // Smoke and sparks
  gDust: true,            // Dust
  gNum: true,             // Loss numbers
  gBanner: true,          // New round banner
  gMapArrows: true,       // March arrows on the campaign map
  gMapTowns: true,        // Towns on the campaign map
  gHero: 1,               // Leader size on the map  [0.5 … 2], 1
  cP: '#5a4aa8',          // Your colour
  cE: '#b03a2a',          // Enemy colour

  // ---------- Pace ----------
  spd0: 'last',           // Speed at the start of a battle  ('last' '1' '2' '4' '8')
  spdMax: '4',            // Top speed  ('2' '4' '8' '16')
  msMove: 110,            // One hex step (ms)  [20 … 500], 110
  msMelee: 300,           // Melee blow (ms)  [50 … 1200], 300
  msDie: 450,             // Fall of the dead (ms)  [50 … 1500], 450
  gGait: 1,               // Leg movement  [0 … 2], 1
  gBob: 1,                // Body sway on the march  [0 … 2], 1
  gKick: 1,               // Recoil and impact strength  [0 … 2], 1
  msFly: 1,               // Projectile flight time ×  [0.2 … 4], 1
  msRound: 450,           // Pause between rounds (ms)  [0 … 2000], 450
  msAi: 220,              // Enemy thinking pause (ms)  [0 … 2000], 220
  msEnd: 700,             // Pause before the result (ms)  [0 … 5000], 700

  // ---------- Interface ----------
  uiZoom: 1,              // Interface scale  [0.7 … 1.6], 1
  uiFont: 'georgia',      // Font  ('georgia' 'palatino' 'sans' 'mono')
  uiGold: '#d8b050',      // Frame colour
  uiHead: '#f6dc8a',      // Heading colour
  uiText: '#f0e2bc',      // Text colour
  uiPane: '#24150a',      // Window background
  uiBtn: '#3e2410',       // Button colour
  uiMenuMap: 0.95,        // Menu map opacity  [0 … 1], 0.95
  uiQueue: true,          // Turn queue
  uiMsgs: 4,              // Messages shown  [0 … 7], 4

  // ---------- Controls ----------
  mConfirm: false,        // Confirm orders with a second click
  mWheel: true,           // Wheel zooms
  mInvert: false,         // Invert the wheel
  mDrag: 8,               // Drag threshold (px)  [2 … 40], 8
  kWait: 'KeyW',          // Wait  (key code, '' = none)
  kDef: 'KeyD',           // Defend  (key code, '' = none)
  kMel: 'KeyE',           // Close combat  (key code, '' = none)
  kAuto: 'KeyA',          // Auto  (key code, '' = none)
  kSpeed: 'KeyS',         // Speed  (key code, '' = none)
  kMenu: 'Escape',        // Menu / back  (key code, '' = none)
  kMute: 'KeyM',          // Music on/off  (key code, '' = none)

  // ---------- Difficulty ----------
  d0p: 1.15,              // Easy: you  [0.2 … 4], 1.15
  d0e: 0.75,              // Easy: enemy  [0.2 … 4], 0.75
  d1p: 1,                 // Normal: you  [0.2 … 4], 1
  d1e: 1,                 // Normal: enemy  [0.2 … 4], 1
  d2p: 0.9,               // Hard: you  [0.2 … 4], 0.9
  d2e: 1.25,              // Hard: enemy  [0.2 … 4], 1.25
  d3p: 0.82,              // Hell: you  [0.2 … 4], 0.82
  d3e: 1.5,               // Hell: enemy  [0.2 … 4], 1.5
  legDmg: 1.3,            // ☠ Enemy strength in legendary battles ×  [1 … 3], 1.3
  legMor: 12,             // ☠ Extra enemy morale  [0 … 50], 12
  hardExtra: true,        // Extra enemy units on Hard and Hell
  dkOn: true,             // Per-battle balancing of multipliers
  aiAll: false,           // The enemy attacks at once
  autoWin: false,         // Autopilot may win battles
  limOn: true,            // Round limits
  limK: 1,                // Round limit ×  [0.5 … 4], 1
  holdK: 1,               // Time to hold a position ×  [0.2 … 3], 1

  // ---------- Armies ----------
  menP: 1,                // Strength: you ×  [0.2 … 5], 1
  menE: 1,                // Strength: enemy ×  [0.2 … 5], 1
  dmgP: 1,                // Damage: you ×  [0.2 … 5], 1
  dmgE: 1,                // Damage: enemy ×  [0.2 … 5], 1
  morP: 0,                // Morale: you +  [-50 … 50], 0
  morE: 0,                // Morale: enemy +  [-50 … 50], 0
  mpP: 0,                 // Moves: you +  [-3 … 10], 0
  mpE: 0,                 // Moves: enemy +  [-3 … 10], 0
  kFire: 1,               // Small arms power ×  [0.1 … 5], 1
  kArt: 1,                // Artillery power ×  [0.1 … 5], 1
  kMg: 1,                 // Machine gun and tank power ×  [0.1 … 5], 1
  kMelee: 1,              // Melee power ×  [0.1 … 5], 1

  // ---------- Combat rules ----------
  hit0: 0.95,             // Hit chance, point blank  [0 … 1], 0.95
  hit25: 0.75,            // Hit chance at 25% of the field  [0 … 1], 0.75
  hit50: 0.4,             // Hit chance at 50% of the field  [0 … 1], 0.4
  hit100: 0.1,            // Hit chance across the field  [0 … 1], 0.1
  spread: 0.2,            // Randomness of losses ±  [0 … 0.9], 0.2
  hillAcc: 1.1,           // Fire from a hill ×  [1 … 2], 1.1
  splash: 0.35,           // Shell splash on next hexes  [0 … 1], 0.35
  chStep: 0.07,           // Charge bonus per hex  [0 … 0.5], 0.07
  chMax: 0.3,             // Charge bonus cap  [0 … 2], 0.3
  retal: 0.6,             // Retaliation strength  [0 … 2], 0.6
  retalN: 1,              // Retaliations per round  [0 … 6], 1
  defShot: 0.8,           // Defend: losses from fire ×  [0.1 … 1], 0.8
  defMel: 0.7,            // Defend: melee losses ×  [0.1 … 1], 0.7
  routAt: 18,             // Rout below morale  [0 … 60], 18
  rallyAt: 35,            // Rally from morale  [1 … 100], 35
  morHit: 85,             // Morale lost to casualties  [0 … 300], 85
  morReg: 4,              // Morale regained per round  [0 … 30], 4
  cmdReg: 3,              // Bonus near the commander  [0 … 30], 3
  cmdR: 3,                // Commander radius (hexes)  [0 … 12], 3
  cmdLoss: 10,            // Morale lost with the commander  [0 … 60], 10
  cmdShield: 0.25,        // Commander casualties ×  [0.05 … 1], 0.25
  losOn: true,            // Forest blocks sight
  star3: 0.25,            // ★★★ with losses below  [0 … 1], 0.25
  star2: 0.5,             // ★★ with losses below  [0 … 1], 0.5

  // ---------- Terrain ----------
  tc_F: 2,                // Forest: move cost  [1 … 6], 2
  tv_F: 0.45,             // Forest: cover  [0 … 0.95], 0.45
  tc_h: 2,                // Houses: move cost  [1 … 6], 2
  tv_h: 0.55,             // Houses: cover  [0 … 0.95], 0.55
  tc_u: 2,                // Ruins: move cost  [1 … 6], 2
  tv_u: 0.5,              // Ruins: cover  [0 … 0.95], 0.5
  tc_o: 2,                // Earthworks: move cost  [1 … 6], 2
  tv_o: 0.7,              // Earthworks: cover  [0 … 0.95], 0.7
  tc_H: 1,                // Hill: move cost  [1 … 6], 1
  tv_H: 0.15,             // Hill: cover  [0 … 0.95], 0.15
  tc_s: 3,                // Swamp and ford: move cost  [1 … 6], 3
  tv_s: 0,                // Swamp and ford: cover  [0 … 0.95], 0
  tc_f: 1,                // Crops: move cost  [1 … 6], 1
  tv_f: 0.1,              // Crops: cover  [0 … 0.95], 0.1
  tc_t: 1,                // Street: move cost  [1 … 6], 1
  tv_t: 0.05,             // Street: cover  [0 … 0.95], 0.05
  tc_r: 1,                // Road: move cost  [1 … 6], 1
  tv_r: 0,                // Road: cover  [0 … 0.95], 0
  tc_g: 1,                // Meadow: move cost  [1 … 6], 1
  tv_g: 0,                // Meadow: cover  [0 … 0.95], 0

  // ---------- Campaign ----------
  unlockAll: false,       // All battles unlocked
  gold0K: 1,              // Starting treasury ×  [0 … 20], 1
  rewWin: 150,            // Victory reward  [0 … 5000], 150
  rewStar: 60,            // Reward per star  [0 … 2000], 60
  rewLeg: 2,              // ☠ Reward ×  [1 … 10], 2
  resMax: 6,              // Reserve slots  [0 … 20], 6
  costK: 1,               // Recruit price ×  [0 … 5], 1
  upK: 1,                 // Upgrade price ×  [0 … 5], 1
  trainPct: 8,            // Drill: bonus per level (%)  [0 … 100], 8
  supMor: 8,              // Supplies: morale per level  [0 … 50], 8

  // ---------- Units ----------
  //   men   men
  //   fire  fire
  //   mel   melee
  //   rng   range
  //   spd   speed
  //   mor   morale
  //   at    anti-tank
  //   arm   armour
  //   cost  recruiting cost
  units: {
    kozak_pie:    { men: 80, fire: 0.036, mel: 0.6, rng: 5, spd: 0.75, mor: 72, cost: 90 },  // Cossack infantry
    kozak_jaz:    { men: 50, fire: 0, mel: 0.95, rng: 0, spd: 1.3, mor: 66, cost: 100 },  // Cossack cavalry
    czern:        { men: 110, fire: 0, mel: 0.5, rng: 0, spd: 0.6, mor: 42, cost: 40 },  // Peasant levy
    tatar:        { men: 60, fire: 0.014, mel: 0.55, rng: 3, spd: 1.5, mor: 52, cost: 80 },  // Tatar horse archers
    kozak_art:    { men: 12, fire: 3, mel: 0.2, rng: 9, spd: 0.3, mor: 60, cost: 130 },  // Cossack cannon
    hajdamak:     { men: 60, fire: 0.014, mel: 0.85, rng: 3, spd: 1.2, mor: 62, cost: 90 },  // Haidamaks
    koz_nadw:     { men: 70, fire: 0.03, mel: 0.7, rng: 5, spd: 0.75, mor: 66, cost: 90 },  // Court Cossacks
    husaria:      { men: 40, fire: 0, mel: 1.6, rng: 0, spd: 1.2, mor: 85 },  // Winged hussars
    pancerni:     { men: 50, fire: 0.01, mel: 1, rng: 2, spd: 1.25, mor: 72, cost: 120 },  // Pancerni cavalry
    piech_nm:     { men: 80, fire: 0.032, mel: 0.5, rng: 4, spd: 0.5, mor: 70, cost: 90 },  // Foreign-style infantry
    dragon:       { men: 60, fire: 0.026, mel: 0.6, rng: 4, spd: 0.85, mor: 64, cost: 80 },  // Dragoons
    koron_art:    { men: 12, fire: 3.2, mel: 0.2, rng: 10, spd: 0.3, mor: 62, cost: 150 },  // Crown artillery
    janczar:      { men: 80, fire: 0.034, mel: 0.7, rng: 4, spd: 0.55, mor: 76 },  // Janissaries
    sipah:        { men: 50, fire: 0, mel: 1, rng: 0, spd: 1.3, mor: 64 },  // Sipahis
    tur_art:      { men: 12, fire: 3, mel: 0.2, rng: 10, spd: 0.3, mor: 60 },  // Ottoman artillery
    strzelec_mos: { men: 80, fire: 0.03, mel: 0.5, rng: 4, spd: 0.55, mor: 64 },  // Muscovite streltsy
    mos_jaz:      { men: 60, fire: 0, mel: 0.95, rng: 0, spd: 1.15, mor: 62 },  // Muscovite cavalry
    mos_art:      { men: 12, fire: 3, mel: 0.2, rng: 10, spd: 0.3, mor: 60 },  // Muscovite artillery
    reg_koz:      { men: 80, fire: 0.03, mel: 0.6, rng: 5, spd: 0.7, mor: 55 },  // Registered Cossacks
    konfed:       { men: 50, fire: 0.01, mel: 0.8, rng: 2, spd: 1.2, mor: 55, cost: 90 },  // Bar Confederates
    konf_pie:     { men: 80, fire: 0.03, mel: 0.6, rng: 4, spd: 0.55, mor: 68, cost: 90 },  // Confederate infantry
    milicja:      { men: 60, fire: 0.026, mel: 0.5, rng: 4, spd: 0.55, mor: 50 },  // Magnate militia
    ros_pie:      { men: 90, fire: 0.031, mel: 0.62, rng: 4, spd: 0.55, mor: 74 },  // Russian infantry
    ros_pie19:    { men: 90, fire: 0.032, mel: 0.6, rng: 5, spd: 0.6, mor: 74 },  // Russian infantry
    ros_gwar:     { men: 90, fire: 0.036, mel: 0.75, rng: 5, spd: 0.6, mor: 86 },  // Russian Guard
    ros_strz:     { men: 50, fire: 0.03, mel: 0.4, rng: 6, spd: 0.7, mor: 70 },  // Russian riflemen
    ros_kozak:    { men: 50, fire: 0, mel: 0.85, rng: 0, spd: 1.4, mor: 60 },  // Don Cossacks
    ros_drag:     { men: 50, fire: 0, mel: 1.05, rng: 0, spd: 1.25, mor: 72 },  // Russian dragoons
    ros_art:      { men: 14, fire: 3.2, mel: 0.2, rng: 10, spd: 0.3, mor: 66 },  // Russian artillery
    prus_pie:     { men: 90, fire: 0.034, mel: 0.6, rng: 4, spd: 0.55, mor: 80 },  // Prussian infantry
    prus_pie19:   { men: 90, fire: 0.034, mel: 0.6, rng: 6, spd: 0.6, mor: 78 },  // Prussian infantry
    prus_hus:     { men: 50, fire: 0, mel: 1, rng: 0, spd: 1.35, mor: 72 },  // Prussian hussars
    prus_art:     { men: 14, fire: 3.4, mel: 0.2, rng: 11, spd: 0.3, mor: 70 },  // Prussian artillery
    aus_pie:      { men: 90, fire: 0.032, mel: 0.6, rng: 5, spd: 0.6, mor: 74 },  // Austrian infantry
    aus_art:      { men: 14, fire: 3.2, mel: 0.2, rng: 10, spd: 0.3, mor: 66 },  // Austrian artillery
    straz46:      { men: 50, fire: 0.03, mel: 0.5, rng: 5, spd: 0.6, mor: 62 },  // Border guards
    chlopi46:     { men: 100, fire: 0, mel: 0.55, rng: 0, spd: 0.65, mor: 50 },  // Armed peasants
    gorale:       { men: 80, fire: 0, mel: 0.95, rng: 0, spd: 0.75, mor: 72, cost: 60 },  // Highlanders
    kosy:         { men: 100, fire: 0, mel: 0.95, rng: 0, spd: 0.7, mor: 72, cost: 60 },  // Scythemen
    pol_pie:      { men: 90, fire: 0.031, mel: 0.62, rng: 4, spd: 0.55, mor: 72, cost: 100 },  // Polish infantry
    pol_pie19:    { men: 90, fire: 0.032, mel: 0.65, rng: 5, spd: 0.6, mor: 75, cost: 110 },  // Polish infantry
    strzelcy:     { men: 50, fire: 0.032, mel: 0.35, rng: 6, spd: 0.7, mor: 64, cost: 90 },  // Riflemen
    ulani:        { men: 50, fire: 0, mel: 1.15, rng: 0, spd: 1.3, mor: 76, cost: 120 },  // Uhlans
    krakusi:      { men: 50, fire: 0, mel: 1, rng: 0, spd: 1.4, mor: 70, cost: 100 },  // Krakusy cavalry
    pol_art:      { men: 14, fire: 3.1, mel: 0.2, rng: 10, spd: 0.3, mor: 66, cost: 150 },  // Polish artillery
    mieszczanie:  { men: 80, fire: 0.024, mel: 0.55, rng: 4, spd: 0.6, mor: 62, cost: 60 },  // Armed townsfolk
    zuawi:        { men: 60, fire: 0.03, mel: 1.05, rng: 4, spd: 0.65, mor: 90, cost: 120 },  // Zouaves of Death
    powst63:      { men: 80, fire: 0.022, mel: 0.55, rng: 3, spd: 0.65, mor: 62, cost: 70 },  // Insurgents with shotguns
    jazda63:      { men: 40, fire: 0, mel: 0.9, rng: 0, spd: 1.3, mor: 62, cost: 90 },  // Insurgent cavalry
    pow18:        { men: 70, fire: 0.032, mel: 0.5, rng: 7, spd: 0.6, mor: 74, cost: 100 },  // Greater Poland insurgents
    pow_sl:       { men: 70, fire: 0.031, mel: 0.5, rng: 7, spd: 0.6, mor: 72, cost: 100 },  // Silesian insurgents
    km:           { men: 10, fire: 0.22, mel: 0.1, rng: 8, spd: 0.45, mor: 70, cost: 140 },  // Machine gun
    art18:        { men: 14, fire: 4, mel: 0.2, rng: 14, spd: 0.35, mor: 66, cost: 180 },  // Field artillery
    pociag:       { men: 30, fire: 0.3, mel: 0, rng: 12, spd: 0.7, mor: 90, at: 25, arm: 320, cost: 350 },  // Armoured train
    niem18:       { men: 70, fire: 0.033, mel: 0.55, rng: 7, spd: 0.6, mor: 74 },  // German infantry
    niem_km18:    { men: 10, fire: 0.23, mel: 0.1, rng: 8, spd: 0.45, mor: 72 },  // German machine gun
    niem_art18:   { men: 14, fire: 4, mel: 0.2, rng: 14, spd: 0.35, mor: 70 },  // German artillery
    panc_auto:    { men: 6, fire: 0.2, mel: 0, rng: 7, spd: 0.95, mor: 80, at: 0, arm: 120 },  // Armoured car
    samolot:      { men: 4, fire: 2.5, mel: 0, rng: 16, spd: 0, mor: 90, cost: 250 },  // Aircraft (captured)
    sicz:         { men: 70, fire: 0.034, mel: 0.6, rng: 7, spd: 0.6, mor: 84, cost: 110 },  // Sich Riflemen
    pow_ua:       { men: 90, fire: 0.024, mel: 0.55, rng: 6, spd: 0.6, mor: 58, cost: 60 },  // Peasant insurgents
    koz_konni:    { men: 50, fire: 0, mel: 1.05, rng: 0, spd: 1.35, mor: 72, cost: 110 },  // Mounted Cossacks
    taczanka:     { men: 6, fire: 0.2, mel: 0.1, rng: 8, spd: 1.25, mor: 70, cost: 150 },  // Tachanka
    ua_art:       { men: 14, fire: 3.8, mel: 0.2, rng: 13, spd: 0.35, mor: 70, cost: 180 },  // Ukrainian artillery
    ua_km:        { men: 10, fire: 0.22, mel: 0.1, rng: 8, spd: 0.45, mor: 72, cost: 140 },  // Machine gun
    unr_pie:      { men: 70, fire: 0.033, mel: 0.55, rng: 7, spd: 0.6, mor: 80, cost: 105 },  // UPR Army infantry
    pol_pie20:    { men: 70, fire: 0.034, mel: 0.55, rng: 7, spd: 0.6, mor: 80, cost: 110 },  // Polish infantry (1920)
    hetm_ofic:    { men: 70, fire: 0.036, mel: 0.6, rng: 7, spd: 0.6, mor: 66 },  // Officer druzhyna
    serdiuk:      { men: 80, fire: 0.03, mel: 0.55, rng: 7, spd: 0.6, mor: 52 },  // Hetman’s Serdiuks
    hetm_km:      { men: 10, fire: 0.2, mel: 0.1, rng: 8, spd: 0.45, mor: 60 },  // Hetman machine gun
    hetm_art:     { men: 14, fire: 3.6, mel: 0.2, rng: 13, spd: 0.35, mor: 58 },  // Hetman artillery
    hetm_poc:     { men: 30, fire: 0.22, mel: 0, rng: 12, spd: 0.6, mor: 70, at: 25, arm: 150 },  // Hetman armoured train
    bialy:        { men: 80, fire: 0.034, mel: 0.6, rng: 7, spd: 0.6, mor: 72 },  // Volunteer Army (Whites)
    bialy_kaw:    { men: 50, fire: 0, mel: 1.05, rng: 0, spd: 1.35, mor: 70 },  // White cavalry
    czerw:        { men: 90, fire: 0.03, mel: 0.55, rng: 7, spd: 0.6, mor: 62 },  // Red Army
    czerw_kaw:    { men: 60, fire: 0, mel: 1.05, rng: 0, spd: 1.35, mor: 66 },  // Red cavalry
    czerw_km:     { men: 10, fire: 0.22, mel: 0.1, rng: 8, spd: 0.45, mor: 62 },  // Red machine gun
    czeka:        { men: 50, fire: 0.036, mel: 0.6, rng: 6, spd: 0.65, mor: 76 },  // Cheka detachment
    karp_sicz:    { men: 60, fire: 0.033, mel: 0.55, rng: 7, spd: 0.65, mor: 80, cost: 100 },  // Carpathian Sich
    karp_uczn:    { men: 90, fire: 0.024, mel: 0.55, rng: 6, spd: 0.6, mor: 58, cost: 60 },  // Pupils and students
    karp_km:      { men: 8, fire: 0.21, mel: 0.1, rng: 8, spd: 0.45, mor: 74, cost: 140 },  // Sich machine gun
    czes_pie:     { men: 70, fire: 0.034, mel: 0.5, rng: 7, spd: 0.6, mor: 62 },  // Czechoslovak infantry
    czes_km:      { men: 8, fire: 0.23, mel: 0.1, rng: 8, spd: 0.45, mor: 64 },  // Czechoslovak machine gun
    wegr_pie:     { men: 70, fire: 0.035, mel: 0.5, rng: 7, spd: 0.6, mor: 72 },  // Hungarian infantry
    wegr_km:      { men: 8, fire: 0.24, mel: 0.1, rng: 8, spd: 0.45, mor: 72 },  // Hungarian machine gun
    wegr_art:     { men: 12, fire: 3.8, mel: 0.1, rng: 14, spd: 0.35, mor: 70 },  // Hungarian artillery
    ak_strz:      { men: 30, fire: 0.045, mel: 0.45, rng: 7, spd: 0.65, mor: 82, cost: 90 },  // Home Army riflemen
    ak_szt:       { men: 25, fire: 0.09, mel: 0.65, rng: 3.5, spd: 0.8, mor: 86, cost: 120 },  // Home Army assault group (SMGs)
    ak_km:        { men: 5, fire: 0.2, mel: 0.1, rng: 8, spd: 0.5, mor: 80, cost: 130 },  // Light machine gun
    ak_at:        { men: 8, fire: 0.02, mel: 0.4, rng: 3, spd: 0.65, mor: 84, at: 45, cost: 140 },  // PIAT and grenades
    pantera:      { men: 5, fire: 0.26, mel: 0, rng: 9, spd: 0.55, mor: 90, at: 60, arm: 260 },  // Captured Panther "Magda"
    de_gren:      { men: 40, fire: 0.045, mel: 0.5, rng: 7, spd: 0.6, mor: 74 },  // German grenadiers
    de_ss:        { men: 40, fire: 0.048, mel: 0.55, rng: 7, spd: 0.6, mor: 84 },  // SS detachment
    de_pol:       { men: 40, fire: 0.04, mel: 0.45, rng: 7, spd: 0.6, mor: 66 },  // German police
    de_mg:        { men: 5, fire: 0.28, mel: 0.1, rng: 9, spd: 0.45, mor: 76 },  // MG 42
    de_tank:      { men: 5, fire: 0.22, mel: 0, rng: 9, spd: 0.5, mor: 84, at: 60, arm: 180 },  // German tank
    de_poc:       { men: 30, fire: 0.24, mel: 0, rng: 12, spd: 0.7, mor: 84, at: 40, arm: 200 },  // German armoured train
    de_mortar:    { men: 8, fire: 3, mel: 0.1, rng: 12, spd: 0.35, mor: 70 },  // Mortar
    upa:          { men: 40, fire: 0.045, mel: 0.5, rng: 7, spd: 0.65, mor: 80, cost: 90 },  // UPA company
    upa_km:       { men: 5, fire: 0.22, mel: 0.1, rng: 8, spd: 0.5, mor: 78, cost: 130 },  // UPA machine gun
    upa_at:       { men: 6, fire: 0.02, mel: 0.3, rng: 5, spd: 0.6, mor: 78, at: 40, cost: 120 },  // Anti-tank rifle
    nkvd:         { men: 60, fire: 0.042, mel: 0.5, rng: 7, spd: 0.6, mor: 74 },  // NKVD troops
    nkvd_km:      { men: 6, fire: 0.25, mel: 0.1, rng: 9, spd: 0.45, mor: 74 },  // NKVD machine gun
    sow_art:      { men: 12, fire: 3.8, mel: 0.1, rng: 14, spd: 0.35, mor: 70 },  // Soviet artillery
    sow_panc:     { men: 5, fire: 0.22, mel: 0, rng: 8, spd: 0.7, mor: 80, at: 40, arm: 160 },  // Armoured vehicle
    cmd:          { men: 12, fire: 0.03, mel: 0.9, rng: 3, spd: 1.2, mor: 92 },  // Commander
  },

  // ---------- Historical texts ----------
  //   Each text has three versions: pl, en, uk. The game shows the one of the chosen language.
  //   Text stands between two backticks `...`; quotes and apostrophes inside are fine, backticks are not. <p>...</p> is a paragraph.
  //   title, intro (shown at the start), about (encyclopedia), outro (shown at the end)
  //   battles: name, enemy (commander), brief (before the battle), hist (what really happened),
  //            messages (during the battle), people (commanders on the field)
  texts: {

    // ===== 1596–1638 · Cossack Uprisings =====
    '1596': {
      title: { pl: `Powstania kozackie`, en: `Cossack Uprisings`, uk: `Козацькі повстання` },
      intro: {
        pl: `Pół wieku przed Chmielnickim. Rzeczpospolita potrzebuje Kozaków na wojny, ale po każdej wojnie skreśla ich z rejestru. Kolejne powstania — Nalewajki, Tarasa Fedorowicza, Pawluka i Ostranina — wybuchają na Ukrainie i rozbijają się o wojska koronne. Prawie zawsze rozstrzyga to samo: czy kozacki tabor wytrzyma.`,
        en: `Half a century before Khmelnytsky. The Commonwealth needs the Cossacks for its wars, but after each war it strikes them off the register. Uprisings break out in Ukraine one after another — under Nalyvaiko, Taras Fedorovych, Pavliuk and Ostrianyn — and break against the Crown army. Almost always one thing decides: whether the Cossack wagon fort holds.`,
        uk: `Пів століття до Хмельницького. Речі Посполитій потрібні козаки для воєн, але після кожної війни вона викреслює їх із реєстру. Повстання спалахують в Україні одне за одним — Наливайка, Тараса Федоровича, Павлюка й Острянина — і розбиваються об коронне військо. Майже завжди вирішує одне: чи витримає козацький табір.`,
      },
      about: {
        pl: `<p>Jedno z pierwszych wielkich powstań kozackich prowadzili Seweryn Nalewajko i hetman Hryhorij Łoboda. W 1596 roku wojska hetmana Stanisława Żółkiewskiego otoczyły powstańców nad Sołonicą pod Łubniami; po kapitulacji Nalewajko został wydany i stracony w Warszawie. Powstanie przypadło na czas unii brzeskiej i zaostrzyło konflikt religijny na Rusi.</p><p>W 1630 roku Taras Fedorowicz stawił czoło hetmanowi Stanisławowi Koniecpolskiemu pod Perejasławiem i wymusił ugodę. Powstania Pawluka (1637) oraz Ostranina i Huni (1638) skończyły się klęską, a ordynacja sejmowa z 1638 roku odebrała Kozakom rejestrowym samorząd. Dziesięć lat „złotego pokoju” zakończyło powstanie Chmielnickiego.</p>`,
        en: `<p>One of the first great Cossack uprisings was led by Severyn Nalyvaiko and Hetman Hryhorii Loboda. In 1596 Hetman Stanisław Żółkiewski’s troops surrounded the insurgents on the Solonytsia near Lubny; after the surrender Nalyvaiko was handed over and executed in Warsaw. The uprising coincided with the Union of Brest and sharpened religious conflict in Ruthenia.</p><p>In 1630 Taras Fedorovych faced Hetman Stanisław Koniecpolski at Pereiaslav and forced a settlement. The uprisings of Pavliuk (1637) and of Ostrianyn and Hunia (1638) ended in defeat, and the Sejm’s ordinance of 1638 took away the registered Cossacks’ self-government. Ten years of “golden peace” were ended by Khmelnytsky’s uprising.</p>`,
        uk: `<p>Одне з перших великих козацьких повстань очолили Северин Наливайко й гетьман Григорій Лобода. 1596 року війська гетьмана Станіслава Жолкевського оточили повстанців над Солоницею під Лубнами; після капітуляції Наливайка видали й стратили у Варшаві. Повстання припало на час Берестейської унії й загострило релігійний конфлікт на Русі.</p><p>1630 року Тарас Федорович протистояв гетьманові Станіславу Конецпольському під Переяславом і змусив його до угоди. Повстання Павлюка (1637) та Острянина й Гуні (1638) завершилися поразкою, а сеймова ординація 1638 року відібрала в реєстрових козаків самоврядування. Десять років «золотого спокою» обірвало повстання Хмельницького.</p>`,
      },
      outro: {
        pl: `Po 1638 roku Kozacy stracili prawo wyboru starszyzny, a nad rejestrem stanął komisarz królewski. Panowie uznali sprawę za zamkniętą. Dziesięć lat później setnik czehryński Bohdan Chmielnicki uciekł na Zaporoże.`,
        en: `After 1638 the Cossacks lost the right to elect their officers, and a royal commissioner was set over the register. The lords considered the matter closed. Ten years later Bohdan Khmelnytsky, a captain from Chyhyryn, fled to the Zaporizhia.`,
        uk: `Після 1638 року козаки втратили право обирати старшину, а над реєстром поставили королівського комісара. Пани вважали справу закритою. Через десять років чигиринський сотник Богдан Хмельницький утік на Запорожжя.`,
      },
      battles: {
        // 1596-05-26
        'solonica': {
          name: { pl: `Sołonica`, en: `Solonytsia`, uk: `Солониця` },
          enemy: { pl: `hetman Stanisław Żółkiewski`, en: `Hetman Stanisław Żółkiewski`, uk: `гетьман Станіслав Жолкевський` },
          brief: {
            pl: `Żółkiewski dogonił powstańców nad Sołonicą, zanim zdążyli ujść za granicę moskiewską. W taborze są nie tylko Kozacy, ale i ich rodziny. Utrzymaj obóz i nie dopuść husarii do wozów.`,
            en: `Żółkiewski has caught up with the insurgents on the Solonytsia before they could cross the Muscovite border. Not only Cossacks but their families too are in the wagon fort. Hold the camp and keep the hussars away from the wagons.`,
            uk: `Жолкевський наздогнав повстанців над Солоницею, перш ніж вони встигли відійти за московський кордон. У таборі не лише козаки, а й їхні родини. Утримай табір і не підпусти гусарію до возів.`,
          },
          hist: {
            pl: `Oblężenie trwało od 26 maja do 7 czerwca 1596 roku. W obozie brakowało wody i żywności, a podejrzewany o zdradę Łoboda zginął z rąk swoich. Zmęczeni Kozacy wydali Nalewajkę, lecz w czasie rokowań wojsko koronne uderzyło na obóz i urządziło rzeź.`,
            en: `The siege lasted from 26 May to 7 June 1596. The camp ran short of water and food, and Loboda, suspected of treason, was killed by his own men. The exhausted Cossacks handed over Nalyvaiko, but during the talks the Crown army fell on the camp and carried out a massacre.`,
            uk: `Облога тривала від 26 травня до 7 червня 1596 року. У таборі бракувало води й харчів, а Лобода, запідозрений у зраді, загинув від рук своїх. Виснажені козаки видали Наливайка, але під час перемовин коронне військо вдарило на табір і влаштувало різанину.`,
          },
          people: [
            { pl: `Seweryn Nalewajko`, en: `Severyn Nalyvaiko`, uk: `Северин Наливайко` },
          ],
        },
        // 1630-05-25
        'perejaslaw1630': {
          name: { pl: `Noc Tarasa`, en: `Taras’s Night`, uk: `Тарасова ніч` },
          enemy: { pl: `hetman Stanisław Koniecpolski`, en: `Hetman Stanisław Koniecpolski`, uk: `гетьман Станіслав Конецпольський` },
          brief: {
            pl: `Koniecpolski stoi obozem pod Perejasławiem, a część jego wojska rozeszła się po okolicy. Wyjdź nocą z taboru, uderz na obóz i zdobądź działa, zanim hetman zbierze jazdę.`,
            en: `Koniecpolski is encamped near Pereiaslav, and part of his army has dispersed through the countryside. Leave the wagon fort at night, strike the camp and take the guns before the hetman gathers his cavalry.`,
            uk: `Конецпольський стоїть табором під Переяславом, а частина його війська розійшлася околицями. Вийди вночі з табору, вдар на обоз і захопи гармати, перш ніж гетьман збере кінноту.`,
          },
          hist: {
            pl: `Walki pod Perejasławiem ciągnęły się przez kilka tygodni maja 1630 roku. Najsłynniejszy nocny atak, nazwany Nocą Tarasa, opiewał potem Szewczenko. Źródła różnie podają datę i straty, ale Koniecpolski nie zdołał zdobyć taboru i 8 czerwca zgodził się na ugodę, która powiększyła rejestr.`,
            en: `Fighting near Pereiaslav dragged on for several weeks of May 1630. The most famous night attack, known as Taras’s Night, was later sung by Shevchenko. Sources differ on its date and losses, but Koniecpolski could not take the wagon fort and on 8 June agreed to a settlement that enlarged the register.`,
            uk: `Бої під Переяславом тривали кілька тижнів травня 1630 року. Найвідоміший нічний напад, названий Тарасовою ніччю, згодом оспівав Шевченко. Джерела по-різному подають його дату і втрати, але Конецпольський не зміг узяти табір і 8 червня погодився на угоду, що збільшила реєстр.`,
          },
          people: [
            { pl: `Taras Fedorowicz`, en: `Taras Fedorovych`, uk: `Тарас Федорович` },
          ],
        },
        // 1637-12-16
        'kumejki': {
          name: { pl: `Kumejki`, en: `Kumeiky`, uk: `Кумейки` },
          enemy: { pl: `hetman Mikołaj Potocki`, en: `Hetman Mikołaj Potocki`, uk: `гетьман Микола Потоцький` },
          brief: {
            pl: `Pawluk wyprowadził tabor w pole, licząc, że zgniecie wojsko hetmana polnego. Ziemia jest zamarznięta, a trawa wokół płonie. Wojsko Potockiego jest lepiej uzbrojone. Utrzymaj tabor do zmroku.`,
            en: `Pavliuk has led the wagon fort into the open, hoping to crush the Field Hetman’s army. The ground is frozen and the grass around is burning. Potocki’s army is better armed. Hold the wagon fort until dusk.`,
            uk: `Павлюк вивів табір у поле, сподіваючись розчавити військо польного гетьмана. Земля замерзла, а трава довкола палає. Військо Потоцького краще озброєне. Утримай табір до смерку.`,
          },
          hist: {
            pl: `16 grudnia 1637 roku szarże jazdy i ogień piechoty rozerwały kozacki tabor, choć część Kozaków pod wodzą Dmytra Huni broniła się do nocy. Zginęło kilka tysięcy powstańców. Pawluk schronił się w Borowicy, gdzie oddał się w ręce Potockiego, i został stracony w Warszawie.`,
            en: `On 16 December 1637 cavalry charges and infantry fire tore the Cossack wagon fort open, though part of the Cossacks under Dmytro Hunia held out until night. Several thousand insurgents were killed. Pavliuk took refuge in Borovytsia, where he gave himself up to Potocki, and was executed in Warsaw.`,
            uk: `16 грудня 1637 року атаки кінноти й вогонь піхоти розірвали козацький табір, хоча частина козаків на чолі з Дмитром Гунею боронилася до ночі. Загинуло кілька тисяч повстанців. Павлюк укрився в Боровиці, де здався Потоцькому, і був страчений у Варшаві.`,
          },
          people: [
            { pl: `Pawło Pawluk`, en: `Pavlo Pavliuk`, uk: `Павло Павлюк` },
          ],
        },
        // 1638-05-15
        'holtwa': {
          name: { pl: `Hołtwa`, en: `Hovtva`, uk: `Говтва` },
          enemy: { pl: `Stanisław „Rewera” Potocki`, en: `Stanisław “Rewera” Potocki`, uk: `Станіслав «Ревера» Потоцький` },
          brief: {
            pl: `Ostranin okopał się u zbiegu Hołtwy i Psła. Wojsko Stanisława Potockiego idzie na wały z dwóch stron, a za rzeką czeka twoja zasadzka. Odeprzyj szturm i rozbij nieprzyjaciela.`,
            en: `Ostrianyn has dug in where the Hovtva meets the Psel. Stanisław Potocki’s army is advancing on the ramparts from two sides, and your ambush waits beyond the river. Beat off the assault and break the enemy.`,
            uk: `Острянин окопався при злитті Говтви й Псла. Військо Станіслава Потоцького йде на вали з двох боків, а за річкою чекає твоя засідка. Відбий штурм і розгроми ворога.`,
          },
          hist: {
            pl: `W maju 1638 roku Jakow Ostranin zajął dogodną pozycję pod Hołtwą i pobił wojsko Stanisława Potockiego, które poniosło ciężkie straty i wycofało się ku Łubniom. Było to największe zwycięstwo powstania 1638 roku.`,
            en: `In May 1638 Yakiv Ostrianyn took up a strong position at Hovtva and defeated the army of Stanisław Potocki, which suffered heavy losses and withdrew towards Lubny. It was the greatest victory of the 1638 uprising.`,
            uk: `У травні 1638 року Яків Острянин зайняв вигідну позицію під Говтвою й розбив військо Станіслава Потоцького, яке зазнало тяжких втрат і відійшло до Лубен. Це була найбільша перемога повстання 1638 року.`,
          },
          messages: [
            { pl: `Zasadzka! Kozacy uderzają zza rzeki na tyły Potockiego!`, en: `Ambush! The Cossacks strike Potocki’s rear from beyond the river!`, uk: `Засідка! Козаки вдаряють із-за річки в тил Потоцькому!` },
          ],
          people: [
            { pl: `Jakow Ostranin`, en: `Yakiv Ostrianyn`, uk: `Яків Острянин` },
          ],
        },
        // 1638-06-13
        'zownin': {
          name: { pl: `Żownin`, en: `Zhovnyn`, uk: `Жовнин` },
          enemy: { pl: `książę Jeremi Wiśniowiecki`, en: `Prince Jeremi Wiśniowiecki`, uk: `князь Ярема Вишневецький` },
          brief: {
            pl: `Jazda Wiśniowieckiego wdarła się do taboru pod Żowninem. Ostranin z częścią ludzi uchodzi na Słobożańszczyznę, a osłonę bierze na siebie Dmytro Hunia. Przebij się przez przeprawę, zanim nadejdzie Mikołaj Potocki.`,
            en: `Wiśniowiecki’s cavalry has broken into the wagon fort at Zhovnyn. Ostrianyn is leaving for Sloboda Ukraine with part of his men, and Dmytro Hunia covers the retreat. Break through to the crossing before Mikołaj Potocki arrives.`,
            uk: `Кіннота Вишневецького вдерлася в табір під Жовнином. Острянин із частиною людей відходить на Слобожанщину, а прикриття бере на себе Дмитро Гуня. Пробийся через переправу, перш ніж надійде Микола Потоцький.`,
          },
          hist: {
            pl: `13 czerwca 1638 roku Ostranin przeszedł granicę moskiewską, a Kozacy wybrali na hetmana Hunię. Ten zbudował warowny obóz i bronił się do początku sierpnia, aż głód i wieść o rozbiciu odsieczy zmusiły powstańców do kapitulacji. Hunia zdążył ujść.`,
            en: `On 13 June 1638 Ostrianyn crossed the Muscovite border, and the Cossacks chose Hunia as hetman. He built a fortified camp and held out until early August, when hunger and news that the relief force had been beaten made the insurgents surrender. Hunia managed to escape.`,
            uk: `13 червня 1638 року Острянин перейшов московський кордон, а козаки обрали гетьманом Гуню. Той збудував укріплений табір і боронився до початку серпня, поки голод і звістка про розгром підмоги не змусили повстанців здатися. Гуня встиг утекти.`,
          },
          people: [
            { pl: `Dmytro Hunia`, en: `Dmytro Hunia`, uk: `Дмитро Гуня` },
          ],
        },
      },
    },

    // ===== 1621 · Khotyn 1621 =====
    '1621': {
      title: { pl: `Chocim 1621`, en: `Khotyn 1621`, uk: `Хотин 1621` },
      intro: {
        pl: `Lato 1621 roku. Rok po klęsce pod Cecorą sułtan Osman II prowadzi nad Dniestr ogromną armię, by zgnieść Rzeczpospolitą. Hetman Jan Karol Chodkiewicz okopuje się pod twierdzą Chocim, a z Ukrainy nadciągają dziesiątki tysięcy Kozaków zaporoskich hetmana Piotra Konaszewicza-Sahajdacznego. Polacy i Kozacy stają ramię w ramię w ufortyfikowanym obozie — i muszą wytrzymać miesiąc szturmów.`,
        en: `Summer 1621. A year after the disaster at Cecora, Sultan Osman II leads a huge army to the Dniester to crush the Commonwealth. Hetman Jan Karol Chodkiewicz digs in by the fortress of Khotyn, and tens of thousands of Zaporozhian Cossacks under Hetman Petro Konashevych-Sahaidachny arrive from Ukraine. Poles and Cossacks stand side by side in a fortified camp — and must endure a month of assaults.`,
        uk: `Літо 1621 року. Через рік після поразки під Цецорою султан Осман II веде над Дністер величезне військо, щоб розчавити Річ Посполиту. Гетьман Ян Кароль Ходкевич окопується під Хотинською фортецею, а з України надходять десятки тисяч запорозьких козаків гетьмана Петра Конашевича-Сагайдачного. Поляки й козаки стають пліч-о-пліч в укріпленому таборі — і мусять витримати місяць штурмів.`,
      },
      about: {
        pl: `<p>Bitwa pod Chocimiem (2 września – 9 października 1621) była obroną ufortyfikowanego obozu nad Dniestrem. Wojsko polsko-litewskie liczyło ok. 35 tysięcy ludzi, a Kozacy Sahajdacznego ok. 30–40 tysięcy; armia osmańska była kilkakrotnie większa.</p><p>Kozacy rozłożyli się w osobnym, okopanym obozie i przyjęli pierwsze uderzenia. Taktyka sprzymierzonych opierała się na wałach i ogniu piechoty, kontratakach husarii w chwilach przełamania oraz kozackich nocnych wypadach do obozu tureckiego. Chodkiewicz zmarł w obozie 24 września; dowództwo objął Stanisław Lubomirski.</p><p>Wyczerpany Osman II zgodził się na pokój. Bitwa zatrzymała ekspansję osmańską na północ, a Sahajdaczny, ranny w czasie kampanii, zmarł kilka miesięcy później w Kijowie.</p>`,
        en: `<p>The Battle of Khotyn (2 September – 9 October 1621) was the defence of a fortified camp on the Dniester. The Polish–Lithuanian army numbered about 35,000 men and Sahaidachny’s Cossacks about 30–40,000; the Ottoman army was several times larger.</p><p>The Cossacks camped in a separate entrenched camp and took the first blows. The allies’ tactics rested on ramparts and infantry fire, hussar counter-charges whenever the line broke, and Cossack night raids into the Ottoman camp. Chodkiewicz died in the camp on 24 September and Stanisław Lubomirski took command.</p><p>An exhausted Osman II agreed to peace. The battle stopped Ottoman expansion northwards; Sahaidachny, wounded during the campaign, died a few months later in Kyiv.</p>`,
        uk: `<p>Хотинська битва (2 вересня – 9 жовтня 1621) — оборона укріпленого табору над Дністром. Польсько-литовське військо налічувало близько 35 тисяч, козаки Сагайдачного — близько 30–40 тисяч; османська армія була в кілька разів більшою.</p><p>Козаки стали окремим окопаним табором і прийняли перші удари. Тактика союзників спиралася на вали й вогонь піхоти, контратаки гусарії в разі прориву та козацькі нічні вилазки до турецького табору. Ходкевич помер у таборі 24 вересня; командування перебрав Станіслав Любомирський.</p><p>Виснажений Осман II погодився на мир. Битва зупинила османську експансію на північ, а Сагайдачний, поранений під час кампанії, помер за кілька місяців у Києві.</p>`,
      },
      outro: {
        pl: `Pokój chocimski przywrócił dawne granice. W Europie mówiono, że Rzeczpospolita i Kozacy zatrzymali potęgę, przed którą drżał cały kontynent. Sahajdaczny wrócił do Kijowa ciężko ranny i zmarł w kwietniu 1622 roku; Kozacy zaś liczyli na nagrodę i rozszerzenie rejestru — a gdy jej nie otrzymali, narastał konflikt, który wybuchnie w 1648 roku.`,
        en: `The Peace of Khotyn restored the old borders. Europe said that the Commonwealth and the Cossacks had stopped a power the whole continent feared. Sahaidachny returned to Kyiv badly wounded and died in April 1622; the Cossacks hoped for reward and a larger register — and when they did not get it, the conflict that would explode in 1648 kept growing.`,
        uk: `Хотинський мир відновив давні кордони. У Європі казали, що Річ Посполита й козаки зупинили силу, перед якою тремтів увесь континент. Сагайдачний повернувся до Києва тяжко пораненим і помер у квітні 1622 року; козаки ж сподівалися на нагороду й розширення реєстру — а не отримавши її, накопичували кривди, що вибухнуть 1648 року.`,
      },
      battles: {
        // 1621-09-02
        'chocim_koz': {
          name: { pl: `Obóz kozacki`, en: `The Cossack Camp`, uk: `Козацький табір` },
          enemy: { pl: `sułtan Osman II`, en: `Sultan Osman II`, uk: `султан Осман II` },
          brief: {
            pl: `Turcy uderzają najpierw na obóz kozacki, który nie zdążył się jeszcze w pełni okopać. Trzymaj wały ogniem piechoty z taboru, nie wychodź w pole przed czasem. Gdy szturm się załamie — możesz kontratakować.`,
            en: `The Turks strike first at the Cossack camp, which has not yet fully dug in. Hold the ramparts with infantry fire from the wagon-fort and don’t go into the open too early. When the assault breaks — you may counter-attack.`,
            uk: `Турки б’ють насамперед по козацькому табору, що ще не встиг як слід окопатися. Тримай вали вогнем піхоти з табору, не виходь у поле передчасно. Коли штурм захлинеться — можеш контратакувати.`,
          },
          hist: {
            pl: `2 września 1621 roku, zaraz po nadejściu armii osmańskiej, janczarzy i spahisi uderzyli na obóz kozacki. Kozacy odparli szturm ogniem zza wozów i wałów, a potem rzucili się w pościg aż do obozu tureckiego, skąd o zmroku wrócili z łupami.`,
            en: `On 2 September 1621, right after the Ottoman army arrived, janissaries and sipahis attacked the Cossack camp. The Cossacks beat off the assault with fire from behind wagons and ramparts, then pursued the enemy right into the Ottoman camp and returned at dusk with booty.`,
            uk: `2 вересня 1621 року, щойно підійшла османська армія, яничари й сипаги вдарили на козацький табір. Козаки відбили штурм вогнем з-за возів і валів, а тоді кинулися в погоню аж до турецького табору, звідки повернулися затемна зі здобиччю.`,
          },
          people: [
            { pl: `hetman Piotr Sahajdaczny`, en: `Hetman Petro Sahaidachny`, uk: `гетьман Петро Сагайдачний` },
          ],
        },
        // 1621-09-07
        'chocim_wal': {
          name: { pl: `Przełamanie wału`, en: `The Breach`, uk: `Прорив валу` },
          enemy: { pl: `sułtan Osman II`, en: `Sultan Osman II`, uk: `султан Осман II` },
          brief: {
            pl: `Turcy atakują wszystkie odcinki naraz i przedarli się przez główny wał. Piechota i Kozacy muszą zatrzymać napór, a Chodkiewicz zbiera husarię do kontrataku. Wytrzymaj — a potem razem z husarią wyrzuć wroga za wały.`,
            en: `The Turks attack every sector at once and have broken through the main rampart. Infantry and Cossacks must stop the push while Chodkiewicz gathers the hussars for a counter-attack. Hold on — then throw the enemy back over the walls together with the hussars.`,
            uk: `Турки атакують усі ділянки одночасно й прорвалися через головний вал. Піхота й козаки мусять зупинити натиск, а Ходкевич збирає гусарію до контратаки. Витримай — а тоді разом із гусарією викинь ворога за вали.`,
          },
          hist: {
            pl: `7 września 1621 roku Turcy uderzyli jednocześnie na obóz kozacki, polski i litewski. Po raz pierwszy sforsowali główny wał. Sytuację uratował kontratak husarii i Kozaków prowadzony przez samego Chodkiewicza — wróg został odrzucony z ciężkimi stratami.`,
            en: `On 7 September 1621 the Turks struck the Cossack, Polish and Lithuanian camps at once. For the first time they forced the main rampart. The situation was saved by a counter-attack of hussars and Cossacks led by Chodkiewicz himself — the enemy was thrown back with heavy losses.`,
            uk: `7 вересня 1621 року турки вдарили одночасно на козацький, польський і литовський табори. Уперше вони подолали головний вал. Становище врятувала контратака гусарії й козаків на чолі з самим Ходкевичем — ворога відкинуто з великими втратами.`,
          },
          messages: [
            { pl: `Chodkiewicz prowadzi husarię i Kozaków do kontrataku!`, en: `Chodkiewicz leads the hussars and Cossacks in a counter-attack!`, uk: `Ходкевич веде гусарію й козаків у контратаку!` },
          ],
          people: [
            { pl: `hetman Jan Karol Chodkiewicz`, en: `Hetman Jan Karol Chodkiewicz`, uk: `гетьман Ян Кароль Ходкевич` },
          ],
        },
        // 1621-09-18
        'chocim_noc': {
          name: { pl: `Nocny wypad`, en: `Night Raid`, uk: `Нічна вилазка` },
          enemy: { pl: `sułtan Osman II`, en: `Sultan Osman II`, uk: `султан Осман II` },
          brief: {
            pl: `Noc. Kozacy po cichu przeprawiają się ku obozowi tureckiemu nad Dniestrem. Wróg śpi — uderz, zanim się zorganizuje, zagwoźdź działa i wycofaj się z łupem.`,
            en: `Night. The Cossacks quietly steal towards the Ottoman camp on the Dniester. The enemy is asleep — strike before he can organise, spike the guns and withdraw with the booty.`,
            uk: `Ніч. Козаки нишком підбираються до турецького табору над Дністром. Ворог спить — удар, поки він не отямився, заклепай гармати й відійди зі здобиччю.`,
          },
          hist: {
            pl: `Nocą 18 września 1621 roku Kozacy wdarli się do obozu osmańskiego nad Dniestrem. Atak się udał — Turcy ponieśli ciężkie straty, a Kozacy wrócili z łupem. Podobny wypad powtórzyli w nocy z 21 na 22 września. Takie napady odbierały wrogowi sen i ducha.`,
            en: `On the night of 18 September 1621 the Cossacks burst into the Ottoman camp on the Dniester. The attack succeeded — the Turks suffered heavy losses and the Cossacks came back with booty. They repeated the raid on the night of 21–22 September. Such raids robbed the enemy of sleep and spirit.`,
            uk: `Уночі 18 вересня 1621 року козаки вдерлися до османського табору над Дністром. Напад удався — турки зазнали великих втрат, а козаки повернулися зі здобиччю. Подібну вилазку повторили в ніч на 22 вересня. Такі напади позбавляли ворога сну й духу.`,
          },
          messages: [
            { pl: `Alarm w obozie tureckim — zaspani żołnierze w zamęcie!`, en: `Alarm in the Ottoman camp — sleepy soldiers in confusion!`, uk: `Тривога в турецькому таборі — заспані вояки в сум’ятті!` },
          ],
          people: [
            { pl: `hetman Piotr Sahajdaczny`, en: `Hetman Petro Sahaidachny`, uk: `гетьман Петро Сагайдачний` },
          ],
        },
      },
    },

    // ===== 1648 · Khmelnytsky Uprising =====
    '1648': {
      title: { pl: `Powstanie Chmielnickiego`, en: `Khmelnytsky Uprising`, uk: `Повстання Богдана Хмельницького` },
      intro: {
        pl: `Wiosna 1648 roku. Bohdan Chmielnicki, setnik czehryński skrzywdzony przez podstarościego Czaplińskiego, uciekł na Zaporoże i zawarł sojusz z chanem krymskim. Kozacy, zbiegli chłopi i Tatarzy ruszają przeciw wojsku koronnemu. Prowadź zaporoskie wojsko przez trzy bitwy, które wstrząsnęły Rzecząpospolitą.`,
        en: `Spring 1648. Bohdan Khmelnytsky, a Cossack captain of Chyhyryn wronged by the deputy starost Czapliński, fled to the Zaporozhian Sich and made an alliance with the Crimean Khan. Cossacks, runaway peasants and Tatars march against the Crown army. Lead the Zaporozhian host through three battles that shook the Commonwealth.`,
        uk: `Весна 1648 року. Богдан Хмельницький, чигиринський сотник, скривджений підстаростою Чаплинським, утік на Запоріжжя й уклав союз із кримським ханом. Козаки, утікачі-селяни й татари рушають проти коронного війська. Поведи запорозьке військо через три битви, що сколихнули Річ Посполиту.`,
      },
      about: {
        pl: `<p>Powstanie Chmielnickiego (1648–1657) było największym buntem kozackim w dziejach Rzeczypospolitej. Jego przyczynami były ograniczenie praw Kozaków po 1638 roku, ucisk pańszczyźniany i spory religijne między prawosławiem a unią. Sojusz z Tatarami krymskimi dał Kozakom jazdę, której wcześniej brakowało.</p><p>Po zwycięstwach 1648 roku powstanie przerodziło się w długą wojnę. Powstało państwo kozackie — Hetmanat. W 1654 roku w Perejasławiu Chmielnicki poddał się zwierzchnictwu cara, co rozpoczęło wojnę polsko-rosyjską i okres zwany Ruiną.</p><p>Wojna przyniosła ogromne straty ludności cywilnej, w tym pogromy Żydów i polskiej szlachty, a także spustoszenie ukraińskich wsi przez wojska i Tatarów, którzy uprowadzali jeńców w jasyr.</p>`,
        en: `<p>The Khmelnytsky Uprising (1648–1657) was the largest Cossack rebellion in the history of the Polish–Lithuanian Commonwealth. Its causes included the curbing of Cossack rights after 1638, serfdom and religious conflict between Orthodoxy and the Union of Brest. The alliance with the Crimean Tatars gave the Cossacks the cavalry they had lacked.</p><p>After the victories of 1648 the revolt became a long war and a Cossack state — the Hetmanate — emerged. In 1654 at Pereiaslav Khmelnytsky accepted the Tsar’s overlordship, which started the Russo-Polish war and the period known as the Ruin.</p><p>The war caused enormous civilian losses, including massacres of Jews and Polish nobles, and the devastation of Ukrainian villages by armies and by Tatars who drove captives into slavery.</p>`,
        uk: `<p>Повстання Хмельницького (1648–1657) — найбільше козацьке повстання в історії Речі Посполитої. Його причини — обмеження козацьких прав після 1638 року, панщинний гніт і релігійні суперечки між православ’ям та унією. Союз із кримськими татарами дав козакам кінноту, якої їм бракувало.</p><p>Після перемог 1648 року повстання переросло в тривалу війну, постала козацька держава — Гетьманщина. 1654 року в Переяславі Хмельницький визнав зверхність царя, що започаткувало польсько-московську війну й добу Руїни.</p><p>Війна завдала величезних втрат цивільному населенню, зокрема погромів євреїв і польської шляхти, а також спустошення українських сіл військами й татарами, які гнали бранців у ясир.</p>`,
      },
      outro: {
        pl: `Po Piławcach droga w głąb Rzeczypospolitej stała otworem. Chmielnicki obległ Lwów i Zamość, a potem triumfalnie wjechał do Kijowa. Zborów (1649), Beresteczko (1651) i Batoh (1652) przyniosły zmienne losy wojny, a ugoda perejasławska z 1654 roku związała Hetmanat z Moskwą na długie stulecia.`,
        en: `After Pyliavtsi the road into the Commonwealth lay open. Khmelnytsky besieged Lviv and Zamość and then entered Kyiv in triumph. Zboriv (1649), Berestechko (1651) and Batih (1652) brought shifting fortunes, and the Pereiaslav agreement of 1654 bound the Hetmanate to Muscovy for centuries.`,
        uk: `Після Пилявців шлях углиб Речі Посполитої був відкритий. Хмельницький облягав Львів і Замостя, а потім урочисто в’їхав до Києва. Зборів (1649), Берестечко (1651) і Батіг (1652) принесли змінні успіхи, а Переяславська угода 1654 року на століття пов’язала Гетьманщину з Москвою.`,
      },
      battles: {
        // 1648-05-16
        'zoltewody': {
          name: { pl: `Żółte Wody`, en: `Zhovti Vody`, uk: `Жовті Води` },
          brief: {
            pl: `Awangarda koronna Stefana Potockiego okopała się w taborze nad Żółtymi Wodami. W jej szeregach są Kozacy rejestrowi i dragoni ruscy — wielu z nich sprzyja powstaniu. Otocz tabor, ostrzeliwuj go i czekaj, aż rejestrowi przejdą na naszą stronę. Potem rozbij resztę.`,
            en: `The Crown vanguard of Stefan Potocki has entrenched in a wagon fort at Zhovti Vody. Among them are registered Cossacks and Ruthenian dragoons — many sympathise with the uprising. Surround the camp, bombard it and wait for the registered Cossacks to change sides. Then crush the rest.`,
            uk: `Коронний авангард Стефана Потоцького окопався в таборі над Жовтими Водами. У його лавах реєстрові козаки й руські драгуни — багато хто з них співчуває повстанню. Оточи табір, обстрілюй його й чекай, доки реєстровці перейдуть на наш бік. Потім розбий решту.`,
          },
          hist: {
            pl: `Bitwa trwała od końca kwietnia do 16 maja 1648 roku. Kozacy rejestrowi, wysłani Dnieprem na pomoc Potockiemu, zbuntowali się, zabili swoich starszych i przeszli do Chmielnickiego; za nimi poszła część dragonów. Osaczony tabor próbował się wycofać, lecz został rozbity w uroczysku Kniazie Bajraki. Ciężko ranny Stefan Potocki zmarł w niewoli.`,
            en: `The battle lasted from late April until 16 May 1648. The registered Cossacks, sent down the Dnieper to aid Potocki, mutinied, killed their officers and joined Khmelnytsky; part of the dragoons followed. The besieged camp tried to withdraw but was destroyed in the ravines of Kniazhi Bairaky. The badly wounded Stefan Potocki died in captivity.`,
            uk: `Битва тривала з кінця квітня до 16 травня 1648 року. Реєстрові козаки, вислані Дніпром на допомогу Потоцькому, збунтувалися, вбили своїх старшин і перейшли до Хмельницького; за ними пішла частина драгунів. Обложений табір намагався відступити, але був розбитий в урочищі Княжі Байраки. Тяжко поранений Стефан Потоцький помер у полоні.`,
          },
          messages: [
            { pl: `Kozacy rejestrowi przechodzą na stronę Chmielnickiego!`, en: `The registered Cossacks go over to Khmelnytsky!`, uk: `Реєстрові козаки переходять на бік Хмельницького!` },
          ],
          people: [
            { pl: `Bohdan Chmielnicki`, en: `Bohdan Khmelnytsky`, uk: `Богдан Хмельницький` },
            { pl: `Stefan Potocki`, en: `Stefan Potocki`, uk: `Стефан Потоцький` },
          ],
        },
        // 1648-05-26
        'korsun': {
          name: { pl: `Korsuń`, en: `Korsun`, uk: `Корсунь` },
          brief: {
            pl: `Hetmani Mikołaj Potocki i Marcin Kalinowski cofają się taborem spod Korsunia. Maksym Krzywonos przekopał drogę w jarze pod Krutą Bałką i obsadził las. Gdy kolumna wejdzie w wąwóz — uderz ze wszystkich stron. Pojmanie hetmana złamie ducha wroga.`,
            en: `Hetmans Mikołaj Potocki and Marcin Kalinowski are retreating from Korsun with their wagon train. Maksym Kryvonis has dug across the road in the ravine of Kruta Balka and manned the woods. When the column enters the gorge — strike from all sides. Capturing the hetman will break the enemy’s spirit.`,
            uk: `Гетьмани Микола Потоцький і Мартин Калиновський відступають табором з-під Корсуня. Максим Кривоніс перекопав шлях у яру під Крутою Балкою й засів у лісі. Коли колона ввійде в яр — вдар з усіх боків. Полонення гетьмана зламає дух ворога.`,
          },
          hist: {
            pl: `26 maja 1648 roku armia koronna wpadła w zasadzkę w Horochowej Dąbrowie. Tabor ugrzązł w przekopanym jarze, a Kozacy i Tatarzy rozbili go w kilka godzin. Obaj hetmani dostali się do niewoli i zostali wydani Tatarom. Rzeczpospolita na kilka miesięcy straciła swoją stałą armię.`,
            en: `On 26 May 1648 the Crown army fell into an ambush at Horokhova Dibrova. The wagon train got stuck in the ditched ravine, and the Cossacks and Tatars destroyed it within hours. Both hetmans were captured and handed over to the Tatars. For months the Commonwealth had no standing army.`,
            uk: `26 травня 1648 року коронне військо потрапило в засідку в Гороховій Діброві. Табір загруз у перекопаному яру, і козаки з татарами розбили його за кілька годин. Обидва гетьмани потрапили в полон і були віддані татарам. Річ Посполита на кілька місяців втратила постійне військо.`,
          },
          messages: [
            {
              pl: `W wąwozie Krutej Bałki wozy grzęzną — szeregi koronne mieszają się!`,
              en: `In the Kruta Balka ravine the wagons get stuck — the Crown ranks fall into disorder!`,
              uk: `У яру Крута Балка вози грузнуть — коронні лави змішуються!`,
            },
          ],
          people: [
            { pl: `Bohdan Chmielnicki`, en: `Bohdan Khmelnytsky`, uk: `Богдан Хмельницький` },
            { pl: `Hetman Mikołaj Potocki`, en: `Hetman Mikołaj Potocki`, uk: `Гетьман Микола Потоцький` },
          ],
        },
        // 1648-09-23
        'pilawce': {
          name: { pl: `Piławce`, en: `Pyliavtsi`, uk: `Пилявці` },
          enemy: { pl: `Dominik Zasławski`, en: `Dominik Zasławski`, uk: `Домінік Заславський` },
          brief: {
            pl: `Nad Ikwą stanęło pospolite ruszenie pod trzema regimentarzami — Chmielnicki nazwał ich pogardliwie „Pierzyną, Dzieciną i Łaciną”. Wojsko jest liczne, lecz skłócone i niepewne. Zdobądź groblę i obóz po drugiej stronie rzeki. Mówi się, że lada chwila nadciągną Tatarzy…`,
            en: `On the Ikva stands a noble levy under three commanders — Khmelnytsky mocked them as "the Featherbed, the Child and the Latinist". The army is large but quarrelsome and nervous. Take the dam and the camp across the river. Word is that the Tatars may arrive any moment…`,
            uk: `Над Іквою стоїть посполите рушення під трьома регіментарями — Хмельницький глузливо назвав їх «Периною, Дитиною й Латиною». Військо велике, але сварливе й непевне. Здобудь греблю й табір за річкою. Кажуть, що ось-ось надійдуть татари…`,
          },
          hist: {
            pl: `Po kilku dniach potyczek o groblę, 23 września 1648 roku do obozu polskiego dotarła wieść o nadejściu Tatarów. Nocą dowódcy opuścili wojsko, a za nimi w panice uciekła cała armia, porzucając tabor, działa i ogromne łupy. Kozacy niemal bez walki zdobyli obóz.`,
            en: `After several days of skirmishes for the dam, on 23 September 1648 news of approaching Tatars reached the Polish camp. During the night the commanders abandoned the army, and the whole host fled in panic, leaving wagons, guns and enormous booty. The Cossacks took the camp almost without a fight.`,
            uk: `Після кількох днів сутичок за греблю 23 вересня 1648 року до польського табору дійшла звістка про наближення татар. Уночі регіментарі покинули військо, і вся армія в паніці втекла, залишивши табір, гармати й величезну здобич. Козаки майже без бою здобули табір.`,
          },
          messages: [
            { pl: `Nadciągają Tatarzy! W obozie polskim wybucha panika.`, en: `The Tatars arrive! Panic breaks out in the Polish camp.`, uk: `Надходять татари! У польському таборі спалахує паніка.` },
          ],
          people: [
            { pl: `Bohdan Chmielnicki`, en: `Bohdan Khmelnytsky`, uk: `Богдан Хмельницький` },
          ],
        },
      },
    },

    // ===== 1659 · Konotop 1659 =====
    '1659': {
      title: { pl: `Konotop 1659`, en: `Konotop 1659`, uk: `Конотоп 1659` },
      intro: {
        pl: `Rok 1659. Hetman Iwan Wyhowski zerwał z Moskwą i zawarł z Rzecząpospolitą unię hadziacką — Hetmanat miał wejść do niej jako trzecia, równorzędna część: Księstwo Ruskie. Car wysłał na Ukrainę wielką armię kniazia Aleksego Trubeckiego. Moskwa oblega Konotop. Kozacy Wyhowskiego, oddziały polskie i najemne oraz sprzymierzeni Tatarzy krymscy ruszają na odsiecz.`,
        en: `The year 1659. Hetman Ivan Vyhovsky has broken with Moscow and made the Union of Hadiach with the Commonwealth — the Hetmanate was to join it as a third, equal part: the Grand Duchy of Ruthenia. The Tsar has sent a great army under Prince Aleksey Trubetskoy into Ukraine. Moscow is besieging Konotop. Vyhovsky’s Cossacks, Polish and mercenary units and the allied Crimean Tatars march to the rescue.`,
        uk: `1659 рік. Гетьман Іван Виговський розірвав із Москвою й уклав із Річчю Посполитою Гадяцьку унію — Гетьманщина мала ввійти до неї третьою, рівноправною частиною: Великим князівством Руським. Цар вислав в Україну велике військо князя Олексія Трубецького. Москва облягає Конотоп. Козаки Виговського, польські й найманські загони та союзні кримські татари рушають на відсіч.`,
      },
      about: {
        pl: `<p>Unia hadziacka (1658) była próbą przekształcenia Rzeczypospolitej Obojga Narodów w Rzeczpospolitą Trojga Narodów — polskiego, litewskiego i ruskiego. Jej obrońcą był hetman Iwan Wyhowski, następca Chmielnickiego.</p><p>Pod Konotopem (czerwiec–lipiec 1659) Kozacy, oddziały polskie i najemne oraz Tatarzy chana Mehmeda IV Gireja rozbili kawalerię moskiewską. Kluczem była zasadzka: Wyhowski upozorował ucieczkę, a zalana nocą dolina rzeki Sosnówki unieruchomiła ciężką jazdę wroga.</p><p>Zwycięstwo nie uratowało jednak unii: w Hetmanacie wybuchł bunt przeciw Wyhowskiemu, który musiał oddać buławę. Sejm okroił postanowienia unii, a Ukraina pogrążyła się w Ruinie.</p>`,
        en: `<p>The Union of Hadiach (1658) was an attempt to turn the Commonwealth of Two Nations into a Commonwealth of Three — Polish, Lithuanian and Ruthenian. Its champion was Hetman Ivan Vyhovsky, Khmelnytsky’s successor.</p><p>At Konotop (June–July 1659) the Cossacks, Polish and mercenary units and the Tatars of Khan Mehmed IV Giray destroyed the Muscovite cavalry. The key was an ambush: Vyhovsky feigned flight, and the valley of the Sosnivka, flooded overnight, trapped the enemy’s heavy horse.</p><p>The victory did not save the union, however: a revolt broke out in the Hetmanate against Vyhovsky, who had to give up the mace. The Sejm cut down the union’s terms, and Ukraine sank into the Ruin.</p>`,
        uk: `<p>Гадяцька унія (1658) — спроба перетворити Річ Посполиту Обох Народів на Річ Посполиту Трьох Народів — польського, литовського й руського. Її оборонцем був гетьман Іван Виговський, наступник Хмельницького.</p><p>Під Конотопом (червень–липень 1659) козаки, польські й найманські загони та татари хана Мехмеда IV Гірея розгромили московську кінноту. Ключем стала засідка: Виговський удав утечу, а затоплена вночі долина річки Соснівки знерухомила важку кінноту ворога.</p><p>Та перемога не врятувала унії: у Гетьманщині спалахнув бунт проти Виговського, і він мусив зректися булави. Сейм урізав умови унії, а Україна поринула в Руїну.</p>`,
      },
      outro: {
        pl: `Wieść o Konotopie wywołała w Moskwie popłoch — zaczęto umacniać stolicę. Ale już jesienią 1659 roku część starszyzny zbuntowała się przeciw Wyhowskiemu, a nowym hetmanem został Jurij Chmielnicki. Unia hadziacka pozostała niespełnioną wizją wspólnego państwa Polaków, Litwinów i Rusinów.`,
        en: `News of Konotop caused panic in Moscow — the capital’s defences were strengthened. Yet by autumn 1659 part of the Cossack officers rebelled against Vyhovsky and Yurii Khmelnytsky became hetman. The Union of Hadiach remained an unfulfilled vision of a common state of Poles, Lithuanians and Ruthenians.`,
        uk: `Звістка про Конотоп викликала в Москві паніку — почали зміцнювати столицю. Але вже восени 1659 року частина старшини збунтувалася проти Виговського, і гетьманом став Юрій Хмельницький. Гадяцька унія залишилася нездійсненою мрією про спільну державу поляків, литовців і русинів.`,
      },
      battles: {
        // 1659-05-20
        'konotop_obl': {
          name: { pl: `Oblężenie Konotopu`, en: `Siege of Konotop`, uk: `Облога Конотопа` },
          enemy: { pl: `kniaź Aleksy Trubecki`, en: `Prince Aleksey Trubetskoy`, uk: `князь Олексій Трубецький` },
          brief: {
            pl: `Pułkownik nieżyński Hryhorij Hulanicki z kilkoma tysiącami Kozaków broni Konotopu przed wielokrotnie silniejszą armią Trubeckiego. Trzymaj wały i odpieraj szturmy, dopóki hetman nie przyjdzie z odsieczą.`,
            en: `Colonel Hryhorii Hulianytsky of Nizhyn with a few thousand Cossacks defends Konotop against Trubetskoy’s far stronger army. Hold the ramparts and beat off the assaults until the hetman comes to the rescue.`,
            uk: `Ніжинський полковник Григорій Гуляницький із кількома тисячами козаків обороняє Конотоп від у кілька разів сильнішого війська Трубецького. Тримай вали й відбивай штурми, доки гетьман не прийде на відсіч.`,
          },
          hist: {
            pl: `Od kwietnia 1659 roku Konotop był oblężony przez armię moskiewską. Załoga Hulanickiego przez ok. 70 dni odpierała szturmy, robiła wypady i naprawiała nocą zburzone wały. Oblężenie związało siły Trubeckiego i dało Wyhowskiemu czas na zebranie sprzymierzeńców.`,
            en: `From April 1659 Konotop was besieged by the Muscovite army. Hulianytsky’s garrison beat off assaults for about 70 days, made sorties and repaired the battered ramparts at night. The siege tied down Trubetskoy’s forces and gave Vyhovsky time to gather his allies.`,
            uk: `Від квітня 1659 року Конотоп облягало московське військо. Залога Гуляницького близько 70 днів відбивала штурми, робила вилазки й ночами лагодила зруйновані вали. Облога скувала сили Трубецького й дала Виговському час зібрати союзників.`,
          },
          people: [
            { pl: `płk Hryhorij Hulanicki`, en: `Col. Hryhorii Hulianytsky`, uk: `полк. Григорій Гуляницький` },
          ],
        },
        // 1659-07-08
        'sosnowka': {
          name: { pl: `Zasadzka nad Sosnówką`, en: `Ambush on the Sosnivka`, uk: `Засідка над Соснівкою` },
          enemy: { pl: `kniaź Semen Pożarski`, en: `Prince Semyon Pozharsky`, uk: `князь Семен Пожарський` },
          brief: {
            pl: `Plan hetmana: jazda kozacka zaczepi obóz kniazia Pożarskiego i upozoruje ucieczkę za rzekę. Nocą rozebrano most i spiętrzono wodę — łąki w dolinie zamieniły się w bagno. Wciągnij moskiewską jazdę w dolinę, a gdy ugrzęźnie, z zachodu uderzą główne siły, a ze wschodu Tatarzy chana.`,
            en: `The hetman’s plan: the Cossack horse will provoke Prince Pozharsky’s camp and feign flight across the river. At night the bridge was taken down and the water dammed — the meadows in the valley have turned into bog. Draw the Muscovite horse into the valley, and when it gets stuck the main force will strike from the west and the Khan’s Tatars from the east.`,
            uk: `План гетьмана: козацька кіннота зачепить табір князя Пожарського й удасть утечу за річку. Уночі розібрали міст і загатили воду — луки в долині перетворилися на багно. Заведи московську кінноту в долину, а коли вона загрузне, із заходу вдарять головні сили, а зі сходу — татари хана.`,
          },
          hist: {
            pl: `Pod koniec czerwca 1659 roku (według kalendarza juliańskiego) Wyhowski z niewielkim oddziałem zaatakował obóz moskiewski i rzucił się do pozornej ucieczki. Kniaź Semen Pożarski ruszył w pościg przez Sosnówkę. Ciężka jazda ugrzęzła w zalanej nocą dolinie; na sygnał trzech strzałów armatnich Kozacy, Polacy i najemnicy uderzyli od frontu, a Tatarzy z zasadzki od tyłu. Kawaleria moskiewska została zniszczona, a Pożarski dostał się do niewoli.`,
            en: `At the end of June 1659 (Julian calendar) Vyhovsky attacked the Muscovite camp with a small force and broke into feigned flight. Prince Semyon Pozharsky pursued across the Sosnivka. His heavy horse got stuck in the valley flooded overnight; at the signal of three cannon shots the Cossacks, Poles and mercenaries struck from the front and the Tatars from ambush in the rear. The Muscovite cavalry was destroyed and Pozharsky was captured.`,
            uk: `Наприкінці червня 1659 року (за юліанським календарем) Виговський із невеликим загоном атакував московський табір і кинувся в удавану втечу. Князь Семен Пожарський погнався через Соснівку. Важка кіннота загрузла в затопленій уночі долині; на сигнал трьох гарматних пострілів козаки, поляки й найманці вдарили з фронту, а татари із засідки — з тилу. Московську кінноту знищено, а Пожарського взято в полон.`,
          },
          messages: [
            { pl: `Tatarzy chana Mehmeda Gireja uderzają z zasadzki od tyłu!`, en: `Khan Mehmed Giray’s Tatars strike from ambush in the rear!`, uk: `Татари хана Мехмеда Гірея вдаряють із засідки з тилу!` },
            {
              pl: `Jazda moskiewska grzęźnie w zalanej dolinie! Trzy strzały armatnie — sygnał do ataku!`,
              en: `The Muscovite horse is stuck in the flooded valley! Three cannon shots — the signal to attack!`,
              uk: `Московська кіннота грузне в затопленій долині! Три гарматні постріли — сигнал до атаки!`,
            },
          ],
          people: [
            { pl: `hetman Iwan Wyhowski`, en: `Hetman Ivan Vyhovsky`, uk: `гетьман Іван Виговський` },
          ],
        },
        // 1659-07-10
        'konotop_odw': {
          name: { pl: `Odwrót Trubeckiego`, en: `Trubetskoy’s Retreat`, uk: `Відступ Трубецького` },
          enemy: { pl: `kniaź Aleksy Trubecki`, en: `Prince Aleksey Trubetskoy`, uk: `князь Олексій Трубецький` },
          brief: {
            pl: `Po klęsce Pożarskiego Trubecki zwinął oblężenie i cofa się w taborze ku Putywlowi. Ścigaj go, rozbij osłonę i zdobądź działa, zanim tabor ujdzie za granicę.`,
            en: `After Pozharsky’s defeat Trubetskoy has lifted the siege and is retreating in a wagon-fort towards Putyvl. Pursue him, break the escort and take the guns before the column escapes over the border.`,
            uk: `Після розгрому Пожарського Трубецький зняв облогу й відступає табором на Путивль. Пожени його, розбий заслін і захопи гармати, перш ніж табір вислизне за кордон.`,
          },
          hist: {
            pl: `Widząc klęskę swojej jazdy, Trubecki tego samego wieczoru zwinął oblężenie Konotopu i zaczął odwrót w szyku taborowym. Kozacy i Tatarzy ścigali go aż do granicy, zadając straty, ale zwartego taboru z artylerią nie zdołali rozbić — główna armia moskiewska dotarła do Putywla.`,
            en: `Seeing his cavalry destroyed, Trubetskoy lifted the siege of Konotop that same evening and began to retreat in wagon-fort formation. The Cossacks and Tatars pursued him to the border, inflicting losses, but could not break the compact wagon-fort with its artillery — the main Muscovite army reached Putyvl.`,
            uk: `Побачивши загибель своєї кінноти, Трубецький того ж вечора зняв облогу Конотопа й почав відступ табором. Козаки й татари гнали його до кордону, завдаючи втрат, але щільного табору з артилерією розбити не змогли — головне московське військо дійшло до Путивля.`,
          },
          people: [
            { pl: `hetman Iwan Wyhowski`, en: `Hetman Ivan Vyhovsky`, uk: `гетьман Іван Виговський` },
          ],
        },
      },
    },

    // ===== 1683 · Vienna 1683 =====
    '1683': {
      title: { pl: `Wiedeń 1683`, en: `Vienna 1683`, uk: `Відень 1683` },
      intro: {
        pl: `Lato 1683 roku. Ponad stutysięczna armia wezyra Kara Mustafy oblega Wiedeń. Miasto słabnie, a odsiecz zbiera się powoli. Król Jan III Sobieski prowadzi wojsko Rzeczypospolitej — a z oblężonego miasta przez tureckie linie przekrada się posłaniec, Rusin spod Sambora, Jerzy Kulczycki.`,
        en: `Summer 1683. Grand Vizier Kara Mustafa’s army of over a hundred thousand is besieging Vienna. The city is weakening and the relief army gathers slowly. King Jan III Sobieski leads the army of the Commonwealth — and out of the besieged city a messenger steals through the Turkish lines: Yurii Kulchytsky, a Ruthenian from near Sambir.`,
        uk: `Літо 1683 року. Понад стотисячне військо великого візира Кара-Мустафи облягає Відень. Місто слабне, а відсіч збирається повільно. Король Ян III Собеський веде військо Речі Посполитої — а з обложеного міста крізь турецькі лінії пробирається посланець, русин з-під Самбора Юрій Кульчицький.`,
      },
      about: {
        pl: `<p>Odsiecz wiedeńska (12 września 1683) była największą bitwą kawaleryjską epoki. Sprzymierzona armia cesarska, niemiecka i polska pod naczelnym dowództwem Jana III Sobieskiego zeszła ze wzgórz Lasu Wiedeńskiego i rozbiła wojska osmańskie oblegające miasto.</p><p>Polska piechota i dragonia oczyszczały wąwozy i winnice, by otworzyć drogę jeździe. Po południu nastąpiła szarża kilkunastu tysięcy jeźdźców z husarią na czele, która przełamała Turków i zdobyła obóz wezyra.</p><p>Jerzy Franciszek Kulczycki pochodził ze wsi Kulczyce pod Samborem. Przebrany za Turka przekradł się w sierpniu przez linie oblężnicze z wiadomościami. Według niektórych źródeł wcześniej służył u Kozaków zaporoskich. Legenda przypisuje mu założenie jednej z pierwszych kawiarni w Wiedniu. Udział regularnych pułków zaporoskich pod samym Wiedniem jest niepewny; w tym samym roku jednak hetman Stefan Kunicki na prośbę Sobieskiego poprowadził Kozaków na Mołdawię i Budziak, wiążąc siły tatarskie.</p>`,
        en: `<p>The Relief of Vienna (12 September 1683) was the greatest cavalry battle of its age. The allied Imperial, German and Polish army under the overall command of Jan III Sobieski came down from the hills of the Vienna Woods and smashed the Ottoman army besieging the city.</p><p>Polish infantry and dragoons cleared the ravines and vineyards to open the way for the horse. In the afternoon came the charge of well over ten thousand riders, led by the hussars, which broke the Turks and took the Vizier’s camp.</p><p>Yurii Frants Kulchytsky came from the village of Kulchytsi near Sambir. Disguised as a Turk he slipped through the siege lines in August with news. Some sources say he had earlier served with the Zaporozhian Cossacks. Legend credits him with founding one of Vienna’s first coffee houses. Whether regular Zaporozhian regiments fought at Vienna itself is uncertain; in the same year, however, Hetman Stefan Kunytsky, at Sobieski’s request, led the Cossacks into Moldavia and the Budjak, tying down the Tatars.</p>`,
        uk: `<p>Віденська відсіч (12 вересня 1683) була найбільшою кінною битвою своєї доби. Союзне цісарське, німецьке й польське військо під загальним проводом Яна III Собеського зійшло з пагорбів Віденського лісу й розгромило османську армію, що облягала місто.</p><p>Польська піхота й драгуни очищали яри й виноградники, щоб відкрити шлях кінноті. Пополудні настала атака понад десяти тисяч вершників на чолі з гусарією, яка зламала турків і здобула табір візира.</p><p>Юрій Франц Кульчицький походив із села Кульчиці під Самбором. Перебравшись за турка, він у серпні прокрався крізь облогові лінії з вістями. За деякими джерелами, раніше він служив у запорозьких козаків. Легенда приписує йому заснування однієї з перших кав’ярень Відня. Участь регулярних запорозьких полків під самим Віднем непевна; однак того ж року гетьман Стефан Куницький на прохання Собеського повів козаків на Молдову й Буджак, скувавши татарські сили.</p>`,
      },
      outro: {
        pl: `Sobieski pisał do królowej: „Venimus, vidimus, Deus vicit”. Klęska pod Wiedniem rozpoczęła długi odwrót Imperium Osmańskiego z Europy Środkowej. W wojnie, która potem nastąpiła, Kozacy znów walczyli u boku wojsk królewskich na Mołdawii i nad Dniestrem.`,
        en: `Sobieski wrote to the queen: “Venimus, vidimus, Deus vicit”. The defeat at Vienna began the Ottoman Empire’s long retreat from Central Europe. In the war that followed, the Cossacks again fought beside the royal army in Moldavia and on the Dniester.`,
        uk: `Собеський писав королеві: «Venimus, vidimus, Deus vicit». Поразка під Віднем започаткувала довгий відступ Османської імперії з Центральної Європи. У війні, що настала потім, козаки знову воювали пліч-о-пліч із королівським військом у Молдові й над Дністром.`,
      },
      battles: {
        // 1683-08-13
        'kulczycki': {
          name: { pl: `Misja Kulczyckiego`, en: `Kulchytsky’s Mission`, uk: `Місія Кульчицького` },
          enemy: { pl: `wezyr Kara Mustafa`, en: `Vizier Kara Mustafa`, uk: `візир Кара-Мустафа` },
          brief: {
            pl: `Kulczycki w tureckim przebraniu i jego towarzysz muszą przejść przez obozy oblężnicze na wschód, do wojsk cesarskich. Omijaj posterunki, nie wdawaj się w walkę — patrole spahisów krążą po polach.`,
            en: `Kulchytsky in Turkish disguise and his companion must cross the siege camps to the east, to the Imperial army. Avoid the outposts and don’t get into a fight — sipahi patrols roam the fields.`,
            uk: `Кульчицький у турецькому вбранні та його супутник мусять пройти крізь облогові табори на схід, до цісарського війська. Обминай застави, не вплутуйся в бій — полями гасають роз’їзди сипагів.`,
          },
          hist: {
            pl: `13 sierpnia 1683 roku Jerzy Kulczycki, znający język i obyczaje tureckie, wyszedł z oblężonego Wiednia w przebraniu wraz ze sługą. Przekradł się przez obozy osmańskie, dotarł do księcia Karola Lotaryńskiego i wrócił do miasta z wiadomością, że nadchodzi odsiecz.`,
            en: `On 13 August 1683 Yurii Kulchytsky, who knew Turkish language and customs, left besieged Vienna in disguise with a servant. He crept through the Ottoman camps, reached Duke Charles of Lorraine and came back to the city with news that relief was coming.`,
            uk: `13 серпня 1683 року Юрій Кульчицький, що знав турецьку мову й звичаї, вийшов з обложеного Відня перевдягненим разом зі слугою. Він прокрався крізь османські табори, дістався до герцога Карла Лотаринзького й повернувся до міста з вісткою, що надходить відсіч.`,
          },
          people: [
            { pl: `Jerzy Kulczycki`, en: `Yurii Kulchytsky`, uk: `Юрій Кульчицький` },
            { pl: `Kulczycki i sługa`, en: `Kulchytsky and servant`, uk: `Кульчицький і слуга` },
          ],
        },
        // 1683-09-12
        'kahlenberg': {
          name: { pl: `Wąwozy Lasu Wiedeńskiego`, en: `Ravines of the Vienna Woods`, uk: `Яри Віденського лісу` },
          enemy: { pl: `wezyr Kara Mustafa`, en: `Vizier Kara Mustafa`, uk: `візир Кара-Мустафа` },
          brief: {
            pl: `Rano piechota i dragonia muszą zejść wąwozami i przez winnice, wypierając janczarów z zabudowań. Bez tego husaria nie rozwinie się do szarży. Zajmij przedpole u wylotu wąwozu.`,
            en: `In the morning the infantry and dragoons must descend through the ravines and vineyards, driving the janissaries out of the buildings. Without this the hussars cannot deploy to charge. Take the ground at the mouth of the ravine.`,
            uk: `Уранці піхота й драгуни мусять спуститися ярами й виноградниками, вибиваючи яничарів із будівель. Без цього гусарія не розгорнеться до атаки. Займи передпілля біля виходу з яру.`,
          },
          hist: {
            pl: `12 września od świtu wojska sprzymierzone schodziły ze wzgórz Kahlenberg i Leopoldsberg. Teren był pocięty wąwozami, winnicami i murkami, którymi Turcy się bronili. Polska piechota i dragoni na prawym skrzydle przez kilka godzin oczyszczali drogę, by jazda mogła wyjść na równinę.`,
            en: `From dawn on 12 September the allied armies came down from the Kahlenberg and Leopoldsberg. The ground was cut by ravines, vineyards and low walls, which the Turks used for defence. On the right wing Polish infantry and dragoons spent hours clearing the way so the horse could reach the plain.`,
            uk: `12 вересня від світанку союзні війська спускалися з пагорбів Каленберг і Леопольдсберг. Місцевість була порізана ярами, виноградниками й мурами, за якими боронилися турки. Польська піхота й драгуни на правому крилі кілька годин розчищали дорогу, щоб кіннота могла вийти на рівнину.`,
          },
          people: [
            { pl: `król Jan III Sobieski`, en: `King Jan III Sobieski`, uk: `король Ян III Собеський` },
          ],
        },
        // 1683-09-12
        'szarza1683': {
          name: { pl: `Wielka szarża`, en: `The Great Charge`, uk: `Велика атака` },
          enemy: { pl: `wezyr Kara Mustafa`, en: `Vizier Kara Mustafa`, uk: `візир Кара-Мустафа` },
          brief: {
            pl: `Popołudnie. Jazda wyszła na równinę. Pierwsza chorągiew husarska zbadała siły wroga — teraz król daje znak do szarży całej jazdy. Złam linię Turków i zdobądź obóz wezyra.`,
            en: `Afternoon. The horse has reached the plain. The first hussar banner probed the enemy line — now the king gives the signal for the whole cavalry to charge. Break the Turkish line and take the Vizier’s camp.`,
            uk: `Пополудні. Кіннота вийшла на рівнину. Перша гусарська хоругва розвідала ворожі сили — тепер король дає знак до атаки всієї кінноти. Злам лінію турків і здобудь табір візира.`,
          },
          hist: {
            pl: `Po rozpoznawczym ataku jednej chorągwi husarskiej, około godziny 17 Sobieski poprowadził do szarży kilkanaście tysięcy jeźdźców polskich i cesarskich. Uderzenie zmiotło armię osmańską; Kara Mustafa uciekł, porzucając obóz z ogromnymi łupami, a oblężenie Wiednia zostało przerwane.`,
            en: `After a probing attack by a single hussar banner, around 5 p.m. Sobieski led well over ten thousand Polish and Imperial riders into the charge. The blow swept away the Ottoman army; Kara Mustafa fled, abandoning his camp and its enormous booty, and the siege of Vienna was broken.`,
            uk: `Після розвідувальної атаки однієї гусарської хоругви близько 17-ї години Собеський повів в атаку понад десять тисяч польських і цісарських вершників. Удар змів османську армію; Кара-Мустафа втік, покинувши табір із величезною здобиччю, і облогу Відня було знято.`,
          },
          messages: [
            { pl: `Linia osmańska się chwieje — Kara Mustafa ucieka z obozu!`, en: `The Ottoman line wavers — Kara Mustafa flees the camp!`, uk: `Османська лінія хитається — Кара-Мустафа тікає з табору!` },
          ],
          people: [
            { pl: `król Jan III Sobieski`, en: `King Jan III Sobieski`, uk: `король Ян III Собеський` },
          ],
        },
      },
    },

    // ===== 1768–1772 · Bar Confederation =====
    '1770': {
      title: { pl: `Konfederacja barska`, en: `Bar Confederation`, uk: `Барська конфедерація` },
      intro: {
        pl: `29 lutego 1768 roku szlachta zebrana w Barze na Podolu zawiązuje konfederację w obronie wiary i wolności — przeciw królowi Stanisławowi Augustowi i rosyjskim wojskom, które dyktują Polsce prawa. Nie ma regularnej armii ani jednego wodza. Ma za to jazdę, kilka twierdz i Kazimierza Pułaskiego.`,
        en: `On 29 February 1768 nobles gathered at Bar in Podolia form a confederation in defence of faith and liberty — against King Stanisław August and the Russian troops dictating laws to Poland. They have no regular army and no single leader. But they do have cavalry, a few fortresses and Casimir Pulaski.`,
        uk: `29 лютого 1768 року шляхта, зібрана в Барі на Поділлі, укладає конфедерацію на захист віри та вольності — проти короля Станіслава Августа й російських військ, які диктують Польщі закони. Немає ні регулярної армії, ні єдиного вождя. Зате є кіннота, кілька фортець і Казимир Пуласький.`,
      },
      about: {
        pl: `<p>Konfederacja barska (1768–1772) bywa nazywana pierwszym polskim powstaniem narodowym. Broniła niepodległości, ale też dawnych przywilejów szlachty i panującej pozycji katolicyzmu; sprzeciwiała się równouprawnieniu innowierców. Na Ukrainie Prawobrzeżnej odpowiedzią na jej przemoc była koliszczyzna.</p><p>Konfederatów wspierała Francja, przysyłając pieniądze i oficerów, m.in. Dumourieza i Choisy’ego. Punktami oporu były Jasna Góra, Lanckorona i Tyniec. Po stronie rosyjskiej walczył Aleksandr Suworow.</p><p>Klęska konfederacji zbiegła się z I rozbiorem Polski w 1772 roku. Tysiące jeńców zesłano w głąb Rosji. Pułaski wyemigrował i zginął w 1779 roku w walce o niepodległość Stanów Zjednoczonych.</p>`,
        en: `<p>The Bar Confederation (1768–1772) is sometimes called the first Polish national uprising. It defended independence, but also the old privileges of the nobility and the dominant position of Catholicism; it opposed equal rights for other denominations. In Right-Bank Ukraine its violence was answered by the Koliivshchyna uprising.</p><p>France supported the Confederates with money and officers, among them Dumouriez and Choisy. The centres of resistance were Jasna Góra, Lanckorona and Tyniec. Alexander Suvorov fought on the Russian side.</p><p>The Confederation’s defeat coincided with the First Partition of Poland in 1772. Thousands of prisoners were deported deep into Russia. Pulaski emigrated and died in 1779 fighting for the independence of the United States.</p>`,
        uk: `<p>Барську конфедерацію (1768–1772) інколи називають першим польським національним повстанням. Вона боронила незалежність, але також давні привілеї шляхти й панівне становище католицизму; виступала проти рівноправності іновірців. На Правобережжі у відповідь на її насильство спалахнула Коліївщина.</p><p>Конфедератів підтримувала Франція, надсилаючи гроші й офіцерів, зокрема Дюмур’є та Шуазі. Осередками опору були Ясна Гора, Лянцкорона й Тинець. На російському боці воював Олександр Суворов.</p><p>Поразка конфедерації збіглася з першим поділом Польщі 1772 року. Тисячі полонених заслали вглиб Росії. Пуласький емігрував і загинув 1779 року в боротьбі за незалежність Сполучених Штатів.</p>`,
      },
      outro: {
        pl: `Latem 1772 roku skapitulowały ostatnie twierdze, w sierpniu Jasna Góra. W tym samym miesiącu Rosja, Prusy i Austria podpisały traktat rozbiorowy. Konfederaci przegrali, lecz ich pieśni i legenda przetrwały aż do romantyzmu i kolejnych powstań.`,
        en: `In the summer of 1772 the last fortresses surrendered, Jasna Góra in August. That same month Russia, Prussia and Austria signed the partition treaty. The Confederates lost, but their songs and legend lived on into Romanticism and the later uprisings.`,
        uk: `Улітку 1772 року капітулювали останні фортеці, у серпні — Ясна Гора. Того ж місяця Росія, Пруссія й Австрія підписали договір про поділ. Конфедерати програли, але їхні пісні й легенда дожили до романтизму та наступних повстань.`,
      },
      battles: {
        // 1770-12-31
        'jasnagora': {
          name: { pl: `Obrona Jasnej Góry`, en: `Defence of Jasna Góra`, uk: `Оборона Ясної Гори` },
          enemy: { pl: `Iwan Drewicz`, en: `Ivan Drewitz`, uk: `Іван Древіц` },
          brief: {
            pl: `Drewicz podszedł pod klasztor w ostatni dzień roku. Pułaski zamknął się w twierdzy z konfederatami i kilkunastoma działami. Utrzymaj bastiony, aż mróz i straty zmuszą Rosjan do odwrotu.`,
            en: `Drewitz has reached the monastery on the last day of the year. Pulaski has shut himself in the fortress with the Confederates and a number of guns. Hold the bastions until frost and losses force the Russians to retreat.`,
            uk: `Древіц підійшов до монастиря в останній день року. Пуласький замкнувся у фортеці з конфедератами й гарматами. Утримай бастіони, доки мороз і втрати не змусять росіян відступити.`,
          },
          hist: {
            pl: `Pułaski opanował Jasną Górę we wrześniu 1770 roku. Na przełomie roku Drewicz ostrzeliwał twierdzę i próbował szturmu, a załoga odpowiadała wypadami. W połowie stycznia 1771 roku Rosjanie zwinęli oblężenie. Wieść o obronie obiegła całą Europę.`,
            en: `Pulaski took control of Jasna Góra in September 1770. At the turn of the year Drewitz bombarded the fortress and tried to storm it, and the garrison answered with sorties. In mid-January 1771 the Russians lifted the siege. News of the defence went round all Europe.`,
            uk: `Пуласький опанував Ясну Гору у вересні 1770 року. На зламі року Древіц обстрілював фортецю й пробував узяти її штурмом, а залога відповідала вилазками. У середині січня 1771 року росіяни зняли облогу. Звістка про оборону облетіла всю Європу.`,
          },
          people: [
            { pl: `Kazimierz Pułaski`, en: `Casimir Pulaski`, uk: `Казимир Пуласький` },
          ],
        },
        // 1771-02-20
        'lanckorona1': {
          name: { pl: `Szturm Lanckorony`, en: `Storming of Lanckorona`, uk: `Штурм Лянцкорони` },
          enemy: { pl: `Aleksandr Suworow`, en: `Alexander Suvorov`, uk: `Олександр Суворов` },
          brief: {
            pl: `Suworow przychodzi pod Lanckoronę szybkim marszem i od razu rzuca piechotę do szturmu. Zamek stoi na stromej górze. Wybij Rosjan ogniem i odrzuć ich od murów.`,
            en: `Suvorov reaches Lanckorona by forced march and at once throws his infantry into the assault. The castle stands on a steep hill. Shoot the Russians down and throw them back from the walls.`,
            uk: `Суворов приходить під Лянцкорону швидким маршем і відразу кидає піхоту на штурм. Замок стоїть на крутій горі. Вибий росіян вогнем і відкинь їх від мурів.`,
          },
          hist: {
            pl: `W lutym 1771 roku Rosjanie wyparli jazdę Miączyńskiego z miasteczka, ale szturmu na zamek konfederaci nie puścili. Suworow został ranny i musiał odstąpić. Była to jedna z nielicznych nieudanych operacji w jego karierze.`,
            en: `In February 1771 the Russians drove Miączyński’s cavalry out of the town, but the Confederates beat off the assault on the castle. Suvorov was wounded and had to withdraw. It was one of the few failed operations of his career.`,
            uk: `У лютому 1771 року росіяни витіснили кінноту Мйончинського з містечка, але штурм замку конфедерати відбили. Суворова поранено, і він мусив відступити. Це була одна з небагатьох невдалих операцій у його кар’єрі.`,
          },
          people: [
            { pl: `Józef Miączyński`, en: `Józef Miączyński`, uk: `Юзеф Мйончинський` },
          ],
        },
        // 1771-05-23
        'lanckorona2': {
          name: { pl: `Klęska Dumourieza`, en: `Dumouriez’s Defeat`, uk: `Поразка Дюмур’є` },
          enemy: { pl: `Aleksandr Suworow`, en: `Alexander Suvorov`, uk: `Олександр Суворов` },
          brief: {
            pl: `Dumouriez zajął mocną pozycję na wzgórzach i czeka na atak w polu. Suworow nie traci czasu na przygotowania — jego kozacy już są na grzbiecie. Utrzymaj wzgórze, zanim jazda pójdzie w rozsypkę.`,
            en: `Dumouriez has taken a strong position on the hills and awaits an attack in the open. Suvorov wastes no time on preparation — his Cossacks are already on the ridge. Hold the hill before the cavalry scatters.`,
            uk: `Дюмур’є зайняв міцну позицію на пагорбах і чекає атаки в полі. Суворов не гає часу на підготовку — його козаки вже на гребені. Утримай пагорб, перш ніж кіннота розсиплеться.`,
          },
          hist: {
            pl: `W maju 1771 roku (źródła podają 21 lub 23 maja) Suworow uderzył z marszu i rozbił konfederatów, zanim Dumouriez zdążył zebrać ludzi. Bitwa trwała krótko, a zamek utrzymał się dalej. Dumouriez wkrótce wyjechał z Polski; dwadzieścia lat później dowodził wojskami rewolucyjnej Francji pod Valmy.`,
            en: `In May 1771 (sources give the 21st or the 23rd) Suvorov attacked off the march and broke the Confederates before Dumouriez could gather his men. The battle was short, and the castle held out. Dumouriez soon left Poland; twenty years later he commanded the troops of revolutionary France at Valmy.`,
            uk: `У травні 1771 року (джерела подають 21 або 23 травня) Суворов ударив із маршу й розбив конфедератів, перш ніж Дюмур’є встиг зібрати людей. Битва була короткою, а замок утримався. Дюмур’є невдовзі виїхав із Польщі; за двадцять років він командував військами революційної Франції під Вальмі.`,
          },
          people: [
            { pl: `Charles Dumouriez`, en: `Charles Dumouriez`, uk: `Шарль Дюмур’є` },
          ],
        },
        // 1772-02-02
        'wawel1772': {
          name: { pl: `Zdobycie Wawelu`, en: `Capture of Wawel`, uk: `Здобуття Вавеля` },
          enemy: { pl: `Dowódca rosyjskiej załogi`, en: `Russian garrison commander`, uk: `Командир російської залоги` },
          brief: {
            pl: `Mroźna noc. Francuski oficer Claude de Choisy przeprawił ludzi z Tyńca przez Wisłę i prowadzi ich kanałem ściekowym wprost do zamku królewskiego. Opanuj dziedziniec, zanim nadejdą posiłki z miasta.`,
            en: `A freezing night. The French officer Claude de Choisy has brought his men from Tyniec over the Vistula and leads them through a sewer straight into the royal castle. Seize the courtyard before reinforcements arrive from the town.`,
            uk: `Морозна ніч. Французький офіцер Клод де Шуазі переправив людей із Тинця через Віслу й веде їх стічним каналом просто до королівського замку. Опануй подвір’я, перш ніж надійде підмога з міста.`,
          },
          hist: {
            pl: `W nocy z 1 na 2 lutego 1772 roku konfederaci weszli na Wawel kanałem i zaskoczyli rosyjską załogę. Suworow obiegł zamek, ale nie zdołał go zdobyć szturmem. Dopiero pod koniec kwietnia głód i brak amunicji zmusiły obrońców do kapitulacji; pozwolono im wyjść z honorami, lecz jako jeńcom.`,
            en: `On the night of 1–2 February 1772 the Confederates entered Wawel through a sewer and surprised the Russian garrison. Suvorov besieged the castle but could not storm it. Only at the end of April did hunger and lack of ammunition force the defenders to surrender; they marched out with honours, but as prisoners.`,
            uk: `У ніч із 1 на 2 лютого 1772 року конфедерати ввійшли на Вавель каналом і захопили російську залогу зненацька. Суворов обложив замок, але штурмом узяти не зміг. Лише наприкінці квітня голод і брак набоїв змусили оборонців капітулювати; їм дозволили вийти з почестями, але як полоненим.`,
          },
          messages: [
            { pl: `Z miasta nadciąga rosyjska odsiecz!`, en: `A Russian relief force is coming from the town!`, uk: `З міста надходить російська підмога!` },
          ],
          people: [
            { pl: `Claude de Choisy`, en: `Claude de Choisy`, uk: `Клод де Шуазі` },
          ],
        },
      },
    },

    // ===== 1794 · Kościuszko Uprising =====
    '1794': {
      title: { pl: `Insurekcja kościuszkowska`, en: `Kościuszko Uprising`, uk: `Повстання Костюшка` },
      intro: {
        pl: `24 marca 1794 roku na krakowskim Rynku Tadeusz Kościuszko składa przysięgę Naczelnika. Po drugim rozbiorze Rzeczpospolita jest okrojona i zależna od Rosji, a jej armia ma zostać rozwiązana. Kościuszko wzywa pod broń żołnierzy, mieszczan i chłopów — z kosami osadzonymi na sztorc. Poprowadź insurekcję.`,
        en: `On 24 March 1794 on Kraków’s Market Square Tadeusz Kościuszko takes the oath as Commander-in-Chief. After the Second Partition the Commonwealth is truncated and dependent on Russia, and its army is to be disbanded. Kościuszko calls soldiers, townsmen and peasants to arms — with scythes straightened into pikes. Lead the insurrection.`,
        uk: `24 березня 1794 року на краківському Ринку Тадеуш Костюшко складає присягу Начальника. Після другого поділу Річ Посполита обкроєна й залежна від Росії, а її армію мають розпустити. Костюшко кличе до зброї вояків, міщан і селян — із косами, насадженими сторч. Поведи повстання.`,
      },
      about: {
        pl: `<p>Insurekcja kościuszkowska (marzec–listopad 1794) była zbrojnym zrywem przeciw Rosji i Prusom po drugim rozbiorze. Na jej czele stanął Tadeusz Kościuszko, weteran wojny o niepodległość Stanów Zjednoczonych. Po raz pierwszy na tak wielką skalę wezwano do walki chłopów; Uniwersał połaniecki ograniczył pańszczyznę i dał chłopom wolność osobistą.</p><p>Symbolem powstania stali się kosynierzy spod Racławic. W miastach do walki stanęli mieszczanie — w Warszawie pod przywództwem szewca Jana Kilińskiego, w Wilnie pod wodzą Jakuba Jasińskiego.</p><p>Klęska pod Maciejowicami i rzeź Pragi zakończyły zryw, a w 1795 roku trzeci rozbiór wymazał Rzeczpospolitą z mapy Europy na 123 lata.</p>`,
        en: `<p>The Kościuszko Uprising (March–November 1794) was an armed revolt against Russia and Prussia after the Second Partition. It was led by Tadeusz Kościuszko, a veteran of the American War of Independence. For the first time peasants were called to fight on such a scale; the Proclamation of Połaniec limited serfdom and gave peasants personal freedom.</p><p>The scythemen of Racławice became the symbol of the uprising. In the cities townsfolk took up arms — in Warsaw led by the shoemaker Jan Kiliński, in Vilnius under Jakub Jasiński.</p><p>Defeat at Maciejowice and the massacre of Praga ended the revolt, and in 1795 the Third Partition erased the Commonwealth from the map of Europe for 123 years.</p>`,
        uk: `<p>Повстання Костюшка (березень–листопад 1794) — збройний виступ проти Росії та Пруссії після другого поділу. Його очолив Тадеуш Костюшко, ветеран війни за незалежність США. Уперше в такому масштабі до боротьби закликали селян; Поланецький універсал обмежив панщину й дав селянам особисту свободу.</p><p>Символом повстання стали косинери з-під Рацлавиць. У містах до зброї стали міщани — у Варшаві на чолі з шевцем Яном Кілінським, у Вільні — з Якубом Ясінським.</p><p>Поразка під Мацейовицями й різанина Праги завершили повстання, а 1795 року третій поділ стер Річ Посполиту з мапи Європи на 123 роки.</p>`,
      },
      outro: {
        pl: `Po Maciejowicach dowództwo objął Tomasz Wawrzecki, lecz 4 listopada wojska Suworowa zdobyły warszawską Pragę, mordując tysiące obrońców i mieszkańców. Warszawa skapitulowała. W 1795 roku Rosja, Prusy i Austria dokonały trzeciego rozbioru. Kościuszko wyszedł z rosyjskiego więzienia w 1796 roku i do końca życia pozostał symbolem walki o wolność.`,
        en: `After Maciejowice Tomasz Wawrzecki took command, but on 4 November Suvorov’s troops stormed Warsaw’s Praga district, killing thousands of defenders and residents. Warsaw capitulated. In 1795 Russia, Prussia and Austria carried out the Third Partition. Kościuszko left Russian prison in 1796 and remained a symbol of the fight for freedom for the rest of his life.`,
        uk: `Після Мацейовиць командування перебрав Томаш Вавжецький, але 4 листопада війська Суворова здобули варшавську Прагу, вбивши тисячі оборонців і мешканців. Варшава капітулювала. 1795 року Росія, Пруссія та Австрія здійснили третій поділ. Костюшко вийшов з російської в’язниці 1796 року й до кінця життя залишився символом боротьби за свободу.`,
      },
      battles: {
        // 1794-04-04
        'raclawice': {
          name: { pl: `Racławice`, en: `Racławice`, uk: `Рацлавиці` },
          enemy: { pl: `gen. Aleksandr Tormasow`, en: `Gen. Alexander Tormasov`, uk: `ген. Олександр Тормасов` },
          brief: {
            pl: `Korpus generała Tormasowa zagradza nam drogę do Warszawy. Rosyjskie działa stoją na wzgórzu, a piechota osłania je w zaroślach. Kościuszko osobiście poprowadzi kosynierów krakowskich na baterię. Zdobądź lub zniszcz działa wroga.`,
            en: `General Tormasov’s corps bars our way to Warsaw. Russian guns stand on the hill, screened by infantry in the thickets. Kościuszko will personally lead the Kraków scythemen against the battery. Capture or destroy the enemy guns.`,
            uk: `Корпус генерала Тормасова заступає нам шлях до Варшави. Російські гармати стоять на пагорбі, а піхота прикриває їх у заростях. Костюшко особисто поведе краківських косинерів на батарею. Захопи або знищ ворожі гармати.`,
          },
          hist: {
            pl: `4 kwietnia 1794 roku pod Racławicami około 320 kosynierów, prowadzonych przez Kościuszkę, szturmem zdobyło rosyjską baterię 12 dział. Wsławił się Wojciech Bartosz Głowacki, który czapką zgasił lont armaty. Rosjanie się wycofali. Zwycięstwo nie miało wielkiego znaczenia wojskowego, ale porwało naród — kosynierzy stali się legendą.`,
            en: `On 4 April 1794 at Racławice about 320 scythemen led by Kościuszko stormed a Russian battery of 12 guns. Wojciech Bartosz Głowacki became famous for snuffing out a cannon’s fuse with his cap. The Russians withdrew. The victory had little military weight, but it electrified the nation — the scythemen became a legend.`,
            uk: `4 квітня 1794 року під Рацлавицями близько 320 косинерів на чолі з Костюшком штурмом захопили російську батарею з 12 гармат. Прославився Войцех Бартош Гловацький, який шапкою загасив ґніт гармати. Росіяни відступили. Перемога не мала великого військового значення, але запалила народ — косинери стали легендою.`,
          },
          people: [
            { pl: `Tadeusz Kościuszko`, en: `Tadeusz Kościuszko`, uk: `Тадеуш Костюшко` },
          ],
        },
        // 1794-04-17
        'warszawa1794': {
          name: { pl: `Insurekcja warszawska`, en: `Warsaw Insurrection`, uk: `Варшавське повстання 1794` },
          enemy: { pl: `gen. Iosif Igelström`, en: `Gen. Iosif Igelström`, uk: `ген. Йосип Ігельстрьом` },
          brief: {
            pl: `Wielki Czwartek, świt. Rosyjski garnizon ambasadora Igelströma ma rozbroić polskie oddziały. Uprzedzamy go: żołnierze i mieszczanie Jana Kilińskiego wychodzą na ulice. Zdobądź pałac ambasady przy Miodowej.`,
            en: `Maundy Thursday, dawn. Ambassador Igelström’s Russian garrison is about to disarm the Polish troops. We strike first: soldiers and Jan Kiliński’s townsmen take to the streets. Capture the embassy palace on Miodowa Street.`,
            uk: `Великий четвер, світанок. Російський гарнізон посла Ігельстрьома має роззброїти польські частини. Випереджаємо його: вояки й міщани Яна Кілінського виходять на вулиці. Здобудь палац посольства на Медовій.`,
          },
          hist: {
            pl: `17–18 kwietnia 1794 roku w Warszawie wybuchło powstanie. Walki uliczne trwały dwa dni; Rosjanie stracili kilka tysięcy zabitych, rannych i jeńców. Igelström wymknął się z miasta, a ambasada została zdobyta wraz z tajnym archiwum dowodzącym przekupstwa polskich polityków. Szewc Jan Kiliński stał się bohaterem stolicy.`,
            en: `On 17–18 April 1794 an uprising broke out in Warsaw. Street fighting lasted two days; the Russians lost several thousand killed, wounded and captured. Igelström slipped out of the city, and the embassy was taken together with its secret archive proving the bribery of Polish politicians. The shoemaker Jan Kiliński became the hero of the capital.`,
            uk: `17–18 квітня 1794 року у Варшаві спалахнуло повстання. Вуличні бої тривали два дні; росіяни втратили кілька тисяч убитими, пораненими й полоненими. Ігельстрьом вислизнув з міста, а посольство здобули разом із таємним архівом, що доводив підкуп польських політиків. Швець Ян Кілінський став героєм столиці.`,
          },
          people: [
            { pl: `Jan Kiliński`, en: `Jan Kiliński`, uk: `Ян Кілінський` },
          ],
        },
        // 1794-06-06
        'szczekociny': {
          name: { pl: `Szczekociny`, en: `Szczekociny`, uk: `Щекоцини` },
          enemy: { pl: `król Fryderyk Wilhelm II`, en: `King Frederick William II`, uk: `король Фрідріх Вільгельм II` },
          brief: {
            pl: `Do Rosjan Denisowa dołączyła armia pruska pod osobistym dowództwem króla Fryderyka Wilhelma II. Przewaga wroga jest ogromna. Utrzymaj pozycję na wzgórzach do końca czasu, by armia mogła wycofać się w porządku.`,
            en: `Denisov’s Russians have been joined by the Prussian army under King Frederick William II himself. The enemy is far stronger. Hold the hills until time runs out so the army can withdraw in good order.`,
            uk: `До росіян Денисова приєдналася прусська армія під особистим командуванням короля Фрідріха Вільгельма II. Перевага ворога величезна. Утримай позицію на пагорбах до кінця часу, щоб армія могла відступити в порядку.`,
          },
          hist: {
            pl: `6 czerwca 1794 roku pod Szczekocinami około 15 tysięcy powstańców starło się z blisko 26 tysiącami Prusaków i Rosjan. Polacy przegrali, ponosząc ciężkie straty; polegli generałowie Józef Wodzicki i Jan Grochowski. Kościuszko wycofał się ku Warszawie, a kilka dni później Prusacy zajęli Kraków.`,
            en: `On 6 June 1794 at Szczekociny about 15,000 insurgents clashed with nearly 26,000 Prussians and Russians. The Poles were defeated with heavy losses; Generals Józef Wodzicki and Jan Grochowski fell. Kościuszko withdrew towards Warsaw, and a few days later the Prussians took Kraków.`,
            uk: `6 червня 1794 року під Щекоцинами близько 15 тисяч повстанців зіткнулися з майже 26 тисячами пруссаків і росіян. Поляки зазнали поразки з тяжкими втратами; загинули генерали Юзеф Водзицький і Ян Гроховський. Костюшко відступив до Варшави, а за кілька днів пруссаки зайняли Краків.`,
          },
          people: [
            { pl: `Tadeusz Kościuszko`, en: `Tadeusz Kościuszko`, uk: `Тадеуш Костюшко` },
          ],
        },
        // 1794-10-10
        'maciejowice': {
          name: { pl: `Maciejowice`, en: `Maciejowice`, uk: `Мацейовиці` },
          enemy: { pl: `gen. Iwan Fersen`, en: `Gen. Ivan Fersen`, uk: `ген. Іван Ферзен` },
          brief: {
            pl: `Kościuszko chce nie dopuścić do połączenia korpusów Fersena i Suworowa. Mamy przy sobie tylko część wojska — dywizja Adama Ponińskiego ma nadejść z północy. Broń wzgórza przy dworze do końca czasu.`,
            en: `Kościuszko wants to stop the corps of Fersen and Suvorov from joining. Only part of our army is here — Adam Poniński’s division is to arrive from the north. Defend the hills by the manor until time runs out.`,
            uk: `Костюшко хоче не допустити з’єднання корпусів Ферзена й Суворова. З нами лише частина війська — дивізія Адама Понінського має підійти з півночі. Обороняй пагорби біля двору до кінця часу.`,
          },
          hist: {
            pl: `10 października 1794 roku pod Maciejowicami około 7 tysięcy Polaków walczyło z 12–14 tysiącami Rosjan generała Fersena. Dywizja Ponińskiego nie zdążyła na pole bitwy. Wojsko polskie zostało rozbite, a ranny Kościuszko dostał się do niewoli. Klęska przesądziła o losie powstania.`,
            en: `On 10 October 1794 at Maciejowice about 7,000 Poles fought 12–14,000 Russians under General Fersen. Poniński’s division did not reach the battlefield in time. The Polish army was routed and the wounded Kościuszko was taken prisoner. The defeat sealed the fate of the uprising.`,
            uk: `10 жовтня 1794 року під Мацейовицями близько 7 тисяч поляків билися з 12–14 тисячами росіян генерала Ферзена. Дивізія Понінського не встигла на поле бою. Польське військо було розбите, а поранений Костюшко потрапив у полон. Поразка вирішила долю повстання.`,
          },
          messages: [
            { pl: `Wieści z północy: dywizja Ponińskiego nie zdąży.`, en: `News from the north: Poniński’s division will not arrive in time.`, uk: `Вісті з півночі: дивізія Понінського не встигне.` },
          ],
          people: [
            { pl: `Tadeusz Kościuszko`, en: `Tadeusz Kościuszko`, uk: `Тадеуш Костюшко` },
          ],
        },
      },
    },

    // ===== 1830–1831 · November Uprising =====
    '1830': {
      title: { pl: `Powstanie listopadowe`, en: `November Uprising`, uk: `Листопадове повстання` },
      intro: {
        pl: `Noc 29 listopada 1830 roku. Spiskowcy ze Szkoły Podchorążych atakują Belweder, a lud Warszawy zdobywa Arsenał. Królestwo Polskie, związane unią z Rosją, wypowiada posłuszeństwo carowi Mikołajowi I. Sejm detronizuje cara, a polska armia — jedna z najlepiej wyszkolonych w Europie — staje do wojny z potęgą rosyjską.`,
        en: `The night of 29 November 1830. Conspirators from the Officer Cadet School attack the Belweder palace, and the people of Warsaw seize the Arsenal. The Kingdom of Poland, joined to Russia by personal union, rises against Tsar Nicholas I. The Sejm dethrones the Tsar, and the Polish army — one of the best-trained in Europe — goes to war against Russian might.`,
        uk: `Ніч на 29 листопада 1830 року. Змовники зі Школи підхорунжих атакують Бельведер, а люд Варшави захоплює Арсенал. Королівство Польське, пов’язане унією з Росією, виступає проти царя Миколи I. Сейм детронізує царя, і польська армія — одна з найкраще вишколених у Європі — стає до війни з російською потугою.`,
      },
      about: {
        pl: `<p>Powstanie listopadowe (1830–1831) było wojną Królestwa Polskiego z Rosją. Wybuchło w Warszawie w nocy 29 listopada 1830 roku. W styczniu 1831 roku Sejm ogłosił detronizację Mikołaja I. Polska armia, licząca początkowo ok. 30 tysięcy żołnierzy, rozrosła się do ponad 70 tysięcy.</p><p>Polacy odnieśli wiele zwycięstw — pod Stoczkiem, Wawrem, Dębem Wielkim i Iganiami — ale wahania dowództwa i brak zdecydowanej strategii zmarnowały szanse. Zryw objął także Litwę i Wołyń. Po upadku Warszawy we wrześniu 1831 roku armia przekroczyła granicę pruską.</p><p>Po klęsce nastąpiły represje, likwidacja konstytucji i Wielka Emigracja, w której znaleźli się m.in. Adam Mickiewicz, Fryderyk Chopin i Joachim Lelewel.</p>`,
        en: `<p>The November Uprising (1830–1831) was a war between the Kingdom of Poland and Russia. It broke out in Warsaw on the night of 29 November 1830. In January 1831 the Sejm declared Nicholas I dethroned. The Polish army, about 30,000 strong at first, grew to over 70,000.</p><p>The Poles won many victories — at Stoczek, Wawer, Dębe Wielkie and Iganie — but hesitant leadership and the lack of a decisive strategy wasted their chances. The revolt also spread to Lithuania and Volhynia. After the fall of Warsaw in September 1831 the army crossed into Prussia.</p><p>Defeat brought repression, the abolition of the constitution and the Great Emigration, which included Adam Mickiewicz, Frédéric Chopin and Joachim Lelewel.</p>`,
        uk: `<p>Листопадове повстання (1830–1831) — війна Королівства Польського з Росією. Воно спалахнуло у Варшаві в ніч на 29 листопада 1830 року. У січні 1831 року Сейм оголосив детронізацію Миколи I. Польська армія, спершу близько 30 тисяч вояків, зросла до понад 70 тисяч.</p><p>Поляки здобули чимало перемог — під Сточком, Вавром, Дембом-Великим та Іганями, — але вагання командування й брак рішучої стратегії змарнували шанси. Повстання охопило також Литву й Волинь. Після падіння Варшави у вересні 1831 року армія перейшла прусський кордон.</p><p>Поразка принесла репресії, скасування конституції та Велику еміграцію, до якої належали Адам Міцкевич, Фридерик Шопен та Йоахим Лелевель.</p>`,
      },
      outro: {
        pl: `8 września 1831 roku Warszawa skapitulowała. Resztki armii przeszły do Prus, a kilkanaście tysięcy uczestników powstania udało się na emigrację. Konstytucję Królestwa zastąpił Statut Organiczny, uniwersytety w Warszawie i Wilnie zamknięto, a majątki powstańców skonfiskowano. Na stokach Cytadeli Warszawskiej, wzniesionej po powstaniu, przez dziesięciolecia więziono i stracono wielu polskich patriotów.`,
        en: `On 8 September 1831 Warsaw capitulated. The remnants of the army crossed into Prussia, and more than ten thousand insurgents went into exile. The Kingdom’s constitution was replaced by the Organic Statute, the universities of Warsaw and Vilnius were closed and insurgents’ estates confiscated. In the Warsaw Citadel, built after the uprising, many Polish patriots were imprisoned and executed for decades.`,
        uk: `8 вересня 1831 року Варшава капітулювала. Рештки армії перейшли до Пруссії, а понад десять тисяч учасників повстання подалися на еміграцію. Конституцію Королівства замінив Органічний статут, університети у Варшаві й Вільні закрили, маєтки повстанців конфіскували. У Варшавській цитаделі, зведеній після повстання, десятиліттями ув’язнювали й страчували польських патріотів.`,
      },
      battles: {
        // 1831-02-14
        'stoczek': {
          name: { pl: `Stoczek`, en: `Stoczek`, uk: `Сточек` },
          enemy: { pl: `gen. Fiodor Geismar`, en: `Gen. Fyodor Geismar`, uk: `ген. Федір Ґейсмар` },
          brief: {
            pl: `Generał Józef Dwernicki z korpusem jazdy wyszedł naprzeciw dywizji generała Geismara. Rosyjscy dragoni idą rozciągnięci w marszu. Uderz jazdą, zanim zdążą się sformować, a artylerią konną rozbij ich baterie.`,
            en: `General Józef Dwernicki and his cavalry corps have marched to meet General Geismar’s division. The Russian dragoons are strung out on the march. Strike with the cavalry before they can form up, and break their batteries with horse artillery.`,
            uk: `Генерал Юзеф Дверницький зі своїм кінним корпусом вийшов назустріч дивізії генерала Ґейсмара. Російські драгуни розтягнулися на марші. Вдар кіннотою, поки вони не встигли вишикуватися, а кінною артилерією розбий їхні батареї.`,
          },
          hist: {
            pl: `14 lutego 1831 roku pod Stoczkiem jazda Dwernickiego rozbiła dragonów Geismara, zdobywając 8 dział. Było to pierwsze zwycięstwo wojny 1831 roku. Wiadomość o nim podniosła na duchu całe Królestwo — Polacy uwierzyli, że mogą pokonać armię carską.`,
            en: `On 14 February 1831 at Stoczek Dwernicki’s cavalry routed Geismar’s dragoons and captured 8 guns. It was the first victory of the 1831 war. The news lifted the spirits of the whole Kingdom — the Poles came to believe they could beat the Tsar’s army.`,
            uk: `14 лютого 1831 року під Сточком кіннота Дверницького розбила драгунів Ґейсмара й захопила 8 гармат. Це була перша перемога війни 1831 року. Звістка про неї підняла дух усього Королівства — поляки повірили, що можуть перемогти царську армію.`,
          },
          people: [
            { pl: `Józef Dwernicki`, en: `Józef Dwernicki`, uk: `Юзеф Дверницький` },
          ],
        },
        // 1831-02-25
        'olszynka': {
          name: { pl: `Olszynka Grochowska`, en: `Olszynka Grochowska`, uk: `Ольшинка Гроховська` },
          enemy: { pl: `feldm. Iwan Dybicz`, en: `Field Marshal Diebitsch`, uk: `фельдм. Іван Дибич` },
          brief: {
            pl: `Armia feldmarszałka Dybicza podchodzi pod Warszawę. Klucz do naszej pozycji to Olszynka — olchowy lasek na przedpolu Pragi. Utrzymaj go do końca czasu. Gdy jazda rosyjska rzuci się na nasze linie, odpowiedz kontratakiem.`,
            en: `Field Marshal Diebitsch’s army approaches Warsaw. The key to our position is the Olszynka — an alder grove before Praga. Hold it until time runs out. When the Russian cavalry throws itself at our lines, counterattack.`,
            uk: `Армія фельдмаршала Дибича підходить до Варшави. Ключ до нашої позиції — Ольшинка, вільховий гай на передпіллі Праги. Утримай його до кінця часу. Коли російська кіннота кинеться на наші лінії, контратакуй.`,
          },
          hist: {
            pl: `25 lutego 1831 roku około 40 tysięcy Polaków broniło się przed blisko 60 tysiącami Rosjan. Olszynka kilkakrotnie przechodziła z rąk do rąk; ranny został generał Józef Chłopicki. Pod wieczór Polacy wycofali się na Pragę, ale Rosjanie, wyczerpani stratami, nie odważyli się szturmować Warszawy. Bitwa była taktycznie nierozstrzygnięta.`,
            en: `On 25 February 1831 about 40,000 Poles defended against nearly 60,000 Russians. The alder grove changed hands several times; General Józef Chłopicki was wounded. In the evening the Poles withdrew to Praga, but the Russians, exhausted by their losses, did not dare to storm Warsaw. The battle was tactically indecisive.`,
            uk: `25 лютого 1831 року близько 40 тисяч поляків оборонялися від майже 60 тисяч росіян. Вільшаник кілька разів переходив з рук у руки; був поранений генерал Юзеф Хлопицький. Надвечір поляки відступили на Прагу, але росіяни, виснажені втратами, не наважилися штурмувати Варшаву. Тактично битва не виявила переможця.`,
          },
          messages: [
            { pl: `Szarża kirasjerów rosyjskich!`, en: `The Russian cuirassiers charge!`, uk: `Атака російських кірасирів!` },
          ],
          people: [
            { pl: `Józef Chłopicki`, en: `Józef Chłopicki`, uk: `Юзеф Хлопицький` },
          ],
        },
        // 1831-04-10
        'iganie': {
          name: { pl: `Iganie`, en: `Iganie`, uk: `Ігане` },
          enemy: { pl: `gen. Grigorij Rosen`, en: `Gen. Grigory Rosen`, uk: `ген. Григорій Розен` },
          brief: {
            pl: `Generał Ignacy Prądzyński prowadzi śmiały manewr na tyły korpusu Rosena. Rosjanie bronią przeprawy przez Muchawkę i grobli w Iganiach. Przejdź most, rozbij baterie i przegoń korpus.`,
            en: `General Ignacy Prądzyński leads a daring manoeuvre into the rear of Rosen’s corps. The Russians defend the crossing of the Muchawka and the dike at Iganie. Cross the bridge, smash the batteries and drive the corps away.`,
            uk: `Генерал Ігнацій Прондзинський веде сміливий маневр у тил корпусу Розена. Росіяни обороняють переправу через Мухавку й греблю в Іганях. Перейди міст, розбий батареї й прожени корпус.`,
          },
          hist: {
            pl: `10 kwietnia 1831 roku Prądzyński pokonał pod Iganiami korpus barona Rosena. Polacy zdobyli przeprawę na Muchawce i wzięli do niewoli około 2 tysięcy jeńców. Zwycięstwo mogło otworzyć drogę do rozbicia całej armii rosyjskiej, ale naczelny wódz Jan Skrzynecki nie wykorzystał sukcesu.`,
            en: `On 10 April 1831 Prądzyński defeated Baron Rosen’s corps at Iganie. The Poles seized the crossing on the Muchawka and took about 2,000 prisoners. The victory could have opened the way to destroying the whole Russian army, but the commander-in-chief Jan Skrzynecki failed to exploit it.`,
            uk: `10 квітня 1831 року Прондзинський розбив під Іганями корпус барона Розена. Поляки здобули переправу на Мухавці й узяли в полон близько 2 тисяч осіб. Перемога могла відкрити шлях до розгрому всієї російської армії, але головнокомандувач Ян Скшинецький не скористався успіхом.`,
          },
          people: [
            { pl: `Ignacy Prądzyński`, en: `Ignacy Prądzyński`, uk: `Ігнацій Прондзинський` },
          ],
        },
        // 1831-09-06
        'wola1831': {
          name: { pl: `Reduta Wolska`, en: `The Wola Redoubt`, uk: `Вольський редут` },
          enemy: { pl: `feldm. Iwan Paskiewicz`, en: `Field Marshal Paskevich`, uk: `фельдм. Іван Паскевич` },
          brief: {
            pl: `Armia Paskiewicza szturmuje zachodnie przedpola Warszawy. Generał Józef Sowiński, inwalida z drewnianą nogą, broni reduty przy kościele na Woli. W pobliskiej reducie nr 54 stoi artyleria Juliana Ordona. Utrzymaj szańce jak najdłużej.`,
            en: `Paskevich’s army storms the western approaches of Warsaw. General Józef Sowiński, an invalid with a wooden leg, defends the redoubt by the church in Wola. Julian Ordon’s artillery holds the nearby Redoubt 54. Hold the earthworks as long as you can.`,
            uk: `Армія Паскевича штурмує західні підступи до Варшави. Генерал Юзеф Совінський, інвалід із дерев’яною ногою, обороняє редут біля костелу на Волі. У сусідньому редуті № 54 стоїть артилерія Юліана Ордона. Утримуй шанці якнайдовше.`,
          },
          hist: {
            pl: `6 września 1831 roku Rosjanie zdobyli Wolę. W reducie 54 doszło do wybuchu prochowni — legendę o jej obronie uwiecznił Adam Mickiewicz w wierszu „Reduta Ordona”. Generał Sowiński zginął przy kościele wolskim, broniąc się do końca. Dwa dni później Warszawa skapitulowała.`,
            en: `On 6 September 1831 the Russians took Wola. In Redoubt 54 the powder magazine exploded — the legend of its defence was immortalised by Adam Mickiewicz in the poem "Ordon’s Redoubt". General Sowiński died by the Wola church, fighting to the end. Two days later Warsaw capitulated.`,
            uk: `6 вересня 1831 року росіяни захопили Волю. У редуті № 54 вибухнув пороховий склад — легенду про його оборону увічнив Адам Міцкевич у вірші «Редут Ордона». Генерал Совінський загинув біля вольського костелу, борючись до кінця. Через два дні Варшава капітулювала.`,
          },
          people: [
            { pl: `Józef Sowiński`, en: `Józef Sowiński`, uk: `Юзеф Совінський` },
          ],
        },
      },
    },

    // ===== 1846 · Kraków Uprising =====
    '1846': {
      title: { pl: `Powstanie krakowskie`, en: `Kraków Uprising`, uk: `Краківське повстання` },
      intro: {
        pl: `Luty 1846 roku. Powstanie miało ogarnąć trzy zabory naraz, ale przywódców aresztowano w Poznaniu i plan się rozsypał. Walczy tylko Wolne Miasto Kraków i garstka górali z Chochołowa. Rząd Narodowy ogłasza zniesienie pańszczyzny — jednak chłopi w Galicji już ruszyli na dwory.`,
        en: `February 1846. The uprising was to engulf all three partitions at once, but its leaders were arrested in Poznań and the plan fell apart. Only the Free City of Kraków and a handful of highlanders from Chochołów fight. The National Government proclaims the end of serfdom — but in Galicia the peasants are already marching on the manors.`,
        uk: `Лютий 1846 року. Повстання мало охопити три частини поділеної Польщі водночас, але провідників заарештували в Познані, і план розсипався. Б’ються лише Вільне місто Краків і жменька горян із Хохолова. Національний уряд оголошує скасування панщини — та селяни в Галичині вже рушили на маєтки.`,
      },
      about: {
        pl: `<p>W lutym 1846 roku w Wolnym Mieście Krakowie wybuchło powstanie pod hasłami wolności narodowej i uwłaszczenia chłopów; dyktatorem ogłosił się Jan Tyssowski, a Edward Dembowski prowadził procesję do Podgórza, gdzie zginął. Jednocześnie w zachodniej Galicji chłopi, podburzani przez austriackich urzędników, wymordowali ponad tysiąc osób ze szlachty i służby dworskiej — tzw. rabacja, z przywódcą Jakubem Szelą.</p><p>Powstanie trwało dziewięć dni. Po jego upadku Kraków włączono do Austrii.</p>`,
        en: `<p>In February 1846 an uprising broke out in the Free City of Kraków under slogans of national freedom and land for the peasants; Jan Tyssowski proclaimed himself dictator, and Edward Dembowski led a procession to Podgórze, where he was killed. At the same time in western Galicia peasants, incited by Austrian officials, killed over a thousand nobles and manor staff — the so-called Galician Slaughter, led by Jakub Szela.</p><p>The uprising lasted nine days. After it failed, Kraków was annexed by Austria.</p>`,
        uk: `<p>У лютому 1846 року у Вільному місті Кракові спалахнуло повстання під гаслами національної свободи й наділення селян землею; диктатором проголосив себе Ян Тиссовський, а Едвард Дембовський повів процесію до Подґужа, де загинув. Водночас у Західній Галичині селяни, підбурювані австрійськими урядовцями, вбили понад тисячу осіб зі шляхти та двірської служби — так звана галицька різанина на чолі з Якубом Шелею.</p><p>Повстання тривало дев’ять днів. Після його поразки Краків приєднали до Австрії.</p>`,
      },
      outro: {
        pl: `4 marca 1846 roku do Krakowa weszły wojska rosyjskie i austriackie, a w listopadzie miasto straciło wolność. Dwa lata później Austria sama zniosła pańszczyznę w Galicji. Polscy demokraci zapamiętali lekcję: bez chłopów powstanie nie zwycięży.`,
        en: `On 4 March 1846 Russian and Austrian troops entered Kraków, and in November the city lost its freedom. Two years later Austria itself abolished serfdom in Galicia. Polish democrats remembered the lesson: without the peasants no uprising can win.`,
        uk: `4 березня 1846 року до Кракова ввійшли російські й австрійські війська, а в листопаді місто втратило свободу. Через два роки Австрія сама скасувала панщину в Галичині. Польські демократи запам’ятали урок: без селян повстання не переможе.`,
      },
      battles: {
        // 1846-02-21
        'krakow1846': {
          name: { pl: `Walki o Rynek`, en: `Fight for the Market Square`, uk: `Бої за Ринок` },
          enemy: { pl: `gen. Ludwig Collin`, en: `Gen. Ludwig Collin`, uk: `ген. Людвіг Коллін` },
          brief: {
            pl: `W nocy oddziały powstańcze wchodzą do Krakowa z kilku stron. Austriacka załoga generała Collina trzyma Rynek. Opanuj plac, zanim Austriacy zbiorą się w kolumnę.`,
            en: `At night insurgent units enter Kraków from several sides. General Collin’s Austrian garrison holds the Market Square. Seize the square before the Austrians form a column.`,
            uk: `Уночі повстанські загони входять до Кракова з кількох боків. Австрійська залога генерала Колліна тримає Ринок. Опануй площу, перш ніж австрійці зберуться в колону.`,
          },
          hist: {
            pl: `Pierwszy atak, w nocy z 20 na 21 lutego, Austriacy odparli. Gdy jednak do miasta zbliżały się kolejne gromady powstańców, Collin nie chciał ryzykować oblężenia i 22 lutego wycofał się do Podgórza. Tego dnia w Krakowie powstał Rząd Narodowy.`,
            en: `The Austrians beat off the first attack on the night of 20–21 February. But as more bands of insurgents approached the city, Collin did not want to risk a siege and on 22 February withdrew to Podgórze. That day the National Government was formed in Kraków.`,
            uk: `Перший напад, у ніч із 20 на 21 лютого, австрійці відбили. Та коли до міста наближалися нові гурти повстанців, Коллін не захотів ризикувати облогою і 22 лютого відійшов до Подґужа. Того дня в Кракові постав Національний уряд.`,
          },
          people: [
            { pl: `Dowódca powstańców`, en: `Insurgent commander`, uk: `Командир повстанців` },
          ],
        },
        // 1846-02-22
        'chocholow': {
          name: { pl: `Poruseństwo chochołowskie`, en: `The Chochołów Rising`, uk: `Хохолівське повстання` },
          enemy: { pl: `Romuald Fiutowski`, en: `Romuald Fiutowski`, uk: `Ромуальд Фютовський` },
          brief: {
            pl: `Górale z nauczycielem Andrusikiewiczem i księdzem Kmietowiczem rozbroili posterunki straży i czekają na wieści z Krakowa. Nocą do Chochołowa wraca straż z chłopami z Czarnego Dunajca. Obroń wieś.`,
            en: `The highlanders, led by the teacher Andrusikiewicz and the priest Kmietowicz, have disarmed the guard posts and await news from Kraków. At night the guards return to Chochołów with peasants from Czarny Dunajec. Defend the village.`,
            uk: `Горяни з учителем Андрусікевичем і священником Кметовичем роззброїли пости варти й чекають вістей із Кракова. Уночі до Хохолова повертається варта із селянами з Чорного Дунайця. Оборони село.`,
          },
          hist: {
            pl: `W nocy z 22 na 23 lutego górale odparli atak strażników dowodzonych przez Romualda Fiutowskiego, ale Andrusikiewicz i Kmietowicz zostali ranni. Następnego dnia, wobec nowych sił i bez pomocy z Krakowa, powstańcy złożyli broń. Około 150 z nich trafiło do więzienia.`,
            en: `On the night of 22–23 February the highlanders beat off an attack by guards under Romuald Fiutowski, but Andrusikiewicz and Kmietowicz were wounded. The next day, facing fresh forces and with no help from Kraków, the insurgents laid down their arms. About 150 of them were imprisoned.`,
            uk: `У ніч із 22 на 23 лютого горяни відбили напад вартових під командою Ромуальда Фютовського, але Андрусікевича й Кметовича поранено. Наступного дня, перед новими силами й без допомоги з Кракова, повстанці склали зброю. Близько 150 із них потрапили до в’язниці.`,
          },
          people: [
            { pl: `Jan Kanty Andrusikiewicz`, en: `Jan Kanty Andrusikiewicz`, uk: `Ян Канти Андрусікевич` },
          ],
        },
        // 1846-02-26
        'gdow': {
          name: { pl: `Gdów`, en: `Gdów`, uk: `Ґдув` },
          enemy: { pl: `płk Ludwig von Benedek`, en: `Col. Ludwig von Benedek`, uk: `полк. Людвіг фон Бенедек` },
          brief: {
            pl: `Pułkownik Benedek idzie na Kraków. Pod Gdowem dopadł źle pilnowany oddział Suchorzewskiego, a z nim idą chłopi, którym powiedziano, że powstańcy chcą przywrócić pańszczyznę. Zbierz ludzi i utrzymaj się przy cmentarzu.`,
            en: `Colonel Benedek is marching on Kraków. At Gdów he has caught Suchorzewski’s poorly guarded unit, and with him come peasants who were told the insurgents want to bring serfdom back. Rally your men and hold by the cemetery.`,
            uk: `Полковник Бенедек іде на Краків. Під Ґдувом він застав зненацька погано вартований загін Сухожевського, а з ним ідуть селяни, яким сказали, що повстанці хочуть повернути панщину. Збери людей і втримайся біля цвинтаря.`,
          },
          hist: {
            pl: `26 lutego 1846 roku Benedek z około 500 żołnierzami i tłumem chłopów zaskoczył oddział Jakuba Suchorzewskiego, który lekceważył ostrzeżenia. Kosynierów otoczono pod murem cmentarza. Pochowano tam 154 poległych. Była to jedyna bitwa polowa powstania krakowskiego.`,
            en: `On 26 February 1846 Benedek, with about 500 soldiers and a crowd of peasants, surprised the unit of Jakub Suchorzewski, who had ignored warnings. The scythemen were surrounded against the cemetery wall. 154 of the fallen were buried there. It was the only field battle of the Kraków Uprising.`,
            uk: `26 лютого 1846 року Бенедек із близько 500 вояками й натовпом селян заскочив загін Якуба Сухожевського, який знехтував попередженнями. Косинерів оточили під муром цвинтаря. Там поховали 154 загиблих. Це була єдина польова битва краківського повстання.`,
          },
          people: [
            { pl: `Jakub Suchorzewski`, en: `Jakub Suchorzewski`, uk: `Якуб Сухожевський` },
          ],
        },
      },
    },

    // ===== 1848 · Greater Poland Uprising of 1848 =====
    '1848': {
      title: { pl: `Powstanie wielkopolskie 1848`, en: `Greater Poland Uprising of 1848`, uk: `Великопольське повстання 1848` },
      intro: {
        pl: `Wiosna Ludów 1848 roku. W Berlinie wybuchła rewolucja, a król pruski obiecał Wielkiemu Księstwu Poznańskiemu „reorganizację narodową”. Komitet Narodowy w Poznaniu tworzy obozy wojskowe pod komendą Ludwika Mierosławskiego. Gdy Prusy cofają obietnice i ruszają na obozy, chłopi wielkopolscy chwytają za kosy.`,
        en: `The Spring of Nations, 1848. Revolution has broken out in Berlin, and the King of Prussia promised the Grand Duchy of Posen a "national reorganisation". The National Committee in Poznań sets up military camps under Ludwik Mierosławski. When Prussia goes back on its promises and moves against the camps, the peasants of Greater Poland take up their scythes.`,
        uk: `Весна народів 1848 року. У Берліні спалахнула революція, і прусський король пообіцяв Великому князівству Познанському «національну реорганізацію». Національний комітет у Познані створює військові табори під командуванням Людвіка Мєрославського. Коли Пруссія відступає від обіцянок і рушає на табори, великопольські селяни хапаються за коси.`,
      },
      about: {
        pl: `<p>Powstanie wielkopolskie 1848 roku było częścią europejskiej Wiosny Ludów. Po rewolucji marcowej w Berlinie Polacy z Wielkiego Księstwa Poznańskiego liczyli na autonomię. Komitet Narodowy zorganizował obozy, w których ćwiczyło kilka tysięcy ochotników.</p><p>Po ugodzie w Jarosławcu część obozów rozwiązano, ale Prusacy zaatakowali pozostałe. Powstańcy pod wodzą Ludwika Mierosławskiego wygrali bitwy pod Miłosławiem i Sokołowem, jednak wobec przewagi wroga skapitulowali 9 maja 1848 roku w Bardzie.</p><p>W tym samym roku walki toczyły się też w Krakowie i we Lwowie, a polscy ochotnicy, m.in. Józef Bem, walczyli w rewolucji węgierskiej.</p>`,
        en: `<p>The Greater Poland Uprising of 1848 was part of the European Spring of Nations. After the March revolution in Berlin the Poles of the Grand Duchy of Posen hoped for autonomy. The National Committee organised camps where several thousand volunteers trained.</p><p>After the Jarosławiec agreement some camps were disbanded, but the Prussians attacked the others. The insurgents under Ludwik Mierosławski won battles at Miłosław and Sokołowo, but facing overwhelming odds they capitulated on 9 May 1848 at Bardo.</p><p>In the same year fighting also took place in Kraków and Lviv, and Polish volunteers, including Józef Bem, fought in the Hungarian revolution.</p>`,
        uk: `<p>Великопольське повстання 1848 року було частиною європейської Весни народів. Після березневої революції в Берліні поляки Великого князівства Познанського сподівалися на автономію. Національний комітет організував табори, де вправлялися кілька тисяч добровольців.</p><p>Після угоди в Ярославці частину таборів розпустили, але пруссаки напали на інші. Повстанці на чолі з Людвіком Мєрославським виграли бої під Мілославом і Соколовом, проте перед переважаючими силами капітулювали 9 травня 1848 року в Бардо.</p><p>Того ж року бої точилися також у Кракові та Львові, а польські добровольці, зокрема Юзеф Бем, воювали в угорській революції.</p>`,
      },
      outro: {
        pl: `9 maja 1848 roku w Bardzie oddziały powstańcze złożyły broń. Mierosławski trafił do więzienia, a potem walczył w rewolucjach na Sycylii i Badenii. Choć zryw przegrał, chłopi wielkopolscy po raz pierwszy masowo stanęli do walki o Polskę — to doświadczenie zaowocowało 70 lat później.`,
        en: `On 9 May 1848 the insurgent units laid down their arms at Bardo. Mierosławski was imprisoned and later fought in the revolutions in Sicily and Baden. Although the revolt failed, the peasants of Greater Poland had for the first time fought en masse for Poland — an experience that bore fruit 70 years later.`,
        uk: `9 травня 1848 року в Бардо повстанські загони склали зброю. Мєрославського ув’язнили, а згодом він воював у революціях на Сицилії та в Бадені. Хоча повстання зазнало поразки, великопольські селяни вперше масово стали до боротьби за Польщу — цей досвід дав плоди через 70 років.`,
      },
      battles: {
        // 1848-04-29
        'ksiaz': {
          name: { pl: `Książ`, en: `Książ`, uk: `Ксьонж` },
          enemy: { pl: `płk Brandt`, en: `Col. Brandt`, uk: `полк. Брандт` },
          brief: {
            pl: `Prusacy idą na Książ, gdzie stoi powstańczy oddział złożony głównie z kosynierów. Miasteczko trzeba utrzymać jak najdłużej, by Mierosławski zdążył zebrać siły pod Miłosławiem.`,
            en: `The Prussians are marching on Książ, held by an insurgent detachment made up mostly of scythemen. The town must be held as long as possible so Mierosławski can gather his forces at Miłosław.`,
            uk: `Пруссаки йдуть на Ксьонж, де стоїть повстанський загін, складений переважно з косинерів. Містечко треба втримати якнайдовше, щоб Мєрославський встиг зібрати сили під Мілославом.`,
          },
          hist: {
            pl: `29 kwietnia 1848 roku Prusacy po zaciętej walce zdobyli Książ. Obrońcy bronili się w zabudowaniach; miasteczko spłonęło, a wielu kosynierów zginęło. Mimo klęski walka zatrzymała wroga i pozwoliła głównym siłom przygotować się do bitwy pod Miłosławiem.`,
            en: `On 29 April 1848 the Prussians took Książ after fierce fighting. The defenders fought from the buildings; the town burned and many scythemen were killed. Despite the defeat, the fight delayed the enemy and let the main forces prepare for the battle of Miłosław.`,
            uk: `29 квітня 1848 року пруссаки після запеклого бою захопили Ксьонж. Оборонці билися в будівлях; містечко згоріло, багато косинерів загинуло. Попри поразку бій затримав ворога й дав головним силам підготуватися до битви під Мілославом.`,
          },
        },
        // 1848-04-30
        'miloslaw': {
          name: { pl: `Miłosław`, en: `Miłosław`, uk: `Мілослав` },
          enemy: { pl: `gen. Blumen`, en: `Gen. Blumen`, uk: `ген. Блюмен` },
          brief: {
            pl: `Mierosławski ustawił powstańców w Miłosławiu i okolicznych zabudowaniach. Prusacy generała Blumena wchodzą do miasteczka. Gdy ugrzęzną w walce ulicznej, uderz kosynierami i jazdą z flanki.`,
            en: `Mierosławski has posted the insurgents in Miłosław and the nearby buildings. General Blumen’s Prussians are entering the town. When they get bogged down in street fighting, strike their flank with scythemen and cavalry.`,
            uk: `Мєрославський розставив повстанців у Мілославі й навколишніх будівлях. Пруссаки генерала Блюмена входять у містечко. Коли вони загрузнуть у вуличних боях, вдар косинерами й кіннотою з флангу.`,
          },
          hist: {
            pl: `30 kwietnia 1848 roku powstańcy Mierosławskiego pokonali pod Miłosławiem oddziały pruskie. Walczono w miasteczku i w parku pałacowym; szarża kosynierów i jazdy zmusiła Prusaków do odwrotu. Było to największe zwycięstwo Polaków w Wiośnie Ludów, choć Mierosławski nie zdołał go w pełni wykorzystać.`,
            en: `On 30 April 1848 Mierosławski’s insurgents defeated the Prussian troops at Miłosław. The fighting took place in the town and in the palace park; a charge by scythemen and cavalry forced the Prussians to retreat. It was the greatest Polish victory of the Spring of Nations, though Mierosławski could not fully exploit it.`,
            uk: `30 квітня 1848 року повстанці Мєрославського розбили під Мілославом прусські частини. Бої точилися в містечку й палацовому парку; атака косинерів і кінноти змусила пруссаків відступити. Це була найбільша польська перемога Весни народів, хоча Мєрославський не зміг повністю нею скористатися.`,
          },
          people: [
            { pl: `Ludwik Mierosławski`, en: `Ludwik Mierosławski`, uk: `Людвік Мєрославський` },
          ],
        },
        // 1848-05-02
        'sokolowo': {
          name: { pl: `Sokołowo`, en: `Sokołowo`, uk: `Соколово` },
          enemy: { pl: `gen. Hirschfeld`, en: `Gen. Hirschfeld`, uk: `ген. Гіршфельд` },
          brief: {
            pl: `Pod Sokołowem koło Wrześni Prusacy znowu nacierają. Nasze siły są zmęczone, ale ich duch jest wysoki. Odeprzyj atak, a potem przegoń wroga z pola.`,
            en: `At Sokołowo near Września the Prussians attack again. Our troops are tired, but their spirit is high. Beat off the attack and then drive the enemy from the field.`,
            uk: `Під Соколовом біля Вжесні пруссаки знову наступають. Наші сили втомлені, але їхній дух високий. Відбий атаку, а потім прожени ворога з поля.`,
          },
          hist: {
            pl: `2 maja 1848 roku pod Sokołowem powstańcy odnieśli drugie zwycięstwo nad Prusakami. Mimo sukcesu sytuacja była beznadziejna: wróg miał wielką przewagę liczebną, a ochotnicy się rozchodzili. Kilka dni później Mierosławski skapitulował.`,
            en: `On 2 May 1848 at Sokołowo the insurgents won their second victory over the Prussians. Despite the success the situation was hopeless: the enemy far outnumbered them and volunteers were drifting away. A few days later Mierosławski capitulated.`,
            uk: `2 травня 1848 року під Соколовом повстанці здобули другу перемогу над пруссаками. Попри успіх, становище було безнадійним: ворог мав велику чисельну перевагу, а добровольці розходилися. Кілька днів по тому Мєрославський капітулював.`,
          },
          people: [
            { pl: `Ludwik Mierosławski`, en: `Ludwik Mierosławski`, uk: `Людвік Мєрославський` },
          ],
        },
      },
    },

    // ===== 1863–1864 · January Uprising =====
    '1863': {
      title: { pl: `Powstanie styczniowe`, en: `January Uprising`, uk: `Січневе повстання` },
      intro: {
        pl: `Noc z 22 na 23 stycznia 1863 roku. Władze carskie ogłosiły brankę — przymusowy pobór do wojska, wymierzony w młodych patriotów. Tymczasowy Rząd Narodowy wzywa do powstania. Nie mamy armii ani twierdz — tylko partie powstańcze w lasach, myśliwskie strzelby i kosy. Prowadzimy wojnę partyzancką przeciw największej armii Europy.`,
        en: `The night of 22–23 January 1863. The Tsarist authorities have announced a conscription round-up aimed at young patriots. The Provisional National Government calls for an uprising. We have no army and no fortresses — only insurgent bands in the forests, hunting guns and scythes. We wage a partisan war against the largest army in Europe.`,
        uk: `Ніч на 23 січня 1863 року. Царська влада оголосила бранку — примусовий набір до війська, спрямований проти молодих патріотів. Тимчасовий Національний уряд закликає до повстання. У нас немає армії чи фортець — лише повстанські партії в лісах, мисливські рушниці й коси. Ми ведемо партизанську війну проти найбільшої армії Європи.`,
      },
      about: {
        pl: `<p>Powstanie styczniowe (1863–1864) było najdłużej trwającym polskim zrywem narodowym. Wybuchło w Królestwie Polskim i objęło też Litwę, Białoruś i częściowo Ukrainę. Stoczono ponad tysiąc bitew i potyczek, głównie partyzanckich.</p><p>Na czele stało podziemne państwo — Rząd Narodowy, z własnymi podatkami, pocztą i policją. Powstańcy walczyli kosami i strzelbami myśliwskimi przeciw regularnej armii rosyjskiej. W walkach brali udział także ochotnicy z Francji, Włoch, Węgier i Rosji, m.in. żuawi śmierci François Rochebrune’a.</p><p>W Ukrainie, na Kijowszczyźnie i Wołyniu, wystąpiła polska szlachta, jednak chłopi ukraińscy w większości nie poparli powstania. Ostatni dyktator, Romuald Traugutt, został stracony w sierpniu 1864 roku.</p>`,
        en: `<p>The January Uprising (1863–1864) was the longest Polish national revolt. It broke out in the Kingdom of Poland and spread to Lithuania, Belarus and parts of Ukraine. Over a thousand battles and skirmishes were fought, mostly partisan actions.</p><p>It was led by an underground state — the National Government, with its own taxes, post and police. Insurgents fought with scythes and hunting guns against the regular Russian army. Volunteers from France, Italy, Hungary and Russia also took part, among them François Rochebrune’s Zouaves of Death.</p><p>In Ukraine, in the Kyiv region and Volhynia, Polish gentry rose up, but most Ukrainian peasants did not support the uprising. The last dictator, Romuald Traugutt, was executed in August 1864.</p>`,
        uk: `<p>Січневе повстання (1863–1864) — найтриваліше польське національне повстання. Воно спалахнуло в Королівстві Польському й охопило також Литву, Білорусь і частково Україну. Відбулося понад тисячу битв і сутичок, переважно партизанських.</p><p>Його очолювала підпільна держава — Національний уряд із власними податками, поштою та поліцією. Повстанці воювали косами й мисливськими рушницями проти регулярної російської армії. Брали участь і добровольці з Франції, Італії, Угорщини та Росії, зокрема «зуави смерті» Франсуа Рошбрюна.</p><p>В Україні, на Київщині й Волині, виступила польська шляхта, проте українські селяни переважно не підтримали повстання. Останнього диктатора, Ромуальда Траугутта, стратили в серпні 1864 року.</p>`,
      },
      outro: {
        pl: `5 sierpnia 1864 roku na stokach Cytadeli Warszawskiej powieszono Romualda Traugutta i czterech członków Rządu Narodowego. Ostatnie oddziały walczyły do jesieni 1864, a ksiądz Stanisław Brzóska — do 1865 roku. Represje objęły dziesiątki tysięcy ludzi zesłanych na Syberię. Car uwłaszczył chłopów w Królestwie, a samą nazwę Królestwa Polskiego zastąpiono „Krajem Przywiślańskim”.`,
        en: `On 5 August 1864 Romuald Traugutt and four members of the National Government were hanged on the slopes of the Warsaw Citadel. The last units fought until autumn 1864, and the priest Stanisław Brzóska until 1865. Tens of thousands were exiled to Siberia. The Tsar granted land to the peasants of the Kingdom, and the very name of the Kingdom of Poland was replaced by the "Vistula Land".`,
        uk: `5 серпня 1864 року на схилах Варшавської цитаделі повісили Ромуальда Траугутта й чотирьох членів Національного уряду. Останні загони воювали до осені 1864 року, а ксьондз Станіслав Бжуска — до 1865-го. Десятки тисяч людей заслали до Сибіру. Цар наділив селян Королівства землею, а саму назву Королівства Польського замінили «Привіслянським краєм».`,
      },
      battles: {
        // 1863-02-03
        'wegrow': {
          name: { pl: `Węgrów`, en: `Węgrów`, uk: `Венгрув` },
          enemy: { pl: `płk Gieorgij Papaafanasopuło`, en: `Col. Georgi Papaafanasopulo`, uk: `полк. Георгій Папаафанасопуло` },
          brief: {
            pl: `Oddziały powstańcze zebrały się w Węgrowie. Rosjanie podeszli od strony Sokołowa i ustawili działa na wzgórzu za miastem, zamykając drogę. Kosynierzy Władysława Jabłonowskiego uderzą na baterię, by reszta oddziału mogła się wymknąć. Wyprowadź co najmniej połowę ludzi przez północny skraj mapy.`,
            en: `The insurgent bands have gathered in Węgrów. The Russians came from Sokołów and placed their guns on a hill beyond the town, closing the road. Władysław Jabłonowski’s scythemen will charge the battery so the rest can slip away. Get at least half your men out through the northern map edge.`,
            uk: `Повстанські загони зібралися у Венгруві. Росіяни підійшли з боку Соколова й поставили гармати на пагорбі за містом, перекривши шлях. Косинери Владислава Яблоновського вдарять на батарею, щоб решта загону змогла вислизнути. Виведи щонайменше половину людей через північний край мапи.`,
          },
          hist: {
            pl: `3 lutego 1863 roku kosynierzy pod Węgrowem zaatakowali rosyjską baterię w samobójczej szarży. Większość z nich zginęła od kartaczy, ale ich poświęcenie pozwoliło głównym siłom wycofać się z miasta. Bitwa stała się jednym z symboli powstania; opisał ją m.in. Stefan Żeromski.`,
            en: `On 3 February 1863 the scythemen at Węgrów attacked a Russian battery in a suicidal charge. Most were cut down by canister, but their sacrifice allowed the main force to withdraw from the town. The battle became one of the symbols of the uprising; Stefan Żeromski among others wrote about it.`,
            uk: `3 лютого 1863 року косинери під Венгрувом кинулися на російську батарею в самогубній атаці. Більшість із них загинула від картечі, але їхня жертва дала змогу головним силам відступити з міста. Битва стала одним із символів повстання; її описав, зокрема, Стефан Жеромський.`,
          },
          people: [
            { pl: `Władysław Jabłonowski`, en: `Władysław Jabłonowski`, uk: `Владислав Яблоновський` },
          ],
        },
        // 1863-02-24
        'malogoszcz': {
          name: { pl: `Małogoszcz`, en: `Małogoszcz`, uk: `Малогощ` },
          enemy: { pl: `płk Dobrowolski`, en: `Col. Dobrovolsky`, uk: `полк. Добровольський` },
          brief: {
            pl: `Oddział Mariana Langiewicza zajął Małogoszcz. Rosjanie nadchodzą z dwóch stron. Utrzymaj miasteczko do zmroku, by oddział mógł wycofać się w porządku.`,
            en: `Marian Langiewicz’s force has occupied Małogoszcz. The Russians are approaching from two sides. Hold the town until nightfall so the force can withdraw in good order.`,
            uk: `Загін Мар’яна Лянгевича зайняв Малогощ. Росіяни підходять із двох боків. Утримай містечко до смерку, щоб загін зміг відступити в порядку.`,
          },
          hist: {
            pl: `24 lutego 1863 roku pod Małogoszczem oddział Langiewicza stoczył jedną z największych bitew powstania. Po kilkugodzinnej walce, w której zginęło kilkuset powstańców, Polacy wycofali się w stronę Pińczowa. Rosjanie, mszcząc się, spalili część miasteczka.`,
            en: `On 24 February 1863 Langiewicz’s force fought one of the largest battles of the uprising at Małogoszcz. After several hours of combat in which some hundreds of insurgents died, the Poles withdrew towards Pińczów. In revenge the Russians burned part of the town.`,
            uk: `24 лютого 1863 року під Малогощем загін Лянгевича провів одну з найбільших битв повстання. Після кількагодинного бою, у якому загинуло кілька сотень повстанців, поляки відступили до Пінчува. Мстячись, росіяни спалили частину містечка.`,
          },
          people: [
            { pl: `Marian Langiewicz`, en: `Marian Langiewicz`, uk: `Мар’ян Лянгевич` },
          ],
        },
        // 1863-03-18
        'grochowiska': {
          name: { pl: `Grochowiska`, en: `Grochowiska`, uk: `Гроховиська` },
          enemy: { pl: `płk Ksawery Czengiery`, en: `Col. Ksawery Czengiery`, uk: `полк. Ксаверій Ченгері` },
          brief: {
            pl: `Langiewicz, ogłoszony dyktatorem powstania, stoi pod Grochowiskami. Rosjanie atakują jego obóz. Żuawi śmierci Rochebrune’a czekają na znak do kontrataku na bagnety. Odeprzyj natarcie i rozbij wroga.`,
            en: `Langiewicz, proclaimed dictator of the uprising, stands at Grochowiska. The Russians attack his camp. Rochebrune’s Zouaves of Death await the signal for a bayonet counterattack. Beat off the assault and break the enemy.`,
            uk: `Лянгевич, проголошений диктатором повстання, стоїть під Гроховиськами. Росіяни атакують його табір. «Зуави смерті» Рошбрюна чекають сигналу до багнетної контратаки. Відбий наступ і розбий ворога.`,
          },
          hist: {
            pl: `18 marca 1863 roku pod Grochowiskami powstańcy odparli Rosjan, a szarża żuawów śmierci przesądziła o zwycięstwie. Mimo sukcesu Langiewicz kilka dni później rozwiązał oddział i przeszedł do Galicji, gdzie został internowany przez Austriaków. Dyktatura upadła po zaledwie tygodniu.`,
            en: `On 18 March 1863 at Grochowiska the insurgents repelled the Russians, and the charge of the Zouaves of Death decided the victory. Despite the success Langiewicz disbanded his force a few days later and crossed into Galicia, where the Austrians interned him. His dictatorship collapsed after barely a week.`,
            uk: `18 березня 1863 року під Гроховиськами повстанці відбили росіян, а атака «зуавів смерті» вирішила перемогу. Попри успіх, Лянгевич за кілька днів розпустив загін і перейшов до Галичини, де його інтернували австрійці. Диктатура впала лише за тиждень.`,
          },
          people: [
            { pl: `Marian Langiewicz`, en: `Marian Langiewicz`, uk: `Мар’ян Лянгевич` },
          ],
        },
        // 1863-08-08
        'zyrzyn': {
          name: { pl: `Żyrzyn`, en: `Żyrzyn`, uk: `Жижин` },
          enemy: { pl: `por. Laudański`, en: `Lt. Laudański`, uk: `пор. Лауданський` },
          brief: {
            pl: `Michał Heydenreich „Kruk” przygotował zasadzkę na rosyjski konwój wiozący pieniądze z Lublina do Warszawy. Nasi strzelcy kryją się w zaroślach przy trakcie. Gdy kolumna wejdzie w pułapkę — rozbij ją.`,
            en: `Michał Heydenreich "Kruk" has set an ambush for a Russian convoy carrying money from Lublin to Warsaw. Our riflemen hide in the thickets by the road. When the column enters the trap — destroy it.`,
            uk: `Міхал Гайденрайх «Крук» влаштував засідку на російський конвой, що везе гроші з Любліна до Варшави. Наші стрільці ховаються в заростях біля шляху. Коли колона ввійде в пастку — розбий її.`,
          },
          hist: {
            pl: `8 sierpnia 1863 roku pod Żyrzynem powstańcy Heydenreicha rozbili silną kolumnę rosyjską eskortującą transport pieniędzy. Zdobyto dwa działa i około 200 tysięcy rubli, które trafiły do skarbu Rządu Narodowego. Było to jedno z największych zwycięstw powstania.`,
            en: `On 8 August 1863 at Żyrzyn Heydenreich’s insurgents destroyed a strong Russian column escorting a money transport. They captured two guns and about 200,000 roubles, which went to the National Government’s treasury. It was one of the greatest victories of the uprising.`,
            uk: `8 серпня 1863 року під Жижином повстанці Гайденрайха розбили сильну російську колону, що супроводжувала грошовий транспорт. Здобули дві гармати й близько 200 тисяч рублів, які потрапили до скарбниці Національного уряду. Це була одна з найбільших перемог повстання.`,
          },
          people: [
            { pl: `Michał Heydenreich „Kruk”`, en: `Michał Heydenreich "Kruk"`, uk: `Міхал Гайденрайх «Крук»` },
          ],
        },
      },
    },

    // ===== 1863 · 1863 in Ruthenia =====
    '1863ru': {
      title: { pl: `Rok 1863 na Rusi`, en: `1863 in Ruthenia`, uk: `1863 рік на Русі` },
      intro: {
        pl: `Powstanie styczniowe 1863 roku to nie tylko Królestwo Polskie. Do walki staje Ukrainiec z Połtawszczyzny, oficer armii rosyjskiej Andrij Potebnia, a wiosną powstanie przenosi się na Wołyń i Kijowszczyznę — z manifestem „Złota hramota” pisanym po ukraińsku, obiecującym chłopom ziemię na własność.`,
        en: `The January Uprising of 1863 was not only in the Kingdom of Poland. A Ukrainian from the Poltava region, Russian army officer Andriy Potebnia, joins the fight, and in spring the rising spreads to Volhynia and the Kyiv region — with the “Golden Charter” manifesto written in Ukrainian, promising peasants the land as their own.`,
        uk: `Січневе повстання 1863 року — це не лише Королівство Польське. До боротьби стає українець із Полтавщини, офіцер російської армії Андрій Потебня, а навесні повстання перекидається на Волинь і Київщину — з маніфестом «Золота грамота», писаним українською, що обіцяв селянам землю у власність.`,
      },
      about: {
        pl: `<p>Andrij Potebnia (1838–1863), brat językoznawcy Ołeksandra Potebni, założył w Królestwie Polskim tajny Komitet Oficerów Rosyjskich, który współpracował z polskim podziemiem. Po wybuchu powstania walczył w oddziale Mariana Langiewicza i zginął w marcu 1863 roku w walkach pod Skałą. Pochowano go w Ojcowskim Parku.</p><p>W maju 1863 roku powstanie wybuchło na Kijowszczyźnie i Wołyniu. Powstańcy rozpowszechniali „Złotą hramotę” — po ukraińsku napisany akt nadania chłopom ziemi. Większość chłopów nie poparła jednak powstania prowadzonego przez polską szlachtę, a w wielu miejscach sama wyłapywała powstańców. Najdłużej walczył na Wołyniu oddział jazdy Edmunda Różyckiego, który po zwycięstwie pod Salichą przeszedł do Galicji.</p><p>Ukraiński udział w powstaniu był więc niewielki, ale realny — a Potebnia stał się symbolem hasła „Za naszą i waszą wolność”.</p>`,
        en: `<p>Andriy Potebnia (1838–1863), brother of the linguist Oleksandr Potebnia, founded in the Kingdom of Poland a secret Committee of Russian Officers that worked with the Polish underground. When the rising broke out he fought in Marian Langiewicz’s unit and was killed in March 1863 in the fighting near Skała. He is buried in the Ojców area.</p><p>In May 1863 the rising broke out in the Kyiv region and Volhynia. The insurgents spread the “Golden Charter” — an act, written in Ukrainian, granting land to the peasants. Most peasants, however, did not back a rising led by the Polish gentry, and in many places they caught the insurgents themselves. The longest fight in Volhynia was waged by Edmund Różycki’s cavalry, which after its victory at Salykha crossed into Galicia.</p><p>Ukrainian participation in the rising was thus small but real — and Potebnia became a symbol of the motto “For our freedom and yours”.</p>`,
        uk: `<p>Андрій Потебня (1838–1863), брат мовознавця Олександра Потебні, заснував у Королівстві Польському таємний Комітет російських офіцерів, що співпрацював із польським підпіллям. Коли спалахнуло повстання, він воював у загоні Мар’яна Лянгевича й загинув у березні 1863 року в боях під Скалою. Похований поблизу Ойцова.</p><p>У травні 1863 року повстання спалахнуло на Київщині й Волині. Повстанці поширювали «Золоту грамоту» — писаний українською акт про надання селянам землі. Проте більшість селян не підтримала повстання під проводом польської шляхти, а подекуди самі виловлювали повстанців. Найдовше на Волині воював кінний загін Едмунда Ружицького, що після перемоги під Салихою перейшов до Галичини.</p><p>Тож український внесок у повстання був невеликим, але справжнім — а Потебня став символом гасла «За нашу і вашу свободу».</p>`,
      },
      outro: {
        pl: `Powstanie upadło w 1864 roku. Grób Potebni pod Ojcowem otaczali opieką Polacy, a w 1863 roku Aleksander Hercen napisał o nim, że oddał życie za wolność obu narodów.`,
        en: `The rising collapsed in 1864. Potebnia’s grave near Ojców was cared for by Poles, and Alexander Herzen wrote of him that he gave his life for the freedom of both nations.`,
        uk: `Повстання впало 1864 року. Про могилу Потебні під Ойцовом дбали поляки, а Олександр Герцен писав про нього, що він віддав життя за свободу обох народів.`,
      },
      battles: {
        // 1863-03-05
        'skala63': {
          name: { pl: `Skała`, en: `Skała`, uk: `Скала` },
          enemy: { pl: `mjr Stozenwald`, en: `Maj. Stozenwald`, uk: `майор Штоценвальд` },
          brief: {
            pl: `Noc. Rosjanie rozbili obóz na cmentarzu pod Skałą. Langiewicz uderza z zaskoczenia — kosynierzy Potebni idą w pierwszej linii. Zdobądź cmentarz i zmuś wroga do odwrotu.`,
            en: `Night. The Russians have camped in the cemetery at Skała. Langiewicz strikes by surprise — Potebnia’s scythemen go in the first line. Take the cemetery and force the enemy to retreat.`,
            uk: `Ніч. Росіяни стали табором на цвинтарі під Скалою. Лянгевич б’є несподівано — косинери Потебні йдуть у першій лінії. Здобудь цвинтар і змусь ворога до відступу.`,
          },
          hist: {
            pl: `Po walkach pod Pieskową Skałą 4 marca 1863 roku, w nocy z 4 na 5 marca, oddział Langiewicza uderzył na obóz rosyjski na cmentarzu pod Skałą. Po trzygodzinnej walce zaskoczeni Rosjanie wycofali się ku Miechowowi, porzucając zaopatrzenie. W walkach tych dni poległ Andrij Potebnia.`,
            en: `After the fighting at Pieskowa Skała on 4 March 1863, on the night of 4–5 March Langiewicz’s unit attacked the Russian camp in the cemetery at Skała. After three hours the surprised Russians withdrew towards Miechów, leaving their supplies. Andriy Potebnia fell in the fighting of those days.`,
            uk: `Після боїв під Песковою Скалою 4 березня 1863 року, у ніч на 5 березня, загін Лянгевича вдарив на російський табір на цвинтарі під Скалою. Після трьохгодинного бою заскочені росіяни відступили на Мехув, покинувши припаси. У боях тих днів загинув Андрій Потебня.`,
          },
          messages: [
            { pl: `Nocny atak zaskoczył Rosjan!`, en: `The night attack has taken the Russians by surprise!`, uk: `Нічна атака заскочила росіян!` },
          ],
          people: [
            { pl: `Kosynierzy Potebni`, en: `Potebnia’s scythemen`, uk: `Косинери Потебні` },
            { pl: `Marian Langiewicz`, en: `Marian Langiewicz`, uk: `Мар’ян Лянгевич` },
          ],
        },
        // 1863-05-17
        'miropol': {
          name: { pl: `Miropol`, en: `Myropil`, uk: `Миропіль` },
          enemy: { pl: `kpt. Kaznakow`, en: `Capt. Kaznakov`, uk: `капітан Казнаков` },
          brief: {
            pl: `Wołyńscy powstańcy zostali dopadnięci pod Miropolem przez Rosjan kapitana Kaznakowa. Przebij się na zachód, ku Galicji — wyprowadź jak najwięcej ludzi.`,
            en: `The Volhynian insurgents have been caught at Myropil by Captain Kaznakov’s Russians. Break out westwards, towards Galicia — get as many men out as you can.`,
            uk: `Волинських повстанців наздогнали під Мирополем росіяни капітана Казнакова. Прорвися на захід, до Галичини — виведи якомога більше людей.`,
          },
          hist: {
            pl: `W maju 1863 roku oddziały wołyńskie próbowały przebić się ku granicy galicyjskiej. 16–17 maja pod Miropolem nad Słuczą zostały rozbite przez wojska rosyjskie kapitana Kaznakowa. Część powstańców zdołała ujść i dołączyć do innych oddziałów.`,
            en: `In May 1863 the Volhynian units tried to break through towards the Galician border. On 16–17 May at Myropil on the Sluch they were defeated by Russian troops under Captain Kaznakov. Some insurgents managed to escape and join other units.`,
            uk: `У травні 1863 року волинські загони намагалися пробитися до галицького кордону. 16–17 травня під Мирополем над Случчю їх розбили російські війська капітана Казнакова. Частині повстанців вдалося вирватися й приєднатися до інших загонів.`,
          },
        },
        // 1863-05-26
        'salicha': {
          name: { pl: `Salicha`, en: `Salykha`, uk: `Салиха` },
          enemy: { pl: `kpt. Łomonosow`, en: `Capt. Lomonosov`, uk: `капітан Ломоносов` },
          brief: {
            pl: `Jazda Edmunda Różyckiego idzie na zachód, ku Galicji. Rosjanie zastępują jej drogę. Użyj szybkości: zwiąż piechotę ogniem, a jazdą uderz w skrzydło.`,
            en: `Edmund Różycki’s cavalry is heading west towards Galicia. The Russians bar its way. Use speed: pin the infantry with fire and hit the flank with the horse.`,
            uk: `Кіннота Едмунда Ружицького йде на захід, до Галичини. Росіяни заступають їй дорогу. Скористайся швидкістю: зв’яжи піхоту вогнем, а кіннотою вдар у фланг.`,
          },
          hist: {
            pl: `Edmund Różycki wyruszył 8 maja 1863 roku spod Żytomierza z oddziałem jazdy na zachód. 26 maja pod Salichą rozbił zagradzający mu drogę oddział rosyjski — było to jedno z niewielu zwycięstw powstania na Rusi. Następnie przeszedł do Galicji.`,
            en: `Edmund Różycki set out westwards from near Zhytomyr on 8 May 1863 with a cavalry unit. On 26 May at Salykha he defeated a Russian force barring his way — one of the rising’s few victories in Ruthenia. He then crossed into Galicia.`,
            uk: `Едмунд Ружицький вирушив 8 травня 1863 року з-під Житомира з кінним загоном на захід. 26 травня під Салихою він розбив російський загін, що заступав йому дорогу, — одна з небагатьох перемог повстання на Русі. Після того він перейшов до Галичини.`,
          },
          people: [
            { pl: `Edmund Różycki`, en: `Edmund Różycki`, uk: `Едмунд Ружицький` },
          ],
        },
      },
    },

    // ===== 1918 · Anti-Hetman Uprising =====
    '1918ua': {
      title: { pl: `Powstanie antyhetmańskie`, en: `Anti-Hetman Uprising`, uk: `Антигетьманське повстання` },
      intro: {
        pl: `Listopad 1918 roku. Niemcy przegrywają wojnę światową, a wspierany przez nich hetman Pawło Skoropadski ogłasza federację z przyszłą „białą” Rosją. Ukraińskie partie tworzą Dyrektoriat i wzywają do powstania w obronie niepodległej Ukraińskiej Republiki Ludowej. Na czele stają Strzelcy Siczowi Jewhena Konowalca.`,
        en: `November 1918. Germany is losing the World War, and Hetman Pavlo Skoropadsky, whom it supported, proclaims federation with a future "White" Russia. Ukrainian parties form the Directorate and call for an uprising to defend the independent Ukrainian People’s Republic. At its head stand Yevhen Konovalets’s Sich Riflemen.`,
        uk: `Листопад 1918 року. Німеччина програє світову війну, а підтримуваний нею гетьман Павло Скоропадський проголошує федерацію з майбутньою «білою» Росією. Українські партії утворюють Директорію й закликають до повстання на захист незалежної Української Народної Республіки. На чолі стають Січові стрільці Євгена Коновальця.`,
      },
      about: {
        pl: `<p>Powstanie antyhetmańskie (listopad–grudzień 1918) było zbrojnym wystąpieniem Dyrektoriatu Ukraińskiej Republiki Ludowej przeciw Hetmanatowi Pawła Skoropadskiego. Dyrektoriat, kierowany przez Wołodymyra Wynnyczenkę i Symona Petlurę, ogłosił powstanie 14 listopada 1918 roku w Białej Cerkwi.</p><p>Trzonem sił powstańczych byli Strzelcy Siczowi — Ukraińcy z Galicji, dawni żołnierze armii austro-węgierskiej wzięci do rosyjskiej niewoli. Do powstania przyłączyły się dziesiątki tysięcy chłopów niezadowolonych z polityki agrarnej hetmana i niemieckich rekwizycji. Wojska niemieckie, dążące do powrotu do kraju, zachowały neutralność.</p><p>14 grudnia 1918 roku Skoropadski abdykował, a Dyrektoriat wkroczył do Kijowa. Odnowiona URL musiała wkrótce walczyć z bolszewikami, białymi i Polską.</p>`,
        en: `<p>The Anti-Hetman Uprising (November–December 1918) was an armed revolt of the Directorate of the Ukrainian People’s Republic against Pavlo Skoropadsky’s Hetmanate. The Directorate, led by Volodymyr Vynnychenko and Symon Petliura, proclaimed the uprising on 14 November 1918 in Bila Tserkva.</p><p>The core of the insurgent forces were the Sich Riflemen — Ukrainians from Galicia who had served in the Austro-Hungarian army and been taken prisoner by Russia. Tens of thousands of peasants angry at the Hetman’s land policy and German requisitions joined. The German troops, eager to go home, stayed neutral.</p><p>On 14 December 1918 Skoropadsky abdicated and the Directorate entered Kyiv. The restored UPR soon had to fight the Bolsheviks, the Whites and Poland.</p>`,
        uk: `<p>Антигетьманське повстання (листопад–грудень 1918) — збройний виступ Директорії Української Народної Республіки проти Гетьманату Павла Скоропадського. Директорія на чолі з Володимиром Винниченком і Симоном Петлюрою проголосила повстання 14 листопада 1918 року в Білій Церкві.</p><p>Кістяком повстанських сил були Січові стрільці — українці з Галичини, колишні вояки австро-угорської армії, що побували в російському полоні. До повстання пристали десятки тисяч селян, невдоволених аграрною політикою гетьмана й німецькими реквізиціями. Німецькі війська, що прагнули повернутися додому, зберігали нейтралітет.</p><p>14 грудня 1918 року Скоропадський зрікся влади, і Директорія вступила до Києва. Відновлена УНР незабаром мусила воювати з більшовиками, білими й Польщею.</p>`,
      },
      outro: {
        pl: `Dyrektoriat przejął władzę w Kijowie, a 22 stycznia 1919 roku proklamowano Akt Zjednoczenia URL z Zachodnioukraińską Republiką Ludową. Niepodległość trwała jednak krótko: już w lutym 1919 roku bolszewicy zajęli Kijów. Długa wojna o Ukrainę zakończyła się w 1921 roku jej podziałem między Polskę i Rosję Sowiecką.`,
        en: `The Directorate took power in Kyiv, and on 22 January 1919 the Act of Unification of the UPR with the West Ukrainian People’s Republic was proclaimed. Independence was short-lived: in February 1919 the Bolsheviks took Kyiv. The long war for Ukraine ended in 1921 with its partition between Poland and Soviet Russia.`,
        uk: `Директорія взяла владу в Києві, а 22 січня 1919 року проголосили Акт Злуки УНР із Західноукраїнською Народною Республікою. Проте незалежність тривала недовго: уже в лютому 1919 року більшовики зайняли Київ. Довга війна за Україну завершилася 1921 року її поділом між Польщею та Радянською Росією.`,
      },
      battles: {
        // 1918-11-15
        'bilacerkwa': {
          name: { pl: `Biała Cerkiew`, en: `Bila Tserkva`, uk: `Біла Церква` },
          enemy: { pl: `Dowódca załogi hetmańskiej`, en: `Hetman’s garrison commander`, uk: `Командир гетьманської залоги` },
          brief: {
            pl: `Dyrektoriat ogłosił powstanie w Białej Cerkwi, gdzie stacjonują Strzelcy Siczowi. Hetmańska załoga trzyma dworzec kolejowy. Zajmij dworzec, zanim z Kijowa przyjdą posiłki.`,
            en: `The Directorate has proclaimed the uprising in Bila Tserkva, where the Sich Riflemen are stationed. The Hetman’s garrison holds the railway station. Take the station before reinforcements arrive from Kyiv.`,
            uk: `Директорія проголосила повстання в Білій Церкві, де стоять Січові стрільці. Гетьманська залога тримає залізничну станцію. Займи станцію, перш ніж із Києва прийдуть підкріплення.`,
          },
          hist: {
            pl: `14–15 listopada 1918 roku Strzelcy Siczowi w Białej Cerkwi rozbroili hetmańską załogę i opanowali miasto. Z Białej Cerkwi wyruszyli na Kijów, a po drodze dołączały do nich tysiące chłopskich ochotników.`,
            en: `On 14–15 November 1918 the Sich Riflemen in Bila Tserkva disarmed the Hetman’s garrison and took control of the town. From Bila Tserkva they set out for Kyiv, joined along the way by thousands of peasant volunteers.`,
            uk: `14–15 листопада 1918 року Січові стрільці в Білій Церкві роззброїли гетьманську залогу й опанували місто. З Білої Церкви вони рушили на Київ, а дорогою до них приєднувалися тисячі селян-добровольців.`,
          },
          people: [
            { pl: `Jewhen Konowalec`, en: `Yevhen Konovalets`, uk: `Євген Коновалець` },
          ],
        },
        // 1918-11-18
        'motowilowka': {
          name: { pl: `Motowiłówka`, en: `Motovilivka`, uk: `Мотовилівка` },
          enemy: { pl: `kn. Światopełk-Mirski`, en: `Prince Sviatopolk-Mirsky`, uk: `кн. Святополк-Мирський` },
          brief: {
            pl: `Hetman wysłał przeciw nam pociągiem pancernym drużyny oficerskie i Serdiuków. Zajęliśmy pozycje przy stacji Motowiłówka. Rozbij desant, a pociąg zatrzymaj ogniem dział.`,
            en: `The Hetman has sent officer druzhynas and Serdiuks against us with an armoured train. We hold positions by Motovilivka station. Destroy the landing force and stop the train with artillery fire.`,
            uk: `Гетьман вислав проти нас бронепоїздом офіцерські дружини й сердюків. Ми зайняли позиції біля станції Мотовилівка. Розбий десант, а поїзд зупини гарматним вогнем.`,
          },
          hist: {
            pl: `18 listopada 1918 roku pod Motowiłówką Strzelcy Siczowi rozbili wysłane przeciw nim oddziały hetmańskie, złożone w dużej części z rosyjskich oficerów. Zwycięstwo otworzyło drogę na Kijów i przekonało wahających się, że hetman przegra.`,
            en: `On 18 November 1918 at Motovilivka the Sich Riflemen routed the Hetman’s units sent against them, many of them made up of Russian officers. The victory opened the road to Kyiv and convinced waverers that the Hetman would lose.`,
            uk: `18 листопада 1918 року під Мотовилівкою Січові стрільці розгромили вислані проти них гетьманські частини, значною мірою складені з російських офіцерів. Перемога відкрила шлях на Київ і переконала тих, хто вагався, що гетьман програє.`,
          },
          people: [
            { pl: `Jewhen Konowalec`, en: `Yevhen Konovalets`, uk: `Євген Коновалець` },
          ],
        },
        // 1918-12-14
        'kijow1918': {
          name: { pl: `Kijów`, en: `Kyiv`, uk: `Київ` },
          enemy: { pl: `gen. Aleksandr Dołgorukow`, en: `Gen. Alexander Dolgorukov`, uk: `ген. Олександр Долгоруков` },
          brief: {
            pl: `Wojska Dyrektoriatu otoczyły Kijów. Ostatni obrońcy hetmana — oficerskie drużyny — trzymają się w centrum miasta. Niemiecki garnizon zachowuje neutralność. Zajmij centrum.`,
            en: `The Directorate’s troops have surrounded Kyiv. The Hetman’s last defenders — the officer druzhynas — hold out in the city centre. The German garrison stays neutral. Take the centre.`,
            uk: `Війська Директорії оточили Київ. Останні оборонці гетьмана — офіцерські дружини — тримаються в центрі міста. Німецький гарнізон зберігає нейтралітет. Займи центр.`,
          },
          hist: {
            pl: `14 grudnia 1918 roku hetman Skoropadski abdykował i potajemnie opuścił Kijów wraz z Niemcami. Wojska Dyrektoriatu wkroczyły do miasta, a 19 grudnia odbyła się uroczysta defilada na placu przed Soborem Sofijskim.`,
            en: `On 14 December 1918 Hetman Skoropadsky abdicated and secretly left Kyiv with the Germans. The Directorate’s troops entered the city, and on 19 December a solemn parade was held on the square before St Sophia’s Cathedral.`,
            uk: `14 грудня 1918 року гетьман Скоропадський зрікся влади й таємно виїхав із Києва разом із німцями. Війська Директорії вступили до міста, а 19 грудня відбувся урочистий парад на площі перед Софійським собором.`,
          },
          people: [
            { pl: `Jewhen Konowalec`, en: `Yevhen Konovalets`, uk: `Євген Коновалець` },
          ],
        },
      },
    },

    // ===== 1918–1919 · Greater Poland Uprising =====
    '1918pl': {
      title: { pl: `Powstanie wielkopolskie`, en: `Greater Poland Uprising`, uk: `Великопольське повстання` },
      intro: {
        pl: `27 grudnia 1918 roku. Do Poznania przyjechał Ignacy Jan Paderewski, a tłumy witają go biało-czerwonymi flagami. Niemieccy żołnierze z 6. pułku grenadierów zrywają polskie i alianckie flagi — padają strzały. Wybucha powstanie, przygotowane od miesięcy przez Polską Organizację Wojskową Zaboru Pruskiego.`,
        en: `27 December 1918. Ignacy Jan Paderewski has arrived in Poznań, and crowds greet him with white-and-red flags. German soldiers of the 6th Grenadier Regiment tear down Polish and Allied flags — shots ring out. The uprising begins, prepared for months by the Polish Military Organisation of the Prussian Partition.`,
        uk: `27 грудня 1918 року. До Познані приїхав Ігнацій Ян Падеревський, і натовпи вітають його біло-червоними прапорами. Німецькі солдати 6-го гренадерського полку зривають польські та союзницькі прапори — лунають постріли. Спалахує повстання, яке місяцями готувала Польська військова організація Прусської займанщини.`,
      },
      about: {
        pl: `<p>Powstanie wielkopolskie (27 grudnia 1918 – 16 lutego 1919) jest jednym z niewielu zwycięskich polskich powstań. Wybuchło w Poznaniu po przyjeździe Paderewskiego i w ciągu kilku tygodni objęło niemal całą Wielkopolskę.</p><p>Powstańcy, często weterani armii niemieckiej, byli dobrze wyszkoleni. Dowództwo objął kapitan Stanisław Taczak, a od połowy stycznia 1919 roku generał Józef Dowbor-Muśnicki. Zdobycie lotniska Ławica dało im dziesiątki samolotów.</p><p>Rozejm w Trewirze z 16 lutego 1919 roku zatrzymał walki, a traktat wersalski przyznał większość Wielkopolski Polsce.</p>`,
        en: `<p>The Greater Poland Uprising (27 December 1918 – 16 February 1919) is one of the few victorious Polish uprisings. It broke out in Poznań after Paderewski’s arrival and within weeks covered almost all of Greater Poland.</p><p>The insurgents, often veterans of the German army, were well trained. Command was taken by Captain Stanisław Taczak and from mid-January 1919 by General Józef Dowbor-Muśnicki. The capture of Ławica airfield gave them dozens of aircraft.</p><p>The Armistice of Trier on 16 February 1919 halted the fighting, and the Treaty of Versailles awarded most of Greater Poland to Poland.</p>`,
        uk: `<p>Великопольське повстання (27 грудня 1918 – 16 лютого 1919) — одне з небагатьох переможних польських повстань. Воно спалахнуло в Познані після приїзду Падеревського й за кілька тижнів охопило майже всю Великопольщу.</p><p>Повстанці, часто ветерани німецької армії, були добре вишколені. Командування перебрав капітан Станіслав Тачак, а з середини січня 1919 року — генерал Юзеф Довбор-Мусніцький. Здобуття аеродрому Лавиця дало їм десятки літаків.</p><p>Перемир’я в Трірі 16 лютого 1919 року зупинило бої, а Версальський договір передав більшу частину Великопольщі Польщі.</p>`,
      },
      outro: {
        pl: `Rozejm w Trewirze rozciągnął zawieszenie broni między Ententą a Niemcami na front wielkopolski. Traktat wersalski z 28 czerwca 1919 roku przyznał Polsce niemal całą Wielkopolskę. Armia Wielkopolska, licząca kilkadziesiąt tysięcy żołnierzy, weszła w skład Wojska Polskiego i walczyła w wojnie z bolszewikami.`,
        en: `The Armistice of Trier extended the ceasefire between the Entente and Germany to the Greater Poland front. The Treaty of Versailles of 28 June 1919 gave almost all of Greater Poland to Poland. The Greater Poland Army, several tens of thousands strong, became part of the Polish Army and fought in the war against the Bolsheviks.`,
        uk: `Перемир’я в Трірі поширило припинення вогню між Антантою й Німеччиною на великопольський фронт. Версальський договір від 28 червня 1919 року передав Польщі майже всю Великопольщу. Великопольська армія чисельністю кілька десятків тисяч вояків увійшла до складу Війська Польського й воювала в польсько-більшовицькій війні.`,
      },
      battles: {
        // 1918-12-28
        'poznan': {
          name: { pl: `Walki w Poznaniu`, en: `Fighting in Poznań`, uk: `Бої в Познані` },
          enemy: { pl: `Komendant garnizonu`, en: `Garrison commander`, uk: `Командир гарнізону` },
          brief: {
            pl: `Po strzałach pod hotelem Bazar powstańcy zajmują kolejne gmachy miasta. Niemcy bronią się w koszarach i na dworcu. Zdobądź Dworzec Główny i utrzymaj go.`,
            en: `After the shots outside the Bazar Hotel the insurgents seize one building after another. The Germans hold out in their barracks and at the station. Take the Main Railway Station and hold it.`,
            uk: `Після пострілів біля готелю «Базар» повстанці займають будівлю за будівлею. Німці обороняються в казармах і на вокзалі. Здобудь Головний вокзал і втримай його.`,
          },
          hist: {
            pl: `27–28 grudnia 1918 roku powstańcy opanowali większość Poznania: dworzec, pocztę, prezydium policji i koszary. 6 stycznia 1919 roku zdobyli Cytadelę. Ofiarą pierwszego dnia walk był m.in. Franciszek Ratajczak, uznawany za pierwszego poległego powstańca.`,
            en: `On 27–28 December 1918 the insurgents took control of most of Poznań: the station, the post office, the police headquarters and the barracks. On 6 January 1919 they captured the Citadel. Among the victims of the first day was Franciszek Ratajczak, regarded as the first insurgent to fall.`,
            uk: `27–28 грудня 1918 року повстанці опанували більшу частину Познані: вокзал, пошту, управління поліції й казарми. 6 січня 1919 року вони здобули Цитадель. Серед загиблих першого дня був Францішек Ратайчак, якого вважають першим полеглим повстанцем.`,
          },
        },
        // 1919-01-06
        'lawica': {
          name: { pl: `Lotnisko Ławica`, en: `Ławica Airfield`, uk: `Аеродром Лавиця` },
          enemy: { pl: `komendant Fischer`, en: `Commandant Fischer`, uk: `комендант Фішер` },
          brief: {
            pl: `Oddział Andrzeja Kopy otoczył niemieckie lotnisko Ławica. W hangarach stoją dziesiątki samolotów. Ostrzelaj obronę i zajmij hangary, zanim Niemcy zdążą je zniszczyć.`,
            en: `Andrzej Kopa’s unit has surrounded the German airfield at Ławica. Dozens of aircraft stand in the hangars. Bombard the defences and take the hangars before the Germans can destroy them.`,
            uk: `Загін Анджея Копи оточив німецький аеродром Лавиця. В ангарах стоять десятки літаків. Обстріляй оборону й займи ангари, перш ніж німці встигнуть їх знищити.`,
          },
          hist: {
            pl: `6 stycznia 1919 roku powstańcy pod dowództwem Andrzeja Kopy zdobyli lotnisko Ławica. Po krótkim ostrzale artyleryjskim Niemcy skapitulowali. W ręce Polaków wpadły dziesiątki samolotów, które stały się zalążkiem lotnictwa wielkopolskiego; już kilka dni później polscy lotnicy zbombardowali lotnisko we Frankfurcie nad Odrą.`,
            en: `On 6 January 1919 insurgents under Andrzej Kopa captured Ławica airfield. After a short artillery bombardment the Germans surrendered. Dozens of aircraft fell into Polish hands and became the nucleus of the Greater Poland air force; a few days later Polish airmen bombed the airfield at Frankfurt an der Oder.`,
            uk: `6 січня 1919 року повстанці під командуванням Анджея Копи здобули аеродром Лавиця. Після короткого артобстрілу німці капітулювали. До рук поляків потрапили десятки літаків, що стали зародком великопольської авіації; уже за кілька днів польські льотчики збомбардували аеродром у Франкфурті-на-Одері.`,
          },
          people: [
            { pl: `Andrzej Kopa`, en: `Andrzej Kopa`, uk: `Анджей Копа` },
          ],
        },
        // 1919-01-11
        'szubin': {
          name: { pl: `Szubin`, en: `Szubin`, uk: `Шубін` },
          enemy: { pl: `Dowódca Grenzschutzu`, en: `Grenzschutz commander`, uk: `Командир Ґренцшуцу` },
          brief: {
            pl: `Na północnym froncie Grenzschutz próbuje odzyskać inicjatywę. Szubin jest ważnym węzłem dróg nad Notecią. Zdobądź miasto i odeprzyj kontratak.`,
            en: `On the northern front the German Grenzschutz is trying to regain the initiative. Szubin is a key road junction near the Noteć. Take the town and beat off the counterattack.`,
            uk: `На північному фронті німецький Ґренцшуц намагається перехопити ініціативу. Шубін — важливий вузол доріг біля Нотеці. Здобудь місто й відбий контратаку.`,
          },
          hist: {
            pl: `W styczniu 1919 roku o Szubin toczyły się zacięte walki; 11 stycznia powstańcy opanowali miasto. Front północny nad Notecią był jednym z najtrudniejszych — Niemcy dysponowali tam artylerią i pociągami pancernymi, a walki trwały aż do rozejmu w Trewirze.`,
            en: `In January 1919 there was fierce fighting for Szubin; on 11 January the insurgents took the town. The northern front along the Noteć was one of the hardest — the Germans had artillery and armoured trains there, and fighting continued right up to the Armistice of Trier.`,
            uk: `У січні 1919 року за Шубін точилися запеклі бої; 11 січня повстанці опанували місто. Північний фронт над Нотеццю був одним із найважчих — німці мали там артилерію й бронепоїзди, а бої тривали аж до перемир’я в Трірі.`,
          },
          messages: [
            { pl: `Niemiecki kontratak z samochodem pancernym!`, en: `German counterattack with an armoured car!`, uk: `Німецька контратака з бронеавтомобілем!` },
          ],
          people: [
            { pl: `Dowódca frontu północnego`, en: `Northern front commander`, uk: `Командир північного фронту` },
          ],
        },
      },
    },

    // ===== 1919–1921 · Silesian Uprisings =====
    '1919sl': {
      title: { pl: `Powstania śląskie`, en: `Silesian Uprisings`, uk: `Сілезькі повстання` },
      intro: {
        pl: `Górny Śląsk po I wojnie światowej. Region węgla i stali zamieszkują Polacy i Niemcy, a traktat wersalski zapowiada plebiscyt. Polscy górnicy i hutnicy, zorganizowani przez Polską Organizację Wojskową Górnego Śląska i Wojciecha Korfantego, trzykrotnie chwytają za broń, by przesądzić o przynależności swojej ziemi.`,
        en: `Upper Silesia after the First World War. The region of coal and steel is home to Poles and Germans, and the Treaty of Versailles promises a plebiscite. Polish miners and steelworkers, organised by the Polish Military Organisation of Upper Silesia and Wojciech Korfanty, take up arms three times to decide where their land belongs.`,
        uk: `Верхня Сілезія після Першої світової війни. Край вугілля й сталі населяють поляки й німці, а Версальський договір передбачає плебісцит. Польські шахтарі й металурги, організовані Польською військовою організацією Верхньої Сілезії та Войцехом Корфантим, тричі беруться за зброю, щоб вирішити, кому належатиме їхня земля.`,
      },
      about: {
        pl: `<p>Trzy powstania śląskie (1919, 1920 i 1921) toczyły się o przynależność Górnego Śląska. Pierwsze, w sierpniu 1919 roku, zostało szybko stłumione przez niemiecki Grenzschutz. Drugie, w sierpniu 1920 roku, doprowadziło do rozwiązania niemieckiej policji bezpieczeństwa i utworzenia mieszanej policji plebiscytowej.</p><p>W plebiscycie 20 marca 1921 roku większość głosów padła za Niemcami, choć w wielu powiatach przemysłowych przeważali zwolennicy Polski. Gdy pojawiły się zapowiedzi niekorzystnego podziału, 3 maja 1921 roku wybuchło trzecie, największe powstanie pod kierownictwem Wojciecha Korfantego.</p><p>Walki o Górę Świętej Anny i Kędzierzyn należały do najcięższych. Ostatecznie Rada Ambasadorów przyznała Polsce mniejszą część obszaru plebiscytowego, ale z większością kopalń i hut.</p>`,
        en: `<p>The three Silesian Uprisings (1919, 1920 and 1921) were fought over the future of Upper Silesia. The first, in August 1919, was quickly crushed by the German Grenzschutz. The second, in August 1920, led to the disbanding of the German security police and the creation of a mixed plebiscite police.</p><p>In the plebiscite of 20 March 1921 most votes went to Germany, though in many industrial districts supporters of Poland prevailed. When an unfavourable partition seemed likely, the third and largest uprising broke out on 3 May 1921 under Wojciech Korfanty.</p><p>The battles for St Anne’s Mountain and Kędzierzyn were among the hardest. In the end the Conference of Ambassadors gave Poland the smaller part of the plebiscite area, but with most of its mines and steelworks.</p>`,
        uk: `<p>Три сілезькі повстання (1919, 1920 і 1921) точилися за належність Верхньої Сілезії. Перше, у серпні 1919 року, швидко придушив німецький Ґренцшуц. Друге, у серпні 1920 року, привело до розпуску німецької поліції безпеки й створення змішаної плебісцитної поліції.</p><p>На плебісциті 20 березня 1921 року більшість голосів віддали за Німеччину, хоча в багатьох промислових повітах переважали прихильники Польщі. Коли постала загроза невигідного поділу, 3 травня 1921 року спалахнуло третє, найбільше повстання під керівництвом Войцеха Корфантого.</p><p>Бої за гору Святої Анни й Кендзежин були одними з найважчих. Зрештою Рада послів передала Польщі меншу частину плебісцитної території, але з більшістю шахт і металургійних заводів.</p>`,
      },
      outro: {
        pl: `W październiku 1921 roku Rada Ambasadorów podzieliła Górny Śląsk. Polsce przypadła mniejsza część terytorium, ale z Katowicami, większością kopalń węgla i hut. W czerwcu 1922 roku wojsko polskie uroczyście wkroczyło na Śląsk. Województwo śląskie otrzymało szeroką autonomię i własny Sejm Śląski.`,
        en: `In October 1921 the Conference of Ambassadors divided Upper Silesia. Poland received the smaller part of the territory, but with Katowice and most of the coal mines and steelworks. In June 1922 the Polish Army solemnly entered Silesia. The Silesian Voivodeship received broad autonomy and its own Silesian Sejm.`,
        uk: `У жовтні 1921 року Рада послів поділила Верхню Сілезію. Польща отримала меншу частину території, але з Катовицями, більшістю вугільних шахт і металургійних заводів. У червні 1922 року польське військо урочисто вступило до Сілезії. Сілезьке воєводство отримало широку автономію й власний Сілезький сейм.`,
      },
      battles: {
        // 1919-08-17
        'pszczyna1919': {
          name: { pl: `I powstanie — ziemia pszczyńska`, en: `First Uprising — Pszczyna district`, uk: `Перше повстання — Пщинщина` },
          enemy: { pl: `Dowódca Grenzschutzu`, en: `Grenzschutz commander`, uk: `Командир Ґренцшуцу` },
          brief: {
            pl: `Po strzelaninie w kopalni „Mysłowice” wybucha pierwsze powstanie. Najsilniejsze jest w powiecie pszczyńskim i rybnickim. Zajmij wieś przy kopalni, zanim nadejdzie Grenzschutz, i utrzymaj ją.`,
            en: `After the shooting at the Mysłowice mine the first uprising breaks out. It is strongest in the Pszczyna and Rybnik districts. Take the village by the mine before the Grenzschutz arrives, and hold it.`,
            uk: `Після стрілянини на шахті «Мисловиці» спалахує перше повстання. Найсильніше воно в Пщинському й Рибницькому повітах. Займи село біля шахти, перш ніж надійде Ґренцшуц, і втримай його.`,
          },
          hist: {
            pl: `Pierwsze powstanie śląskie trwało od 16/17 do 24 sierpnia 1919 roku. Słabo uzbrojeni powstańcy nie mieli szans z silnym niemieckim Grenzschutzem. Około 2,5 tysiąca powstańców schroniło się z rodzinami w Polsce. Mimo klęski zryw pokazał światu, że wielu Ślązaków chce należeć do Polski.`,
            en: `The first Silesian Uprising lasted from 16/17 to 24 August 1919. Poorly armed insurgents stood no chance against the strong German Grenzschutz. About 2,500 insurgents took refuge in Poland with their families. Despite defeat, the revolt showed the world that many Silesians wanted to belong to Poland.`,
            uk: `Перше сілезьке повстання тривало з 16/17 до 24 серпня 1919 року. Погано озброєні повстанці не мали шансів проти сильного німецького Ґренцшуцу. Близько 2,5 тисячі повстанців знайшли притулок із родинами в Польщі. Попри поразку, повстання показало світові, що багато сілезців хочуть належати до Польщі.`,
          },
        },
        // 1921-05-04
        'kedzierzyn': {
          name: { pl: `Kędzierzyn`, en: `Kędzierzyn`, uk: `Кендзежин` },
          enemy: { pl: `Dowódca Selbstschutzu`, en: `Selbstschutz commander`, uk: `Командир Зельбстшуцу` },
          brief: {
            pl: `III powstanie. Węzeł kolejowy Kędzierzyn to klucz do zachodniej części okręgu. Nasz improwizowany pociąg pancerny wjedzie na stację, a piechota zaatakuje z flank. Zajmij dworzec.`,
            en: `The Third Uprising. The Kędzierzyn rail junction is the key to the western part of the district. Our improvised armoured train will roll into the station while the infantry attacks the flanks. Take the station.`,
            uk: `Третє повстання. Залізничний вузол Кендзежин — ключ до західної частини округу. Наш саморобний бронепоїзд в’їде на станцію, а піхота вдарить із флангів. Займи вокзал.`,
          },
          hist: {
            pl: `W pierwszych dniach III powstania, na początku maja 1921 roku, powstańcy opanowali Kędzierzyn, ważny węzeł kolejowy. Dużą rolę odegrały improwizowane pociągi pancerne, budowane w śląskich zakładach. Kędzierzyn stał się jednym z punktów zapalnych walk z niemieckim Selbstschutzem.`,
            en: `In the first days of the Third Uprising, in early May 1921, the insurgents took Kędzierzyn, an important rail junction. Improvised armoured trains built in Silesian factories played a major role. Kędzierzyn became one of the flashpoints of the fighting with the German Selbstschutz.`,
            uk: `У перші дні Третього повстання, на початку травня 1921 року, повстанці опанували Кендзежин — важливий залізничний вузол. Велику роль відіграли саморобні бронепоїзди, збудовані на сілезьких заводах. Кендзежин став однією з гарячих точок боїв із німецьким Зельбстшуцом.`,
          },
          people: [
            { pl: `Dowódca grupy „Wschód”`, en: `Commander of Group East`, uk: `Командир групи «Схід»` },
          ],
        },
        // 1921-05-21
        'goraanny': {
          name: { pl: `Góra Świętej Anny`, en: `St Anne’s Mountain`, uk: `Гора Святої Анни` },
          enemy: { pl: `gen. Karl Hoefer`, en: `Gen. Karl Hoefer`, uk: `ген. Карл Гефер` },
          brief: {
            pl: `Niemiecki Selbstschutz, wzmocniony ochotnikami z całych Niemiec, uderza na Górę Świętej Anny. Wzgórze z klasztorem panuje nad okolicą. Broń go jak najdłużej.`,
            en: `The German Selbstschutz, reinforced by volunteers from all over Germany, attacks St Anne’s Mountain. The hill with its monastery dominates the area. Defend it as long as you can.`,
            uk: `Німецький Зельбстшуц, посилений добровольцями з усієї Німеччини, атакує гору Святої Анни. Пагорб із монастирем панує над околицею. Обороняй його якнайдовше.`,
          },
          hist: {
            pl: `21 maja 1921 roku Selbstschutz zaatakował i do 23 maja zajął Górę Świętej Anny. Powstańcy kontratakowali, a ciężkie walki trwały pod Zdzieszowicami i Olszową aż do czerwca. Zawieszenie broni w lipcu 1921 roku zakończyło III powstanie.`,
            en: `On 21 May 1921 the Selbstschutz attacked and by 23 May had taken St Anne’s Mountain. The insurgents counterattacked, and heavy fighting continued near Zdzieszowice and Olszowa until June. A ceasefire in July 1921 ended the Third Uprising.`,
            uk: `21 травня 1921 року Зельбстшуц атакував і до 23 травня захопив гору Святої Анни. Повстанці контратакували, а важкі бої тривали під Здзешовіцами й Ольшовою аж до червня. Перемир’я в липні 1921 року завершило Третє повстання.`,
          },
        },
      },
    },

    // ===== 1919–1922 · Kholodny Yar =====
    '1920ua': {
      title: { pl: `Chołodny Jar`, en: `Kholodny Yar`, uk: `Холодний Яр` },
      intro: {
        pl: `Chołodny Jar — wielki las na Czehryńszczyźnie, kolebka kozackich i hajdamackich tradycji. W 1919 roku chłopi z okolicznych wsi tworzą tu Republikę Chołodnojarską pod czarnym sztandarem z napisem „Wola Ukrainy albo śmierć”. Walczą z białymi Denikina, potem z Armią Czerwoną i Czeka — długo po tym, jak regularna armia URL opuściła Ukrainę.`,
        en: `Kholodny Yar — a great forest in the Chyhyryn region, cradle of Cossack and haidamak traditions. In 1919 peasants from the surrounding villages create the Kholodny Yar Republic here under a black banner reading "Ukraine’s freedom or death". They fight Denikin’s Whites, then the Red Army and the Cheka — long after the regular UPR army has left Ukraine.`,
        uk: `Холодний Яр — великий ліс на Чигиринщині, колиска козацьких і гайдамацьких традицій. 1919 року селяни з навколишніх сіл утворюють тут Холодноярську республіку під чорним прапором із написом «Воля України або смерть». Вони воюють із білими Денікіна, потім із Червоною армією та ЧК — довго після того, як регулярна армія УНР покинула Україну.`,
      },
      about: {
        pl: `<p>Republika Chołodnojarska (1919–1922) była jednym z najdłużej trwających ośrodków ukraińskiego oporu zbrojnego. Jej centrum była wieś Melnyky, a przywódcami — Wasyl Czuczupak i jego bracia, a później otamani Iwan Derkacz, Kost Pestuszko i inni. Oddziały liczyły od kilkuset do kilku tysięcy ludzi.</p><p>Powstańcy uznawali władzę URL i Symona Petlury. Walczyli z białymi, Armią Czerwoną i oddziałami Czeka, stosując zasadzki i rajdy taczankowe.</p><p>Historię Chołodnego Jaru spopularyzowała powieść-wspomnienie Jurija Horlis-Horskiego „Chołodny Jar”.</p>`,
        en: `<p>The Kholodny Yar Republic (1919–1922) was one of the longest-lasting centres of Ukrainian armed resistance. Its centre was the village of Melnyky and its leaders were Vasyl Chuchupak and his brothers, later otamans Ivan Derkach, Kost Pestushko and others. Its units numbered from a few hundred to several thousand men.</p><p>The insurgents recognised the authority of the UPR and Symon Petliura. They fought the Whites, the Red Army and the Cheka, using ambushes and tachanka raids.</p><p>The story of Kholodny Yar was popularised by Yuri Horlis-Horsky’s memoir-novel "Kholodny Yar".</p>`,
        uk: `<p>Холодноярська республіка (1919–1922) — один із найдовших осередків українського збройного опору. Її центром було село Мельники, а провідниками — Василь Чучупак і його брати, згодом отамани Іван Деркач, Кость Пестушко та інші. Загони налічували від кількох сотень до кількох тисяч осіб.</p><p>Повстанці визнавали владу УНР і Симона Петлюри. Вони воювали з білими, Червоною армією та ЧК, застосовуючи засідки й тачанкові рейди.</p><p>Історію Холодного Яру популяризував роман-спогад Юрія Горліс-Горського «Холодний Яр».</p>`,
      },
      outro: {
        pl: `Jesienią 1922 roku Czeka zwabiła otamanów Chołodnego Jaru na rzekome spotkanie z podziemiem w Zwenyhorodce i aresztowała ich. W lutym 1923 roku więźniowie wywołali bunt w kijowskim więzieniu Łukjaniwka i zginęli w walce ze strażnikami. Chołodny Jar stał się w Ukrainie symbolem nieugiętego oporu.`,
        en: `In autumn 1922 the Cheka lured the otamans of Kholodny Yar to a supposed meeting with the underground in Zvenyhorodka and arrested them. In February 1923 the prisoners rose up in Kyiv’s Lukianivka prison and died fighting the guards. In Ukraine Kholodny Yar became a symbol of unbending resistance.`,
        uk: `Восени 1922 року ЧК заманила отаманів Холодного Яру на нібито зустріч із підпіллям у Звенигородці й заарештувала їх. У лютому 1923 року в’язні підняли бунт у київській Лук’янівській в’язниці й загинули в бою з охороною. В Україні Холодний Яр став символом незламного опору.`,
      },
      battles: {
        // 1919-10-15
        'zasadzka1919': {
          name: { pl: `Zasadzka na białych`, en: `Ambush on the Whites`, uk: `Засідка на білих` },
          enemy: { pl: `Dowódca białych`, en: `White commander`, uk: `Командир білих` },
          brief: {
            pl: `Kolumna Armii Ochotniczej Denikina maszeruje drogą przez las ku Czehryniowi. Hajdamacy Chołodnego Jaru czekają w gęstwinie. Zatrzymaj kolumnę ogniem taczanek, a potem dobij ją jazdą.`,
            en: `A column of Denikin’s Volunteer Army marches along the forest road towards Chyhyryn. The haidamaks of Kholodny Yar wait in the thickets. Stop the column with tachanka fire, then finish it with cavalry.`,
            uk: `Колона Добровольчої армії Денікіна марширує лісовим шляхом на Чигирин. Гайдамаки Холодного Яру чекають у хащах. Зупини колону вогнем тачанок, а потім добий її кіннотою.`,
          },
          hist: {
            pl: `Jesienią 1919 roku, gdy armia Denikina zajęła większość Ukrainy, oddziały Chołodnego Jaru prowadziły przeciw niej wojnę podjazdową — zasadzki na drogach, napady na garnizony i pociągi. Biali przeprowadzili kilka ekspedycji karnych, paląc m.in. wieś Melnyky, lecz nie zdołali opanować lasu.`,
            en: `In autumn 1919, when Denikin’s army held most of Ukraine, the Kholodny Yar units waged guerrilla war against it — road ambushes, raids on garrisons and trains. The Whites mounted several punitive expeditions, burning among others the village of Melnyky, but could not master the forest.`,
            uk: `Восени 1919 року, коли армія Денікіна захопила більшу частину України, загони Холодного Яру вели проти неї партизанську війну — засідки на шляхах, напади на гарнізони й потяги. Білі влаштували кілька каральних експедицій, спаливши, зокрема, село Мельники, але не змогли опанувати ліс.`,
          },
          people: [
            { pl: `Wasyl Czuczupak`, en: `Vasyl Chuchupak`, uk: `Василь Чучупак` },
          ],
        },
        // 1920-04-12
        'melnyky': {
          name: { pl: `Obrona Melnyków`, en: `Defence of Melnyky`, uk: `Оборона Мельників` },
          enemy: { pl: `Dowódca czerwonej konnicy`, en: `Red cavalry commander`, uk: `Командир червоної кінноти` },
          brief: {
            pl: `Czerwona konnica otoczyła Melnyky, gdzie przebywa otaman Wasyl Czuczupak ze sztabem. Przebij się z oddziałem do lasu na wschodzie — wyprowadź jak najwięcej ludzi.`,
            en: `Red cavalry has surrounded Melnyky, where otaman Vasyl Chuchupak is with his staff. Break through to the forest in the east — get out as many men as you can.`,
            uk: `Червона кіннота оточила Мельники, де перебуває отаман Василь Чучупак зі штабом. Прорвися з загоном до лісу на сході — виведи якомога більше людей.`,
          },
          hist: {
            pl: `W kwietniu 1920 roku czerwona kawaleria niespodziewanie otoczyła Melnyky. Wasyl Czuczupak z kilkoma towarzyszami bronił się w zabudowaniach, a gdy sytuacja stała się beznadziejna, zastrzelił się, by nie wpaść w ręce wroga. Opór Chołodnego Jaru trwał jednak dalej pod wodzą jego braci.`,
            en: `In April 1920 Red cavalry suddenly surrounded Melnyky. Vasyl Chuchupak and a few comrades defended themselves in the buildings, and when the situation became hopeless he shot himself rather than fall into enemy hands. Kholodny Yar’s resistance continued under his brothers.`,
            uk: `У квітні 1920 року червона кіннота несподівано оточила Мельники. Василь Чучупак із кількома побратимами оборонявся в будівлях, а коли становище стало безнадійним, застрелився, щоб не потрапити до рук ворога. Проте опір Холодного Яру тривав під проводом його братів.`,
          },
          people: [
            { pl: `Wasyl Czuczupak`, en: `Vasyl Chuchupak`, uk: `Василь Чучупак` },
          ],
        },
        // 1921-07-20
        'chjar1921': {
          name: { pl: `Bój w Chołodnym Jarze`, en: `Battle in Kholodny Yar`, uk: `Бій у Холодному Яру` },
          enemy: { pl: `Dowódca obławy`, en: `Dragnet commander`, uk: `Командир облави` },
          brief: {
            pl: `Armia Czerwona i oddziały Czeka przeczesują las, by raz na zawsze skończyć z „bandytyzmem”. Otamani przygotowali okopy przy Monasterze Motronińskim. Odeprzyj obławę i rozbij oddziały wroga.`,
            en: `The Red Army and Cheka units comb the forest to finish "banditry" once and for all. The otamans have prepared trenches by the Motronynskyi Monastery. Beat off the dragnet and destroy the enemy units.`,
            uk: `Червона армія та загони ЧК прочісують ліс, щоб раз і назавжди покінчити з «бандитизмом». Отамани приготували шанці біля Мотронинського монастиря. Відбий облаву й розбий ворожі загони.`,
          },
          hist: {
            pl: `W 1921 roku władze sowieckie prowadziły wielkie operacje przeciw powstańcom w Chołodnym Jarze, łącząc siłę wojskową z amnestiami i infiltracją. Powstańcy wygrywali wiele potyczek, ale tracili zaplecze we wsiach, gdzie bolszewicy brali zakładników. Ruch słabł, aż w 1922 roku Czeka podstępem pojmała ostatnich przywódców.`,
            en: `In 1921 the Soviet authorities mounted large operations against the insurgents of Kholodny Yar, combining military force with amnesties and infiltration. The insurgents won many skirmishes, but lost their support in the villages, where the Bolsheviks took hostages. The movement weakened until in 1922 the Cheka captured the last leaders by deceit.`,
            uk: `1921 року радянська влада проводила великі операції проти повстанців Холодного Яру, поєднуючи військову силу з амністіями й інфільтрацією. Повстанці вигравали чимало сутичок, але втрачали опору в селах, де більшовики брали заручників. Рух слабшав, аж у 1922 році ЧК підступно схопила останніх провідників.`,
          },
          people: [
            { pl: `Otaman Iwan Derkacz`, en: `Otaman Ivan Derkach`, uk: `Отаман Іван Деркач` },
          ],
        },
      },
    },

    // ===== 1920–1921 · Petliura’s UPR Army =====
    '1920unr': {
      title: { pl: `Armia URL Petlury`, en: `Petliura’s UPR Army`, uk: `Армія УНР Петлюри` },
      intro: {
        pl: `Wiosna 1920 roku. Ukraińska Republika Ludowa straciła prawie cały kraj na rzecz bolszewików. Symon Petlura zawiera sojusz z Józefem Piłsudskim: wojska polskie i ukraińskie mają razem wyzwolić Ukrainę spod władzy czerwonych. Prowadzisz Armię URL w wojnie z Armią Czerwoną — od marszu na Kijów po ostatni rajd w głąb sowieckiej Ukrainy.`,
        en: `Spring 1920. The Ukrainian People’s Republic has lost almost the whole country to the Bolsheviks. Symon Petliura makes an alliance with Józef Piłsudski: Polish and Ukrainian troops are to free Ukraine from the Reds together. You lead the UPR Army in the war against the Red Army — from the march on Kyiv to the last raid deep into Soviet Ukraine.`,
        uk: `Весна 1920 року. Українська Народна Республіка втратила майже весь край на користь більшовиків. Симон Петлюра укладає союз із Юзефом Пілсудським: польські й українські війська мають разом визволити Україну з-під влади червоних. Ти ведеш Армію УНР у війні з Червоною армією — від походу на Київ до останнього рейду вглиб радянської України.`,
      },
      about: {
        pl: `<p>Symon Petlura (1879–1926) był Głównym Otamanem wojsk i przewodniczącym Dyrektoriatu URL. Po klęskach 1919 roku resztki Armii URL przeszły Pierwszy Pochód Zimowy na tyłach wroga, a rząd szukał sojusznika w Polsce.</p><p>W kwietniu 1920 roku zawarto umowę warszawską: Polska uznała URL, a Ukraina zrzekła się roszczeń do Galicji Wschodniej. 25 kwietnia ruszyła wspólna wyprawa kijowska. Po kontrofensywie czerwonych żołnierze URL walczyli u boku Polaków aż do końca wojny, m.in. w obronie Zamościa.</p><p>Pokój ryski (marzec 1921) zakończył wojnę bez URL — Polska uznała sowiecką Ukrainę. Żołnierze Petlury trafili do obozów internowania w Polsce. W listopadzie 1921 roku część z nich wyruszyła w Drugi Pochód Zimowy, zakończony tragedią pod Bazarem.</p>`,
        en: `<p>Symon Petliura (1879–1926) was Chief Otaman of the army and head of the UPR Directorate. After the defeats of 1919 the remnants of the UPR Army made the First Winter Campaign behind enemy lines, while the government sought an ally in Poland.</p><p>In April 1920 the Treaty of Warsaw was signed: Poland recognised the UPR and Ukraine gave up its claims to Eastern Galicia. On 25 April the joint Kyiv offensive began. After the Red counter-offensive UPR soldiers fought beside the Poles until the end of the war, among others in the defence of Zamość.</p><p>The Peace of Riga (March 1921) ended the war without the UPR — Poland recognised Soviet Ukraine. Petliura’s soldiers ended up in internment camps in Poland. In November 1921 some of them set out on the Second Winter Campaign, which ended in tragedy at Bazar.</p>`,
        uk: `<p>Симон Петлюра (1879–1926) — Головний отаман військ і голова Директорії УНР. Після поразок 1919 року рештки Армії УНР здійснили Перший зимовий похід тилами ворога, а уряд шукав союзника в Польщі.</p><p>У квітні 1920 року укладено Варшавський договір: Польща визнала УНР, а Україна відмовилася від претензій на Східну Галичину. 25 квітня розпочався спільний Київський похід. Після контрнаступу червоних вояки УНР воювали пліч-о-пліч із поляками до кінця війни, зокрема в обороні Замостя.</p><p>Ризький мир (березень 1921) завершив війну без УНР — Польща визнала радянську Україну. Вояків Петлюри інтернували в таборах у Польщі. У листопаді 1921 року частина з них вирушила в Другий зимовий похід, що закінчився трагедією під Базаром.</p>`,
      },
      outro: {
        pl: `Pod Bazarem bolszewicy rozstrzelali 359 jeńców, którzy odmówili przejścia na ich stronę. Petlura pozostał na emigracji; w 1926 roku został zastrzelony w Paryżu. Sojusz Piłsudskiego i Petlury i obrona Zamościa pozostały symbolem polsko-ukraińskiego braterstwa broni.`,
        en: `At Bazar the Bolsheviks shot 359 prisoners who refused to go over to their side. Petliura remained in exile; in 1926 he was shot dead in Paris. The Piłsudski–Petliura alliance and the defence of Zamość remained a symbol of Polish–Ukrainian brotherhood in arms.`,
        uk: `Під Базаром більшовики розстріляли 359 полонених, які відмовилися перейти на їхній бік. Петлюра залишився на еміграції; 1926 року його застрелили в Парижі. Союз Пілсудського й Петлюри та оборона Замостя залишилися символом польсько-українського братерства по зброї.`,
      },
      battles: {
        // 1920-05-07
        'kijow1920': {
          name: { pl: `Wyprawa kijowska`, en: `Kyiv Offensive`, uk: `Київський похід` },
          enemy: { pl: `Siergiej Mieżeninow`, en: `Sergei Mezheninov`, uk: `Сергій Меженінов` },
          brief: {
            pl: `Wojska polskie i ukraińskie zbliżają się do Kijowa. Czerwoni bronią przedmieścia na zachodnim brzegu Dniepru. Zajmij przyczółek przy moście, zanim wróg wysadzi przeprawę.`,
            en: `Polish and Ukrainian troops are closing on Kyiv. The Reds defend the suburb on the west bank of the Dnieper. Take the bridgehead by the bridge before the enemy blows up the crossing.`,
            uk: `Польські й українські війська наближаються до Києва. Червоні обороняють передмістя на західному березі Дніпра. Займи плацдарм біля мосту, перш ніж ворог висадить переправу.`,
          },
          hist: {
            pl: `Ofensywa ruszyła 25 kwietnia 1920 roku. Wraz z Polakami szła 6. Siczowa Dywizja Strzelecka płk. Marka Bezruczki. Bolszewicy wycofali się niemal bez walki i 7 maja wojska sojusznicze weszły do Kijowa. 9 maja na Kreszczatyku odbyła się wspólna polsko-ukraińska defilada.`,
            en: `The offensive began on 25 April 1920. Alongside the Poles marched the 6th Sich Rifle Division of Colonel Marko Bezruchko. The Bolsheviks withdrew almost without a fight and on 7 May the allied troops entered Kyiv. On 9 May a joint Polish–Ukrainian parade was held on the Khreshchatyk.`,
            uk: `Наступ розпочався 25 квітня 1920 року. Разом із поляками йшла 6-та Січова стрілецька дивізія полковника Марка Безручка. Більшовики відступили майже без бою, і 7 травня союзні війська увійшли до Києва. 9 травня на Хрещатику відбувся спільний польсько-український парад.`,
          },
          people: [
            { pl: `płk Marko Bezruczko`, en: `Col. Marko Bezruchko`, uk: `полк. Марко Безручко` },
          ],
        },
        // 1920-08-31
        'zamosc1920': {
          name: { pl: `Obrona Zamościa`, en: `Defence of Zamość`, uk: `Оборона Замостя` },
          enemy: { pl: `Siemion Budionny`, en: `Semyon Budyonny`, uk: `Семен Будьонний` },
          brief: {
            pl: `1. Armia Konna Budionnego idzie od Lwowa na Zamość, by uderzyć na tyły wojsk polskich. Zamościa bronią żołnierze 6. Dywizji URL i polska załoga. Utrzymaj miasto, aż nadejdzie odsiecz.`,
            en: `Budyonny’s 1st Cavalry Army is marching from Lwów (Lviv) on Zamość to strike the rear of the Polish armies. Zamość is held by soldiers of the UPR 6th Division and a Polish garrison. Hold the town until relief arrives.`,
            uk: `1-ша Кінна армія Будьонного йде від Львова на Замостя, щоб ударити в тил польських військ. Замостя обороняють вояки 6-ї дивізії УНР і польська залога. Утримай місто, доки надійде відсіч.`,
          },
          hist: {
            pl: `Od 28 do 31 sierpnia 1920 roku ok. 3,5 tysiąca obrońców — Ukraińcy płk. Bezruczki i oddziały polskie — odpierało szturmy konnicy Budionnego. Uporczywa obrona zatrzymała 1. Armię Konną już po przegranej przez bolszewików Bitwie Warszawskiej, a 31 sierpnia armia Budionnego została pobita pod Komarowem.`,
            en: `From 28 to 31 August 1920 about 3,500 defenders — Bezruchko’s Ukrainians and Polish units — beat off the assaults of Budyonny’s cavalry. Their stubborn defence held up the 1st Cavalry Army after the Bolsheviks had already lost the Battle of Warsaw, and on 31 August Budyonny’s army was beaten at Komarów.`,
            uk: `З 28 по 31 серпня 1920 року близько 3,5 тисячі оборонців — українці полковника Безручка й польські частини — відбивали штурми кінноти Будьонного. Завзята оборона затримала 1-шу Кінну армію вже після програної більшовиками Варшавської битви, а 31 серпня армію Будьонного розбили під Комаровом.`,
          },
          people: [
            { pl: `płk Marko Bezruczko`, en: `Col. Marko Bezruchko`, uk: `полк. Марко Безручко` },
          ],
        },
        // 1921-11-17
        'bazar': {
          name: { pl: `Drugi Pochód Zimowy`, en: `Second Winter Campaign`, uk: `Другий зимовий похід` },
          enemy: { pl: `Grigorij Kotowski`, en: `Grigory Kotovsky`, uk: `Григорій Котовський` },
          brief: {
            pl: `Grupa Wołyńska gen. Jurka Tiutiunnyka przeszła granicę, by wzniecić powstanie przeciw bolszewikom. Pod Małymi Mińkami otacza ją konnica Kotowskiego. Przebij się na zachód — wyprowadź jak najwięcej ludzi.`,
            en: `General Yurko Tiutiunnyk’s Volhynian Group has crossed the border to raise a revolt against the Bolsheviks. At Mali Mynky Kotovsky’s cavalry is surrounding it. Break out to the west — get out as many men as you can.`,
            uk: `Волинська група генерала Юрка Тютюнника перейшла кордон, щоб підняти повстання проти більшовиків. Під Малими Миньками її оточує кіннота Котовського. Прорвися на захід — виведи якомога більше людей.`,
          },
          hist: {
            pl: `W listopadzie 1921 roku ok. tysiąca żołnierzy URL wyruszyło w rajd na sowiecką Ukrainę, licząc na powstanie chłopskie. 17 listopada pod Małymi Mińkami zostali okrążeni przez konnicę Kotowskiego. Uciec zdołało niewielu, w tym Tiutiunnyk. 22–23 listopada pod Bazarem rozstrzelano 359 jeńców — przed śmiercią zaśpiewali hymn „Szcze ne wmerła Ukrajina”.`,
            en: `In November 1921 about a thousand UPR soldiers set out on a raid into Soviet Ukraine, hoping for a peasant rising. On 17 November at Mali Mynky they were surrounded by Kotovsky’s cavalry. Few escaped, Tiutiunnyk among them. On 22–23 November 359 prisoners were shot at Bazar — before death they sang the anthem "Shche ne vmerla Ukraina".`,
            uk: `У листопаді 1921 року близько тисячі вояків УНР вирушили в рейд на радянську Україну, сподіваючись на селянське повстання. 17 листопада під Малими Миньками їх оточила кіннота Котовського. Вирватися вдалося небагатьом, серед них Тютюнникові. 22–23 листопада під Базаром розстріляли 359 полонених — перед смертю вони заспівали гімн «Ще не вмерла Україна».`,
          },
          people: [
            { pl: `gen. Jurko Tiutiunnyk`, en: `Gen. Yurko Tiutiunnyk`, uk: `ген. Юрко Тютюнник` },
          ],
        },
      },
    },

    // ===== 1939 · Carpatho-Ukraine =====
    '1939ku': {
      title: { pl: `Ukraina Karpacka`, en: `Carpatho-Ukraine`, uk: `Карпатська Україна` },
      intro: {
        pl: `Marzec 1939 roku. Czechosłowacja rozpada się pod naciskiem Hitlera. Autonomiczna Ukraina Karpacka ze stolicą w Chuście zostaje sama: Węgry, za zgodą Berlina, wysyłają armię. Broni jej Karpacka Sicz — około dwóch tysięcy słabo uzbrojonych ochotników, wśród nich uczniowie i studenci.`,
        en: `March 1939. Czechoslovakia is falling apart under Hitler’s pressure. Autonomous Carpatho-Ukraine with its capital at Khust is left alone: Hungary, with Berlin’s consent, sends in its army. It is defended by the Carpathian Sich — about two thousand poorly armed volunteers, school pupils and students among them.`,
        uk: `Березень 1939 року. Чехословаччина розпадається під тиском Гітлера. Автономна Карпатська Україна зі столицею в Хусті лишається сама: Угорщина за згодою Берліна висилає армію. Її обороняє Карпатська Січ — близько двох тисяч погано озброєних добровольців, серед них гімназисти й студенти.`,
      },
      about: {
        pl: `<p>Ruś Zakarpacka należała między wojnami do Czechosłowacji. Po Monachium uzyskała autonomię, a na czele jej rządu stanął ksiądz Awgustyn Wołoszyn. Południowe tereny z Użhorodem przyznano Węgrom już w listopadzie 1938 roku.</p><p>15 marca 1939 roku Sejm w Chuście ogłosił niepodległość Ukrainy Karpackiej i wybrał Wołoszyna na prezydenta. W tym samym czasie wojska węgierskie nacierały już na całej linii. Kraj zajęto do 18 marca.</p><p>Polska popierała wówczas aneksję, chcąc wspólnej granicy z Węgrami. Część wziętych do niewoli członków Siczy rozstrzelano. Wołoszyn zmarł w 1945 roku w sowieckim więzieniu.</p>`,
        en: `<p>Between the wars Transcarpathia belonged to Czechoslovakia. After Munich it gained autonomy, and the priest Avhustyn Voloshyn headed its government. The southern lands with Uzhhorod had already been awarded to Hungary in November 1938.</p><p>On 15 March 1939 the Diet in Khust proclaimed the independence of Carpatho-Ukraine and elected Voloshyn president. Hungarian troops were by then attacking along the whole line. The country was occupied by 18 March.</p><p>Poland at the time supported the annexation, wanting a common border with Hungary. Some of the captured Sich members were shot. Voloshyn died in a Soviet prison in 1945.</p>`,
        uk: `<p>Між війнами Закарпаття належало до Чехословаччини. Після Мюнхена воно здобуло автономію, а уряд очолив священник Августин Волошин. Південні землі з Ужгородом Угорщині присудили ще в листопаді 1938 року.</p><p>15 березня 1939 року Сойм у Хусті проголосив незалежність Карпатської України й обрав Волошина президентом. Тим часом угорські війська вже наступали по всій лінії. Край захопили до 18 березня.</p><p>Польща тоді підтримувала анексію, прагнучи спільного кордону з Угорщиною. Частину полонених січовиків розстріляли. Волошин помер 1945 року в радянській в’язниці.</p>`,
      },
      outro: {
        pl: `Republika istniała niespełna dobę, ale walczyła — w tych samych dniach, gdy Praga poddała się bez strzału. Co roku na Krasnym Polu pod Chustem wspomina się poległych jako początek ukraińskiego oporu w II wojnie światowej.`,
        en: `The republic existed for barely a day, but it fought — in the same days when Prague surrendered without a shot. Every year the fallen are commemorated at Krasne Pole near Khust as the beginning of Ukrainian resistance in the Second World War.`,
        uk: `Республіка проіснувала заледве добу, але вона боролася — у ті самі дні, коли Прага здалася без пострілу. Щороку на Красному Полі під Хустом ушановують полеглих як початок українського спротиву у Другій світовій війні.`,
      },
      battles: {
        // 1939-03-14
        'chust1939': {
          name: { pl: `Świt w Chuście`, en: `Dawn in Khust`, uk: `Світанок у Хусті` },
          enemy: { pl: `gen. Lev Prchala`, en: `Gen. Lev Prchala`, uk: `ген. Лев Прхала` },
          brief: {
            pl: `W nocy Sicz wzięła broń z magazynów żandarmerii. O świcie czechosłowacka załoga dostaje rozkaz ją odebrać i otacza kwatery siczowników. Utrzymaj centrum miasta do chwili zawieszenia broni.`,
            en: `During the night the Sich took weapons from the gendarmerie stores. At dawn the Czechoslovak garrison is ordered to take them back and surrounds the Sich quarters. Hold the town centre until the ceasefire.`,
            uk: `Уночі Січ узяла зброю зі складів жандармерії. На світанку чехословацька залога дістає наказ відібрати її й оточує квартири січовиків. Утримай центр міста до перемир’я.`,
          },
          hist: {
            pl: `Rankiem 14 marca 1939 roku w Chuście doszło do kilkugodzinnych walk między wojskiem czechosłowackim a Karpacką Siczą, w których siczownicy ulegli. Po południu Słowacja ogłosiła niepodległość, a czechosłowackie wojska zaczęły opuszczać kraj, zostawiając go wobec węgierskiego natarcia.`,
            en: `On the morning of 14 March 1939 several hours of fighting broke out in Khust between the Czechoslovak army and the Carpathian Sich, in which the Sich was beaten. That day Slovakia declared independence and Czechoslovak troops began to leave the country, abandoning it to the Hungarian offensive.`,
            uk: `Уранці 14 березня 1939 року в Хусті кілька годин точилися бої між чехословацьким військом і Карпатською Січчю, у яких січовики зазнали поразки. Того дня Словаччина проголосила незалежність, а чехословацькі війська почали залишати край, покидаючи його перед угорським наступом.`,
          },
          people: [
            { pl: `Dowódca Karpackiej Siczy`, en: `Carpathian Sich commander`, uk: `Командир Карпатської Січі` },
          ],
        },
        // 1939-03-16
        'krasnepole': {
          name: { pl: `Krasne Pole`, en: `Krasne Pole`, uk: `Красне Поле` },
          enemy: { pl: `Dowódca węgierskiej kolumny`, en: `Hungarian column commander`, uk: `Командир угорської колони` },
          brief: {
            pl: `Równina nad Cisą, kilka kilometrów od Chustu. Pozycje obsadzili siczownicy, a obok nich uczniowie seminarium, którzy wczoraj dostali karabiny. Węgrzy mają artylerię i lotnictwo. Utrzymaj drogę na stolicę.`,
            en: `A plain by the Tysa, a few kilometres from Khust. The line is held by Sich men and, beside them, seminary pupils who got their rifles only yesterday. The Hungarians have artillery and aircraft. Hold the road to the capital.`,
            uk: `Рівнина над Тисою, за кілька кілометрів від Хуста. Позиції тримають січовики, а поруч — учні семінарії, які дістали рушниці лише вчора. Угорці мають артилерію й авіацію. Утримай дорогу на столицю.`,
          },
          hist: {
            pl: `16 marca 1939 roku na Krasnym Polu stoczono największą bitwę tej wojny. Obrońcy przez wiele godzin powstrzymywali silniejszego przeciwnika mimo ostrzału i nalotów. Wieczorem Węgrzy zajęli Chust. Liczba poległych jest sporna — podaje się od kilkudziesięciu do kilkuset.`,
            en: `On 16 March 1939 the largest battle of this war was fought at Krasne Pole. The defenders held back a stronger enemy for many hours despite shelling and air raids. In the evening the Hungarians took Khust. The number of dead is disputed — figures range from several dozen to several hundred.`,
            uk: `16 березня 1939 року на Красному Полі відбувся найбільший бій цієї війни. Оборонці багато годин стримували сильнішого ворога попри обстріл і нальоти. Увечері угорці зайняли Хуст. Кількість полеглих спірна — називають від кількох десятків до кількох сотень.`,
          },
          people: [
            { pl: `Dowódca Karpackiej Siczy`, en: `Carpathian Sich commander`, uk: `Командир Карпатської Січі` },
          ],
        },
        // 1939-03-17
        'tysa1939': {
          name: { pl: `Odwrót doliną Cisy`, en: `Retreat along the Tysa`, uk: `Відступ долиною Тиси` },
          enemy: { pl: `Dowódca węgierskiego pościgu`, en: `Hungarian pursuit commander`, uk: `Командир угорської погоні` },
          brief: {
            pl: `Chust padł. Resztki Siczy cofają się doliną Cisy na wschód, w góry i ku granicy rumuńskiej. Węgrzy wyprzedzili kolumnę i obsadzili drogę. Przebij się z ludźmi.`,
            en: `Khust has fallen. What is left of the Sich is retreating east along the Tysa valley, towards the mountains and the Romanian border. The Hungarians have overtaken the column and blocked the road. Break through with your men.`,
            uk: `Хуст упав. Рештки Січі відходять долиною Тиси на схід, у гори й до румунського кордону. Угорці випередили колону й перекрили дорогу. Пробийся з людьми.`,
          },
          hist: {
            pl: `Po upadku Chustu oddziały Siczy wycofywały się na wschód, tocząc walki osłonowe. Część przeszła do Rumunii, skąd wielu odesłano z powrotem, część w góry. Do 18 marca Węgrzy zajęli cały kraj. Wielu jeńców rozstrzelano, m.in. w rejonie Przełęczy Wereckiej.`,
            en: `After the fall of Khust the Sich units withdrew eastwards, fighting rearguard actions. Some crossed into Romania, from where many were sent back, others went into the mountains. By 18 March the Hungarians held the whole country. Many prisoners were shot, among other places near the Veretskyi Pass.`,
            uk: `Після падіння Хуста загони Січі відходили на схід, ведучи ар’єргардні бої. Частина перейшла до Румунії, звідки багатьох повернули назад, частина — у гори. До 18 березня угорці зайняли весь край. Багатьох полонених розстріляли, зокрема в районі Верецького перевалу.`,
          },
          people: [
            { pl: `Dowódca Karpackiej Siczy`, en: `Carpathian Sich commander`, uk: `Командир Карпатської Січі` },
          ],
        },
      },
    },

    // ===== 1944 · Operation Tempest =====
    '1944burza': {
      title: { pl: `Akcja „Burza”`, en: `Operation Tempest`, uk: `Акція «Буря»` },
      intro: {
        pl: `Front cofa się na zachód przez przedwojenne ziemie polskie. Armia Krajowa ma wychodzić z podziemia, bić cofających się Niemców i witać Armię Czerwoną jako gospodarz. Wołyń, Wilno, Lwów — wszędzie żołnierze walczą ramię w ramię z Sowietami, a kilka dni później ci sami Sowieci ich rozbrajają.`,
        en: `The front is rolling west across Poland’s pre-war lands. The Home Army is to come out of hiding, strike the retreating Germans and greet the Red Army as host. Volhynia, Wilno, Lwów — everywhere its soldiers fight side by side with the Soviets, and a few days later the same Soviets disarm them.`,
        uk: `Фронт котиться на захід через довоєнні землі Польщі. Армія Крайова має вийти з підпілля, бити відступаючих німців і зустріти Червону армію як господар. Волинь, Вільно, Львів — усюди її вояки б’ються пліч-о-пліч із радянськими військами, а за кілька днів ті самі радянські війська їх роззброюють.`,
      },
      about: {
        pl: `<p>Plan „Burza” zakładał uderzenia Armii Krajowej na tyły cofających się Niemców i ujawnianie się wobec wkraczającej Armii Czerwonej. Miał pokazać światu, że ziemie te należą do Polski, której granic Stalin nie uznawał.</p><p>Akcję zaczęła w styczniu 1944 roku 27. Wołyńska Dywizja Piechoty AK. W lipcu oddziały „Wilka” walczyły o Wilno, a „Janki” o Lwów. Po walkach NKWD aresztowało dowódców, a żołnierzy rozbrajało, zsyłało lub wcielało do wojska Berlinga.</p><p>Wilno i Lwów były miastami wielu narodów, o które toczyły się także spory polsko-litewski i polsko-ukraiński. Ostatnim i największym aktem „Burzy” stało się Powstanie Warszawskie.</p>`,
        en: `<p>Operation Tempest called for Home Army attacks on the rear of the retreating Germans and for units to reveal themselves to the advancing Red Army. It was to show the world that these lands belonged to Poland, whose borders Stalin did not recognise.</p><p>The 27th Volhynian Infantry Division of the Home Army began it in January 1944. In July the units of “Wilk” fought for Wilno (Vilnius) and those of “Janka” for Lwów (Lviv). After the fighting the NKVD arrested the commanders, and soldiers were disarmed, deported or drafted into Berling’s army.</p><p>Wilno and Lwów were cities of many nations, also contested between Poles and Lithuanians and between Poles and Ukrainians. The last and greatest act of Tempest was the Warsaw Uprising.</p>`,
        uk: `<p>План «Буря» передбачав удари Армії Крайової в тил відступаючих німців і вихід із підпілля назустріч Червоній армії. Він мав показати світові, що ці землі належать Польщі, кордонів якої Сталін не визнавав.</p><p>Акцію в січні 1944 року почала 27-ма Волинська піхотна дивізія АК. У липні загони «Вовка» («Wilk») билися за Вільно, а «Янки» — за Львів. Після боїв НКВС заарештував командирів, а вояків роззброювали, засилали або забирали до війська Берлінґа.</p><p>Вільно й Львів були містами багатьох народів, за які точилися також польсько-литовська й польсько-українська суперечки. Останнім і найбільшим актом «Бурі» стало Варшавське повстання.</p>`,
      },
      outro: {
        pl: `17 lipca 1944 roku Sowieci podstępnie aresztowali „Wilka”, a na przełomie lipca i sierpnia — dowódców ze Lwowa. Mimo to 1 sierpnia Armia Krajowa wydała rozkaz walki w stolicy. Dalszy ciąg tej historii to Powstanie Warszawskie.`,
        en: `On 17 July 1944 the Soviets arrested “Wilk” by deceit, and at the turn of July and August the commanders from Lwów. Even so, on 1 August the Home Army gave the order to fight in the capital. The rest of this story is the Warsaw Uprising.`,
        uk: `17 липня 1944 року радянська сторона підступно заарештувала «Вовка», а на зламі липня й серпня — командирів зі Львова. Попри це 1 серпня Армія Крайова віддала наказ битися в столиці. Продовження цієї історії — Варшавське повстання.`,
      },
      battles: {
        // 1944-04-21
        'mosur': {
          name: { pl: `Przebicie z Lasów Mosurskich`, en: `Breakout from the Mosur Forest`, uk: `Прорив із Мосурських лісів` },
          enemy: { pl: `Dowódca niemieckiej obławy`, en: `German cordon commander`, uk: `Командир німецької облави` },
          brief: {
            pl: `Dywizja jest okrążona w lasach, a jej dowódca „Oliwa” poległ. Na jedynej drodze wyjścia leży linia kolejowa, po której krąży pociąg pancerny. Przeprowadź ludzi przez tory.`,
            en: `The division is encircled in the forests and its commander, “Oliwa”, has fallen. The only way out crosses a railway line patrolled by an armoured train. Get your men across the tracks.`,
            uk: `Дивізія оточена в лісах, а її командир «Оліва» поліг. Єдиний шлях назовні перетинає залізниця, якою курсує бронепоїзд. Проведи людей через колію.`,
          },
          hist: {
            pl: `Dowódca 27. Dywizji Jan Wojciech Kiwerski „Oliwa” zginął 18 kwietnia 1944 roku. W następnych dniach major Jan Szatowski wyprowadził z okrążenia około 3 tysięcy żołnierzy, ponosząc ciężkie straty. Część oddziałów przeszła później Bug i walczyła na Lubelszczyźnie, gdzie w lipcu rozbroili je Sowieci.`,
            en: `The commander of the 27th Division, Jan Wojciech Kiwerski “Oliwa”, was killed on 18 April 1944. In the following days Major Jan Szatowski led about 3,000 soldiers out of the encirclement with heavy losses. Some units later crossed the Bug and fought in the Lublin region, where the Soviets disarmed them in July.`,
            uk: `Командир 27-ї дивізії Ян Войцех Ківерський «Оліва» загинув 18 квітня 1944 року. У наступні дні майор Ян Шатовський вивів з оточення близько 3 тисяч вояків, зазнавши тяжких втрат. Частина загонів згодом перейшла Буг і воювала на Люблінщині, де в липні їх роззброїли радянські війська.`,
          },
          messages: [
            { pl: `Na torach pojawia się pociąg pancerny!`, en: `An armoured train appears on the tracks!`, uk: `На колії з’являється бронепоїзд!` },
          ],
          people: [
            { pl: `mjr Jan Szatowski`, en: `Maj. Jan Szatowski`, uk: `майор Ян Шатовський` },
          ],
        },
        // 1944-07-07
        'wilno1944': {
          name: { pl: `Ostra Brama`, en: `Gate of Dawn`, uk: `Гостра Брама` },
          enemy: { pl: `gen. Reiner Stahel`, en: `Gen. Reiner Stahel`, uk: `ген. Райнер Штагель` },
          brief: {
            pl: `Front zbliża się szybciej, niż zakładano, i „Wilk” przyspiesza atak o dobę. Część brygad jeszcze nie doszła, a Niemcy siedzą w bunkrach na przedpolu. Przełam pozycję i zdobądź przedmieście.`,
            en: `The front is approaching faster than expected, and “Wilk” brings the attack forward by a day. Some brigades have not arrived yet, and the Germans sit in bunkers on the approaches. Break the line and take the suburb.`,
            uk: `Фронт наближається швидше, ніж гадали, і «Вовк» пришвидшує напад на добу. Частина бригад ще не підійшла, а німці сидять у бункерах на підступах. Прорви позицію й захопи передмістя.`,
          },
          hist: {
            pl: `W nocy z 6 na 7 lipca 1944 roku oddziały AK uderzyły na umocnione Wilno od wschodu i utknęły pod silnym ogniem. Dalej walczyły już wspólnie z Armią Czerwoną. 13 lipca miasto było wolne od Niemców, a na wieży Giedymina na krótko zawisła polska flaga. 17 lipca Sowieci aresztowali „Wilka”.`,
            en: `On the night of 6–7 July 1944 Home Army units attacked fortified Wilno from the east and were stopped by heavy fire. They went on fighting together with the Red Army. On 13 July the city was free of Germans, and a Polish flag briefly flew from Gediminas’ Tower. On 17 July the Soviets arrested “Wilk”.`,
            uk: `У ніч із 6 на 7 липня 1944 року загони АК ударили на укріплене Вільно зі сходу й зупинилися під сильним вогнем. Далі вони билися вже разом із Червоною армією. 13 липня місто було вільне від німців, і на вежі Ґедиміна ненадовго з’явився польський прапор. 17 липня радянська сторона заарештувала «Вовка».`,
          },
          messages: [
            { pl: `Nadeszła spóźniona brygada!`, en: `A delayed brigade has arrived!`, uk: `Надійшла запізніла бригада!` },
          ],
          people: [
            { pl: `Aleksander Krzyżanowski „Wilk”`, en: `Aleksander Krzyżanowski “Wilk”`, uk: `Александер Кшижановський «Вовк»` },
          ],
        },
        // 1944-07-13
        'krawczuny': {
          name: { pl: `Krawczuny`, en: `Krawczuny`, uk: `Кравчуни` },
          enemy: { pl: `gen. Reiner Stahel`, en: `Gen. Reiner Stahel`, uk: `ген. Райнер Штагель` },
          brief: {
            pl: `Resztki garnizonu wileńskiego przedzierają się na zachód. Pod Krawczunami stoi im na drodze zgrupowanie majora Potockiego. Zatrzymaj kolumnę Stahela.`,
            en: `What is left of the Wilno garrison is forcing its way west. At Krawczuny Major Potocki’s group stands in its path. Stop Stahel’s column.`,
            uk: `Рештки віленського гарнізону пробиваються на захід. Під Кравчунами на їхньому шляху стоїть угруповання майора Потоцького. Зупини колону Штагеля.`,
          },
          hist: {
            pl: `13 lipca 1944 roku pod Krawczunami i Nowosiółkami zgrupowanie Mieczysława Potockiego „Węgielnego” stoczyło największą bitwę operacji „Ostra Brama”. Niemcy ponieśli duże straty, choć części z nich, w tym Stahelowi, udało się przebić. Kilka tygodni później Stahel trafił do Warszawy, gdzie zastało go powstanie.`,
            en: `On 13 July 1944 near Krawczuny and Nowosiółki the group of Mieczysław Potocki “Węgielny” fought the largest battle of Operation Gate of Dawn. The Germans suffered heavy losses, though some of them, Stahel included, broke through. A few weeks later Stahel was posted to Warsaw, where the uprising caught him.`,
            uk: `13 липня 1944 року під Кравчунами й Новосілками угруповання Мечислава Потоцького «Венґельного» провело найбільший бій операції «Гостра Брама». Німці зазнали великих втрат, хоча частині з них, зокрема Штагелю, вдалося прорватися. За кілька тижнів Штагеля перевели до Варшави, де його застало повстання.`,
          },
          people: [
            { pl: `mjr Mieczysław Potocki „Węgielny”`, en: `Maj. Mieczysław Potocki “Węgielny”`, uk: `майор Мечислав Потоцький «Венґельний»` },
          ],
        },
        // 1944-07-23
        'lwow1944': {
          name: { pl: `Lwów`, en: `Lwów (Lviv)`, uk: `Львів` },
          enemy: { pl: `Dowódca niemieckiego garnizonu`, en: `German garrison commander`, uk: `Командир німецького гарнізону` },
          brief: {
            pl: `Sowieckie czołgi weszły na przedmieścia, ale brakuje im piechoty. Żołnierze pułkownika Filipkowskiego prowadzą je przez miasto i oczyszczają dom po domu. Zdobądź śródmieście.`,
            en: `Soviet tanks have entered the suburbs but lack infantry. Colonel Filipkowski’s soldiers guide them through the city and clear it house by house. Take the city centre.`,
            uk: `Радянські танки ввійшли на передмістя, але їм бракує піхоти. Вояки полковника Філіпковського ведуть їх містом і очищують дім за домом. Захопи середмістя.`,
          },
          hist: {
            pl: `Od 22 do 27 lipca 1944 roku oddziały AK walczyły we Lwowie obok Armii Czerwonej i zajęły znaczną część śródmieścia. Zaraz po walkach, 28 lipca, Sowieci nakazali im złożyć broń. Pułkownika Władysława Filipkowskiego „Jankę” i jego oficerów aresztowano i wywieziono do obozów w głębi ZSRR.`,
            en: `From 22 to 27 July 1944 Home Army units fought in Lwów alongside the Red Army and took a large part of the city centre. Right after the fighting, on 28 July, the Soviets ordered them to lay down their arms. Colonel Władysław Filipkowski “Janka” and his officers were arrested and taken to camps deep in the USSR.`,
            uk: `Від 22 до 27 липня 1944 року загони АК билися у Львові поруч із Червоною армією й зайняли значну частину середмістя. Одразу після боїв, 28 липня, радянська сторона наказала їм скласти зброю. Полковника Владислава Філіпковського «Янку» та його офіцерів заарештували й вивезли до таборів углиб СРСР.`,
          },
          people: [
            { pl: `płk Władysław Filipkowski „Janka”`, en: `Col. Władysław Filipkowski “Janka”`, uk: `полк. Владислав Філіпковський «Янка»` },
          ],
        },
      },
    },

    // ===== 1944 · Warsaw Uprising =====
    '1944': {
      title: { pl: `Powstanie warszawskie`, en: `Warsaw Uprising`, uk: `Варшавське повстання` },
      intro: {
        pl: `1 sierpnia 1944 roku, godzina 17.00 — „Godzina W”. Armia Czerwona stoi na przedpolach Pragi, a Niemcy szykują Warszawę do obrony. Komenda Główna Armii Krajowej wydaje rozkaz: wyzwolić stolicę własnymi siłami, zanim wkroczą Sowieci. Do walki staje kilkadziesiąt tysięcy żołnierzy podziemia — ale broń ma tylko co któryś z nich.`,
        en: `1 August 1944, 5 p.m. — "W-Hour". The Red Army stands on the approaches to Praga, and the Germans are preparing Warsaw for defence. Home Army headquarters gives the order: liberate the capital with our own forces before the Soviets enter. Tens of thousands of underground soldiers go into battle — but only a fraction of them have weapons.`,
        uk: `1 серпня 1944 року, 17:00 — «Година W». Червона армія стоїть на підступах до Праги, а німці готують Варшаву до оборони. Головне командування Армії Крайової наказує: визволити столицю власними силами, перш ніж увійдуть радянські війська. До бою стають десятки тисяч підпільників — але зброя є лише в небагатьох.`,
      },
      about: {
        pl: `<p>Powstanie warszawskie (1 sierpnia – 2 października 1944) było największą akcją zbrojną podziemia w okupowanej Europie. Armia Krajowa chciała wyzwolić stolicę przed wkroczeniem Armii Czerwonej i pokazać, że Polska jest suwerennym gospodarzem własnego kraju.</p><p>Powstańcy opanowali dużą część miasta, ale nie zdobyli kluczowych mostów ani lotniska. Armia Czerwona zatrzymała się na prawym brzegu Wisły, a Stalin długo odmawiał zgody na lądowanie samolotów alianckich z pomocą. Niemcy odpowiedzieli masowymi mordami — w rzezi Woli zginęło kilkadziesiąt tysięcy cywilów.</p><p>Po 63 dniach walk powstanie skapitulowało. Zginęło ok. 16–18 tysięcy powstańców i ok. 150–200 tysięcy cywilów. Po kapitulacji Niemcy wysiedlili ludność i systematycznie zburzyli miasto.</p>`,
        en: `<p>The Warsaw Uprising (1 August – 2 October 1944) was the largest armed action of any underground movement in occupied Europe. The Home Army wanted to liberate the capital before the Red Army arrived and to show that Poland was the sovereign master of its own country.</p><p>The insurgents took much of the city but failed to capture the key bridges or the airfield. The Red Army halted on the right bank of the Vistula, and Stalin long refused to let Allied supply planes land. The Germans responded with mass killings — tens of thousands of civilians died in the Wola massacre.</p><p>After 63 days of fighting the uprising capitulated. About 16–18 thousand insurgents and 150–200 thousand civilians died. After the capitulation the Germans expelled the population and systematically razed the city.</p>`,
        uk: `<p>Варшавське повстання (1 серпня – 2 жовтня 1944) — наймасштабніша збройна акція підпілля в окупованій Європі. Армія Крайова прагнула визволити столицю до вступу Червоної армії й показати, що Польща — суверенний господар своєї землі.</p><p>Повстанці опанували значну частину міста, але не здобули ключових мостів чи аеродрому. Червона армія зупинилася на правому березі Вісли, а Сталін довго не дозволяв союзницьким літакам із допомогою приземлятися. Німці відповіли масовими вбивствами — у різанині на Волі загинули десятки тисяч цивільних.</p><p>Після 63 днів боїв повстання капітулювало. Загинули близько 16–18 тисяч повстанців і 150–200 тисяч цивільних. Після капітуляції німці виселили населення й планомірно зруйнували місто.</p>`,
      },
      outro: {
        pl: `2 października 1944 roku generał Tadeusz Bór-Komorowski podpisał akt kapitulacji. Żołnierze AK zostali uznani za kombatantów i poszli do niewoli; ludność cywilną wypędzono z miasta, a Niemcy wysadzali dom po domu. Gdy w styczniu 1945 roku Armia Czerwona weszła do Warszawy, miasto było morzem ruin. Pamięć o powstaniu przez lata była w PRL tłumiona.`,
        en: `On 2 October 1944 General Tadeusz Bór-Komorowski signed the act of capitulation. Home Army soldiers were recognised as combatants and went into captivity; the civilian population was driven out of the city and the Germans blew up house after house. When the Red Army entered Warsaw in January 1945, the city was a sea of ruins. For years the memory of the uprising was suppressed in communist Poland.`,
        uk: `2 жовтня 1944 року генерал Тадеуш Бур-Коморовський підписав акт капітуляції. Вояків АК визнали комбатантами, і вони пішли в полон; цивільне населення вигнали з міста, а німці висаджували будинок за будинком. Коли в січні 1945 року Червона армія увійшла до Варшави, місто було морем руїн. Пам’ять про повстання в ПНР роками придушували.`,
      },
      battles: {
        // 1944-08-05
        'gesiowka': {
          name: { pl: `Gęsiówka`, en: `Gęsiówka`, uk: `Ґенсювка` },
          enemy: { pl: `Komendant załogi SS`, en: `SS garrison commander`, uk: `Командир залоги СС` },
          brief: {
            pl: `Batalion „Zośka” zdobył dwa niemieckie czołgi Pantera. Jeden z nich, „Magda”, poprowadzi natarcie na obóz koncentracyjny przy ulicy Gęsiej, gdzie Niemcy więżą Żydów z całej Europy. Zdobądź obóz i uwolnij więźniów.`,
            en: `The "Zośka" battalion has captured two German Panther tanks. One of them, "Magda", will lead the attack on the concentration camp on Gęsia Street, where the Germans hold Jews from all over Europe. Take the camp and free the prisoners.`,
            uk: `Батальйон «Зоська» захопив два німецькі танки «Пантера». Один із них, «Маґда», поведе наступ на концтабір на вулиці Ґенсі, де німці тримають євреїв з усієї Європи. Здобудь табір і звільни в’язнів.`,
          },
          hist: {
            pl: `5 sierpnia 1944 roku żołnierze batalionu „Zośka”, wspierani przez zdobyczną Panterę, zdobyli obóz Gęsiówka. Uwolniono 348 więźniów, głównie Żydów z różnych krajów Europy; wielu z nich wstąpiło do powstania. Akcją dowodził Ryszard Białous „Jerzy”, a czołgiem — Wacław Micuta „Wacek”.`,
            en: `On 5 August 1944 soldiers of the "Zośka" battalion, supported by a captured Panther, took the Gęsiówka camp. They freed 348 prisoners, mostly Jews from various European countries; many of them joined the uprising. The action was commanded by Ryszard Białous "Jerzy", and the tank by Wacław Micuta "Wacek".`,
            uk: `5 серпня 1944 року вояки батальйону «Зоська» за підтримки трофейної «Пантери» здобули табір Ґенсювка. Звільнили 348 в’язнів, переважно євреїв із різних країн Європи; багато з них приєдналися до повстання. Акцією керував Ришард Бялоус «Єжи», а танком — Вацлав Міцута «Вацек».`,
          },
          people: [
            { pl: `Ryszard Białous „Jerzy”`, en: `Ryszard Białous "Jerzy"`, uk: `Ришард Бялоус «Єжи»` },
          ],
        },
        // 1944-08-20
        'past': {
          name: { pl: `Zdobycie PAST-y`, en: `Capture of the PAST building`, uk: `Здобуття будинку ПАСТ` },
          enemy: { pl: `Erich von dem Bach`, en: `Erich von dem Bach`, uk: `Еріх фон дем Бах` },
          brief: {
            pl: `Gmach Polskiej Akcyjnej Spółki Telefonicznej przy ulicy Zielnej to niemiecka twierdza w środku Śródmieścia. Ogień z jej wieży nęka powstańców od tygodni. Batalion „Kiliński” przygotował szturm z miotaczami ognia i ładunkami. Zdobądź budynek.`,
            en: `The Polish Telephone Company building on Zielna Street is a German fortress in the heart of the city centre. Fire from its tower has harassed the insurgents for weeks. The "Kiliński" battalion has prepared an assault with flamethrowers and charges. Take the building.`,
            uk: `Будинок Польської телефонної акціонерної компанії на вулиці Зельній — німецька фортеця в самому центрі міста. Вогонь із його вежі тижнями дошкуляє повстанцям. Батальйон «Кілінський» підготував штурм із вогнеметами й зарядами. Здобудь будинок.`,
          },
          hist: {
            pl: `20 sierpnia 1944 roku, po kilku nieudanych próbach, żołnierze batalionu „Kiliński” i innych oddziałów zdobyli gmach PAST-y. Do niewoli wzięto ponad 100 Niemców, zdobyto broń i amunicję. Nad wieżą zawisła biało-czerwona flaga — był to jeden z największych sukcesów powstania.`,
            en: `On 20 August 1944, after several failed attempts, soldiers of the "Kiliński" battalion and other units took the PAST building. Over 100 Germans were captured, along with weapons and ammunition. A white-and-red flag was raised over the tower — one of the greatest successes of the uprising.`,
            uk: `20 серпня 1944 року, після кількох невдалих спроб, вояки батальйону «Кілінський» та інших підрозділів здобули будинок ПАСТ. У полон узяли понад 100 німців, захопили зброю й набої. Над вежею замайорів біло-червоний прапор — один із найбільших успіхів повстання.`,
          },
          people: [
            { pl: `Batalion „Kiliński”`, en: `"Kiliński" battalion`, uk: `Батальйон «Кілінський»` },
          ],
        },
        // 1944-08-25
        'staremiasto': {
          name: { pl: `Obrona Starego Miasta`, en: `Defence of the Old Town`, uk: `Оборона Старого Міста` },
          enemy: { pl: `Heinz Reinefarth`, en: `Heinz Reinefarth`, uk: `Гайнц Райнефарт` },
          brief: {
            pl: `Grupa „Północ” broni Starego Miasta przed oddziałami Reinefartha. Niemcy atakują czołgami, piechotą i moździerzami, a Stuki bombardują kamienice. Utrzymaj barykady jak najdłużej.`,
            en: `Group "North" defends the Old Town against Reinefarth’s troops. The Germans attack with tanks, infantry and mortars while Stukas bomb the tenements. Hold the barricades as long as you can.`,
            uk: `Група «Північ» обороняє Старе Місто від частин Райнефарта. Німці атакують танками, піхотою й мінометами, а «Штуки» бомблять кам’яниці. Утримуй барикади якнайдовше.`,
          },
          hist: {
            pl: `Stare Miasto broniło się od 7 sierpnia do 2 września 1944 roku. Po zbombardowaniu i ostrzale dzielnica obróciła się w gruzy. W nocy z 1 na 2 września ok. 5 tysięcy powstańców wycofało się kanałami do Śródmieścia i na Żoliborz. Niemcy zamordowali tysiące rannych i cywilów, którzy pozostali.`,
            en: `The Old Town held out from 7 August to 2 September 1944. After bombing and shelling the district was reduced to rubble. On the night of 1–2 September about 5,000 insurgents withdrew through the sewers to the city centre and Żoliborz. The Germans murdered thousands of wounded and civilians who remained.`,
            uk: `Старе Місто оборонялося з 7 серпня до 2 вересня 1944 року. Після бомбардувань і обстрілів район перетворився на руїни. У ніч на 2 вересня близько 5 тисяч повстанців відступили каналізацією до Середмістя й на Жолібож. Німці вбили тисячі поранених і цивільних, що залишилися.`,
          },
          people: [
            { pl: `Grupa „Północ”`, en: `Group "North"`, uk: `Група «Північ»` },
          ],
        },
        // 1944-09-16
        'czerniakow': {
          name: { pl: `Przyczółek czerniakowski`, en: `The Czerniaków bridgehead`, uk: `Чернякувський плацдарм` },
          enemy: { pl: `Erich von dem Bach`, en: `Erich von dem Bach`, uk: `Еріх фон дем Бах` },
          brief: {
            pl: `Zgrupowanie „Radosław” broni wąskiego skrawka nad Wisłą. Przez rzekę przeprawiają się żołnierze 1. Armii Wojska Polskiego. Niemcy zaciskają pierścień. Utrzymaj przyczółek do końca czasu, by osłonić przeprawę.`,
            en: `The "Radosław" group defends a narrow strip by the Vistula. Soldiers of the 1st Polish Army are crossing the river. The Germans are tightening the ring. Hold the bridgehead until time runs out to cover the crossing.`,
            uk: `Угруповання «Радослав» обороняє вузьку смугу над Віслою. Через річку переправляються вояки 1-ї армії Війська Польського. Німці стискають кільце. Утримай плацдарм до кінця часу, щоб прикрити переправу.`,
          },
          hist: {
            pl: `W połowie września 1944 roku na przyczółek czerniakowski przeprawiło się kilkuset żołnierzy 1. Armii Wojska Polskiego, walczącej u boku Sowietów. Pozbawieni wsparcia, ponieśli ciężkie straty razem z powstańcami. 23 września przyczółek upadł; nielicznym udało się przepłynąć na prawy brzeg, a część zgrupowania „Radosław” przeszła kanałami na Mokotów.`,
            en: `In mid-September 1944 several hundred soldiers of the 1st Polish Army, fighting alongside the Soviets, crossed to the Czerniaków bridgehead. Lacking support, they suffered heavy losses together with the insurgents. On 23 September the bridgehead fell; few managed to swim to the right bank, while part of the "Radosław" group escaped through the sewers to Mokotów.`,
            uk: `У середині вересня 1944 року на чернякувський плацдарм переправилися кілька сотень вояків 1-ї армії Війська Польського, що воювала пліч-о-пліч із радянськими військами. Без підтримки вони зазнали важких втрат разом із повстанцями. 23 вересня плацдарм упав; небагатьом вдалося переплисти на правий берег, а частина угруповання «Радослав» пройшла каналізацією на Мокотув.`,
          },
          messages: [
            { pl: `Przez Wisłę przeprawiają się żołnierze 1. Armii WP!`, en: `Soldiers of the 1st Polish Army are crossing the Vistula!`, uk: `Через Віслу переправляються вояки 1-ї армії ВП!` },
          ],
          people: [
            { pl: `Jan Mazurkiewicz „Radosław”`, en: `Jan Mazurkiewicz "Radosław"`, uk: `Ян Мазуркевич «Радослав»` },
            { pl: `1. Armia WP (berlingowcy)`, en: `1st Polish Army ("Berlingites")`, uk: `1-ша армія ВП («берлінгівці»)` },
            { pl: `1. Armia WP (berlingowcy)`, en: `1st Polish Army ("Berlingites")`, uk: `1-ша армія ВП («берлінгівці»)` },
          ],
        },
      },
    },

    // ===== Other encyclopedia entries =====
    encyclopedia: {
      'getto1943': {
        title: { pl: `Powstanie w getcie warszawskim (1943)`, en: `Warsaw Ghetto Uprising (1943)`, uk: `Повстання у Варшавському гетто (1943)` },
        text: {
          pl: `<p>19 kwietnia 1943 roku, gdy Niemcy przystąpili do ostatecznej likwidacji getta, bojownicy Żydowskiej Organizacji Bojowej pod dowództwem Mordechaja Anielewicza oraz Żydowskiego Związku Wojskowego podjęli walkę. Kilkuset słabo uzbrojonych powstańców przez blisko miesiąc stawiało opór oddziałom SS Jürgena Stroopa. Niemcy palili getto dom po domu. 16 maja Stroop wysadził Wielką Synagogę na Tłomackiem i ogłosił koniec akcji. Było to pierwsze miejskie powstanie w okupowanej Europie. Pomocy próbowały udzielać niektóre oddziały AK i Gwardii Ludowej.</p>`,
          en: `<p>On 19 April 1943, when the Germans began the final liquidation of the ghetto, fighters of the Jewish Combat Organisation under Mordechai Anielewicz and the Jewish Military Union took up arms. A few hundred poorly armed insurgents resisted Jürgen Stroop’s SS units for almost a month. The Germans burned the ghetto house by house. On 16 May Stroop blew up the Great Synagogue on Tłomackie Street and declared the operation over. It was the first urban uprising in occupied Europe. Some Home Army and People’s Guard units tried to help.</p>`,
          uk: `<p>19 квітня 1943 року, коли німці розпочали остаточну ліквідацію гетто, бійці Єврейської бойової організації на чолі з Мордехаєм Анєлевичем і Єврейського військового союзу взялися за зброю. Кілька сотень погано озброєних повстанців майже місяць чинили опір частинам СС Юргена Штропа. Німці палили гетто будинок за будинком. 16 травня Штроп висадив у повітря Велику синагогу на Тломацькому й оголосив про завершення акції. Це було перше міське повстання в окупованій Європі. Деякі підрозділи АК і Гвардії Людової намагалися допомогти.</p>`,
        },
      },
      'wolyn': {
        title: { pl: `Rzeź Wołyńska (1943–1945)`, en: `The Volhynia massacre (1943–1945)`, uk: `Волинська трагедія (1943–1945)` },
        text: {
          pl: `<p>W latach 1943–1945 oddziały UPA, często wspierane przez okoliczną ludność ukraińską, przeprowadziły na Wołyniu i w Galicji Wschodniej masowe mordy ludności polskiej. Kulminacja nastąpiła 11 lipca 1943 roku, gdy zaatakowano jednocześnie ok. 100 polskich miejscowości. Historycy szacują liczbę polskich ofiar na ok. 60–100 tysięcy. Zginęli także Ukraińcy ratujący Polaków. W akcjach odwetowych polskich oddziałów zginęło kilka do kilkunastu tysięcy Ukraińców.</p><p>W 2016 roku Sejm RP uznał zbrodnię za ludobójstwo. Pamięć o tych wydarzeniach pozostaje trudnym tematem w relacjach polsko-ukraińskich; w 2025 roku rozpoczęto wspólne poszukiwania i ekshumacje szczątków ofiar.</p>`,
          en: `<p>In 1943–1945 UPA units, often supported by local Ukrainian villagers, carried out mass killings of the Polish population in Volhynia and Eastern Galicia. The peak came on 11 July 1943, when about 100 Polish localities were attacked at once. Historians estimate the number of Polish victims at about 60,000–100,000. Ukrainians who saved Poles were also killed. Polish retaliatory actions killed several thousand to over ten thousand Ukrainians.</p><p>In 2016 the Polish Sejm recognised the crime as genocide. The memory of these events remains a difficult issue in Polish–Ukrainian relations; in 2025 joint searches and exhumations of the victims’ remains began.</p>`,
          uk: `<p>У 1943–1945 роках загони УПА, нерідко за підтримки місцевого українського населення, вчинили на Волині та у Східній Галичині масові вбивства польського населення. Кульмінація настала 11 липня 1943 року, коли водночас напали приблизно на 100 польських населених пунктів. Історики оцінюють кількість польських жертв приблизно в 60–100 тисяч. Гинули й українці, які рятували поляків. У відплатних акціях польських загонів загинули від кількох до понад десяти тисяч українців.</p><p>2016 року Сейм Польщі визнав цей злочин геноцидом. Пам’ять про ці події залишається складною темою в польсько-українських відносинах; 2025 року розпочалися спільні пошуки й ексгумації останків жертв.</p>`,
        },
      },
      'kengir': {
        title: { pl: `Powstania w łagrach: Norylsk 1953 i Kengir 1954`, en: `Gulag uprisings: Norilsk 1953 and Kengir 1954`, uk: `Повстання в ГУЛАГу: Норильськ 1953 і Кенгір 1954` },
        text: {
          pl: `<p>Po śmierci Stalina więźniowie sowieckich obozów podjęli strajki i bunty. W Norylsku (1953) i Kengirze w Kazachstanie (maj–czerwiec 1954) wielką rolę odegrali więźniowie z Ukrainy Zachodniej, a także z krajów bałtyckich i Polski. W Kengirze więźniowie przez 40 dni rządzili obozem, aż 26 czerwca 1954 roku wojsko wkroczyło z czołgami, zabijając kilkuset ludzi. Bunty przyspieszyły rozluźnienie systemu łagrów.</p>`,
          en: `<p>After Stalin’s death prisoners of Soviet camps went on strike and rebelled. In Norilsk (1953) and Kengir in Kazakhstan (May–June 1954) prisoners from Western Ukraine played a major role, alongside Balts and Poles. In Kengir the prisoners ran the camp for 40 days until on 26 June 1954 troops went in with tanks, killing several hundred people. The revolts hastened the loosening of the Gulag system.</p>`,
          uk: `<p>Після смерті Сталіна в’язні радянських таборів почали страйки й бунти. У Норильську (1953) і Кенгірі в Казахстані (травень–червень 1954) велику роль відіграли в’язні із Західної України, а також із Балтії та Польщі. У Кенгірі в’язні 40 днів керували табором, аж поки 26 червня 1954 року війська не ввійшли з танками, вбивши кілька сотень людей. Бунти пришвидшили послаблення системи ГУЛАГу.</p>`,
        },
      },
      'kosy': {
        title: { pl: `Kosynierzy`, en: `The scythemen`, uk: `Косинери` },
        text: {
          pl: `<p>Kosynierzy to piechota uzbrojona w kosy osadzone na sztorc — jak włócznie. Wsławili się pod Racławicami w 1794 roku, walczyli w 1831, 1848 i 1863 roku. Kosa była bronią tanią i groźną w walce wręcz, ale bezradną wobec ognia z daleka. W grze kosynierzy są silni w szarży, zwłaszcza na artylerię, lecz giną pod ostrzałem w otwartym polu.</p>`,
          en: `<p>Scythemen were infantry armed with scythes straightened on their shafts — like spears. They won fame at Racławice in 1794 and fought in 1831, 1848 and 1863. The scythe was a cheap weapon, deadly in melee but helpless against fire from afar. In the game scythemen are strong in a charge, especially against artillery, but suffer badly under fire in the open.</p>`,
          uk: `<p>Косинери — піхота, озброєна косами, насадженими сторч, наче списи. Вони прославилися під Рацлавицями 1794 року й воювали 1831, 1848 і 1863 років. Коса була дешевою зброєю, грізною в рукопашній, але безпорадною проти вогню здалеку. У грі косинери сильні в атаці, особливо на артилерію, але гинуть під обстрілом у відкритому полі.</p>`,
        },
      },
    },
  },
};
