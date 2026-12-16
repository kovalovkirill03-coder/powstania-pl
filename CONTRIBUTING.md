# Contributing

Code, comments, commit messages, branches, issues and pull requests are in English.
Texts shown in the game exist in three languages: Polish, English and Ukrainian.

## Workflow

1. Create a branch from `main`: `feature/short-name` or `fix/short-name`.
2. Make small commits with a message that says what changes for the player or the developer, in the imperative: `Fix hoof sound playing after the unit stops`.
3. Run the checks below and open a pull request. Say what changed and how you tested it; add a screenshot for visual changes.

## Code map

| Path | What it does |
|---|---|
| `web/index.html` | All screens, styles and the script order |
| `web/powstania.config.js` | Values to edit by hand: music, sounds, graphics, balance, unit stats, historical texts |
| `web/js/config.js` | Schema and defaults of the settings; code reads them as `CF.<key>` |
| `web/js/units.js` | Unit catalogue |
| `web/js/c*.js` | Campaigns, one file each |
| `web/js/ency.js` | Extra encyclopedia entries |
| `web/js/battle.js` | Terrain and battle map generator |
| `web/js/hexb.js` | Battle engine: rules, turns, AI. No drawing, so it also runs in Node |
| `web/js/hexview.js` | Battle view: animation, input, HUD |
| `web/js/hd.js`, `pixel.js`, `art.js` | Painted art, pixel art, shared sprites |
| `web/js/audio.js`, `sfxdata.js` | Sounds and music; `sfxdata.js` is generated |
| `web/js/app.js`, `settings.js`, `boot.js` | Screens and progress, player settings, start |
| `web/js/update.js` | Version number and the update button |
| `web/js/i18n.js` | Interface strings |
| `android/`, `desktop/` | WebView and Electron shells around `web/` |
| `tools/` | Dev server, generators, release, battle simulator |

Scripts are plain `<script>` files that share one global scope, so the order in `index.html` matters.
A new script must be added to `index.html` and to `FILES` in `sw.js`.

## Common tasks

**Change a value or a text.** Edit `web/powstania.config.js` and reload. Its values and texts override the ones in `js/`,
so a text changed only in `js/c*.js` will not show up.

**Add a setting or a unit.** Add a row to `CFG_SCHEMA` in `js/config.js` or a unit to `js/units.js`, then run
`node tools/make_config.js`. It adds the new entry to the config file and keeps the values already there.

**Add a campaign.** Copy a similar `js/c*.js`, give the campaign and its battles new ids, add the script to `index.html` and `sw.js`,
and run `node tools/make_config.js`. `N(pl, en, uk)` makes a text in three languages. Check dates, names, uniforms and weapons against sources.

**Change sounds.** `js/sfxdata.js` is written by `tools/make_sfx.py` from downloaded recordings. Add only files whose licence allows it and list them in `web/CREDITS.md`.

## Checks

```sh
for f in web/js/*.js; do node --check "$f"; done
node tools/sim/hexsim.js web all 2          # plays every battle automatically, prints the win rate
node tools/sim/hexsim.js web <battleId> 6   # one battle
```

Open one battle directly: `http://localhost:8765/#battle=<battleId>`; a campaign: `#cmap=<campaignId>`.

## Builds and releases

- Android: `tools/build_android.sh` (JDK 17+ and the Android SDK). Desktop: `cd desktop && npm install && npm start`.
- Release, maintainer only: `tools/release.sh 2.1.1 "What is new"` on a clean `main`. It sets the version, builds and uploads the APK and pushes the tag;
  GitHub Actions then adds the Windows, macOS and Linux files.
- The APK must be signed with the maintainer's key. Phones refuse an update signed with any other key, so do not publish an APK built elsewhere.
