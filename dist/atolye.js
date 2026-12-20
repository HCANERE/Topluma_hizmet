// Örnekler kurgu. Saha sorularından bağımsız ve puan dışı çalışmalar.
(() => {
'use strict';
const bank = {
'oltalama':[0,'Gelen kutusu','Üç yeni bildirim','Hangisi için ayrı bir kanaldan kontrol gerekir?',
 ['Kütüphane · Süre uzatımı için öğrenci kartınızın fotoğrafını bu mesaja ekleyin.',
 'Kütüphane · Kitabınız yarın iade edilecek. Tarihi kendi uygulamanızda görebilirsiniz.',
 'Kütüphane · Şubemiz bugün saat 17.00’de kapanıyor.'],
 'Kimlik belgesi isteyen mesajı bekletin. Kütüphaneye önceden bildiğiniz kanaldan ulaşın. Diğer mesajlar da tek başına doğrulanmış sayılmaz.','inbox'],
'baglanti-qr':[1,'QR denetimi','Otoparkın resmî adresi park.example.com. Etiketteki kod park.example.com.odeme.example.org/park adresine yönlendiriyor.','Hangi bölüm siteyi belirler?',
 ['example.org','park.example.com','/park'],
 'Alan adını ilk eğik çizgiden önce, sağdan sola okuyun. Bu örnekte asıl alan example.org. Ödemeyi kurumun kendi uygulamasından kontrol edin.','qr'],
'hesap-koruma':[2,'Güvenlik ayarları','Kurgusal hesap · giriş ayarlarını düzenleyin.','Hesabı koruyan iki ayarı seçin.',
 ['İkinci doğrulama adımını aç','Yeni cihaz uyarılarını aç','Ortak bilgisayarı güvenilir say'],
 'Yeni cihaz uyarıları tanımadığınız oturumları fark etmenizi sağlar. Ortak bilgisayarda kalıcı erişim bırakmayın.','multi'],
'burs-staj':[3,'Teklif karşılaştırması','A · Kayıt için kişisel hesaba depozito. B · Başvuru, okulun kendi sisteminde.','İlk kontrolünüz hangisi olur?',
 ['Okulun duyuru sayfasını kendim açarım.','Burs hesabının eski paylaşımlarına bakarım.','Aynı ücreti ödeyen birine sorarım.'],
 'Geçmiş paylaşımlar ve başka bir başvuru sahibinin deneyimi kurumun onayı yerine geçmez.'],
'oyun-hesabi':[2,'Hesap bağlantısı','Hediye için açılan ekranın istediği izinleri inceleyin.','Hediye ile ilgisi olmayan iki izni bulun.',
 ['Kurtarma e-postasını değiştir','Tüm arkadaşlara mesaj gönder','Oyundaki hediye tercihlerini göster'],
 'Kurtarma adresinin değiştirilmesi hesabınızı kaybetmenize yol açabilir. Oyun içindeki resmî hediye ekranını kontrol edin.','multi'],
'arkadas-kodu':[2,'Video görevi','Bir arkadaşınız yanlışlıkla size kod gönderdiğini söylüyor.','Bildirimdeki hangi bilgi en önemli?',
 ['Kodun hangi işlemi onayladığı','Arkadaşınızın çevrim içi olduğu saat','Mesajın daha önceki üsluba benzemesi'],
 'Kod bir girişe veya işlem onayına ait olabilir. Kodu kimseye iletmeyin. Arkadaşınızı bildiğiniz numaradan arayın.','video'],
'sahte-alisveris':[1,'İki mağazayı inceleyin','A · %60 indirim, kişisel hesaba havale. B · %20 indirim, satıcı bilgisi ve kartlı ödeme.','B seçeneği için de hangi kontrol gerekli?',
 ['Satıcının kimliğini bağımsız kayıtlardan kontrol etmek','Sitede kart logolarını aramak','Mağazanın yayınladığı müşteri yorumlarına bakmak'],
 'İndirim oranı veya ödeme logosu yeterli olmaz. İletişim ve satıcı bilgilerini site dışından da kontrol edin.','shop'],
'okul-kargo':[0,'Teslim bildirimi','Okul grubu · Çocuğunuzun paketi için sınıf listesi ve açık adres gerekiyor.','Bilgileri paylaşmadan önce ne yaparsınız?',
 ['Okulun kayıtlı numarasını ararım.','Grup yöneticisinden teslim görseli isterim.','Yalnızca kendi çocuğumun satırını yollarım.'],
 'Gruptaki bir kişi okul adına bilgi toplamaya yetkili olmayabilir. İstenen bilgilerin gerekliliğini de sorun.'],
'cocuk-gizliligi':[0,'Paylaşımı düzenleyin','Herkese açık bir paylaşım için iki ayrıntıyı kaldırın.','Hangi ikisi günlük rutini açığa çıkarır?',
 ['Okul arması ve sınıf numarası','Her sabah kullanılan durak ve saat','Okunan kitabın adı'],
 'Konum, zaman ve okul bilgisi bir araya gelince çocuk tanınabilir. Paylaşım kitlenizi de sınırlayın.','multi'],
'gorevli-taklidi':[4,'Telefon provası','Arayan kişi · İşlemi gizli tutun. Dosyanızı kapatmak için bir hesaba ödeme gerekiyor.','Görüşmeyi nasıl sürdürürsünüz?',
 ['Görüşmeyi bitirip kurumun resmî kanalına ulaşırım.','Dosya numarasını sorup hatta teyit alırım.','Arayanın aktardığı diğer görevliyle görüşürüm.'],
 'Aynı hattaki ikinci kişi bağımsız bir doğrulama sağlamaz. Para göndermeyin.','call'],
'aile-sesi':[4,'Sesli mesaj','Kayıt, aileden birinin yardım isteği olarak iletilmiş. Ardından yeni bir IBAN gönderiliyor.','Ödeme öncesi hangi yol daha güçlü?',
 ['Yakınıma rehberimdeki numaradan ben ulaşırım.','Aynı sohbette bir ses kaydı daha isterim.','Aynı konuşmada bir fotoğraf göndermesini isterim.'],
 'Aynı sohbeti başka biri yönetiyor olabilir. Sesin tanıdık gelmesi kimlik kanıtı sağlamaz.','audio'],
'banka-promosyon':[1,'Kampanya duyurusu','Emekli promosyonu için bugün içinde başvuru yapmanız istendi.','Koşulları nereden teyit edersiniz?',
 ['Kendi açtığım banka uygulamasından','İlandaki destek hattından','Duyurunun altındaki sabit yorumdan'],
 'İlan ile içindeki yardım hattı aynı kişilerin kontrolünde olabilir.'],
'iban-kiralama':[3,'Dallanan karar','Bir iş ilanında hesabınıza gelen ödemeyi başka hesaba aktarmanız isteniyor.','Ne yaparsınız?',
 ['Transferi durdurur, bankamı kendim ararım.','İşverenden yazılı talimat beklerim.','Sadece ilk ödemenin iadesini yaparım.'],
 'Bir talimatın yazılı olması para hareketinin kaynağını açıklamaz. Gelen tutarı kullanmadan bankanızla görüşün.','branch'],
'beklenmeyen-havale':[3,'Adımları sıralayın','Tanımadığınız gönderici, iade için farklı bir hesap verdi.','İlk üç adımı sırayla seçin.',
 ['Paraya dokunmadan işlemi durdur','Kendi banka uygulamandan hareketi kontrol et','Bankanın resmî kanalından iade sürecini sor'],
 'Mesaj veya dekont görüntüsü yanıltıcı olabilir. Karşı tarafın verdiği başka bir hesaba para göndermeyin.','order'],
'bagli-cihazlar':[2,'Oturum denetimi','Listede daha önce kullanmadığınız bir tarayıcı var.','Uygulayacağınız iki işlemi seçin.',
 ['Tanımadığım oturumu kapatırım.','Kurtarma bilgilerimi kontrol ederim.','Yalnızca görünen cihaz adını değiştiririm.'],
 'Cihazın adını değiştirmek erişimi sonlandırmaz. Hesabı güvenilir cihazınızdan korumaya alın.','multi'],
'teknik-destek':[2,'Destek araması','Ekrandaki uyarıdan hemen sonra arayan kişi uzaktan erişim istiyor.','Yardım almak için nereye gidersiniz?',
 ['Cihazın kendi destek menüsüne','Uyarı penceresindeki hatta','Arayanın gönderdiği destek ekranına'],
 'Yardım teklifini güvenilir bir kanaldan siz başlatın. Beklenmedik erişim isteğini reddedin.','audio'],
'yapay-ses':[4,'Görsel kanıt','Aynı yardım kampanyasında iki farklı kedi fotoğrafı kullanılıyor.','Bağış kararını hangi bilgiye dayandırırsınız?',
 ['Derneğin kendi kanalında doğrulanan kampanya bilgisine','Daha doğal görünen fotoğrafa','Paylaşım sahibinin gönderdiği ses kaydına'],
 'Görüntünün gerçekliği para toplayanın yetkisini göstermez. Kaynağa bağımsız ulaşın.','photo'],
'kanit-saklama':[0,'Kanıt dosyası','Bir mesajı ilgili kuruma bildireceksiniz.','Hangi iki kayıt olayın anlaşılmasını kolaylaştırır?',
 ['Tarih ve göndericiyi gösteren ekran görüntüsü','İşlem referansı ve saati','Kullandığınız parolanın tam metni'],
 'Kanıtları güvenli saklayın. Parolaları ve tek kullanımlık kodları paylaşmayın.','multi']
};
const escape=s=>String(s).replace(/[&<>"']/g,x=>'&#'+x.charCodeAt()+';');
const store='tod-workshop-v1';
const history=()=>window.TOD_DEVICE.read(store,{})||{};
function save(id,ok){
 const h=history(), streak=ok?Math.min(4,(Number(h[id]?.streak)||0)+1):0;
 h[id]={streak,ok,at:Date.now(),due:Date.now()+[1,3,7,14,30][streak]*86400000};
 try{localStorage.setItem(store,JSON.stringify(h))}catch{}
 window.TOD_DEVICE.record('workshop',id,0,+ok,1);
}
function media(type){
 if(type==='audio')return '<audio controls preload="none" src="media/duy-n2.mp3"></audio><p>Ses metni · Size yardım etmek istiyorum.</p>';
 if(type==='photo')return '<div class="gd-pair"><img src="media/bakis-03d.jpg" alt="Kiremit burunlu kedi"><img src="media/bakis-03b.jpg" alt="Koyu burunlu kedi"></div>';
 if(type==='video')return '<video controls playsinline preload="none" src="media/dogrulama-kodu.mp4"><track default kind="captions" srclang="tr" label="Türkçe" src="media/dogrulama-kodu.vtt"></video><details><summary>Klibin özeti</summary>Beklenmeyen bir giriş kodunu paylaşmayın. Tanımadığınız giriş talebini reddedin.</details>';
 return '';
}
const related={photo:['#hangisi-yapay-zeka','Fotoğraf atölyesi'],audio:['#ses-atolyesi','Ses atölyesi'],qr:['#baglanti-incele','QR görseli incele'],video:['#egitim-videolari','Eğitim videoları'],call:['#medya-laboratuvari','Medya doğrulama']};
function open(id){
 if(!Object.hasOwn(bank,id))return;
 const [skill,title,story,ask,options,why,type]=bank[id];
 window.TOD_ACTIVITY?.start('workshop',id);
 const dialog=document.createElement('dialog');
 dialog.className='gd-box';dialog.setAttribute('aria-labelledby','gd-title');document.body.append(dialog);
 dialog.onclose=()=>{window.TOD_ACTIVITY?.stop('workshop');dialog.remove();document.dispatchEvent(new Event('tod:practice-end'))};
 const multi=type==='multi',order=type==='order',chosen=[];
 const layout=[0,1,2];for(let j=2;j;j--){const k=Math.floor(Math.random()*(j+1));[layout[k],layout[j]]=[layout[j],layout[k]]}
 if(order&&layout.join()==='0,1,2')layout.reverse();
 const intro=type==='shop'?'<div class="gd-pair">'+story.split('. B · ').map((x,i)=>'<div>'+(i?'B · ':'')+escape(x)+'</div>').join('')+'</div>':'<p class="gd-story">'+escape(story)+'</p>';
 dialog.innerHTML='<button class="gd-close" aria-label="Alıştırmayı kapat">Kapat ×</button><small>Kurgu · Puan dışı</small><h2 id="gd-title">'+title+'</h2>'+intro+media(type)+'<form><fieldset><legend>'+ask+'</legend>'+layout.map(i=>'<label><input type="'+(multi||order?'checkbox':'radio')+'" name="pick" value="'+i+'"><b></b>'+escape(options[i])+'</label>').join('')+'</fieldset><button type="submit" disabled>Kararımı kontrol et</button></form><div role="status" tabindex="-1"></div>';
 const form=dialog.querySelector('form'),submit=form.querySelector('button'),out=dialog.querySelector('[role=status]');
 dialog.querySelector('.gd-close').onclick=()=>dialog.close();
 form.onchange=e=>{
  if(order){
   const n=+e.target.value;
   if(e.target.checked)chosen.push(n);else chosen.splice(chosen.indexOf(n),1);
   form.querySelectorAll('input').forEach(el=>el.nextElementSibling.textContent=el.checked?(chosen.indexOf(+el.value)+1)+'. ':'');
  }
  submit.disabled=form.querySelectorAll('input:checked').length!==(order?3:multi?2:1);
 };
 form.onsubmit=e=>{
  e.preventDefault();if(submit.disabled)return;
  const answers=[...new FormData(form).values()].map(Number);
  const ok=order?chosen.join()==='0,1,2':multi?!answers.includes(2):answers[0]===0;
  form.querySelector('fieldset').disabled=true;submit.disabled=true;submit.hidden=true;
  const link=related[type];
  out.innerHTML='<h3>'+(ok?'✓ Güvenli karar':'↻ Birlikte inceleyelim')+'</h3><p>'+options.slice(0,order?3:multi?2:1).map(escape).join(' → ')+'</p><p>'+why+'</p>'+(link?'<a href="'+link[0]+'">'+link[1]+' →</a> ':'');
  const finish=(secondary=true)=>{save(id,ok&&secondary);out.insertAdjacentHTML('beforeend','<p>Sonraki tekrar · '+new Date(history()[id]?.due||Date.now()).toLocaleDateString('tr-TR')+'</p><button type="button">Çalışmaya dön</button>');out.querySelector('button:last-child').onclick=()=>dialog.close();out.focus()};
  if(type==='branch'){
   out.insertAdjacentHTML('beforeend','<p>'+(ok?'İşveren bu kez imzalı bir belge gönderdi.':'Yeni bir hesap numarası gönderildi.')+' Kararınız?</p><div><button>Bankaya kendim ulaşırım</button> <button>Yeni talimatı uygularım</button></div>');
   const box=out.querySelector('div');box.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{box.textContent=i?'Alıcıyı değiştirmek kaynağı doğrulamaz. İşlemi durdurun.':'Doğru. Bankanın kendi kanalında doğrulayın.';finish(i===0)});
  }else finish();
  out.querySelector('a')?.addEventListener('click',()=>dialog.close());out.focus();
 };
 dialog.showModal();
}
function launch(id){return '<button type="button" class="gd-pill" data-gd-practice="'+id+'">'+bank[id][1]+' →</button>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-gd-practice]');if(b)open(b.dataset.gdPractice)});
window.TOD_WORKSHOP={bank,history,launch,open};
})();
