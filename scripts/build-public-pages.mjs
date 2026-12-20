import { navigation } from './site-navigation.mjs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { lessonPages, supportLinks } from '../content/lesson-pages.mjs';

const dist = new URL('../dist/', import.meta.url);
const site = 'https://sibertoplum.omeratici.com/';
const project = 'https://github.com/HCANERE/Topluma_hizmet';
const instagram = 'https://www.instagram.com/sibertoplum.1/';
const youtube = 'https://www.youtube.com/@guvenlidijitaltoplum';
const youtubeLink = (label) => `<a href="${youtube}" target="_blank" rel="noopener noreferrer" aria-label="${escape(label)} (yeni sekmede açılır)">${escape(label)}</a>`;
const instagramLink = (label) => `<a href="${instagram}" target="_blank" rel="noopener noreferrer" aria-label="${escape(label)} (yeni sekmede açılır)">${escape(label)}</a>`;
const entry = await readFile(new URL('index.html', dist), 'utf8');
const timeZone = 'Europe/Istanbul';
const dateParts = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
const releaseDate = process.argv.includes('--release')
  ? ['year', 'month', 'day'].map((type) => dateParts.find((part) => part.type === type).value).join('-')
  : entry.match(/<time data-release-date datetime="(\d{4}-\d{2}-\d{2})">/)?.[1];
if (!releaseDate) throw new Error('index.html içinde yayın tarihi belirtilmeli.');
const dateLabel = new Intl.DateTimeFormat('tr-TR', { timeZone, dateStyle: 'long' }).format(new Date(releaseDate + 'T12:00:00Z'));
const updated = `<time data-release-date datetime="${releaseDate}">${dateLabel}</time>`;
const css = ['style.css', 'practice.css', 'portal.css?v=17', 'stitch-theme.css?v=1', 'public-pages.css?v=5', 'site-theme.css?v=53'];
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const lessonByGame = new Map(lessonPages.flatMap((lesson) => lesson.games.map((game) => [game, lesson])));
const gameCards = [
  ['inbox', 'Gelen Kutusu Simülatörü', '8 mesaj', 'SMS, e-posta ve sohbet mesajlarını inceleyin, hangi durumda doğrulama gerektiğini bulun.'],
  ['link', 'Bağlantı Dedektifi', '6 bağlantı', 'Adresi açmadan ana alanı, alt alanı ve diğer parçaları ayırt edin.'],
  ['audio', 'Ses mi, Sahte mi?', '3 arama', 'Kurgu aramaları okuyun ve güvenli adımı seçin.'],
  ['news', 'Haber Dedektifi', '4 haber', 'Bulguları kaynağı ve yayın tarihiyle karşılaştırın.'],
  ['profile', 'Profil Analisti', '3 profil', 'Kurgusal bir profilde ek kontrol gerektiren işaretleri bulun.'],
  ['order', 'Doğru Adımı Sırala', '3 durum', 'Güvenli adımları yukarı ve aşağı düğmeleriyle sıralayın.'],
  ['fast', 'Hızlı Karar Koridoru', '10 durum', 'Kısa durumlara kendi hızınızda veya isteğe bağlı süreyle yanıt verin.']
];
const training = `<main id="main" class="wrap training-page" tabindex="-1">
    <div id="training-games">
      <header class="training-heading">
        <p class="training-eyebrow">UYGULA</p>
        <h1>Eğitim oyunları</h1>
        <p>Kurgusal örneklerle şüpheli istekleri inceleyin, karar verin ve güvenli adımı öğrenin. Konuya önce göz atmak isterseniz oyun kartındaki dersi açın.</p>
      </header>
      <section id="training-library" aria-label="Oyun seçimi">
        <div data-difficulty="games"></div>
        <div class="training-setup"><label for="training-audience">Size yakın örnekler</label>
          <select id="training-audience"><option value="youth">Gençler</option><option value="parents">Ebeveynler</option><option value="seniors">60 yaş ve üzeri</option></select>
          <p>İstediğiniz grubu seçebilirsiniz. Seçiminiz bazı örneklerin temasını değiştirir.</p>
        </div>
        <div class="training-game-grid">
        ${gameCards.map(([id, title, count, copy]) => {
          const lesson = lessonByGame.get(id);
          const listenLink = id === 'audio'
            ? '<a class="training-lesson" href="index.html#ses-atolyesi">İki sesi dinle ve yapay sesi bul →</a>\n            '
            : '';
          return `<article class="training-card">
            <p class="training-eyebrow">${count}</p><h2>${title}</h2><p>${copy}</p>
            ${listenLink}<a class="training-lesson" data-training-lesson="${id}" href="${lesson.name}.html">${escape(lesson.title)}</a>
            <button class="start-button" type="button" data-training-game="${id}" aria-label="${title} oyununu aç">Oyunu aç</button>
          </article>`;
        }).join('\n        ')}
        </div>
      </section>
      <section id="training-board" class="training-board" aria-label="Oyun turu" hidden></section>
      <p id="training-status" role="status"></p>
      <noscript><p>Oyunlara katılmak için tarayıcınızda JavaScript’i açın.</p></noscript>
    </div>
  </main>`;
