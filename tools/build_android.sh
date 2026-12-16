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
export JAVA_HOME="$HOME/.jdks/jbr-21.0.11"
G=$(echo "$HOME"/.gradle/wrapper/dists/gradle-8.7-bin/*/gradle-8.7/bin/gradle)
"$G" --offline -q assembleRelease
cp app/build/outputs/apk/release/app-release.apk "$OUT"
echo "APK: $OUT"
