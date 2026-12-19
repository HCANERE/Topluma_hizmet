import fs from 'node:fs';
import path from 'node:path';
import { dir, html, links, logic } from './kaynak.mjs';

// For a private spreadsheet-bound Apps Script only. No doGet or public web app.
const appsScript = `function onOpen(){
  SpreadsheetApp.getUi().createMenu('Ölçüm paneli').addItem('Paneli aç','panelOpen').addToUi();
}
function panelOpen(){
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutputFromFile('Panel')
    .setWidth(1340).setHeight(850),'Tıklamadan Önce Düşün');
}
function panelRead(){
  const links = ${JSON.stringify(links())};
  const id = url=>url.split('/d/')[1].split('/')[0];
  const current=SpreadsheetApp.getActiveSpreadsheet();
  if(current.getId()!==id(links.v43))throw Error('Yalnızca ölçüm tablosunda açılabilir.');
  const at=new Date().toISOString();
  const books=['v43','v42'].map(version=>{
    const workbook=version==='v43'?current:SpreadsheetApp.openById(id(links.v42));
    const tables={};
    const tz=workbook.getSpreadsheetTimeZone();
    for(const sheet of workbook.getSheets()){
      const name=sheet.getName();
      if(version==='v43'?!/^(Form Yanıtları|Form Responses) [0-9]+$/.test(name):!['on-test','son-test','geri-bildirim'].includes(name))continue;
      const cells=sheet.getDataRange().getValues().filter(r=>r.some(c=>c!==''));
      tables[name]=cells.map(row=>row.map(c=>c instanceof Date?Utilities.formatDate(c,tz,"yyyy-MM-dd'T'HH:mm:ss.SSS"):c));
    }
    return {...panelConvert_(tables,links[version]),at};
  });
  return {books,at};
}
function panelConvert_(tables,book){
${logic()}
return panelModel_(tables,book);
}
`;
fs.writeFileSync(path.join(dir, 'Panel.gs'), appsScript, { mode: 0o600 });
fs.writeFileSync(path.join(dir, 'Panel.html'), html('sheets'), { mode: 0o600 });
console.log('Özel Sheets menü dosyaları outputs/panel içinde hazır. Yayın yapılmadı.');
