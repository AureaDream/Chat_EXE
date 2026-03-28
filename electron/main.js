import { app, BrowserWindow, ipcMain, dialog } from 'electron'
import path from 'path'
import fs from 'fs'
import crypto from 'crypto-js'
import axios from 'axios'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Paths for data storage
const userDataPath = app.getPath('userData')
const configPath = path.join(userDataPath, 'config.json')
const historyPath = path.join(userDataPath, 'history.json') // Updated to history.json
const albumPath = path.join(userDataPath, 'album.json') // New for album

// Helper to ensure history structure
const getHistoryData = () => {
  if (!fs.existsSync(historyPath)) return {};
  try {
    return JSON.parse(fs.readFileSync(historyPath, 'utf-8'));
  } catch (e) {
    return {};
  }
};

const saveHistoryData = (data) => {
  fs.writeFileSync(historyPath, JSON.stringify(data, null, 2));
};

// Secret key for encryption (In a real app, this should be more secure or user-provided)
const SECRET_KEY = 'AureaChat-Secret-Key-Salt'

// Helper Functions
const encrypt = (text) => {
  return crypto.AES.encrypt(text, SECRET_KEY).toString()
}

const decrypt = (ciphertext) => {
  const bytes = crypto.AES.decrypt(ciphertext, SECRET_KEY)
  return bytes.toString(crypto.enc.Utf8)
}

