// Build only from the private ten-question source, never the demo bank.
// Use a separate namespace and config in the Apps Script project hosting the pilot.
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {Script} from 'node:vm';
const source=readFileSync(new URL('../deployment/saha-v43.gs',import.meta.url),'utf8')
  .replaceAll("'config43'","'config43_10'")
  .replaceAll("'refresh43'","'onSorulukOzet'")
  .replace("SpreadsheetApp.create('Tıklamadan Önce Düşün · v43')","SpreadsheetApp.create('Tıklamadan Önce Düşün · Saha sonuçları · 10 soru · v43')");
if(!source.includes("'config43_10'") || !source.includes("newTrigger('onSorulukOzet')") || source.includes('[Prova]')) throw Error('Özel form kaynağını kontrol edin.');
const file=`// Existing authorized project also hosts an earlier pilot. Keep its triggers and config untouched.
function onSorulukKurulum() {
  const saha=onSorulukModul_();
  saha.setup43();
  const cfg=saha.settings43();
  const forms=saha.ROLES43.map(role=>{
    const form=FormApp.openById(cfg.forms[role].id);
    const expected=role==='feedback'?7:role.startsWith('pre')?15:13;
    if(form.getDestinationId()!==cfg.book || Object.keys(cfg.forms[role].fields).length!==expected ||
      form.collectsEmail() || form.isPublishingSummary() ||
      (role!=='feedback' && (!form.hasProgressBar() || form.getItems(FormApp.ItemType.PAGE_BREAK).length!==1))) {
      throw Error('Formu kontrol edin '+role);
    }
    return form;
  });
  for(const form of forms) {
    if(!form.isPublished()) form.setPublished(true);
    if(!form.isAcceptingResponses()) form.setAcceptingResponses(true);
  }
  onSorulukKontrol();
}
function onSorulukOzet() {
  onSorulukModul_().refresh43();
}
function onSorulukKontrol() {
  const saha=onSorulukModul_(), cfg=saha.settings43();
  const book=SpreadsheetApp.openById(cfg.book);
  console.log('Tablo '+book.getUrl());
  for(const role of saha.ROLES43) {
    const form=FormApp.openById(cfg.forms[role].id);
    console.log(role+' '+[form.isPublished(),form.isAcceptingResponses(),form.getResponses().length,form.getDestinationId()===cfg.book].join(' ')+' '+cfg.forms[role].url);
  }
  SpreadsheetApp.flush();
  for(const group of ['TEST','PILOT','SAHA']){
    const sheet=book.getSheetByName('Özet '+group);
    console.log(group+' '+JSON.stringify(sheet.getRange('A2:F4').getDisplayValues())+' '+book.getUrl()+'#gid='+sheet.getSheetId());
  }
}
function onSorulukModul_() {
${source}
  return {setup43,refresh43,settings43,ROLES43};
}
`;
new Script(file);
const out=new URL('../outputs/',import.meta.url);
mkdirSync(out,{recursive:true});
writeFileSync(new URL('OnSoruluk.gs',out),file);
