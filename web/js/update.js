// ---------- updates: asks GitHub for the latest release and offers the file for this device ----------
// tools/release.sh sets APP_VER. UPD_REPO is empty in the private edition: its releases cannot be read without a login.
const APP_VER = '2.1.1', UPD_REPO = 'kovalovkirill03-coder/powstania-pl';
let UPD = null;
function updNewer(a, b) { a = a.split('.'); b = b.split('.'); for (let i = 0; i < 3; i++) { const d = (+a[i] || 0) - (+b[i] || 0); if (d) return d > 0; } return false; }
function updFile(ua) { return /Android/.test(ua) ? /\.apk$/ : /iPhone|iPad/.test(ua) ? null : /Windows/.test(ua) ? /Setup\.exe$/ : /Mac OS/.test(ua) ? /\.dmg$/ : /Linux/.test(ua) ? /\.AppImage$/ : null; }
function updLabel() {
  const b = $('bUpd'); $('mVer').textContent = 'v' + APP_VER; b.style.display = UPD ? '' : 'none';
  if (UPD) b.textContent = '⬇ ' + L(cN('Pobierz aktualizację', 'Download update', 'Завантажити оновлення')) + ' ' + UPD.ver;
}
async function updCheck() {
  const re = updFile(navigator.userAgent); if (!UPD_REPO || !re || !/^file:/.test(location.protocol)) return;   // in a browser the page is always fresh
  try {
    const r = await fetch(`https://api.github.com/repos/${UPD_REPO}/releases/latest`); if (!r.ok) return;
    const d = await r.json(), ver = String(d.tag_name).replace(/^v/, ''), a = (d.assets || []).find(a => re.test(a.name));
    if (!/^\d+\.\d+\.\d+$/.test(ver) || !updNewer(ver, APP_VER) || !a || !a.browser_download_url.startsWith(`https://github.com/${UPD_REPO}/releases/download/`)) return;
    UPD = { ver, url: a.browser_download_url }; updLabel();
  } catch (e) { }   // offline
}
$('bUpd').onclick = () => { if (UPD) location.href = UPD.url; };   // the Android and desktop shells hand the link to the system browser
updLabel(); updCheck();
