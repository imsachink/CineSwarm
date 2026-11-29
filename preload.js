const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  getHomeCatalog: () => ipcRenderer.invoke('get-home-catalog'),
  searchMovies: (query) => ipcRenderer.invoke('search-movies', query),
  getSeriesEpisodes: (imdbId) => ipcRenderer.invoke('get-series-episodes', imdbId),
  getEpisodeServers: (params) => ipcRenderer.invoke('get-episode-servers', params),
  startStream: (params) => ipcRenderer.invoke('start-stream', params),
  selectTorrentFile: (fileIndex) => ipcRenderer.invoke('select-torrent-file', fileIndex),
  stopStream: () => ipcRenderer.invoke('stop-stream'),
  resetCdnStream: () => ipcRenderer.invoke('reset-cdn-stream'),
  openExternalPlayer: (payload) => ipcRenderer.invoke('open-external-player', payload),
  onCdnStreamDetected: (callback) => {
    const listener = (_, data) => callback(data);
    ipcRenderer.on('cdn-stream-detected', listener);
    return () => ipcRenderer.removeListener('cdn-stream-detected', listener);
  },
  onStreamStats: (callback) => {
    const listener = (_, data) => callback(data);
    ipcRenderer.on('stream-stats', listener);
    return () => ipcRenderer.removeListener('stream-stats', listener);
  }
});