const source = {
  eDevlet: 'https://www.turkiye.gov.tr/',
  ihbar: supportLinks.report,
  usom: 'https://www.usom.gov.tr/zararli-baglantilar/x.html',
  egm: supportLinks.police,
  tbb: 'https://www.tbb.org.tr/sites/default/files/kitaplar/tbb-dolandiricilik-bilgilendirme-hakla-acik-edergi_0.pdf#page=34',
  ptt: 'https://www.ptt.gov.tr/duyurular/kamuoyu-bilgilendirmesi-9b1f1d922fec4438ae041431bbfd9cdd',
  mhrs: 'https://www.turkiye.gov.tr/saglik-bakanligi-merkezi-hekim-randevu-sistemi'
};

const article = (content) => `<main class="wrap public-readable" id="main" tabindex="-1">${content}</main>`;
const workshopImage = (id, prefix = '') =>
  `<svg aria-hidden="true" class="workshop-image" viewBox="0 0 200 79" data-topic="${id}"><use href="${prefix}media/lesson-art.svg#${id}"></use></svg>`;
const renderLessonCards = (lessons, showPractice) => `<div class="learn-module-grid">${lessons.map(({ name, title, description, practice, workshop }) => `
      <a href="${name}.html">
        ${workshopImage(workshop.id)}
        <span>Yaklaşık 2 dk okuma${showPractice ? ` · ${escape(practice)}` : ''}</span>
        <strong>${escape(title)}</strong>
        <p>${escape(description)}</p>
        <em>Derse git <span aria-hidden="true">→</span></em>
      </a>`).join('')}
    </div>`;
const lessonCards = `<section class="learn-modules lesson-catalog" aria-labelledby="lesson-catalog-title">
    <h2 id="lesson-catalog-title">Uygulamalı dersler</h2>
    ${renderLessonCards(lessonPages, true)}
  </section>`;
const homeLessons = `<section class="wrap home-lessons" aria-labelledby="home-lessons-title">
          <div class="home-section-heading">
            <h2 id="home-lessons-title">Kısa dersler</h2>
          </div>
          ${renderLessonCards(lessonPages.filter((lesson) => lesson.featured), false)}
          <p class="category-more"><a href="#kisa-dersler">Tüm kısa dersleri görün <span aria-hidden="true">→</span></a></p>
        </section>`;
const projectOverview = 'Tıklamadan Önce Düşün, Topluma Hizmet Uygulamaları dersi proje ekibinin hazırladığı ücretsiz bir eğitim çalışmasıdır. Gençlerin, ebeveynlerin ve yetişkinlerin sahte mesajları ve dolandırıcılık girişimlerini tanımasına yardımcı olur.';
const sources = [
  [source.ihbar, 'Siber Güvenlik Başkanlığı · Zararlı bağlantı bildirimi'],
  [source.usom, 'USOM · Zararlı bağlantı bildirimi hakkında duyuru'],
  [source.eDevlet, 'e-Devlet Kapısı'],
  [source.egm, 'Emniyet Genel Müdürlüğü · e-Devlet hizmetleri'],
  ['https://www.isbank.com.tr/blog/telefon-dolandiriciligi-nasil-anlasilir', 'İş Bankası · Telefon dolandırıcılığı'],
  ['https://www.garantibbva.com.tr/dijital-bankacilik/guvenlik', 'Garanti BBVA · Dijital bankacılık güvenliği'],
  ['https://www.guvenliweb.org.tr/', 'BTK · Güvenli Web'],
  ['https://www.cisa.gov/secure-our-world/recognize-and-report-phishing', 'CISA · Sahte mesajları tanıma (İngilizce)', 'en'],
  ['https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams', 'FTC · Sahte mesajları tanıma ve bildirme (İngilizce)', 'en'],
  ['https://www.w3.org/WAI/older-users/', 'W3C · Yaşa bağlı erişilebilirlik ihtiyaçları']
];
const allSources = [...sources, [source.ptt, 'PTT · Sahte kargo mesajları hakkında duyuru'],
  [source.tbb, 'Türkiye Bankalar Birliği · Dolandırıcılık bilgilendirme rehberi'],
  [supportLinks.emergency, '112 Acil Çağrı Merkezi · Acil durum numarası'],
  [supportLinks.bank, 'Mastercard Türkiye · Kart güvenliği']];
