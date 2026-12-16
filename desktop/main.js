const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
function create() {
  const w = new BrowserWindow({
    width: 1280, height: 760, minWidth: 800, minHeight: 450, backgroundColor: '#1c1712', title: 'Powstania',
    icon: path.join(__dirname, 'app/icons/icon-512.png'), webPreferences: { contextIsolation: true },
  });
  Menu.setApplicationMenu(null);
  w.loadFile(path.join(__dirname, 'app/index.html'));
  w.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); if (url.startsWith('https://github.com/')) shell.openExternal(url); } });
  w.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  w.webContents.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    if (i.key === 'F11') { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); }
  });
}
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
