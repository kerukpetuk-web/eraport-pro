const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('mdtDesktop',Object.freeze({savePDF:()=>ipcRenderer.invoke('mdt:save-report-pdf')}));
