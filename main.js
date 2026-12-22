'use strict';
const {app,BrowserWindow,ipcMain,dialog}=require('electron');
const path=require('path');
const fs=require('fs/promises');
let window;
app.whenReady().then(()=>{
  ipcMain.handle('mdt:save-report-pdf',async(event)=>{
    if(!window||event.sender!==window.webContents)return {error:'Akses ditolak'};
    try{
      const result=await dialog.showSaveDialog(window,{
        title:'Simpan Raport PDF',
        defaultPath:path.join(app.getPath('documents'),'Raport_MDT.pdf'),
        filters:[{name:'Dokumen PDF',extensions:['pdf']}]
      });
      if(result.canceled||!result.filePath)return {saved:false};
      const buffer=await window.webContents.printToPDF({printBackground:true,preferCSSPageSize:true,pageSize:'A4'});
      await fs.writeFile(result.filePath,buffer);
      return {saved:true};
    }catch(err){return {saved:false,error:String(err?.message||err)};}
  });
  window=new BrowserWindow({
    width:1350,height:900,minWidth:900,minHeight:650,title:'E-Raport MDT Pro',
    backgroundColor:'#f5f7f8',
    webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true,preload:path.join(__dirname,'preload.js')}
  });
  window.removeMenu();
  window.loadFile(path.join(__dirname,'index.html'));
  window.webContents.setWindowOpenHandler(()=>({action:'deny'}));
  window.webContents.on('will-navigate',(event,url)=>{if(!url.startsWith('file:'))event.preventDefault();});
  window.webContents.on('will-attach-webview',e=>e.preventDefault());
});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