const sourceList = (links) => `<ul>${links.map(([href, label, language]) => `<li><a href="${escape(href)}"${language ? ` hreflang="${language}"` : ''}>${escape(label)}</a></li>`).join('')}</ul>`;
const footer = `<footer class="site-footer">
      <div class="wrap footer-grid">
        <div class="footer-project"><h2>Bu site kimin, ne için?</h2><p>${projectOverview}</p><p><a href="hakkinda.html">Proje hakkında</a></p><p>${youtubeLink('YouTube · Güvenli Dijital Toplum')}</p><p>${instagramLink('Instagram · @sibertoplum.1')}</p></div>
        <div><h2>Proje bilgileri</h2><a href="hakkinda.html#iletisim">İletişim / Hata bildir</a><p>Son güncelleme: ${updated}</p><a href="gizlilik.html">Gizlilik ve veri kullanımı</a></div>
        <div class="footer-sources"><h2>Bilgi kaynakları</h2>${sourceList(sources)}<a href="hakkinda.html#kaynaklar">Tüm kaynakları görün</a></div>
      </div>
    </footer>`;

// The two tool pages reuse the existing forms and JS. This keeps the old hash links
// functional while allowing the permanent URLs to contain usable, indexable HTML.
function tool(markup, tag, id) {
  const start = markup.indexOf(`<${tag} id="${id}"`);
  const openTag = start !== -1 ? start : markup.indexOf(`<${tag} class="practice-block inspector-block" id="${id}"`);
  if (openTag < 0) throw new Error(`Missing tool: ${id}`);
  const openingEnd = markup.indexOf('>', openTag);
  const close = `</${tag}>`;
  let cursor = openingEnd + 1;
  let depth = 1;
  const boundary = new RegExp(`</?${tag}(?:\\s[^>]*|)>`, 'g');
  boundary.lastIndex = cursor;
  while (depth) {
    const match = boundary.exec(markup);
    if (!match) throw new Error(`Unclosed tool: ${id}`);
    depth += match[0] === close ? -1 : 1;
    cursor = boundary.lastIndex;
  }
  const opening = markup.slice(openTag, openingEnd).replace(/ hidden$/, '') + '>';
  return (opening + markup.slice(openingEnd + 1, cursor)).replace(/href="#([^"]+)"/g, 'href="index.html#$1"');
}

const help = article(`
  <h1>Bir şey yaptım, ne olacak?</h1>
  <section aria-labelledby="help-choice-title">
    <h2 id="help-choice-title" tabindex="-1">Ne yaptınız?</h2>
    <p>Size uyan seçeneği açın. Birden fazla işlem yaptıysanız ilgili bölümlere de bakın.</p>
    <div class="help-choices">
      <details id="baglanti" name="help-choice"><summary>Bağlantıya tıkladım</summary><ol>
        <li>Sayfayı kapatın. Bilgi girmeyin ve indirdiğiniz bir dosya varsa açmayın.</li>
        <li>Mesajı ve ekran görüntüsünü saklayın. Zararlı bağlantıyı <a href="${source.ihbar}">resmî internet ihbar hizmetine</a> bildirebilirsiniz.</li>
        <li>Kart bilgisi girdiyseniz hemen bankayı kartınızın arkasındaki resmî numaradan arayın. Kod verdiyseniz veya uygulama yüklediyseniz ilgili adımları da uygulayın.</li>
      </ol></details>
      <details id="hesap" name="help-choice"><summary>Kod ya da şifre verdim</summary><ol>
        <li>Banka kodu veya şifresi verdiyseniz hemen bankayı kartınızın arkasındaki resmî numaradan arayın.</li>
        <li>Hizmetin resmî sitesini veya uygulamasını güvenilir bir cihazdan açın. Şifrenizi değiştirin. Aynı şifreyi kullandığınız diğer hesaplarda da yeni ve farklı şifreler belirleyin.</li>
        <li>Tanımadığınız oturumları kapatın ve hesap kurtarma bilgilerini kontrol edin. Hesabınıza giremiyorsanız hizmetin resmî kurtarma aracını kullanın. <a href="ogrenme/hata-sonrasi.html#whatsapp">WhatsApp için kurtarma adımlarını görün.</a></li>
        <li>Mesajı ve ekran görüntüsünü saklayın. Hesabınız kullanıldıysa hizmete bildirin ve suç şüphesinde polis veya jandarmaya başvurun.</li>
      </ol></details>
      <details id="para" name="help-choice"><summary>Para gönderdim</summary><ol>
        <li>Hemen bankayı kartınızın arkasındaki resmî numaradan arayın. İşlemi durdurma, geri çağırma veya itiraz seçeneklerini sorun.</li>
        <li>Dekontu, yazışmaları ve işlem saatini saklayın.</li>
        <li>Paranızı geri getireceğini söyleyip yeniden ödeme isteyenlere para göndermeyin.</li>
        <li>Suç şüphesi varsa polis veya jandarmaya başvurun.</li>
      </ol></details>
      <details id="uygulama" name="help-choice"><summary>Uygulama yükledim</summary><ol>
        <li>Cihazın Wi-Fi ve mobil veri bağlantısını kapatın. Banka veya e-posta hesabınıza o cihazdan girmeyin.</li>
        <li>Başka bir cihazdan bankayı kartınızın arkasındaki resmî numaradan arayın. Banka bilgilerinizi paylaştıysanız veya tanımadığınız işlem varsa bunu söyleyin.</li>
        <li>Güvenilir bir cihazdan etkilenen hesapların şifrelerini değiştirin ve açık oturumları kontrol edin.</li>
        <li>Uygulamanın adını ve mesajları saklayın. Cihazı yeniden kullanmadan önce güvendiğiniz teknik destekten yardım alın.</li>
      </ol></details>
    </div>
  </section>
  <div class="help-priority"><p><strong>Sakin kalın.</strong> Çoğu durumda hızlı hareket etmek zararı sınırlar.</p></div>
  <h2>Türkiye’de resmî başvuru kanalları</h2>
  <ul><li>Acil tehlikede <a href="${supportLinks.emergency}">112 Acil Çağrı Merkezi’ni</a> arayın. Polis merkezi ve başvuru yolları için <a href="${source.egm}">EGM’nin e-Devlet hizmetlerine</a> bakın.</li>
  <li>Zararlı bağlantıyı <a href="${source.ihbar}">Siber Güvenlik Başkanlığının e-Devlet İnternet İhbar Başvurusu</a> üzerinden bildirebilirsiniz. Ayrıntılar için <a href="${source.usom}">USOM’un zararlı bağlantı bildirimi hakkındaki duyurusuna</a> bakın.</li>
  <li>Kamu işlemleri için <a href="${source.eDevlet}">e-Devlet Kapısı’nı</a>, randevu için <a href="${source.mhrs}">MHRS hizmetini</a> kendiniz açın.</li>
  <li>Kart ve ödeme dolandırıcılıklarına ilişkin ek bilgi için <a href="${source.tbb}">Türkiye Bankalar Birliği rehberine</a> bakın.</li></ul>
  <p>Kişisel belgelerinizi ve dekontlarınızı yalnızca görüşmeniz gereken resmî kuruma iletin.</p>
  <div class="public-actions"><a class="outline-button" href="index.html#zarar-kontrolu">Adımları kurgusal örnekle deneyin</a></div>
`);

