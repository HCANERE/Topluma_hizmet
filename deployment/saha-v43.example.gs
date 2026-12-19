// Yerel prova için örnek betik. Sorular dist/data.js içindeki açık oyunlardan alındı.
// Bu dosyayı mevcut saha formlarına bağlamayın. Ölçüm için ayrı bir soru bankası kullanın.
// v43 • Yeni, ayrı bir Apps Script projesinde çalışır. Web köküne kopyalamayın.
const SCALE = ['Mesaj ve belge talepleri','Bağımsız doğrulama','Hesap erişimi','Para hareketleri','Sesli ve görüntülü aramalar'];
const AGREEMENT = 'Bu çalışmaya kendi isteğimle katılmayı kabul ediyorum.';
const UNSURE = 'Emin değilim';
const SOURCE = [
  'https://consumer.ftc.gov/consumer-alerts/2025/04/protect-yourself-phishing-scams',
  'https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information',
  'https://support.google.com/accounts/answer/7305876?hl=tr',
  'https://www.ticaret.gov.tr/haberler/banka-hesaplarinizi-kullandirmayin-guvende-kalin',
  'https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes'
];
// Satır sırası sabittir. A ve B'deki aynı satır aynı beceriyi yoklar.
const ITEMS = {
  A: [
    ["[Prova] Menüyü görmek için masadaki QR kodu okuttunuz. Açılan menu.example.com sayfası kart numaranızı ve güvenlik kodunu istiyor. Karekod başka bir etiketin üzerine yapıştırılmış. Ne yaparsınız?","Kilit işaretini arayıp devam ederim","Menüyü doğrudan görevliye sorarım","Etiket masadaysa kartımı girerim",1,"QR kodun masada olması veya sayfanın kilit işareti göstermesi güvenilirliği kanıtlamaz. Menü için kart bilgisi istenmesi ve üst üste yapıştırılan etiket, durup işletmeden doğrulamak için nedenlerdir."],
    ["[Prova] Canım kızım Ece, Işık Okulu 4-A sınıfında! Okul çıkışı her gün 15.30’da alıyorum. Kimlik kartı fotoğrafını da anı olsun diye ekledim. Ne yaparsınız?","Sadece çocuğumun yüzünü örterim","Konum etiketini kapatıp yayımlarım","Kimlik ve okul bilgilerini çıkarırım",2,"Okul, düzenli saat ve kimlik görseli birlikte çocuğun mahremiyetini zedeler. Paylaşımın kimler tarafından görüleceğini ve içeriğini azaltın."],
    ["[Prova] Paketiniz dağıtıma çıkamadı. Teslim için 24 TL fark ödeyin ve kart bilgilerinizi paket.example.com sayfasına girin. Ne yaparsınız?","Kargo uygulamasından kontrol ederim","Küçük tutarı kartımla öderim","Paket simgesine göre karar veririm",0,"Küçük tutarlı ödeme ve kart bilgisi isteği de risklidir. Kargo durumunu mesajdaki bağlantıdan bağımsız kontrol edin."],
    ["[Prova] Videodaki kişi yeğeninize hem görüntü hem ses olarak çok benziyor. “Telefonum bozuldu, 20 dakika içinde bu yeni hesaba para göndermen gerekiyor; kimseyi arama” diyor. Ne yaparsınız?","Yeğenimi kayıtlı hattan ararım","Yeni numaraya görüntülü dönerim","Sesi tanırsam havaleyi yaparım",0,"Yapay zekâ ile üretilen görüntü ve sesler tanıdığınız birini taklit edebilir. Video tek başına kanıt değildir; para isteğini önceden bildiğiniz, bağımsız bir yoldan doğrulayın."],
    ["[Prova] Hesabında sorun tespit ettik. Telefonuna gelen altı haneli doğrulama kodunu hemen yanıt olarak gönderirsen hesabını koruyabiliriz. Ne yaparsınız?","Gönderene destek kaydını sorarım","Süresi dolmadan kodu bildiririm","Uygulamadan girişleri incelerim",2,"Tek kullanımlık kod hesabınıza giriş sağlayabilir. Yardım teklifiyle gelen kod isteklerini yanıtlamayın."],
    ["[Prova] Hesabınızda sorun var. İşlemi durdurmak için internet şifrenizi ve telefonunuza gelen doğrulama kodunu şimdi söyleyin. Ne yaparsınız?","Bankamı karttaki hattan ararım","Yalnızca geçici kodu söylerim","Aramanın aktarılmasını isterim",0,"Şifre ve tek kullanımlık kodu isteyen aramaya güvenmeyin. Arayan kişi bazı bilgilerinizi bilse bile bankaya kart üzerindeki numaradan kendiniz ulaşın."],
    ["[Prova] Haftada birkaç saat çalışarak yüksek gelir elde edebilirsiniz. Başvurunuzu açmak için 450 TL kayıt bedelini bugün yatırın. Ne yaparsınız?","Ücreti makbuz karşılığı öderim","Başvuruyu şirketten kendim doğrularım","Önce yarısını yatırmayı öneririm",1,"İş başvurusu için ön ödeme istenmesi ve hızlı karar baskısı önemli uyarılardır. Şirketin kendi sitesindeki ilanla karşılaştırın. Başvuru koşullarını insan kaynaklarına sorun."],
    ["[Prova] Evi henüz gösteremiyoruz. Çok talep var. İlanı sizin için tutmak üzere bugün kapora gönderirseniz randevu ayarlarız. Ne yaparsınız?","Yetkiyi ve evi kontrol ederim","Önce küçük kapora teklif ederim","Kimlik fotoğrafı gelince öderim",0,"Fotoğraf ve acele talebi, ilana kimin yetkili olduğunu göstermez. Kapora öncesinde tarafları ve koşulları bağımsız olarak kontrol edin."],
    ["[Prova] Bir tanıdığınız ses kaydı gönderdi. Yardım istediğini nasıl kontrol edersiniz?","Başka bir kayıt isterim","Kayıtlı numarasını ararım","Ses tonunu karşılaştırırım",1,"Tanıdık bir ses tek başına kimliği kanıtlamaz."],
    ["[Prova] Bir akrabanızın yeni hesabından para istendi. Telefonuna ulaşamıyorsunuz. Ne yaparsınız?","Aileden teyit alırım","Bir fotoğraf isterim","Yeni hesabı incelerim",0,"Bağımsız bir yoldan doğrulayın."]
  ],
  B: [
    ["[Prova] Siparişiniz bugün dağıtıma çıkmıştır. Teslimat durumunu alışveriş uygulamanızdan takip edebilirsiniz. Mesajda bağlantı, ödeme veya bilgi talebi yok. Uygulamayı kendiniz açtığınızda sipariş numarası ve dağıtım durumu da eşleşiyor. Ne yaparsınız?","Bu mesajı kesin sahte diye bildiririm","Uygulamadan teslimatı izlerim","Gönderene adresimi tekrar yollarım",1,"Bu örnekte bildirimi bağımsız açtığınız uygulamadaki gerçek siparişinizle doğruladınız. Teslimatı takip edebilirsiniz. Bu mesajın doğrulanmış olması, aynı adla gelen sonraki istekleri otomatik olarak güvenilir yapmaz."],
    ["[Prova] Hesabına ücretsiz 5.000 oyun parası yükleyebiliriz. Kullanıcı adını ve parolanı bize özel mesajla gönder; ödül hemen tanımlansın. Ne yaparsınız?","Şifremi verip sonra yenilerim","Önce ödülün fotoğrafını isterim","Ödülü oyun içinden araştırırım",2,"Ücretsiz ödül vaadi, hesap bilgilerini almak için kullanılabilir. Parola hiçbir özel mesajda paylaşılmamalıdır."],
    ["[Prova] Anne, numaram değişti. Telefonum da bozuldu. Şimdi ödeme yapmam gerek; bu hesaba para gönderir misin? Sonra anlatırım. Ne yaparsınız?","Yeni numaradan resim isterim","Çocuğumu eski numaradan ararım","Aile lakabımızı doğru yazarsa öderim",1,"Yeni numara ve acil para talebi, aile bireyi taklidinde kullanılabilir. Mesajın içinden gelen kanıt yerine önceden bildiğiniz kanalı kullanın."],
    ["[Prova] Deprem bölgesi için bu akşam malzeme alıyoruz. Kurum hesabı yoğun, bağışı mesajla vereceğimiz kişisel hesaba gönderin. Ne yaparsınız?","Grup yöneticisinin sözünü yeterli bulurum","Hesapta vakıf adı geçerse yollarım","Yardım kuruluşunun kendi ilanına bakarım",2,"Zaman baskısı veya tanıdık birinin paylaşması hesabın yetkili olduğunu göstermez. Bağış kanalını kuruluşun açıklamasından doğrulayın."],
    ["[Prova] Yeni telefonuma geçiyorum. Yanlışlıkla senin numaranı yazmışım. Birazdan gelen doğrulama kodunu iletebilir misin? Ne yaparsınız?","Kodu aynı sohbet içinde paylaşırım","Arkadaşıma kayıtlı hattan ulaşırım","Numaramı silme sözüyle iletirim",1,"Tek kullanımlık kod hesabınıza giriş için kullanılabilir. Arkadaş hesabı ele geçirilmiş olabilir."],
    ["[Prova] Yeni emekli promosyonunuz hazır. Hakkınızı kaybetmemek için bugün promosyon.example.com adresinden hesabınıza giriş yapın. Ne yaparsınız?","Mesajdaki sayfadan giriş yaparım","Tanıdık banka logosuna bakarım","Bankamın uygulamasını açarım",2,"Promosyon hakkını kaybetme baskısıyla giriş bağlantısına yönlendirmek şüphelidir. Bankanın kendi uygulaması veya şubesi üzerinden kontrol edin."],
    ["[Prova] Hesabınız bir soruşturmada geçiyor. Paranızı korumak için hemen vereceğim güvenli hesaba aktarın. Bu görüşmeyi kimseye söylemeyin. Ne yaparsınız?","Arayandan dosya numarası isterim","Kapatıp kuruma kendim ulaşırım","Parayı parça parça gönderirim",1,"Resmî görevli olduğunu söylemek ve gizli para transferi istemek ciddi bir dolandırıcılık işaretidir. Görüşmeyi sonlandırıp kuruma bağımsız ulaşın."],
    ["[Prova] Size yanlışlıkla para yolladım. Banka kapanmadan başka bir hesabıma aynısını gönderebilir misiniz? Hesap numarasını mesajla atacağım. Ne yaparsınız?","Dekont gelince parayı yollarım","Bakiye arttıysa yeni hesaba öderim","Bankama iade yolunu sorarım",2,"Gerçek bir havale olsa bile, bilinmeyen bir hesaba ayrı bir transfer yapmadan bankanızla konuşun."],
    ["[Prova] Bir arkadaşınızın sesine benzer bir kayıt aldınız. Talebi nasıl doğrularsınız?","Sese yeniden bakarım","Bir video isterim","Bildiğim hattını ararım",2,"Sesi tanımak yeterli olmaz."],
    ["[Prova] Kardeşinizin yeni hesabından ödeme istendi. Kardeşinize ulaşamadınız. Ne yaparsınız?","Videoya bakarım","Bir yakınıma sorarım","İkinci mesajı beklerim",1,"Ailenize ayrı bir kanaldan ulaşın."]
  ]
};
const FEEDBACK = [
  ['Bu eğitim ne kadar açıklayıcıydı?', ['Çok açıklayıcı','Açıklayıcı','Kısmen açıklayıcı','Açıklayıcı değildi']],
  ['En çok hangi adımda zorlandınız?', ['Testi açma','İlk kararı verme','Gerekçe seçme','Formu gönderme','Zorlanmadım']],
  ['Hangi konuyu tekrar etmek istersiniz?', SCALE.concat(['Şu an gerek yok'])],
  ['Öğrendiklerinizi günlük hayatta uygulayabilir misiniz?', ['Evet','Kısmen','Hayır','Emin değilim']]
];
// Display order differs between forms. The sheet still matches questions by ID.
function display43(letter) {
  const bank=bank43(letter);
  const order=letter==='A' ? [0,6,3,8,5,1,9,2,7,4] : [2,5,8,0,7,9,4,3,6,1];
  return order.map(index=>bank[index]);
}
function bank43(letter) {
  return ITEMS[letter].map(([title,a,b,c,index,reason],i) => ({
    id:letter+(i+1),pair:'P'+(i+1),skill:SCALE[Math.floor(i/2)],level:i%2?'uygulama':'işaret',
    title,choices:[a,b,c,UNSURE],answerId:'abc'[index],reason,source:i===3 || i===7 ? 'https://www.ic3.gov/CrimeInfo/BEC' : SOURCE[Math.floor(i/2)],review:'2026-12-19'
  }));
}
function group43(code) {
  const parts = /^(?:(TEST|PILOT)-)?[A-Z2-7]{12}$/.exec(code);
  return parts ? parts[1] || 'SAHA' : null;
}
function order43(code) {
  return 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'.indexOf(code.slice(-12)[0])%2 === 0 ? 'AB' : 'BA';
}
const ROLES43 = ['preA','preB','postA','postB','feedback'];
function analyze43(rows) {
  const result = {invalidCode:0};
  for (const group of ['TEST','PILOT','SAHA']) {
    result[group] = {sessions:new Map(),reject:{version:0,route:0,early:0,duplicate:0,incomplete:0}};
  }
  for (const row of rows.slice().sort((a,b)=>a.time-b.time)) {
    const {code,time,role,version,values,consent} = row;
    const group = group43(code);
    if (!group) {result.invalidCode++;continue;}
    const {sessions,reject} = result[group];
    if (version !== 'v43') {reject.version++;continue;}
    const order = order43(code);
    const phase = role==='pre'+order[0]?'pre':role==='post'+order[1]?'post':role==='feedback'?'feedback':null;
    if (!phase) {reject.route++;continue;}
    const isTest = phase !== 'feedback';
    const questions = isTest ? bank43(role.slice(-1)) : FEEDBACK.map(([title,choices])=>({title,choices}));
    if (!Number.isFinite(time) || consent!==AGREEMENT || !Array.isArray(values) || values.length!==questions.length ||
        questions.some((q,i)=>!q.choices.includes(values[i]))) {reject.incomplete++;continue;}
    const session = sessions.get(code) || {order};
    if (session[phase]) {reject.duplicate++;continue;}
    if ((phase==='post' && !(session.pre?.time < time)) || (phase==='feedback' && !(session.post?.time < time))) {reject.early++;continue;}
    const answers = questions.map((q,i)=>q.choices.indexOf(values[i]));
    const points = isTest ? answers.map((x,i)=>Number('abc?'[x]===questions[i].answerId)) : [];
    session[phase] = {time,answers,points,score:isTest ? 100*points.reduce((sum,x)=>sum+x,0)/questions.length : 0};
    sessions.set(code,session);
  }
  return result;
}
function summarize43(set) {
  const all = [...set.sessions.values()];
  const pairs = all.filter(row=>row.post);
  const feedback = pairs.filter(row=>row.feedback);
  const count = feedback.filter(row=>row.feedback.answers[0]<2).length;
  const ratio = (n,d) => d ? n+'/'+d+' (%'+(100*n/d).toFixed(1).replace('.',',')+')' : '0/0 · veri yok';
  function stats(entries) {
    if (!entries.length) return [0,'—','—','—'];
    const mean = phase=>entries.reduce((sum,r)=>sum+r[phase].score,0)/entries.length;
    const pre = mean('pre'), post = mean('post');
    return [entries.length,...[pre,post,post-pre].map(v=>Number(v.toFixed(2)))];
  }
  const [matched,pre,post,change] = stats(pairs);
  const output = [
    ['v43 · Eşleşme','Geçerli ön','Çift','Oran','Geri bildirim','Olumlu açıklık'],
    ['Oturumlar',all.length,matched,ratio(matched,all.length),feedback.length,ratio(count,feedback.length)],
    ['Test sırası','Çift','Ön / 100','Son / 100','Fark (yüzde puan)'],
    ['Tümü',matched,pre,post,change],
    ...['AB','BA'].map(order=>[order,...stats(pairs.filter(p=>p.order===order))]),
    ['Beceri','Ön doğru','Son doğru','Ön emin değil','Son emin değil','Fark (yüzde puan)']
  ];
  SCALE.forEach((skill,k)=>{
    const sum=(phase,unsure)=>pairs.reduce((n,r)=>n+[2*k,2*k+1].reduce((a,i)=>a+(unsure?Number(r[phase].answers[i]===3):r[phase].points[i]),0),0);
    const n=pairs.length*2;
    output.push([skill,...[false,true].flatMap(flag=>['pre','post'].map(p=>ratio(sum(p,flag),n))),n?Number((100*(sum('post')-sum('pre'))/n).toFixed(2)):'—']);
  });
  output.push(['Madde','Aşama','Doğru','Yanlış','Emin değil','En sık yanlış seçenek']);
  for(const letter of ['A','B']) bank43(letter).forEach((q,i)=>{
    for(const phase of ['pre','post']){
      const pool=pairs.filter(r=>r.order[phase==='pre'?0:1]===letter);
      const ns=q.choices.map((x,j)=>pool.filter(r=>r[phase].answers[i]===j).length);
      const correct='abc'.indexOf(q.answerId),wrong=ns.slice(0,3).map((x,j)=>j===correct?0:x);
      const high=Math.max(...wrong),n=pool.length;
      output.push([q.id,phase==='pre'?'Ön':'Son',ratio(ns[correct],n),ratio(n-ns[correct]-ns[3],n),ratio(ns[3],n),high ? wrong.flatMap((v,j)=>v===high?[q.choices[j]+' ('+high+'/'+n+')']:[]).join(' / ') : '—']);
    }
  });
  FEEDBACK.forEach(([title,choices],i)=>choices.forEach((choice,j)=>output.push([title,choice,ratio(feedback.filter(r=>r.feedback.answers[i]===j).length,feedback.length)])));
  output.push(['Dışlanan','Sürüm','Yanlış form','Erken','Tekrar','Eksik/geçersiz'],['Adet',...Object.values(set.reject)]);
  return {preCount:all.length,matched,pre,post,change,feedback:feedback.length,positive:count,output};
}

