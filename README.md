# Powstania PL

Turn-based strategy game about the uprisings and wars of Poland and Ukraine, 1596–1944: 20 historical campaigns, 68 battles. Languages: Polish (default), English, Ukrainian. This Polish edition has no 1768 and 1943 UPA campaigns.

## Download

| Platform | File |
|---|---|
| 🤖 Android | [PowstaniaPL.apk](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest/download/PowstaniaPL.apk) |
| 🪟 Windows (installer) | [PowstaniaPL-Setup.exe](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest/download/PowstaniaPL-Setup.exe) |
| 🪟 Windows (portable) | [PowstaniaPL-portable.exe](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest/download/PowstaniaPL-portable.exe) |
| 🍎 macOS (Apple Silicon M1+) | [PowstaniaPL-mac-arm64.dmg](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest/download/PowstaniaPL-mac-arm64.dmg) |
| 🐧 Linux | [AppImage](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest/download/PowstaniaPL.AppImage) · [.deb](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest/download/PowstaniaPL.deb) |

These links always point to the newest version. All versions: [Releases](https://github.com/kovalovkirill03-coder/powstania-pl/releases).

- **Android:** open the APK and allow installing from unknown sources. A new version installs over the old one and keeps your progress.
- **Windows:** if SmartScreen warns, choose "More info", then "Run anyway".
- **macOS:** open the `.dmg` and drag the game to Applications. First launch: right-click, then "Open".
- **Linux:** `chmod +x PowstaniaPL.AppImage && ./PowstaniaPL.AppImage` or `sudo apt install ./PowstaniaPL.deb`

<details><summary>Po polsku</summary>

- **Android:** otwórz APK i zezwól na instalację z nieznanych źródeł. Nowa wersja instaluje się na starej, postępy zostają.
- **Windows:** jeśli SmartScreen ostrzega: „Więcej informacji”, potem „Uruchom mimo to”.
- **macOS:** otwórz `.dmg` i przeciągnij grę do Aplikacji. Za pierwszym razem: prawy przycisk, „Otwórz”.
</details>

<details><summary>Українською</summary>

- **Android:** відкрий APK і дозволь встановлення з невідомих джерел. Нова версія ставиться поверх старої, прогрес зберігається.
- **Windows:** якщо SmartScreen попереджає: «Докладніше», потім «Все одно запустити».
- **macOS:** відкрий `.dmg` і перетягни гру в «Програми». Першого разу: правий клік, «Відкрити».
</details>

## Development

Plain HTML and JavaScript, no build step and no dependencies:

```sh
git clone https://github.com/kovalovkirill03-coder/powstania-pl.git
cd powstania-pl
python3 tools/serve.py     # http://localhost:8765
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the code map, how to add a campaign, and how to test and release.
Sources and licences of the music and sounds: [web/CREDITS.md](web/CREDITS.md).