const about = article(`
  <h1>Proje hakkında</h1>
  <p>${projectOverview}</p>
  <p>Kurgusal senaryolarda güvenli kararları deneyebilir, kısa dersler ve videolarla konuyu pekiştirebilirsiniz. İçerikler ücretsizdir ve hesap gerektirmez.</p>
  <p>Yeni videolarımızı ${youtubeLink('YouTube kanalımızdan')} ve ${instagramLink('Instagram hesabımızdan')} takip edebilirsiniz.</p>
  <p>Son içerik güncellemesi ${updated}.</p>
  <h2 id="saha-etkisi">Saha etki raporu</h2>
  <p>Oyun puanlarınız ve tekrar planınız bu tarayıcıda kalır. Gönüllü değerlendirmede her yanıt, rastgele bir oturum koduyla proje sunucusuna ayrı ayrı kaydedilir. Sonuçları yalnızca yetkili proje ekibi inceleyebilir.</p>
  <p id="fieldwork-no-results">Saha sonuçları hazır olduğunda bu bölümde yayımlanır.</p>
  <ul id="fieldwork-aggregate" hidden>
    <li>Tamamlanan ön test ve son test çifti <strong id="fieldwork-matched"></strong></li>
    <li>Ortalama puan farkı <strong id="fieldwork-change"></strong></li>
    <li>Olumlu geri bildirim <strong id="fieldwork-positive"></strong></li>
  </ul>
  <h3>Proje hedefleri</h3>
  <ul><li>30 katılımcı</li><li>Ortalama 20 yüzde puan artış</li><li>%80 olumlu geri bildirim</li></ul>
  <h2 id="iletisim">İletişim ve hata bildirimi</h2>
  <p>Hatalı bir bağlantı, erişilebilirlik sorunu veya içerik düzeltmesi için <a href="${project}/issues/new">proje ekibine GitHub üzerinden bildirim bırakın</a>. GitHub bildirimleri herkese açık olabilir. Sayfanın adını ve gördüğünüz sorunu yazmanız yeterlidir. Mesaj metni, telefon, dekont, kart bilgisi veya ekran görüntüsü paylaşmayın.</p>
  <h3 id="olcum-iletisim">Saha katılımından çekilme ve veri talepleri</h3>
  <p>Pilottan ayrılmak veya test yanıtlarınız hakkında bilgi, düzeltme ya da silme talep etmek için oturum kodunuzu saha sorumlusuna özel olarak iletin. Saha sorumlusuna ulaşamıyorsanız yukarıdaki iletişim bağlantısından proje ekibine özel görüşme isteğinizi bildirebilirsiniz. Oturum kodunuzu yalnızca özel kanaldan paylaşın.</p>
  <p>Gerçek bir dolandırıcılık durumunda <a href="acil-yardim.html">acil yardım rehberindeki resmî kanalları</a> kullanın.</p>
  <h2 id="kaynaklar">Kaynaklar</h2>
  ${sourceList(allSources)}
`);

