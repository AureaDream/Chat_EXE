import { contextBridge as s, ipcRenderer as i } from "electron";
s.exposeInMainWorld("electronAPI", {
  // Window Controls
  minimize: () => i.send("window-minimize"),
  maximize: () => i.send("window-maximize"),
  unmaximize: () => i.send("window-unmaximize"),
  resizeWindow: (e) => i.send("window-resize", e),
  moveWindow: (e) => i.send("window-move", e),
  close: () => i.send("window-close"),
  closeWindow: () => i.send("window-close"),
  minimizeWindow: () => i.send("window-minimize"),
  // Config & API Key
  getApiKey: () => i.invoke("get-api-key"),
  saveApiKey: (e) => i.invoke("save-api-key", e),
  getConfig: () => i.invoke("get-config"),
  saveConfig: (e) => i.invoke("save-config", e),
  selectFile: () => i.invoke("select-file"),
  selectImage: () => i.invoke("select-image"),
  // Events
  onWindowStateChange: (e) => i.on("window-state-change", (n, o) => e(o)),
  onMaximize: (e) => i.on("window-maximized", (n, o) => e(o)),
  onUnmaximize: (e) => i.on("window-unmaximized", e),
  // Chat History & Metadata
  getHistory: (e) => i.invoke("get-history", e),
  saveMessage: (e) => i.invoke("save-message", e),
  clearHistory: (e) => i.invoke("clear-history", e),
  togglePin: (e) => i.invoke("toggle-pin", e),
  getChatMeta: (e) => i.invoke("get-chat-meta", e),
  // Album
  getAlbum: () => i.invoke("get-album"),
  saveAlbumImage: (e) => i.invoke("save-album-image", e),
  // API Call
  chatCompletion: (e, n) => i.invoke("chat-completion", { messages: e, systemPrompt: n })
});
window.addEventListener("DOMContentLoaded", () => {
  const e = (n, o) => {
    const t = document.getElementById(n);
    t && (t.innerText = o);
  };
  for (const n of ["chrome", "node", "electron"])
    e(`${n}-version`, process.versions[n]);
});