const createWindow = () => {
  const preloadPath = path.join(__dirname, 'preload.js');
  // console.log('Main process starting...');
  // console.log('Preload path:', preloadPath);
  // console.log('Preload exists:', fs.existsSync(preloadPath));

  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    minWidth: 800,
    minHeight: 600,
    frame: false, // Frameless
    transparent: true, // Transparent
    backgroundColor: '#00000000', // Fully transparent background
    backgroundMaterial: 'acrylic', // Native Acrylic effect (Windows 11 22H2+)
    // backgroundMaterial: 'mica', // Alternative: Mica effect
    vibrancy: 'under-window', // macOS support
    visualEffectState: 'active', // macOS support
    webPreferences: {
      preload: preloadPath,
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false, // Try to disable sandbox
    },
  });

  // Window State Events
  mainWindow.on('maximize', () => {
    mainWindow.webContents.send('window-maximized', true);
  });

  mainWindow.on('unmaximize', () => {
    mainWindow.webContents.send('window-maximized', false);
  });

  // IPC Handlers: Window Controls
  ipcMain.on('window-minimize', () => {
    // console.log('IPC: window-minimize');
    mainWindow.minimize();
  });
  ipcMain.on('window-maximize', () => {
    // console.log('IPC: window-maximize');
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  });
  ipcMain.on('window-unmaximize', () => {
    // console.log('IPC: window-unmaximize');
    // Force reset to default size as requested by user
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    }
    // Always set size and center to ensure "restore" effect
    mainWindow.setSize(1000, 700);
    mainWindow.center();
    // Explicitly notify renderer that we are no longer maximized
    mainWindow.webContents.send('window-maximized', false);
  });

  ipcMain.on('window-resize', (event, { direction, deltaX, deltaY }) => {
    const bounds = mainWindow.getBounds();
    const { x, y, width, height } = bounds;
    const minW = 800;
    const minH = 600;

    let newBounds = { x, y, width, height };

    if (direction.includes('e')) {
      newBounds.width = Math.max(minW, width + deltaX);
    }
    if (direction.includes('s')) {
      newBounds.height = Math.max(minH, height + deltaY);
    }
    if (direction.includes('w')) {
      const newWidth = Math.max(minW, width - deltaX);
      newBounds.x = x + (width - newWidth);
      newBounds.width = newWidth;
    }
    if (direction.includes('n')) {
      const newHeight = Math.max(minH, height - deltaY);
      newBounds.y = y + (height - newHeight);
      newBounds.height = newHeight;
    }

    mainWindow.setBounds(newBounds);
  });

  ipcMain.on('window-move', (event, { deltaX, deltaY }) => {
    // Force integer delta to prevent rounding errors
    const dX = Math.round(deltaX);
    const dY = Math.round(deltaY);
    if (dX === 0 && dY === 0) return;

    const bounds = mainWindow.getBounds();
    
    // Use setBounds with explicit width/height to prevent any implicit resizing
    mainWindow.setBounds({
      x: bounds.x + dX,
      y: bounds.y + dY,
      width: bounds.width,
      height: bounds.height
    });
  });

  ipcMain.on('window-close', () => {
    // console.log('IPC: window-close');
    mainWindow.close();
  });

  // IPC Handlers: Config & API Key
  ipcMain.handle('get-config', async () => {
    try {
      if (!fs.existsSync(configPath)) return null;
      const data = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
      if (data.apiKey) {
        data.apiKey = decrypt(data.apiKey);
      }
      return data;
    } catch (error) {
      console.error('Failed to load config:', error);
      return null;
    }
  });

  ipcMain.handle('get-api-key', async () => {
    try {
      if (!fs.existsSync(configPath)) return null;
      const data = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
      if (data.apiKey) {
        return decrypt(data.apiKey);
      }
      return null;
    } catch (error) {
      console.error('Failed to load API key:', error);
      return null;
    }
  });

  ipcMain.handle('save-config', async (event, config) => {
    try {
      let currentConfig = {};
      if (fs.existsSync(configPath)) {
        currentConfig = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
      }
      
      const newConfig = { ...currentConfig, ...config };
      
      // Encrypt API Key if present
      if (newConfig.apiKey && newConfig.apiKey !== currentConfig.apiKey) {
        newConfig.apiKey = encrypt(newConfig.apiKey);
      } else if (config.apiKey) {
         // Re-encrypt if explicitly passed (e.g. initial save)
         newConfig.apiKey = encrypt(config.apiKey);
      }
      
      fs.writeFileSync(configPath, JSON.stringify(newConfig, null, 2));
      return true;
    } catch (error) {
      console.error('Failed to save config:', error);
      return false;
    }
  });

  ipcMain.handle('save-api-key', async (event, apiKey) => {
    // console.log('IPC: save-api-key called with key length:', apiKey ? apiKey.length : 0);
    try {
      let currentConfig = {};
      if (fs.existsSync(configPath)) {
        currentConfig = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
      }
      
      const encryptedKey = encrypt(apiKey);
      const data = { ...currentConfig, apiKey: encryptedKey };
      fs.writeFileSync(configPath, JSON.stringify(data, null, 2));
      return true;
    } catch (error) {
      console.error('Failed to save API key:', error);
      return false;
    }
  });

  ipcMain.handle('select-file', async () => {
    const result = await dialog.showOpenDialog(mainWindow, {
      properties: ['openFile'],
      filters: [
        { name: 'Documents', extensions: ['md', 'txt', 'doc', 'docx'] }
      ]
    });
    
    if (!result.canceled && result.filePaths.length > 0) {
      try {
        const filePath = result.filePaths[0];
        // Read file content (simple text reading for now, assuming md/txt)
        // For doc/docx we might need more complex parsing, but for now treat as text/binary
        // User asked for "language style reference file", usually text.
        const content = fs.readFileSync(filePath, 'utf-8');
        return { path: filePath, content };
      } catch (error) {
        console.error('Failed to read file:', error);
        return null;
      }
    }
    return null;
  });

  ipcMain.handle('select-image', async () => {
    const result = await dialog.showOpenDialog(mainWindow, {
      properties: ['openFile'],
      filters: [
        { name: 'Images', extensions: ['jpg', 'png', 'jpeg', 'gif', 'webp'] }
      ]
    });
    
    if (!result.canceled && result.filePaths.length > 0) {
      try {
        const filePath = result.filePaths[0];
        const fileBuffer = fs.readFileSync(filePath);
        const base64 = fileBuffer.toString('base64');
        const mimeType = path.extname(filePath).slice(1); // e.g. 'png'
        // Handle jpg as jpeg for mime type
        const mime = mimeType === 'jpg' ? 'jpeg' : mimeType;
        const dataUrl = `data:image/${mime};base64,${base64}`;
        return dataUrl;
      } catch (error) {
        console.error('Failed to read image:', error);
        return null;
      }
    }
    return null;
  });

  // IPC Handlers: Chat History (Refactored for Multi-chat & Persistence)
  ipcMain.handle('get-history', async (event, chatId) => {
    try {
      const data = getHistoryData();
      if (data[chatId] && data[chatId].messages) {
        return data[chatId].messages;
      }
      return [];
    } catch (error) {
      console.error('Failed to load history:', error);
      return [];
    }
  });

  ipcMain.handle('save-message', async (event, { chatId, message }) => {
    try {
      const data = getHistoryData();
      if (!data[chatId]) {
        data[chatId] = { messages: [], pinned: false };
      }
      if (!data[chatId].messages) {
        data[chatId].messages = [];
      }
      data[chatId].messages.push(message);
      saveHistoryData(data);
      return true;
    } catch (error) {
      console.error('Failed to save message:', error);
      return false;
    }
  });

  ipcMain.handle('clear-history', async (event, chatId) => {
    try {
      const data = getHistoryData();
      if (data[chatId]) {
        data[chatId].messages = [];
        saveHistoryData(data);
      }
      return true;
    } catch (error) {
      console.error('Failed to clear history:', error);
      return false;
    }
  });

  // Chat Metadata (Pin, etc.)
  ipcMain.handle('toggle-pin', async (event, chatId) => {
    try {
      const data = getHistoryData();
      if (!data[chatId]) {
        data[chatId] = { messages: [], pinned: false };
      }
      data[chatId].pinned = !data[chatId].pinned;
      saveHistoryData(data);
      return data[chatId].pinned;
    } catch (error) {
      console.error('Failed to toggle pin:', error);
      return false;
    }
  });

  ipcMain.handle('get-chat-meta', async (event, chatId) => {
    const data = getHistoryData();
    return data[chatId] ? { pinned: data[chatId].pinned } : { pinned: false };
  });
  
  // Album Handlers
  ipcMain.handle('get-album', async () => {
    try {
      if (!fs.existsSync(albumPath)) return [];
      return JSON.parse(fs.readFileSync(albumPath, 'utf-8'));
    } catch (e) {
      return [];
    }
  });

  ipcMain.handle('save-album-image', async (event, image) => {
    try {
      let album = [];
      if (fs.existsSync(albumPath)) {
        album = JSON.parse(fs.readFileSync(albumPath, 'utf-8'));
      }
      album.unshift(image); // Add to beginning
      fs.writeFileSync(albumPath, JSON.stringify(album, null, 2));
      return true;
    } catch (e) {
      console.error('Failed to save album:', e);
      return false;
    }
  });

  // IPC Handlers: DeepSeek API
  ipcMain.handle('chat-completion', async (event, { messages, systemPrompt }) => {
    try {
      // 1. Get API Key securely
      let apiKey = '';
      if (fs.existsSync(configPath)) {
        const data = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
        if (data.apiKey) {
          apiKey = decrypt(data.apiKey);
        }
      }

      if (!apiKey) {
        throw new Error('API Key not found or invalid');
      }

      // 2. Prepare API Request
      const apiMessages = [
        { role: "system", content: systemPrompt },
        ...messages
      ];

      // 3. Call DeepSeek API
      const response = await axios.post('https://api.deepseek.com/v1/chat/completions', {
        model: "deepseek-chat",
        messages: apiMessages,
        stream: false
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        }
      });

      // 4. Return content
      return response.data.choices[0].message.content;

    } catch (error) {
      console.error('DeepSeek API Error:', error.response ? error.response.data : error.message);
      throw error; // Propagate error to renderer
    }
  });

  // Load the index.html of the app.
  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // Open the DevTools.
  // mainWindow.webContents.openDevTools({ mode: 'detach' });
};

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
