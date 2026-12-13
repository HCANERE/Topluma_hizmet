export const supportLinks = {
  report: 'https://www.turkiye.gov.tr/siberguvenlik-internet-ihbar-basvurusu',
  police: 'https://www.turkiye.gov.tr/emniyet-genel-mudurlugu',
  emergency: 'https://www.112.gov.tr/afyonkarahisar/ogrencilere-112-acil-cagri-merkezi-anlatilacak',
  bank: 'https://www.mastercard.com/tr/tr/personal/protection-and-security.html'
};

export const lessonPages = [
  {
    name: 'ogrenme/sahte-mesaj',
    workshop: { id: 'oltalama', prompt: 'Depolama uyarısındaki üç ipucunu bulun' },
    title: 'Sahte mesaj nasıl çalışır?',
    description: 'Tanıdık bir hesaptan gelen kod, ödeme ve oy verme isteklerini değerlendirin.',
    featured: true,
    practice: 'Gelen Kutusu Simülatörü',
    games: ['inbox'],
    content: `
      <p class="lesson-lead">Bir mesaj tanıdığınız birinden gelmiş gibi görünebilir ve sizden beklenmedik bir şey isteyebilir. Yanıt vermeden önce mesajın kimden geldiğini ve sizden hangi işlemi istediğini ayrı ayrı düşünün.</p>
      <h2>Mesaj sizden ne istiyor?</h2>
      <p>Oltalama, tanıdık bir kişi veya kurum gibi görünerek sizi bilgi paylaşmaya ya da tehlikeli bir işlem yapmaya ikna etmeye çalışmaktır. Örneğin bir mesaj şifre isteyebilir, ödeme yapmanızı söyleyebilir ya da bir duyuruyu görmek için bağlantı açmanızı isteyebilir.</p>
      <p>Düzgün Türkçe, bir kurumun logosu veya tanıdık bir profil fotoğrafı mesajı inandırıcı gösterebilir. Beklemediğiniz bir istek geldiğinde mesajı durdurmak ve bağımsız bir kanaldan kontrol etmek için zaman ayırın.</p>
      <section class="lesson-example" aria-labelledby="whatsapp-ornekleri">
        <h2 id="whatsapp-ornekleri">WhatsApp’ta iki kurgusal örnek</h2>
        <ul class="lesson-steps">
          <li><strong>Arkadaş hesabından kod isteği.</strong> Arkadaşınızın hesabı, telefonunuza gelen bir kayıt kodunu iletmenizi istiyor. Bu kod sizin numaranızla işlem yapılmasına izin verebilir. Kodu paylaşmayın ve arkadaşınızı kayıtlı numarasından kendiniz arayın.</li>
          <li><strong>Grup sohbetinde oylama isteği.</strong> Tanıdık bir hesap, bir yarışmada oy vermeniz için bağlantı gönderiyor. Bağlantıyı açmadan önce etkinliği düzenleyen kişinin duyurusunu kendi bulduğunuz kanaldan kontrol edin. Göndereni ayrı kanaldan aramak da isteğin gerçekten ondan geldiğini anlamanıza yardım eder.</li>
        </ul>
      </section>
      <p>Bir kargo bildirimi geldiğinde siparişinizi kendi alışveriş hesabınızdan açın. Bir okul ödemesi isteniyorsa okulun daha önce kullandığınız numarasına ulaşın. Arkadaşınıza ulaşamıyorsanız işlem yapmadan bekleyin.</p>
      <p>Kodu zaten paylaştıysanız <a href="hata-sonrasi.html#whatsapp">WhatsApp kurtarma adımlarını açın</a>.</p>
      <p class="lesson-takeaway"><strong>Tanıdık görünen bir hesap kod ya da ödeme isterse işlemi durdurun ve kişiye başka bir kanaldan ulaşın.</strong></p>
      <div class="public-actions"><a class="start-button" href="../egitim-oyunlari.html#inbox">Gelen Kutusu Simülatörü’nü aç</a></div>
      <h2>Videolarla pekiştirin</h2>
      <ul>
        <li><a href="https://www.youtube.com/shorts/IQLLkXuFb3c">Arkadaşın kod isterse ne yapmalısın? (YouTube)</a></li>
        <li><a href="https://www.youtube.com/shorts/_8SJLURv9VA">Arkadaşınız mı gönderdi? Oyun ödülü bağlantısı (YouTube)</a></li>
      </ul>
    `
  },
  {
    name: 'ogrenme/baglanti-kontrolu',
    workshop: { id: 'baglanti-qr', prompt: 'Otoparktaki QR kodu inceleyin' },
    title: 'Bir bağlantıyı nasıl kontrol edersiniz?',
    description: 'Web adresinin parçalarını altı adımda okuyun ve bir isteği doğru kanaldan doğrulayın.',
    featured: true,
    practice: 'Bağlantı Dedektifi',
    games: ['link'],
    content: `
      <p class="lesson-lead">Bir bağlantının görünen metni ile açacağı adres farklı olabilir. Adresi açmadan okumak, doğru yere gidip gitmediğinizi anlamanıza yardım eder.</p>
      <section class="lesson-example" aria-labelledby="example-title">
        <h2 id="example-title">Kurgusal bir kargo mesajı</h2>
        <p>Bir SMS, teslimatı tamamlamak için adresinizi doğrulamanızı istiyor. Mesajda bu örnek adres görünüyor.</p>
        <code>https://kargo.example.com/teslimat?ref=ornek</code>
      </section>
      <h2 id="alti-adim">Altı adımda adresi okuyun</h2>
      <ol class="lesson-steps">
        <li><strong>Adresin tamamına bakın.</strong> “Kargomu takip et” gibi bir düğme metni hedefi gizleyebilir. Gerçek adresi göremiyorsanız işlemi durdurun. Kısaltılmış adresler de son hedefi gizler.</li>
        <li><strong>Asıl alan adını bulun.</strong> Örnekte siteyi ayırt eden bölüm <code>example.com</code>. <code>.com.tr</code> veya <code>.gov.tr</code> gibi çok parçalı uzantılarda araç bu bölümü ayırmanıza yardım eder.</li>
        <li><strong>Soldaki alt alanı okuyun.</strong> <code>kargo</code>, <code>example.com</code> alan adının altındaki bir bölümdür. Burada bir kurum adı geçse bile o kurumdan geldiğini bağımsız olarak kontrol edin.</li>
        <li><strong>Yolu ve ek parametreyi ayırın.</strong> <code>/teslimat</code> sayfanın yoludur. <code>?ref=ornek</code> adrese eklenen bir bilgidir. Gerçek adreslerde bu bölümler kişiye özel bilgi içerebilir.</li>
        <li><strong>HTTPS işaretini doğru yorumlayın.</strong> <code>https://</code>, tarayıcınızla site arasındaki bağlantının şifrelendiğini gösterir. Sahte bir site de HTTPS kullanabilir.</li>
        <li><strong>İsteği ayrı bir yerden doğrulayın.</strong> Kargo mesajı geldiyse kendi alışveriş hesabınızı veya kargo firmasının uygulamasını açıp gönderiyi kontrol edin. Emin olana kadar kart, şifre veya kod paylaşmayın.</li>
      </ol>
      <p class="lesson-takeaway"><strong>Bir bağlantıyı açmadan önce asıl alan adını okuyun ve istenen işlemi kendi bulduğunuz resmî kanaldan doğrulayın.</strong></p>
      <div class="public-actions">
        <a class="start-button" href="../egitim-oyunlari.html#link">Bağlantı Dedektifi’ni aç</a>
        <a class="outline-button" href="../baglanti-inceleme.html">Kendi adresinizi inceleyin</a>
      </div>
      <h2 id="rapor-okuma">Harici sorgu sonucunu nasıl okursunuz?</h2>
      <p><strong>Eşleşme bulundu</strong> ifadesi, bir tehdit listesinde uyarı olduğunu gösterir. <strong>Eşleşme yok</strong> ifadesi yalnızca sorgulanan listede kayıt görülmediği anlamına gelir.</p>
      <p>VirusTotal’de <strong>rapor bulunamadı</strong> yanıtı, incelenebilecek kayıt olmadığını gösterir. Bir rapor varsa analiz tarihine bakın. Ortak adımınız, istenen işlemi kendi bulduğunuz resmî kanaldan doğrulamak olsun.</p>
      <p>Zararlı bir bağlantıyı <a href="${supportLinks.report}">Siber Güvenlik Başkanlığının e-Devlet İnternet İhbar Başvurusu</a> üzerinden bildirebilirsiniz.</p>
    `
  },
  {
    name: 'ogrenme/sahte-arama',
    workshop: { id: 'gorevli-taklidi', prompt: 'Telefondaki kişinin para talebini inceleyin' },
    title: 'Sahte arama nasıl anlaşılır?',
    description: 'Banka, polis veya tanıdık adına gelen aramalarda güvenli yanıtı seçin.',
    featured: true,
    practice: 'Ses mi, Sahte mi?',
    games: ['audio'],
    content: `
      <p class="lesson-lead">Telefonla arayan biri kendisini bankadan, emniyetten ya da ailenizden biri olarak tanıtabilir. Sizden bir işlem yapmanızı istediğinde aramayı kapatıp o kişiye veya kuruma kendiniz ulaşabilirsiniz.</p>
      <h2>Aramadaki isteğe odaklanın</h2>
      <p>Arayan kişi adınızı biliyor veya telefon ekranı tanıdık bir numara gösteriyor olabilir. Bunlar isteğin gerçekten o kurumdan geldiğini doğrulamaz. Arayan kişi “hemen”, “kimseye söylemeyin” ya da “görüşmeyi kapatmayın” diyorsa karar vermek için ara verin.</p>
      <p>Para transferi, tek kullanımlık doğrulama kodu, kart bilgisi ve uzaktan erişim uygulaması yükleme isteklerinde görüşmeyi sonlandırın. Bir kod, arayanın söylediği gibi işlemi iptal etmek yerine başka bir işlemi onaylayabilir.</p>
      <section class="lesson-example" aria-labelledby="arama-ornegi">
        <h2 id="arama-ornegi">Kurgusal bir telefon görüşmesi</h2>
        <p>Kendisini polis olarak tanıtan kişi, banka hesabınızı korumak için hemen işlem yapmanız gerektiğini söylüyor. Görüşmeyi kapatın. Bankanıza kartınızın arkasındaki müşteri hizmetleri numarasından veya bankanın kendi uygulamasından ulaşın.</p>
      </section>
      <h2>Ses tanıdık gelirse</h2>
      <p>Bir yakınınızın sesiyle farklı bir numaradan acil para istenebilir. Ses taklit edilebilir. Görüşmeyi kapatın, yakınınızı önceden kayıtlı numarasından arayın ve isteği doğrulayın. Ulaşamıyorsanız ortak bir yakınınıza sorun veya işlemi bekletin.</p>
      <p>Şifre, kart bilgisi veya para verdiyseniz <a href="../acil-yardim.html">acil yardım adımlarına gidin</a>. Arama saati ve görünen numara gibi bilgileri daha sonra resmî başvuruda kullanmak için saklayabilirsiniz.</p>
      <p>Acil tehlikede <a href="${supportLinks.emergency}">112 Acil Çağrı Merkezi’ni</a> arayın. Diğer durumlarda <a href="${supportLinks.police}">Emniyet Genel Müdürlüğünün resmî hizmetlerine</a> bakın. Kartla ilgili şüphede <a href="${supportLinks.bank}">kartı veren kuruluşa ulaşma adımlarını</a> inceleyebilirsiniz.</p>
      <p class="lesson-takeaway"><strong>Beklenmedik bir aramada istenen işlemi durdurun ve ilgili kişiye veya kuruma kendi bulduğunuz numaradan ulaşın.</strong></p>
      <div class="public-actions"><a class="start-button" href="../index.html#ses-atolyesi">İnsan sesiyle yapay sesi karşılaştır</a><a class="outline-button" href="../egitim-oyunlari.html#audio">Ses mi, Sahte mi? oyununu aç</a></div>
      <p><a href="https://www.youtube.com/shorts/J80JbHj3wsE">Polis olduğunu söyleyen ararsa (YouTube)</a></p>
    `
  },
  {
    name: 'ogrenme/dogrulama',
    workshop: { id: 'yapay-ses', prompt: 'Okul gezisinden gelen sesli notu değerlendirin' },
    title: 'Doğrulama neden önemli?',
    description: 'Bir haberin, görselin veya profilin kaynağını kontrol edip ne kadarına güvenebileceğinizi değerlendirin.',
    practice: 'Haber Dedektifi ve Profil Analisti',
    games: ['news', 'profile', 'fast'],
    content: `
      <p class="lesson-lead">Bir ekran görüntüsü, haber başlığı veya tanıdık profil tek başına bir iddiayı doğrulamaz. Karar vermeden önce ilk kaynağa ulaşın ve içeriğin bağlamını kontrol edin.</p>
      <h2>Kaynağı, tarihi ve bağlamı kontrol edin</h2>
      <ol class="lesson-steps">
        <li><strong>İlk duyuruyu bulun.</strong> Bir kurum adına yapılan paylaşımı değerlendirirken kurumun web sitesini veya resmî uygulamasını kendiniz açın. Bir paylaşımı tekrar eden hesaplar, aynı kaynağı kopyalamış olabilir.</li>
        <li><strong>Tarihi ve yeri karşılaştırın.</strong> Gerçek bir fotoğraf başka bir yıldan veya başka bir şehirden olabilir. Başlığın, metnin ve görselin aynı olaydan söz edip etmediğine bakın.</li>
        <li><strong>İddiaya kanıt arayın.</strong> Duyuruyu yayımladığı söylenen kurumun açıklamasına bakın. Gerekirse iddiayı bağımsız ve güvenilir ikinci bir kaynakla karşılaştırın. Kanıt yetersizse paylaşmayı bekletin.</li>
      </ol>
      <section class="lesson-example" aria-labelledby="duyuru-ornegi">
        <h2 id="duyuru-ornegi">Kurgusal bir randevu duyurusu</h2>
        <p>Bir grupta, sağlık randevularının başka bir adresten alınacağını iddia eden eski tarihli bir ekran görüntüsü paylaşılıyor. Görselde kurumun adı ve logosu var. Kendi randevu uygulamanızı açın ya da ilgili kurumun resmî duyurularına bakın. Değişiklik doğrulanana kadar mesajdaki bağlantıya göre işlem yapmayın.</p>
      </section>
      <h2>Profil için de aynı yöntemi kullanın</h2>
      <p>Bir hesabın az takipçili ya da yeni açılmış olması tek başına yeterli bilgi vermez. Hesabın anlattığı geçmiş, paylaşımların tarihleri ve kurumun resmî sitesindeki hesap bağlantıları birlikte değerlendirilebilir. Acil para, kod veya başka bir hesaba geçme isteği varsa ilgili kişiye ayrı kanaldan ulaşın.</p>
      <p class="lesson-takeaway"><strong>İlk kaynağı, tarihi ve bağlamı kontrol edin. Bilgi yetersizse «henüz doğrulanmadı» demek güvenli bir karardır.</strong></p>
      <div class="public-actions">
        <a class="start-button" href="../egitim-oyunlari.html#news">Haber Dedektifi’ni aç</a>
        <a class="outline-button" href="../egitim-oyunlari.html#profile">Profil Analisti’ni aç</a>
      </div>
    `
  },
  {
    name: 'ogrenme/hata-sonrasi',
    workshop: { id: 'kanit-saklama', prompt: 'Şüpheli bir alışverişte hangi kayıtları saklarsınız?' },
    title: 'Şüpheli bir işlemden sonra ne yaparsınız?',
    description: 'Tıkladıysanız, kod verdiyseniz veya para gönderdiyseniz ilk güvenli adımları bulun.',
    practice: 'Acil yardım',
    games: ['order'],
    content: `
      <p class="lesson-lead">Hızlı hareket etmek zararı sınırlayabilir. Önce konuşmayı veya işlemi durdurun ve yaptığınız işleme uygun ilk adımı seçin.</p>
      <section class="help-priority" aria-labelledby="ilk-adim">
        <h2 id="ilk-adim">Hemen yapın</h2>
        <ul>
          <li><strong>Yalnızca tıkladıysanız</strong> sayfayı kapatın. Bilgi girmeyin ve indirdiğiniz dosyayı açmayın.</li>
          <li><strong>Kart bilgisi verdiyseniz veya para gönderdiyseniz</strong> bankayı kartın arkasındaki resmî numaradan hemen arayın. İşlemi durdurma veya itiraz seçeneklerini sorun.</li>
          <li><strong>Bir hesap şifresi verdiyseniz</strong> güvenilir bir cihazdan hizmetin kendi uygulamasını açın, şifrenizi değiştirin ve tanımadığınız oturumları kapatın.</li>
          <li><strong>Şüpheli bir uygulama yüklediyseniz</strong> cihazın internet bağlantısını kesin. Etkilenen hesapları başka bir güvenilir cihazdan kontrol edin.</li>
        </ul>
        <div class="public-actions"><a class="start-button" href="../acil-yardim.html">Acil yardım adımlarını aç</a></div>
      </section>
      <h2 id="whatsapp">WhatsApp kodunu paylaştıysanız</h2>
      <p>Tanıdığınız birinin hesabından “Sana gelen kodu bana ilet” mesajı gelebilir. Kodunuzu paylaştıysanız erişiminize göre ilerleyin.</p>
      <ul class="lesson-steps">
        <li><strong>Hesabınıza girebiliyorsanız</strong> WhatsApp’ta Bağlı Cihazlar bölümünü açın ve tanımadığınız cihazların oturumunu kapatın.</li>
        <li><strong>Hesaptan çıkarıldıysanız</strong> WhatsApp uygulamasında kendi numaranızla yeniden giriş başlatın. Gelen kayıt kodunu yalnızca uygulamaya girin. Ek doğrulama ya da bekleme adımı çıkarsa uygulamadaki yönergeyi izleyin.</li>
        <li><strong>Güvenliği yeniden kontrol edin.</strong> Yakınlarınızı kayıtlı numaralarından arayıp hesabınızdan gelebilecek para veya kod isteklerini doğrulamalarını söyleyin. Erişiminiz geri geldiğinde bağlı cihazları tekrar kontrol edin ve WhatsApp ayarlarından iki adımlı doğrulamayı açın.</li>
      </ul>
      <p>Mesajı, işlem saatini ve varsa dekontu saklayın. Bunları yalnızca görüşmeniz gereken resmî kurumla paylaşın.</p>
      <p>Zararlı bağlantıları <a href="${supportLinks.report}">Siber Güvenlik Başkanlığının e-Devlet İnternet İhbar Başvurusu</a> üzerinden bildirebilirsiniz. Acil tehlike varsa <a href="${supportLinks.emergency}">112’yi</a> arayın. Dolandırıcılık başvurusu için <a href="${supportLinks.police}">Emniyet Genel Müdürlüğünün resmî hizmetlerine</a> bakın.</p>
      <p class="lesson-takeaway"><strong>İşlemi durdurun ve yardım için mesajdaki numara yerine kurumun kendi resmî kanalına ulaşın.</strong></p>
      <p><a href="https://faq.whatsapp.com/1131652977717250/?locale=tr_TR">WhatsApp’ın resmî hesap kurtarma rehberi</a></p>
    `
  }
];