const privacy = article(`
  <h1>Gizlilik ve veri kullanımı</h1>
  <h2>Tarayıcınızda çalışan özellikler</h2>
  <p>Site için hesap gerekmez. Mesaj metni, ekran görüntüsü, QR görseli ve rehber sohbetine yazdıklarınız tarayıcıda işlenir. Yerel bağlantı incelemesi de tarayıcıda yapılır. Şifre, doğrulama kodu, kart bilgisi veya kimlik numarası girmeyin.</p>
  <p>Oyun puanları, tekrar listesi, metin büyüklüğü, seviye tercihiniz ve öğrenme işaretleri bu tarayıcıda tutulabilir. İsteğe bağlı zorluk yanıtlarınız etkinlik ve seviye başına bu tarayıcıda saklanır. Yanıtlar puanınızı değiştirmez ve değerlendirme sunucusuna gönderilmez. <a href="index.html#profilim">Profilim</a> bölümünde simgeniz, derslerdeki seçimleriniz, yarım turlarınız, site oynatıcısında kaldığınız yer ve son 500 tamamlanan etkinliğin tarih ve sonuç bilgileri bu tarayıcıda saklanır. Bu profil saha testine gönderilmez. Aynı tarayıcı profilini kullanan kişiler ilerlemenizi görebilir. Başka bir cihaza otomatik aktarım yapılmaz. Açılış yanıtlarınız bu tarayıcı sekmesinde öneriler için kullanılır. “Bu cihazda hatırla” seçeneğinde konu ve içerik biçimi tercihleri saklanır. Ana sayfadaki <a href="index.html#yerel-kayitlar">Bu cihazdaki kayıtlarımı sil</a> düğmesi, profilinizi, ilerleme kayıtlarınızı, oturum kodunu ve önceki sürümde cihazda saklanan toplu sonuçları kaldırır. Gönderilmiş çevrimiçi yanıtlar için <a href="hakkinda.html#iletisim">proje ekibiyle iletişime geçebilirsiniz</a>.</p>
  <h2 id="youtube">YouTube videoları</h2>
  <p>Video listesini ve kapakları sunucumuz getirir. Kanalımızdaki bir videoyu oynattığınızda tarayıcınız YouTube’a bağlanır. YouTube, IP adresiniz ve tarayıcı bilgileriniz gibi verileri işleyebilir. Oynatıcıyı <a href="https://support.google.com/youtube/answer/171780?hl=tr">gizlilik etkin modda</a> kullanıyoruz. YouTube’a bağlanmak istemiyorsanız <a href="index.html#video-arsiv">site arşivini</a> kullanabilirsiniz.</p>
  <h2 id="olcum">Saha değerlendirmesinde veri kullanımı</h2>
  <p>Oyun puanlarınız ve tekrar planınız bu tarayıcıda kalır. Gönüllü değerlendirmede her yanıt, rastgele bir oturum koduyla proje sunucusuna ayrı ayrı kaydedilir. Sonuçları yalnızca yetkili proje ekibi inceleyebilir.</p>
  <p><a href="index.html#olcme">Çevrimiçi değerlendirmeye</a> katılım gönüllüdür. Proje ekibi eğitimin etkisini ölçmek ve soruları iyileştirmek için katılım onayı zamanını, ölçüm sürümünü, ön ve son test ile isteğe bağlı geri bildirim yanıtlarınızı, yanıt sürelerini, ortak derslerdeki yaklaşık etkin süreyi, derslerin tamamlanma durumunu ve işlem zamanlarını işler. Ön test ile son test arasında yarım bıraktığınız ortak derslerin süresi de kaydedilir. Ders sekmesi arka plandayken veya 90 saniye boyunca etkileşim olmadığında sayaç durur. Ayrı kutuyu işaretlerseniz yalnızca ön test bittikten sonra son teste geçene kadar açtığınız ders, oyun, atölye ve video için içerik kodu, ilk kayıt zamanı, yaklaşık etkin saniye ve bitirme durumu oturumla eşleşir. Etkinlik puanları, girilen mesajlar ve bağlantılar gönderilmez. Video süresi yalnızca oynatıcı bilgi verdiğinde ölçülebilir. Ağ kesilirse son etkinlikler eksik kalabilir. Bu ek izin testlere katılmak için gerekli değildir. Tuş ve dokunma bilgileri sunucuya gönderilmez. Sınıf bağlantısı kullandıysanız sınıf kodu, belirtmeyi seçtiyseniz yaş grubu ve cihaz türü de kaydedilir. Ad, telefon veya e-posta istenmez. Sitede yalnız toplu sonuçlar yayımlanır.</p>
  <p>Testi tamamlamasanız da kaydedilen yanıtlar ekip panelinde kalır. Aynı tarayıcıda devam edebilmeniz için oturum erişim bilgisi, bekleyen yanıtlar ve puanlarınız cihazda tutulur. Paylaşımlı bir cihazda sonraki kişi bunları görebilir. Yerel kayıtları temizlemek sunucudaki yanıtlarınızı silmez. Yeni değerlendirme yanıtları Google Forms veya Sheets’e aktarılmaz.</p>
  <h3>Pilot gözlem notları</h3>
  <p>Moderatör, görevleri tamamlayıp tamamlamadığınızı, güvenli adımı nasıl açıkladığınızı, aldığınız yardımı ve takıldığınız adımı bir gözlem numarasıyla sınırlı erişimli ekip tablosuna yazabilir. Bu notların amacı eğitimi ve siteyi iyileştirmektir. Gözlem notlarına ad, oturum kodu veya gerçek mesaj içeriği yazılmaz.</p>
  <h3>Çekilme ve veri talepleri</h3>
  <p>Çekilmek veya test yanıtlarınız hakkında bilgi, düzeltme ya da silme talep etmek için <a href="hakkinda.html#olcum-iletisim">oturum kodunuzu saha sorumlusuna özel olarak iletin</a>. Oturum kodunuzu herkese açık bildirimlere eklemeyin.</p>
  <p>Verilerinizin kullanım amacı, kimlerle paylaşılabileceği ve Kanunun 11. maddesindeki diğer haklarınız hakkında <a href="https://www.kvkk.gov.tr/Icerik/2036/Ilgili-Kisinin-Haklari">KVKK Kurumunun ilgili kişi hakları sayfasından</a> bilgi alabilirsiniz.</p>
  <p>Önceki sürümlerde dışa aktarılan toplu CSV dosyaları, birleştirme için seçildiğinde tarayıcıda okunur.</p>
  <h2>İsteğe bağlı canlı bağlantı sorgusu</h2>
  <p>Canlı hizmet yapılandırılmışsa adresi önce yerel olarak inceleyebilir ve ayrıca onay verip liste sorgusunu başlatabilirsiniz. Tarayıcı, siteye göndermeden önce adresin soru işaretinden sonraki parametrelerini ve kare işaretinden sonraki bölümü çıkarır. Onay ekranında gördüğünüz adres, sunucuda yeniden doğrulandıktan sonra Google Safe Browsing’e iletilir. Sunucu, yanıtı tekrar kullanabilmek için adresin özetini ve sorgu sonucunu geçici olarak önbelleğe alabilir.</p>
  <p>Adresin alan adı veya yolu da kişisel bilgi içerebilir. Göndermeden önce adresi kontrol edin. <a href="https://policies.google.com/privacy?hl=tr">Google’ın gizlilik politikası</a>.</p>
  <p>VirusTotal kontrolü etkinse, bu hizmete ayrı onay verdiğinizde ekranda gösterilen adres Cloudflare Worker üzerinden VirusTotal’de sorgulanır. Parametreleri ve bağlantı sonunu tarayıcı gönderimden önce çıkarır. Worker, tekrar eden sorgular için adresin özetini ve raporun kısa sonucunu en fazla 30 dakika kullanır. Adresin yolu kişiye özel bilgi içeriyorsa yerel incelemeyi kullanın.</p>
  <h2>Siteye ve dış hizmetlere erişim</h2>
  <p>Siteyi açtığınızda barındırma hizmeti normal erişim kayıtları tutabilir. WhatsApp paylaşımı ve dış kaynaklar yalnızca seçtiğinizde ilgili hizmeti açar. Hazır paylaşım metni eğitim bağlantısını içerir. Oyun puanı veya inceleme alanına girdiğiniz bilgiler metne eklenmez.</p>
  <p>Son içerik güncellemesi ${updated}. <a href="hakkinda.html#iletisim">İletişim ve hata bildirimi</a>.</p>
`);

