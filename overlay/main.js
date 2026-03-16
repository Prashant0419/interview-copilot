const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: { nodeIntegration: true }
  });

  // ✅ Load your frontend (React dev server port, e.g. 3008)
  win.loadURL("http://localhost:3008");
}

app.on("ready", createWindow);

