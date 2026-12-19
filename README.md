# Tıklamadan Önce Düşün

Selçuk Üniversitesi Topluma Hizmet Uygulamaları dersi için geliştirilen, Türkçe ve mobil uyumlu dijital güvenlik eğitim platformu. Resmî proje adı **Güvenli Dijital Toplum: Toplum Geneli Siber Güvenlik Farkındalık Projesi**. Dersin kapsamı ve saha uygulaması için [uyum planına](docs/ders-uyum-plani.md) bakın.

[Siteyi aç](https://sibertoplum.omeratici.com/) · [Dersler](https://sibertoplum.omeratici.com/index.html#kisa-dersler) · [Eğitim oyunları](https://sibertoplum.omeratici.com/egitim-oyunlari.html)

## Bölümler

- **Ana sayfa:** İlk ziyarette doğrudan açılır. Kurgusal kargo SMS’inde iki kararı karşılaştırabilir, eğitim önerisi alabilir veya inceleme araçlarını kullanabilirsiniz. [Sayfa çalışma listesi](docs/sayfa-gelistirme-plani.md) her ekranın geliştirme sırasını ve kontrollerini içerir.
- **Başlangıç turu** gençler, ebeveynler ve 60 yaş üzeri için hazırlanan 54 senaryodan seçilen gruba uygun beşini sunar. Oyun puanı yalnızca o turdaki kararları gösterir.
- **Eğitim oyunları** 77 kurgusal vakayı yedi oyuna dağıtır. Gelen kutusu, bağlantı, arama, hızlı karar, profil, adım sıralama ve haber inceleme alıştırmaları içerir.
- **Kısa tekrar:** Yanlış cevaplanan senaryoları bu cihazda yeniden sunar; doğru tekrarları 1, 3 ve 7 gün arayla önerir. Tekrar puanı ön/son teste katılmaz.
- **Karar provası** 12 olayda şüpheli işareti bulmayı, bağımsız doğrulamayı ve güvenli bir adım seçmeyi öğretir.
- **[Yanlış kararın sonucu](https://sibertoplum.omeratici.com/index.html#laboratuvar)** altı kurgusal senaryoda, aynı bilgilerle iki farklı kararın sonucunu karşılaştırır. “Tekrar dene” aynı koşulları korur. “Koşulları değiştir” mesajı değiştirmeden başka bir doğrulama sonucu sunar. Tamamlanma sayısı yalnızca açık sayfada tutulur.
- **Bağlantı ve QR inceleme:** Girilen adresi açmadan ana alan adını, alt alan adını ve dikkat gerektiren yapısal işaretleri açıklama. QR görseli cihazda okunur. Varsayılan akışta canlı sorgu yapılmaz; isteğe bağlı yardımcı servis bilinen tehdit listesi sorgusu ekler. Hiçbir sonuç güvenlik garantisi vermez.
- **Şüpheli mesaj ve ekran görüntüsü inceleme:** SMS veya e-postadaki acele, ödeme, kod ve bağlantı gibi işaretleri açıklayan cihaz içi kural motoru. Seçilen ekran görüntüsünden Türkçe yazı yerel OCR ile alana aktarılabilir; kullanıcı metni gözden geçirip incelemeyi kendisi başlatır. Metin ve görsel gönderilmez veya saklanmaz; sonuç dolandırıcılık hükmü değildir.
- **Dijital Güvenlik Rehberi:** Türkçe soruları küratörlü konu bankasıyla eşleştiren, ilgili site içeriğini kaynak gösteren yerel chatbot. Konu bulunamazsa bunu söyler. Üretken yapay zekâ veya canlı virüs tarayıcısı değildir.
- **Öğrenme yolu** bireysel çalışmada bir kargo SMS’ini inceleme, kısa video veya metin dökümü ve karar provası sunar. Saha oturumunda ön test, dört ortak ders ve son testin ardından isteğe bağlı geri bildirime yönlendirir. Test işaretleri kişisel hatırlatmadır, form teslimini doğrulamaz. Ortak derslerin ilerlemesi açık sekmede izlenir.
- **[Kısa dersler](dist/index.html#kisa-dersler)** bölümünde herkes için 6, gençler, ebeveynler ve 60 yaş üzeri için dörder olmak üzere 18 ders bulunur. Konu arayabilir, hedef kitleye göre süzebilir, seviyeyi seçebilir ve yarım bıraktığınız derse dönebilirsiniz. Görsel ve ses atölyeleri ile ortak eğitime ayrı sekmelerden ulaşırsınız. Her derste üç ipucunu inceleyip iki durumda karar verir, gerekçenizi seçer ve gerekirse yeni bir örnekle tekrar edersiniz. Dört ortak derste ilk karar ipuçlarından önce alınır. İlerleme yalnızca açık sekmede tutulur ve saha ölçümüne gönderilmez.
- **Kişisel başlangıç:** “Bana eğitim öner” ile başlayan dört isteğe bağlı soru konuya, kullanım alanına, yaş grubuna ve içerik biçimine göre ders, video ve uygulama önerir. İsteğe bağlı kalıcı kayıt yalnızca konu ve içerik biçimi tercihini içerir.
- **Eğitim videoları** kanal ve site arşivini tek listede birleştirir. Başlık, konu ve Türkçe metinde arama yapılabilir. Site kopyalarında Türkçe, İngilizce, basitleştirilmiş Çince, Hintçe, İspanyolca ve Modern Standart Arapça altyazı vardır. Türkçe metinde bir zaman düğmesi seçildiğinde oynatma o saniyeden başlar.
- **Medya doğrulama laboratuvarı:** Üç kurgusal video/ses iddiasında kaynak, tarih ve bağımsız kanıtı sorgulatır. Content Credentials kavramını açıklar; dosya imzası doğrulaması veya kesin sahte içerik tespiti yapmaz.
- **Çevrimiçi değerlendirme:** Ön test, son test ve geri bildirim için sayfa içinde Google Forms formları. Her gönderim aynı oturum koduyla ekip erişimli Google Sheets dosyasına ulaşır. Oyun puanları bu ölçüme katılmaz.
- **Önceki yerel raporlar:** Önceki sürümde cihazda kalmış toplu sonuçlar CSV olarak indirilebilir. Uyumlu CSV dosyaları tarayıcıda birleştirilebilir.
- **Oturumsuz ilerleme:** Hesap gerektirmez. Oyun puanı, tekrar planı, öğrenme adımları ve metin tercihi JSON yedeğiyle cihazlar arasında kullanıcı tarafından taşınabilir. Gerçek giriş ve otomatik eşitleme henüz yoktur.
- **Acil yardım:** Bağlantı açma, kod paylaşma, kart bilgisi girme veya para gönderme durumlarında ilk adımlar ve Türkiye’deki resmî başvuru kanalları.

Gerçek hesap desteğinin hangi koşullarda ekleneceği [oturum stratejisinde](docs/oturum-stratejisi.md) açıklanır.

## Çalıştırma

Temel site için Node.js 18 veya üstü yeterlidir; harici npm paketi, üyelik, veritabanı ve backend gerekmez. İsteğe bağlı canlı tehdit sorgusu, yayında ayrı bir PHP uç noktası kullanır.

```sh
npm start
```

Tarayıcıda <http://127.0.0.1:8766> adresini açın. `npm test` içerik ve temel akış kontrollerini çalıştırır. Statik yayın dizini `dist/` klasörüdür. Bu depodaki kaynak kodu güncellemek siteyi kendiliğinden yayına almaz. Bağımsız yardım, araç ve bilgi sayfalarını, site haritasını ve video dökümlerini yeniden üretmek için `npm run build:pages` çalıştırın.

### Canlı yayın

Yayın paketi hazırlanırken `npm run build:release` komutunu çalıştırın. Komut, ana sayfa ve bilgi sayfalarındaki son güncelleme tarihini Türkiye saatine göre aynı tarihe ayarlar. Geliştirme sırasında `npm run build:pages` kullanıldığında son yayın tarihi korunur.

Site [sibertoplum.omeratici.com](https://sibertoplum.omeratici.com/) adresinde Plesk üzerinden statik olarak yayımlanır. HTTP istekleri HTTPS'ye 301 ile yönlendirilir. Yeni sürüm için `npm test` çalıştırın, ardından `dist/` içeriğini alt alan adının web köküne yükleyin. `dist/web.config`, Windows/IIS sunucusunda video, altyazı, SVG ve yerel OCR dosyalarının doğru içerik türüyle sunulmasını sağlar. Yükleme arşivini web kökünde bırakmayın. GitHub'a gönderim otomatik yayın yapmaz.

OCR akışını gerçek mesaj kullanmadan denemek için `tests/ocr-sample.png` içindeki kurgusal metni seçebilirsiniz.

Yeni senaryo hazırlamak için `tools/senaryo-editoru.html` dosyasını ekip bilgisayarında açın. JSON'u indirdikten sonra `node scripts/add-scenarios.mjs DOSYA.json --check` ile doğrulayın, ardından `--check` olmadan depoya ekleyin ve `npm test` çalıştırın. Bu yerel içerik aracı bir oturum açma veya yetki sistemi değildir; dışa aktarılan senaryolar yayımlanmadan önce ekipçe incelenmelidir.

### İsteğe bağlı canlı tehdit sorgusu

Varsayılan `npm start` yalnızca statik siteyi çalıştırır. Ders kapsamında kullanılacak ayrı bir Google Safe Browsing API anahtarı edinildiğinde, yerel yardımcı servis `SAFE_BROWSING_API_KEY` ortam değişkeniyle `npm run start:reputation` komutuyla başlatılabilir. Bu servis yalnızca `127.0.0.1` adresinde dinler ve genel internete açık yayın için hazırlanmış değildir. Canlı Plesk/IIS yayını için `dist/api/reputation.php` kullanılır. Anahtar, web kökünün bir üstündeki `sibertoplum-private/safe-browsing.key` dosyasında tutulur; kaynak koda, `dist/` içine veya GitHub deposuna konmaz. PHP ve cURL açık olmalı, özel anahtar dosyası PHP tarafından okunabilmelidir. Hız sınırı ve yalnızca adres özeti içeren geçici önbellek PHP'nin geçici dizininde tutulur. Uç nokta sorguları dakikada 15 ile sınırlar ve Google'ın döndürdüğü önbellek süresini uygular.

Kullanıcı önce adresi cihazında inceler. Canlı sorgu için ayrıca onay verir ve ayrı düğmeye basar. Sunucu kullanıcı adresini **açmaz**; yalnızca sabit Google API adresine sorgu gönderir. `?` parametreleri ve `#` bölümü çıkarılır, ancak yol bölümünde kişisel bilgi varsa kullanıcı bunu da silmelidir. Google'ın listesinde eşleşme olmaması güvenlik garantisi değildir. [Safe Browsing kullanım koşulları](https://developers.google.com/safe-browsing/terms) ve [API açıklaması](https://developers.google.com/safe-browsing/reference/rest/v5/urls/search) kurulumdan önce gözden geçirilmelidir. Anahtar yapılandırılmadan canlı sorgu etkinleşmez.

VirusTotal raporları, kullanıcı onayıyla ayrı bir [Cloudflare Worker](deployment/virustotal/README.md) üzerinden sorgulanır. API anahtarı Worker ortamında gizli değişken olarak saklanır.

### YouTube videoları

[Eğitim videoları](https://sibertoplum.omeratici.com/index.html#egitim-videolari) sayfasında kanalın herkese açık son 15 yayını site arşiviyle birlikte listelenir. Aynı kaydın iki sürümü varsa tek satırda gösterilir ve site kopyasına öncelik verilir. Videoyu YouTube’da herkese açık yayımlayın ve yerleştirmeye izin verin. Sitede yeni bir MP4, API anahtarı veya elle güncelleme gerekmez. YouTube akışı güncellendikten sonra ilk ziyaretçi, 15 dakikalık sunucu önbelleği dolduğunda yeni listeyi alır. Sayfa açık kalmışsa yenileyin.

- `dist/api/kanal.php` yalnızca tanımlı kanaldan liste ve kapak alır. PHP, cURL, SimpleXML ve yazılabilir geçici dosya dizini kullanır. Ağ hatasında son başarılı listeyi bir güne kadar korur.
- `dist/kanal.js` oynatma düğmesine basılınca gizlilik etkin YouTube oynatıcısını açar. Yerleştirme engellenirse “YouTube’da aç” bağlantısı kullanılabilir.
- Statik önizleme ve kanal erişim hataları için `video-data.js` içinde bir yedek seçki bulunur. `npm start` bu seçkiyi gösterir. Gerçek akışı yerelde sınamak için `php -S 127.0.0.1:8863 -t dist` çalıştırın.
- Yeni YouTube yayınları yerel arşive otomatik kopyalanmaz. `#video-arsiv` yalnızca metinli videoları açar. Doğrudan bağlantılar yerel videolar için `#video-<ad>`, kanal videoları için `#video-yt-<kimlik>` biçimindedir.
- `dist/video-data.js` içinde konu, kapak çizimi ve karar provası eşleşmeleri bulunur. `caseId` mevcut soru bankasından bir örnek seçer. Yeni ve henüz eşleştirilmemiş yayınlarda genel düşünme sorusu gösterilir. Cevaplar saha puanına eklenmez. İsteğe bağlı zorluk değerlendirmesi tarayıcıda kalır.

### Saha ölçümünü yerelde deneme

GitHub kopyasındaki örnek Apps Script dosyaları, başlangıç oyunlarındaki soruları kullanır. Otomatik testler için Google hesabı gerekmez. Gerçek saha soruları, cevap anahtarları ve ekibin yanıt tablosu depoya eklenmez. Ekip bilgisayarında özel betikler mevcutsa testler ve prova bunları kullanır.

Google’a yanıt göndermeden denemek için `npm run preview:v43` komutunu çalıştırın ve [yerel provayı](http://127.0.0.1:8794/index.html?olcum=v43&oturum=test#olcme) açın. Bu moddaki kayıtlar sunucu kapanınca silinir. Normal `npm start` ile açılan standart değerlendirme ise gerçek Google formlarını kullanır. [Prova kılavuzu](docs/v43-saha-prova.md)

## Veri ve çevrimdışı kullanım

Çevrimiçi ölçümde ad, e-posta veya telefon istenmez. Standart ön testte yaş grubu ve cihaz türü isteğe bağlıdır. Oyun puanları, tekrar planı, metin boyutu tercihi, öğrenme yolu işaretleri ve rastgele saha oturum kodu bu tarayıcıda saklanır. Katılımcı test veya geri bildirim formunu gönderdiğinde yanıtları ve oturum kodu proje ekibinin sınırlı erişimli Google Sheets tablosuna yazılır. Mesaj inceleme, OCR ve chatbot girdileri tarayıcıda işlenir. İsteğe bağlı bağlantı sorgusu için ayrıca onay alınır.

İlk çevrimiçi açılıştan sonra temel sayfalar ve oyunlar servis çalışanı ile çevrimdışı kullanılabilir. Çevrimiçi değerlendirme formları internet bağlantısı gerektirir. OCR motoru ve Türkçe dil dosyası ilk kullanımdan sonra önbelleğe alınır. Çevrimdışı gösterim için MP4 videolar önceden indirilebilir. Tarayıcıda servis çalışanı için HTTPS veya localhost gerekir.

## Kod yapısı

| Dosya | Görev |
| --- | --- |
| `dist/index.html`, `dist/style.css`, `dist/portal.css`, `dist/stitch-theme.css`, `dist/portal.js` | Sayfalar, platform görünümü, Stitch tasarım uyarlaması, menü ve video filtresi |
| `design/stitch-2026-11-22/` | Stitch ekran görüntüleri ve tasarım sistemi kaynakları |
| `dist/data.js`, `dist/app.js` | Kategori oyununun içerik ve akışı |
| `dist/extra-scenarios.js`, `content/extra-scenarios.json`, `tools/` | Ekipçe hazırlanıp doğrulanan ek senaryolar ve yerel senaryo atölyesi |
| `dist/decision-data.js`, `dist/decision.js` | Karar provası |
| `dist/egitim-oyunlari.js`, `dist/oyun-*.json` | Yedi oyunun kuralları ve vaka havuzları |
| `dist/saha-oturumu.js`, `deployment/saha-formlari.example.gs`, `deployment/saha-v43.example.gs` | Çevrimiçi test oturumu, Google Forms ve Sheets özeti |
| `dist/report-merge.js` | Eski yerel ölçüm sonuçlarını dışa aktarma ve CSV birleştirme |
| `dist/message-analyzer.js`, `dist/image-ocr.js`, `dist/vendor/ocr/` | Cihaz içi mesaj açıklaması ve yerel Türkçe OCR |
| `dist/learning-path.js`, `dist/learning-path.css`, `dist/guest-progress.js` | Öğrenme yolları, sıradaki görev ve oturumsuz ilerleme yedeği |
| `dist/lessons-data.js`, `dist/lessons.js`, `dist/lessons.css`, `dist/media/lesson-art.svg` | Dersler, açıklamalı örnekler, karar akışı ve konu çizimleri |
| `content/icerik-paketi-2026-12.md` | Üç kitle için kısa video ve kaydırmalı gönderi metin taslakları |
| `content/altyazi/` | Beş dilde altyazı metinleri. `python scripts/build-subtitles.py` WebVTT dosyalarını üretir ve oynatıcılara bağlar. |
| `content/uretim/2026-12/` | Üç Shorts videosu, Ludo ses dosyaları, altyazılar ve kaydırmalı gönderi görselleri |
| `dist/media-lab.js` | Kurgusal medya doğrulama örnekleri |
| `dist/chatbot-data.js`, `dist/chatbot.js` | Türkçe rehberin düzenlenebilir yanıt bankası ve yerel soru eşleştirmesi |
| `dist/lab-scenarios.js`, `dist/practice.js`, `dist/laboratuvar.css`, `dist/practice.css` | Laboratuvar, taktik rehberi ve eylem önerileri |
| `dist/url-inspector.js` | Adres ayrıştırma ve cihaz içinde QR okuma |
| `dist/service-worker.js`, `dist/manifest.webmanifest` | Temel çevrimdışı kullanım |
| `dist/media/` | Yerel MP4 videolar, WebVTT altyazılar ve posterler |
| `scripts/serve.mjs` | MP4 aralık isteklerini de destekleyen yerel sunucu |
| `scripts/reputation-service.mjs` | Anahtar varsa, yerelde isteğe bağlı Safe Browsing sorgusu |

İçerikteki kişi ve kurumlar kurgusaldır; örnek adresler tıklanabilir değildir. Harici yazılım olarak [jsQR 1.4.0](https://github.com/cozmo/jsQR) (Apache-2.0), [Mozilla Public Suffix List](https://publicsuffix.org/list/) (MPL 2.0), [Tesseract.js 7.0.0](https://github.com/naptha/tesseract.js) ve core (Apache-2.0) ile Türkçe dil verisi kullanılır. Dil paketinin bildirilen lisansı MIT, kaynak modelin lisansı Apache-2.0'dır. OCR lisans metinleri `dist/vendor/ocr/` içindedir. İçerikte yararlanılan kurumsal kaynaklar sitenin alt bölümünde bağlantılıdır. Eğitim videoları bu proje kapsamında daha önce üretilen yerel dosyalardır. Saha uygulaması için [pilot kontrol planı](docs/saha-pilotu.md) hazırdır.

## Ölçüm paneli

[Panelin kurulumu, veri kapsamı ve güncellenmesi](tools/olcum-paneli/README.md) özel ekip çalışması içindir. Canlı panel yalnızca erişim dosyasıyla açılır. Katılımcı kayıtlarını ve panel çıktılarını web dizinine veya Git deposuna eklemeyin.
