// Dead Street on the desktop (Steam): the web version full screen in its own window. F11 toggles.
const { app, BrowserWindow, Menu } = require('electron')
const path = require('node:path')
app.commandLine.appendSwitch('enable-unsafe-webgpu')
app.commandLine.appendSwitch('ignore-gpu-blocklist')
app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1600, height: 900, fullscreen: !process.argv.includes('--windowed'), backgroundColor: '#000000', title: "Dead Street",
    webPreferences: { contextIsolation: true, sandbox: true, backgroundThrottling: false },
  })
  Menu.setApplicationMenu(null)
  win.loadFile(path.join(__dirname, '..', 'web', 'index.html'))
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault() } })
})
app.on('window-all-closed', () => app.quit())
