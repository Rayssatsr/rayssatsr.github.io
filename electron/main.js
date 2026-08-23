import { app, BrowserWindow, shell } from "electron";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const appRoot = app.getAppPath();

const siteIndex = () => {
  const packagedSite = join(appRoot, "_site", "index.html");
  if (existsSync(packagedSite)) return packagedSite;
  return join(__dirname, "..", "_site", "index.html");
};

const isExternalUrl = (url) => /^https?:\/\//i.test(url);

const openExternal = async (url) => {
  if (!isExternalUrl(url)) return;
  await shell.openExternal(url);
};

const createWindow = async () => {
  const window = new BrowserWindow({
    width: 1240,
    height: 860,
    minWidth: 980,
    minHeight: 640,
    title: "Rayssatsr Portfolio",
    backgroundColor: "#071018",
    show: false,
    webPreferences: {
      preload: join(__dirname, "preload.js"),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      webviewTag: false
    }
  });

  window.webContents.setWindowOpenHandler(({ url }) => {
    void openExternal(url);
    return { action: "deny" };
  });

  window.webContents.on("will-navigate", (event, url) => {
    if (url === window.webContents.getURL()) return;
    event.preventDefault();
    void openExternal(url);
  });

  window.once("ready-to-show", () => window.show());
  await window.loadFile(siteIndex());
};

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) void createWindow();
});
