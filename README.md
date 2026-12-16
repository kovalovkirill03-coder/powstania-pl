# Powstania PL — edycja polska

Polska edycja gry „Powstania”: ta sama gra bez kampanii koliszczyzny (1768) i UPA (1943). 20 kampanii, w tym wspólne polsko-ukraińskie: Chocim 1621, Konotop 1659, Wiedeń 1683, 1863 na Rusi, Armia URL 1920. Języki: polski (domyślny), angielski, ukraiński.


## ⬇️ Pobierz / Завантажити / Download

| Platforma / Платформа | Plik / Файл |
|---|---|
| 🤖 Android | [PowstaniaPL.apk](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest/download/PowstaniaPL.apk) |
| 🪟 Windows (instalator / інсталятор) | [PowstaniaPL-Setup.exe](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest/download/PowstaniaPL-Setup.exe) |
| 🪟 Windows (portable, bez instalacji) | [PowstaniaPL-portable.exe](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest/download/PowstaniaPL-portable.exe) |
| 🍎 macOS (Apple Silicon M1+) | [PowstaniaPL-mac-arm64.dmg](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest/download/PowstaniaPL-mac-arm64.dmg) |
| 🐧 Linux | [AppImage](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest/download/PowstaniaPL.AppImage) · [.deb](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest/download/PowstaniaPL.deb) |

Wszystkie pliki: [Releases](https://github.com/kovalovkirill03-coder/powstania-pl/releases/latest).

**PL**
- **Android:** pobierz APK, otwórz go i zezwól na instalację z nieznanych źródeł.
- **Windows:** uruchom `.exe`; jeśli SmartScreen ostrzega — „Więcej informacji” → „Uruchom mimo to”.
- **macOS:** otwórz `.dmg`, przeciągnij do Aplikacji; za pierwszym razem kliknij prawym → „Otwórz”.
- **Linux:** `chmod +x PowstaniaPL.AppImage && ./PowstaniaPL.AppImage` albo `sudo apt install ./PowstaniaPL.deb`.

**UA**
- **Android:** завантаж APK, відкрий і дозволь встановлення з невідомих джерел.
- **Windows:** запусти `.exe`; якщо SmartScreen попереджає — «Докладніше» → «Все одно запустити».
- **macOS:** відкрий `.dmg`, перетягни в «Програми»; першого разу — правий клік → «Відкрити».
- **Linux:** див. команди вище.

**EN**
- **Android:** download the APK, open it, allow installing from unknown sources.
- **Windows:** run the `.exe`; if SmartScreen warns — "More info" → "Run anyway".
- **macOS:** open the `.dmg`, drag to Applications; first launch: right-click → "Open".

## Dla programistów / For developers

- `web/` — the game itself (HTML/JS, no build step). Works as a PWA (iPhone: Safari → Share → Add to Home Screen).
- `android/` — WebView wrapper. `tools/build_android.sh` builds `~/PowstaniaPL.apk`.
- `desktop/` — Electron wrapper (Windows / macOS / Linux). `npm install && npm start`.
- `.github/workflows/build.yml` — builds all platforms; push a `v*` tag to publish a release.
- Release: `tools/release.sh 2.1.1 "what is new"` (after committing the changes).
