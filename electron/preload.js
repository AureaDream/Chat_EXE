import { contextBridge, ipcRenderer } from 'electron'

// console.log('Preload script loaded');

contextBridge.exposeInMainWorld('electronAPI', {
  // Window Controls
  minimize: () => ipcRenderer.send('window-minimize'),
  maximize: () => ipcRenderer.send('window-maximize'),
  unmaximize: () => ipcRenderer.send('window-unmaximize'),
  resizeWindow: (data) => ipcRenderer.send('window-resize', data),
  moveWindow: (data) => ipcRenderer.send('window-move', data),
  close: () => ipcRenderer.send('window-close'),
  closeWindow: () => ipcRenderer.send('window-close'),
  minimizeWindow: () => ipcRenderer.send('window-minimize'),

  // Config & API Key
  getApiKey: () => ipcRenderer.invoke('get-api-key'),
  saveApiKey: (key) => ipcRenderer.invoke('save-api-key', key),
  getConfig: () => ipcRenderer.invoke('get-config'),
  saveConfig: (config) => ipcRenderer.invoke('save-config', config),
  selectFile: () => ipcRenderer.invoke('select-file'),
  selectImage: () => ipcRenderer.invoke('select-image'),

  // Events
  onWindowStateChange: (callback) => ipcRenderer.on('window-state-change', (event, state) => callback(state)),
  onMaximize: (callback) => ipcRenderer.on('window-maximized', (event, isMaximized) => callback(isMaximized)),
  onUnmaximize: (callback) => ipcRenderer.on('window-unmaximized', callback),

  // Chat History & Metadata
  getHistory: (chatId) => ipcRenderer.invoke('get-history', chatId),
  saveMessage: (data) => ipcRenderer.invoke('save-message', data),
  clearHistory: (chatId) => ipcRenderer.invoke('clear-history', chatId),
  togglePin: (chatId) => ipcRenderer.invoke('toggle-pin', chatId),
  getChatMeta: (chatId) => ipcRenderer.invoke('get-chat-meta', chatId),
  
  // Album
  getAlbum: () => ipcRenderer.invoke('get-album'),
  saveAlbumImage: (image) => ipcRenderer.invoke('save-album-image', image),
  
  // API Call
  chatCompletion: (messages, systemPrompt) => ipcRenderer.invoke('chat-completion', { messages, systemPrompt }),
})

window.addEventListener('DOMContentLoaded', () => {
  const replaceText = (selector, text) => {
    const element = document.getElementById(selector)
    if (element) element.innerText = text
  }

  for (const dependency of ['chrome', 'node', 'electron']) {
    replaceText(`${dependency}-version`, process.versions[dependency])
  }
})
