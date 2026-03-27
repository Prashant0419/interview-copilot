const { app, BrowserWindow, globalShortcut } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 420,
    height: 600,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    backgroundColor: "#00000000", // fully transparent
    webPreferences: {
      nodeIntegration: true,
    },
  });

  // Fixed port (React dev server)
  win.loadURL("http://localhost:3000");

  // Global hotkeys
  globalShortcut.register("Ctrl+Shift+A", () => {
    console.log("🎤 Voice Mode Toggle");
    win.webContents.send("toggle-voice");
  });

  globalShortcut.register("Ctrl+Shift+Q", () => {
    if (win.isVisible()) {
      win.hide();
      console.log("👁 Overlay hidden");
    } else {
      win.show();
      console.log("👁 Overlay visible");
    }
  });
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
