const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  saveProject: (projectData) => ipcRenderer.invoke('save-project', projectData),
  loadProject: (projectPath) => ipcRenderer.invoke('load-project', projectPath),
  platform: process.platform,
});