const pages = [
  { name: 'egitim-oyunlari', title: 'Eğitim oyunları', description: 'Etkileşimli oyunlarla şüpheli mesajları, bağlantıları, aramaları ve haberleri inceleyin.', content: training,
    styles: ['egitim-oyunlari.css?v=2','zorluk.css?v=51'], scripts: ['url-inspector.js?v=65','zorluk.js?v=51','cihaz.js?v=65','etkinlik.js?v=65','egitim-oyunlari.js?v=65'] },
  { name: 'mesaj-inceleme', title: 'Mesajı incele', description: 'Sahte SMS, e-posta ve sosyal medya mesajlarındaki acele, ödeme ve doğrulama kodu taleplerini tarayıcınızda inceleyin.',
    content: tool(entry, 'main', 'message-screen'), mainId: 'message-screen',
    scripts: ['message-analyzer.js?v=2', 'image-ocr.js'] },
  { name: 'baglanti-inceleme', title: 'Bağlantı veya QR kodu incele', description: 'Bir adresi açmadan alan adını, QR kodun içerdiği bağlantıyı ve dikkat edilecek işaretleri inceleyin.',
    content: `<main id="main" class="wrap module-wrap" tabindex="-1">${tool(entry, 'section', 'baglanti-incele')}</main>`,
    scripts: ['url-inspector.js?v=65'] },
  { name: 'acil-yardim', title: 'Bir şey yaptım, ne olacak?', description: 'Şüpheli bağlantıya tıkladıysanız, kod verdiyseniz, para gönderdiyseniz veya uygulama yüklediyseniz ilk adımları ve resmî başvuru kanallarını görün.', content: help },
  { name: 'hakkinda', title: 'Proje hakkında ve iletişim', description: 'Tıklamadan Önce Düşün eğitim platformunun amacı, kaynakları ve proje ekibine hata bildirimi.', content: about, scripts: ['saha-oturumu.js?v=61'] },
  { name: 'gizlilik', title: 'Gizlilik ve veri kullanımı', description: 'Tıklamadan Önce Düşün’de tarayıcıda yürütülen işlemler, oturum koduyla eşleştirilen ölçüm ve isteğe bağlı canlı bağlantı sorgusu.', content: privacy },
  ...lessonPages.map(({ name, title, description, content, workshop }) => ({
    styles: ['lessons.css?v=55','zorluk.css?v=51'], scripts: ['zorluk.js?v=51'],
    name, title, description, content: article(`<article class="lesson-article">
      <h1>${escape(title)}</h1>
      ${content.trim()}
      <div data-reflect="${workshop.id}"></div>
      <a class="workshop-link" href="../index.html#ders-${workshop.id}">
        ${workshopImage(workshop.id, '../')}
        <span><small>Etkileşimli ders · 3–5 dk</small>${escape(workshop.prompt)} <span aria-hidden="true">→</span></span>
      </a>
      <p><a href="../index.html#ogrenme-yolu">Öğrenme yoluna dön</a></p>
    </article>`)
  }))
];

