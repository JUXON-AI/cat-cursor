const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desktop', {
  onPosition(callback) {
    ipcRenderer.on('cat', (_, position) => callback(position));
  },
  laserReady() {
    ipcRenderer.send('laser-ready');
  },
  petFrame(x, y, png) {
    ipcRenderer.send('pet-frame', x, y, png);
  }
});
