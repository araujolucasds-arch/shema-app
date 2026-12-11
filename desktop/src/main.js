// Shema para Windows — janela própria que abre o Shema oficial.
// Cada publicação no site chega ao app automaticamente; a conta, os estudos
// e o Melquisedeque funcionam como no navegador.
'use strict';

const { app, BrowserWindow, shell, session, Menu, nativeTheme, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

const APP_URL = process.env.SHEMA_URL || 'https://shema-app-shema-project.vercel.app/';
const APP_ORIGIN = new URL(APP_URL).origin;
// Domínios que o Shema usa por dentro (login, banco, fontes, imagens, Bíblia).
const INTERNAL_HOSTS = [/\.supabase\.co$/, /(^|\.)vercel\.app$/];

app.setAppUserModelId('app.shema.desktop');
nativeTheme.themeSource = 'light';

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const win = BrowserWindow.getAllWindows()[0];
    if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); }
  });
}

const stateFile = () => path.join(app.getPath('userData'), 'window-state.json');
function loadState() {
  try { return JSON.parse(fs.readFileSync(stateFile(), 'utf8')); } catch (_) { return { width: 1440, height: 900 }; }
}
function saveState(win) {
  try {
    const maximized = win.isMaximized();
    const b = maximized ? (loadState().bounds || win.getNormalBounds()) : win.getBounds();
    fs.writeFileSync(stateFile(), JSON.stringify({ ...b, bounds: b, maximized }));
  } catch (_) {}
}

function isInternal(url) {
  try {
    const u = new URL(url);
    if (u.origin === APP_ORIGIN) return true;
    return INTERNAL_HOSTS.some((re) => re.test(u.hostname)) && u.protocol === 'https:';
  } catch (_) { return false; }
}

function createWindow() {
  const st = loadState();
  const win = new BrowserWindow({
    width: st.width || 1440,
    height: st.height || 900,
    x: st.x, y: st.y,
    minWidth: 980,
    minHeight: 640,
    show: false,
    title: 'Shema',
    backgroundColor: '#eef4f6',
    icon: path.join(__dirname, '..', 'build', 'icon.ico'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      spellcheck: true,
    },
  });
  if (st.maximized) win.maximize();
  win.webContents.session.setSpellCheckerLanguages(['pt-BR']);

  win.once('ready-to-show', () => win.show());
  ['resize', 'move', 'close'].forEach((ev) => win.on(ev, () => saveState(win)));

  // Links para fora do Shema abrem no navegador padrão.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isInternal(url)) return { action: 'allow' };
    if (/^https?:|^mailto:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!isInternal(url) && !url.startsWith('file:')) { e.preventDefault(); if (/^https?:|^mailto:/.test(url)) shell.openExternal(url); }
  });

  // Sem internet: mostra uma tela amigável com botão de tentar de novo.
  win.webContents.on('did-fail-load', (_e, code, _desc, url, isMainFrame) => {
    if (!isMainFrame || code === -3) return; // -3 = navegação cancelada
    win.loadFile(path.join(__dirname, 'offline.html'), { query: { retry: url || APP_URL } });
  });

  // Atalhos úteis
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    const k = input.key.toLowerCase();
    if (k === 'f5' || (input.control && k === 'r')) { e.preventDefault(); win.webContents.reloadIgnoringCache(); }
    if (k === 'f11') { e.preventDefault(); win.setFullScreen(!win.isFullScreen()); }
    if (input.control && (k === '=' || k === '+')) { e.preventDefault(); win.webContents.setZoomLevel(win.webContents.getZoomLevel() + 0.5); }
    if (input.control && k === '-') { e.preventDefault(); win.webContents.setZoomLevel(win.webContents.getZoomLevel() - 0.5); }
    if (input.control && k === '0') { e.preventDefault(); win.webContents.setZoomLevel(0); }
    if (input.control && input.shift && k === 'i') { e.preventDefault(); win.webContents.toggleDevTools(); }
  });

  // Menu de contexto com copiar/colar e correção ortográfica em português.
  win.webContents.on('context-menu', (_e, p) => {
    const items = [];
    p.dictionarySuggestions.slice(0, 5).forEach((s) => items.push({ label: s, click: () => win.webContents.replaceMisspelling(s) }));
    if (p.misspelledWord) items.push({ label: 'Adicionar ao dicionário', click: () => win.webContents.session.addWordToSpellCheckerDictionary(p.misspelledWord) }, { type: 'separator' });
    if (p.isEditable) items.push({ role: 'cut', label: 'Recortar' }, { role: 'copy', label: 'Copiar' }, { role: 'paste', label: 'Colar' }, { role: 'selectAll', label: 'Selecionar tudo' });
    else if (p.selectionText) items.push({ role: 'copy', label: 'Copiar' });
    if (p.linkURL) items.push({ label: 'Abrir link no navegador', click: () => shell.openExternal(p.linkURL) });
    if (items.length) Menu.buildFromTemplate(items).popup({ window: win });
  });

  win.loadURL(APP_URL);
  return win;
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  const ses = session.defaultSession;

  // Microfone liberado para o Melquisedeque (só dentro do Shema).
  ses.setPermissionRequestHandler((wc, permission, callback, details) => {
    const origin = details.requestingUrl || wc.getURL();
    const ok = isInternal(origin) && ['media', 'notifications', 'clipboard-read', 'clipboard-sanitized-write', 'fullscreen'].includes(permission);
    if (permission === 'media' && details.mediaTypes && details.mediaTypes.includes('video')) return callback(false);
    callback(ok);
  });
  ses.setPermissionCheckHandler((_wc, permission, origin) => isInternal(origin) && ['media', 'notifications', 'clipboard-read', 'clipboard-sanitized-write'].includes(permission));

  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => app.quit());

process.on('uncaughtException', (err) => {
  try { dialog.showErrorBox('Shema', 'Ocorreu um erro inesperado: ' + (err && err.message)); } catch (_) {}
});