function page({ name, title, description, content, scripts = [], styles = [], mainId = 'main' }) {
  const prefix = name.startsWith('ogrenme/') ? '../' : '';
  return `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0d1f2d">
  <title>${escape(title)} | Tıklamadan Önce Düşün</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${site}${name}.html">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="tr_TR">
  <meta property="og:title" content="${escape(title)} | Tıklamadan Önce Düşün">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${site}${name}.html">
  <meta property="og:image" content="${site}media/paylasim-kapagi.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Tıklamadan Önce Düşün · Türkçe dijital güvenlik eğitim platformu">
  <link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml">
  ${[...css, ...styles, 'navigation.css?v=60'].map((href) => `<link rel="stylesheet" href="${prefix}${href}">`).join('\n  ')}
  ${[...scripts, 'public-actions.js?v=2', 'navigation.js?v=52'].map((src) => `<script src="${prefix}${src}" defer></script>`).join('\n  ')}
</head>
<body class="public-page">
  <a class="skip-link" href="#${mainId}">İçeriğe geç</a>
  ${navigation(name, prefix)}
  ${content}
  <footer class="public-footer"><div class="wrap"><a href="${prefix}hakkinda.html">Hakkında</a><a href="${prefix}hakkinda.html#iletisim">İletişim ve hata bildirimi</a><a href="${prefix}gizlilik.html">Gizlilik ve veri kullanımı</a>${youtubeLink('YouTube')}${instagramLink('Instagram')}</div></footer>
</body>
</html>
`;
}

await mkdir(new URL('ogrenme/', dist), { recursive: true });
for (const item of pages) await writeFile(new URL(`${item.name}.html`, dist), page(item));
await writeFile(new URL('saha-oturumu.html', dist), `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Saha değerlendirmesi | Tıklamadan Önce Düşün</title>
  <meta http-equiv="refresh" content="0; url=index.html#olcme">
</head>
<body>
  <main>
    <h1>Saha değerlendirmesi</h1>
    <p><a href="index.html#olcme">Değerlendir bölümünü açın</a>.</p>
  </main>
</body>
</html>
`);

