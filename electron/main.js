const { app, BrowserWindow, ipcMain, Menu, protocol } = require('electron');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');
const net = require('net');

process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = 'true';

let mainWindow;
let backendProcess;

// Register file protocol
protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { secure: true, standard: true } }
]);

// Check if a port is available
function isPortAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once('error', () => resolve(false));
    server.once('listening', () => {
      server.close();
      resolve(true);
    });
    server.listen(port);
  });
}

// Start the backend server
async function startBackendServer() {
  try {
    console.log('Backend server startup skipped for packaged app');
    // Backend will be skipped - frontend will work without it
  } catch (error) {
    console.error('Backend error:', error);
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 768,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    backgroundColor: '#06b6d4',
    show: false,
  });

  // Load the built app using loadFile (proper Electron way)
  const indexPath = path.join(__dirname, '../dist/index.html');
  mainWindow.loadFile(indexPath).catch(err => {
    console.error('Failed to load index.html:', err);
    mainWindow.webContents.loadURL(`data:text/html;charset=utf-8,
      <html>
        <body style="display: flex; align-items: center; justify-content: center; height: 100vh; font-family: Arial; background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); color: white; text-align: center;">
          <div>
            <h1>LeapBlocks</h1>
            <p style="font-size: 18px;">Application failed to load</p>
            <p style="opacity: 0.8;">${err.message}</p>
          </div>
        </body>
      </html>
    `);
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(async () => {
  await startBackendServer();
  createWindow();
  createMenu();
});

app.on('window-all-closed', () => {
  // Kill backend process
  if (backendProcess) {
    try {
      process.kill(-backendProcess.pid);
    } catch (e) {
      console.error('Error killing backend process:', e);
    }
  }
  
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

app.on('before-quit', () => {
  if (backendProcess) {
    try {
      process.kill(-backendProcess.pid);
    } catch (e) {
      console.error('Error killing backend process:', e);
    }
  }
});

function createMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        { role: 'quit', label: 'Exit' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About LeapBlocks',
          click: () => {
            const aboutWindow = new BrowserWindow({
              width: 400,
              height: 300,
              modal: true,
              parent: mainWindow,
              show: false
            });
            aboutWindow.loadURL(`data:text/html;charset=utf-8,
              <html>
                <body style="display: flex; align-items: center; justify-content: center; height: 100vh; font-family: Arial; background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); color: white; text-align: center;">
                  <div>
                    <h1>LeapBlocks</h1>
                    <p>Version ${app.getVersion()}</p>
                    <p>A Visual Programming Platform for Education</p>
                    <p style="margin-top: 20px; opacity: 0.8;">© 2024 LeapBlocks. All rights reserved.</p>
                  </div>
                </body>
              </html>
            `);
            aboutWindow.once('ready-to-show', () => aboutWindow.show());
          }
        }
      ]
    }
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

ipcMain.handle('save-project', async (event, projectData) => {
  console.log('Saving project:', projectData);
  return { success: true };
});

ipcMain.handle('load-project', async (event, projectPath) => {
  console.log('Loading project:', projectPath);
  return { success: true, data: {} };
});