// Google katmanı. Yalnız yeni form ve çalışma kitabı oluşturur. v42'ye erişmez.
const INFO43 = 'Katılım gönüllüdür. Formu açtığınızda oturum kodu ve ölçüm sürümü Google Forms’a iletilir. Gönderdiğiniz yanıtlar, oturum kodu ve gönderim zamanı sınırlı erişimli proje tablosuna kaydedilir. Ad, telefon veya e-posta yazmayın. Katılmak istemiyorsanız formu göndermeden kapatabilirsiniz. Veri kullanımı ve çekilme hakkında bilgi https://sibertoplum.omeratici.com/gizlilik.html#olcum';
const NAMES43 = {preA:'1/4 · Ön test A',preB:'1/4 · Ön test B',postA:'3/4 · Son test A',postB:'3/4 · Son test B',feedback:'4/4 · Geri bildirim'};
function settings43() {
  const data=PropertiesService.getScriptProperties().getProperty('config43');
  const config=data ? JSON.parse(data) : {forms:{},itemsPerTest:ITEMS.A.length};
  if (config.itemsPerTest!==ITEMS.A.length) throw Error('Önceki form yapısı farklı. Yeni bir Apps Script projesi kullanın.');
  return config;
}
function save43(config) {
  PropertiesService.getScriptProperties().setProperty('config43',JSON.stringify(config));
}
function setup43() {
  const lock=LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const config=settings43();
    if (!config.book) {
      const sheet=SpreadsheetApp.create('Tıklamadan Önce Düşün · v43');
      config.book=sheet.getId();
      sheet.getSheets()[0].setName('Kontrol');
      save43(config);
    }
    const book=SpreadsheetApp.openById(config.book);
    for (const role of ROLES43) {
      let spec=config.forms[role];
      if (!spec) {
        const draft=FormApp.create('Tıklamadan Önce Düşün · '+NAMES43[role]+' · v43',false);
        spec=config.forms[role]={id:draft.getId(),fields:{}};
        save43(config);
      }
      const form=FormApp.openById(spec.id);
      if (!spec.ready) {
        // Sadece yarım kalan, yayımlanmamış ve yanıtsız yeni taslağı tamamla.
        if (form.isPublished() || form.getResponses().length) throw Error('Dolu form değiştirilemez: '+role);
        const existing=form.getItems();
        if(existing.length) throw Error('Eksik taslak bulundu. Formu ve kayıtlı kimliğini inceleyin: '+role);
        form.setCollectEmail(false).setLimitOneResponsePerUser(false).setPublishingSummary(false)
          .setAllowResponseEdits(false).setShowLinkToRespondAgain(false).setShuffleQuestions(false)
          .setProgressBar(role!=='feedback')
          .setDescription((role==='feedback'?'':('İki bölümde '+ITEMS.A.length+' soru var. En uygun seçeneği işaretleyin. Kararsızsanız “Emin değilim”i seçebilirsiniz. '))+INFO43+(role.startsWith('pre')?' Yaş grubu ve cihaz türü isteğe bağlıdır.':''))
          .setConfirmationMessage('Yanıtınız gönderildi. '+(role==='feedback'?'Katılımınız için teşekkür ederiz.':'Eğitim sayfasına dönüp '+(role.startsWith('pre')?'ortak eğitime':'geri bildirime')+' geçin.'));
        function choice(key,title,choices,required=true) {
          const item=form.addMultipleChoiceItem().setTitle(title).setChoiceValues(choices).setRequired(required);
          spec.fields[item.getId()]=key;
        }
        choice('consent','Gönüllü katılım',[AGREEMENT]);
        const code=form.addTextItem().setTitle('Oturum kodu').setRequired(true)
          .setValidation(FormApp.createTextValidation().requireTextMatchesPattern('^((TEST|PILOT)-)?[A-Z2-7]{12}$').setHelpText('Sitedeki kodu değiştirmeden kullanın.').build());
        const version=form.addTextItem().setTitle('Ölçüm sürümü').setRequired(true)
          .setValidation(FormApp.createTextValidation().requireTextMatchesPattern('^v43$').build());
        spec.fields[code.getId()]='code';
        spec.fields[version.getId()]='version';
        if (role.startsWith('pre')) {
          choice('age','Yaş grubu',['15–25','26–59','60 ve üzeri','Paylaşmak istemiyorum'],false);
          choice('device','Cihaz türü',['Telefon','Tablet','Bilgisayar','Paylaşmak istemiyorum'],false);
        }
        if (role==='feedback') FEEDBACK.forEach(([title,options],i)=>choice('F'+(i+1),title,options));
        else display43(role.slice(-1)).forEach((q,i,questions)=>{
          const count=questions.length;
          if(i===count/2) form.addPageBreakItem().setTitle(NAMES43[role]+' · Sorular '+(i+1)+'–'+count);
          choice(q.id,(i+1)+' / '+count+' · '+q.title,q.choices);
        });
        spec.url=form.createResponse().withItemResponse(code.createResponse('TODCODEPLACE'))
          .withItemResponse(version.createResponse('v43')).toPrefilledUrl().replace(/=v43(?=&|$)/,'=TODVERSIONPLACE');
        if(!spec.url.includes('TODVERSIONPLACE') || !spec.url.includes('TODCODEPLACE')) throw Error('Ön dolum denetimi başarısız');
        form.setDestination(FormApp.DestinationType.SPREADSHEET,config.book);
        spec.ready=true;
        save43(config);
      }
      if(!ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()==='refresh43' && t.getTriggerSourceId()===form.getId())) {
        ScriptApp.newTrigger('refresh43').forForm(form).onFormSubmit().create();
      }
    }
    console.log(book.getUrl());
    console.log(JSON.stringify(Object.fromEntries([['version','v43'],['itemsPerTest',ITEMS.A.length],...ROLES43.map(role=>[role,config.forms[role].url])])));
  } finally {lock.releaseLock();}
  refresh43();
}
function read43(form,config) {
  const role=ROLES43.find(role=>config.forms[role]?.id===form.getId());
  if(!role || !config.forms[role].ready) throw Error('Bilinmeyen veya tamamlanmamış form');
  const spec=config.forms[role];
  const ids=role==='feedback'?FEEDBACK.map((_,i)=>'F'+(i+1)):bank43(role.slice(-1)).map(q=>q.id);
  return form.getResponses().map(response=>{
    const fields={};
    for(const item of response.getItemResponses()){
      const key=spec.fields[item.getItem().getId()];
      if(key) fields[key]=item.getResponse();
    }
    return {role,time:response.getTimestamp().getTime(),code:fields.code,version:fields.version,
      consent:fields.consent,values:ids.map(key=>fields[key])};
  });
}
function refresh43() {
  const lock=LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const config=settings43();
    if(!ROLES43.every(role=>config.forms[role]?.ready) || new Set(ROLES43.map(role=>config.forms[role].id)).size!==5) throw Error('Beş ayrı form bekleniyor');
    const book=SpreadsheetApp.openById(config.book);
    const all=ROLES43.flatMap(role=>read43(FormApp.openById(config.forms[role].id),config));
    const result=analyze43(all);
    for(const group of ['TEST','PILOT','SAHA']){
      const name='Özet '+group;
      const sheet=book.getSheetByName(name)||book.insertSheet(name);
      const {output}=summarize43(result[group]);
      const values=output.map(row=>row.concat(Array(6-row.length).fill('')));
      sheet.getRange(1,1,values.length,6).setValues(values).setWrap(true).setVerticalAlignment('middle');
      sheet.setFrozenRows(2);
      sheet.setColumnWidths(1,6,155);
      sheet.setColumnWidth(1,225);
      sheet.setColumnWidth(6,270);
      for(const row of [1,3,7,8+SCALE.length,values.length-1]) sheet.getRange(row,1,1,6).setBackground('#113344').setFontColor('#ffffff').setFontWeight('bold');
      if(!sheet.getCharts().length) {
        const chart=sheet.newChart().setChartType(Charts.ChartType.COLUMN)
          .addRange(sheet.getRange('A3:A6')).addRange(sheet.getRange('C3:D6')).setNumHeaders(1)
          .setPosition(2,8,0,0).setOption('title','Eşleşen testlerin ortalaması').setOption('vAxis',{viewWindow:{min:0,max:100}}).build();
        sheet.insertChart(chart);
      }
    }
    const control=book.getSheetByName('Kontrol');
    control.getRange(1,1,8,2).setValues([['v43 · Son kontrol',new Date()],['Ham yanıt sayısı',all.length],['Geçersiz kod',result.invalidCode],
      ...ROLES43.map(role=>[NAMES43[role],all.filter(r=>r.role===role).length])]);
    control.autoResizeColumns(1,2);
  } finally {lock.releaseLock();}
}