const channelPanel = `        <div class="cinema-heading">
          <div><h1 id="videos-title" tabindex="-1">Eğitim videoları</h1>
            <p>Bir video seçin, uyarı işaretlerini bulun ve öğrendiklerinizi deneyin.</p>
          </div>
          <div class="channel-social">${youtubeLink('YouTube')} ${instagramLink('Instagram')}</div>
        </div>
        <div class="cinema-tools">
          <label class="cinema-search">
            <svg width="21" height="21" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg>
            <input id="channel-search" type="search" maxlength="80" placeholder="Video ara" aria-label="Video başlığında, konuda ve metinde ara" autocomplete="off">
          </label>
          <div class="cinema-groups" role="group" aria-label="İzleyici grubu">
            ${Object.entries({all:'Tümü',genel:'Herkes için',genc:'Gençler',ebeveyn:'Ebeveynler','ileri-yas':'60 yaş ve üzeri'}).map(([key,label])=>`<button type="button" data-video-filter="${key}" aria-pressed="${key === 'all'}">${label}</button>`).join('\n            ')}
          </div>
          <select id="channel-source" aria-label="Video türü">
            <option value="all">Tüm türler</option>
            <option value="local">Metinli</option>
            <option value="youtube">YouTube</option>
          </select>
        </div>
        <div class="cinema-status">
          <button id="channel-jump" type="button">Video listesi ↓</button>
          <button id="channel-clear" type="button" hidden>Filtreleri temizle</button>
        </div>
        <p id="channel-error" class="cinema-error" role="status" hidden></p>
        <div id="channel-empty" hidden>
          <h2>Bu seçimle eşleşen video bulunamadı.</h2>
          <p>Başka bir sözcük deneyin veya tüm videolara dönün.</p>
          <button type="button" id="channel-reset">Tüm videoları göster</button>
        </div>
        <section class="channel" aria-label="Video oynatıcı ve izleme listesi">
          <div class="channel-view" id="channel-view" tabindex="-1" aria-labelledby="channel-title">
            <div id="channel-stage"></div>
            <h2 id="channel-title" tabindex="-1"></h2>
            <div class="channel-links">
              <p id="channel-policy">Oynattığınızda <a href="gizlilik.html#youtube">YouTube’a bağlanırsınız</a>.</p>
              <button id="channel-alt" type="button" hidden>YouTube ile oynat</button>
              <button id="channel-stop" type="button" hidden>Oynatıcıyı kapat</button>
              <a id="channel-watch" href="${youtube}" target="_blank" rel="noopener noreferrer">YouTube’da aç ↗</a>
            </div>
            <div class="channel-hint">
              <div><h3>İzlerken düşünün</h3><p id="channel-question"></p></div>
              <a id="channel-practice" href="#kisa-dersler">İlgili ders →</a>
            </div>
            <details class="cinema-check" id="channel-review">
              <summary>İzledikten sonra kendinizi deneyin</summary>
              <div id="channel-activity"></div>
            </details>
          </div>
          <div class="channel-side">
            <div class="channel-label"><h2 id="channel-list-title" tabindex="-1">Video listesi</h2><span id="channel-count" role="status"></span></div>
            <ol id="channel-list" aria-labelledby="channel-list-title"></ol>
            <a href="#video-arsiv" id="channel-archive">Altyazılı ve metinli videolar →</a>
          </div>
        </section>`;

let withTranscripts = entry
  .replace(/<!-- navigation:start -->[\s\S]*?<!-- navigation:end -->/,
    () => `<!-- navigation:start -->\n    ${navigation()}\n    <!-- navigation:end -->`)
  .replace(/<!-- channel:start -->[\s\S]*?<!-- channel:end -->/,
    () => `<!-- channel:start -->\n${channelPanel}\n        <!-- channel:end -->`)
  .replace(/<!-- public-footer:start -->[\s\S]*?<!-- public-footer:end -->/,
    () => `<!-- public-footer:start -->\n    ${footer}\n    <!-- public-footer:end -->`)
  .replace(/<!-- home-lessons:start -->[\s\S]*?<!-- home-lessons:end -->/,
    () => `<!-- home-lessons:start -->\n        ${homeLessons}\n        <!-- home-lessons:end -->`)
  .replace(/<!-- lesson-catalog:start -->[\s\S]*?<!-- lesson-catalog:end -->/,
    () => `<!-- lesson-catalog:start -->\n      ${lessonCards}\n        <!-- lesson-catalog:end -->`);
for (const [card] of entry.matchAll(/<article class="video-card[\s\S]*?<\/article>/g)) {
  const filename = card.match(/<track kind="captions" src="(media\/[a-z0-9-]+\.vtt)(?:\?[^"]*)?" srclang="tr"/)?.[1];
  if (!filename) throw new Error('A video card is missing its Turkish caption track');
  const file = await readFile(new URL(filename, dist), 'utf8');
  const paragraphs = file.trim().split(/\r?\n\s*\r?\n/)
    .map((cue) => cue.split(/\r?\n/))
    .filter((lines) => lines.some((line) => line.includes(' --> ')))
    .map((lines) => {
      const marker = lines.findIndex(line => line.includes(' --> '));
      const text = lines.slice(marker + 1).join(' ').trim();
      const start = lines[marker].split(' --> ')[0].split(':').reduce((sum,part)=>sum*60+Number(part),0);
      if (!Number.isFinite(start) || start < 0) throw new Error('Invalid caption time in ' + filename);
      return text ? `<p data-start="${start}">${escape(text)}</p>` : '';
    }).filter(Boolean);
  if (!paragraphs.length) throw new Error(`Empty transcript: ${filename}`);
  const clean = card.replace(/<details class="video-transcript">[\s\S]*?<\/details>/, '');
  const end = clean.lastIndexOf('</div>');
  const transcript = `<details class="video-transcript"><summary>Türkçe metin dökümü</summary>${paragraphs.join('')}</details>`;
  withTranscripts = withTranscripts.replace(card, clean.slice(0, end) + transcript + clean.slice(end));
}
if (withTranscripts !== entry) await writeFile(new URL('index.html', dist), withTranscripts);

const urls = ['', ...pages.map((item) => `${item.name}.html`)];
await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${site}${path}</loc></url>`).join('\n')}
</urlset>
`);
await writeFile(new URL('robots.txt', dist), `User-agent: *\nDisallow: /api/\nSitemap: ${site}sitemap.xml\n`);
