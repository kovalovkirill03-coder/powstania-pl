#!/bin/sh
# Copies web/ into the Android assets and builds a signed release APK -> ~/PowstaniaPL.apk
set -e
R=$(cd "$(dirname "$0")/.." && pwd)
rm -rf "$R/android/app/src/main/assets"; mkdir -p "$R/android/app/src/main/assets"
cp -r "$R/web/." "$R/android/app/src/main/assets/"
rm -f "$R/android/app/src/main/assets/sw.js"
OUT=${OUT:-$HOME/PowstaniaPL.apk}
# RELEASE=1: without the music we may not distribute
[ -z "$RELEASE" ] || rm -f "$R/android/app/src/main/assets/music/shchedryk.mp3"
cd "$R/android"
# the maintainer's offline toolchain if it is there, otherwise the Gradle wrapper
[ ! -d "$HOME/.jdks/jbr-21.0.11" ] || export JAVA_HOME="$HOME/.jdks/jbr-21.0.11"
G=$(echo "$HOME"/.gradle/wrapper/dists/gradle-8.7-bin/*/gradle-8.7/bin/gradle)
if [ -x "$G" ]; then "$G" --offline -q assembleRelease; else sh ./gradlew -q assembleRelease; fi
cp app/build/outputs/apk/release/app-release.apk "$OUT"
echo "APK: $OUT"
