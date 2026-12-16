#!/bin/sh
# Publishes a version: tools/release.sh 2.1.1 "what is new"   (commit your changes first)
# Sets the version everywhere, builds the APK with the local key, pushes the tag; CI adds the Windows, macOS and Linux files.
set -e
V=$1; NOTES=$2; [ -n "$V" ] && [ -n "$NOTES" ] || { echo "usage: $0 X.Y.Z \"notes\""; exit 1; }
cd "$(dirname "$0")/.."
[ -z "$(git status --porcelain)" ] || { echo "uncommitted changes:"; git status --short; exit 1; }
C=$(sed -n 's/.*versionCode \([0-9]*\).*/\1/p' android/app/build.gradle)
sed -i "s/versionCode .*/versionCode $((C + 1))/; s/versionName .*/versionName '$V'/" android/app/build.gradle
sed -i "s/^  \"version\": .*/  \"version\": \"$V\",/" desktop/package.json
sed -i "s/APP_VER = '[^']*'/APP_VER = '$V'/" web/js/update.js
T=$(mktemp -d); RELEASE=1 OUT="$T/PowstaniaPL.apk" sh tools/build_android.sh
git commit -qam "Release v$V"; git tag "v$V"; git push -q origin HEAD "v$V"
gh release create "v$V" "$T/PowstaniaPL.apk" --title "v$V" --notes "$NOTES"
rm -rf "$T"
