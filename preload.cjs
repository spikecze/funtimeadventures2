const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('funtime', {
  startDemo: () => ipcRenderer.invoke('demo:start'),
  stopDemo: () => ipcRenderer.invoke('demo:stop')
});
