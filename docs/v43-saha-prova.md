# Tıklamadan Önce Düşün • v43 saha provası

19 Aralık 2026 · Güvenli Dijital Toplum ekibi

GitHub kopyasındaki [örnek betik](../deployment/saha-v43.example.gs), başlangıç oyunlarındaki sorularla çalışır. Yerel prova ve otomatik kontroller için kullanın. Gerçek sorular ve cevapları ekipte tutulur.

## Güncel ölçüm

[Değerlendirme sayfası](https://sibertoplum.omeratici.com/index.html#olcme) doğrudan on soruluk sürümü açar. Her oturumda bir ön test, ortak eğitim, karşı setten bir son test ve isteğe bağlı geri bildirim bulunur. İki testteki beşer soruluk bölümlerde her beceriden bir örnek yer alır.

Ekip tablosunda **Özet SAHA** asıl ölçümü, **Özet PILOT** pilotu, **Özet TEST** teknik denemeleri gösterir. Her özette 2. satırdaki çift sayısını ve 4. satırdaki eşleşmiş ön test, son test ve farkı izleyin. **Kontrol** sayfası form başına ham sayıları verir. Yanıt tablosunu ve düzenleme bağlantılarını paylaşmayın.

Aynı Apps Script projesinde eski deneme ile birlikte çalışan on soruluk modül kendi ayar anahtarını ve ayrı tetikleyicilerini kullanır. Canlı kurulumda onSorulukKontrol yalnızca durumu okur. Gerektiğinde onSorulukOzet raporları yeniden hesaplar. Aşağıdaki bağımsız proje kurulumu mevcut canlı formların üzerine uygulanmaz.

## Kullanım

| Amaç | Yerel adres veya komut |
| --- | --- |
| Web uygulaması | `npm start` ile varsayılan 8766 numaralı kapıda çalışır. `index.html#kisa-dersler` ders kataloğunu açar. |
| Ortak dört ders | `index.html#ders-ortak-oltalama` mesaj, doğrulama, hesap ve para adımlarını sırayla açar. Diğer dersler kişisel çalışmadır. |
| Google’a veri göndermeden prova | `npm run preview:v43` ve [yerel deneme](http://127.0.0.1:8794/index.html?olcum=v43&oturum=test#olcme). Yalnız TEST kodu ile örnek yanıt girin. Aynı kodu ikinci deneme için kullanmayın. |
| Prova raporu | [127.0.0.1 üzerinde rapor](http://127.0.0.1:8794/rapor). Yenileyerek son gönderimleri görün. Yanıtlar yalnızca bu Node işleminin belleğinde tutulur. Süreç kapanınca rapor sıfırlanır. |
| Otomatik kontroller | `npm test`. Node 18 veya üstü yeterli. Gerçek katılımcı verisi, Google erişimi veya API anahtarı gerektirmez. |

Prova sayfası özel bir geliştirme sunucusu kullanır. Kurulum dosyası, cevap anahtarı ve prova sunucusu hiçbir zaman sitenin yayın dizinine girmez. `dist` altındaki standart form ekranı gerçek Google Forms kullanır. Bağlantı açılınca Google'a kod ve sürüm gidebilir. Prova için yukarıdaki 8794 adresini kullanın.

## İçerik incelemesi

Her ekip üyesi ilk olarak yalnız olay metnini okusun. İlk güvenli adımı ve gerekçesini birbirinden bağımsız yazsın. Ardından olası yanıtları karşılaştırsın. Birden çok güvenli yol varsa koşulu belirginleştirin veya geçerli sıralamaları genişletin. Aynı isteği iki kez düşündüren seçenekleri düzeltin.

- Başlangıç turu her grupta iki temel, iki orta, bir ileri örnek içerir. Yanlış cevaplar ilgili derse ve 1, 3, 7 günlük yerel tekrar düzenine bağlanır. Tekrar sırasında başka senaryo kullanıldığında plan asıl soru üzerinden ilerler.
- 18 dersin her biri önce karar, kısa karşılaştırma, yeni durum ve gerekçe içerir. Yardımdan sonraki tekrar ilk yanıtı değiştirmez. Bu denemeler yalnız açık sayfada tutulur, sayfa yenilenince sıfırlanır. Ortak yolda yeni bir kullanıcı kodu açılınca önceki kişinin ders durumunu yeniden kullanmayın.
- 12 karar öyküsü ve altı sonuç senaryosu vardır. Yedi oyunda ana vaka sayıları gelen kutusu 16, bağlantı 15, ses dökümü 6, haber 8, profil 6, sıralama 6 ve hızlı karar 20'dir. Ses oyunu kurgusal metin dökümleriyle çalışır.
- Aşama çubuğunda ön test, ortak eğitim, son test ve geri bildirim arasında geçiş yapılır. Konum göstergesi gönderim onayı vermez. Bir formu açıp göndermeden başka adıma geçin ve geri dönün. Aynı sekmede yanıtların korunmasını ve yeni katılımcıda temizlenmesini kontrol edin. Sayfa yenilendiğinde form tekrar kendiliğinden yüklenmemeli.
- Eski sekiz soruluk taslaklar için yeni bir Apps Script projesi kullanın. Yeni bağlantı dosyasında `itemsPerTest` değeri 10 olmalıdır. Eski ve yeni sonuçları birleştirmeyin.
- v43 ön ve son testleri onar ayrı maddeden oluşur. İki bölümde beşer soru vardır. Her doğru yanıt 10 puandır. “Emin değilim” ayrı sayılır ve puan kazandırmaz. Her becerinin hem işaretini hem davranışını sorgulayın. İki formdaki metin uzunluğu, sözcükler ve çeldiricilerin benzerliği için ekip incelemesi gereklidir. Testlerden önce cevap anahtarını veya geri bildirimli alıştırmaları göstermeyin.

## Ayrı Google kurulumu

1. Kısıtlı erişimli ayrı bir Apps Script projesinde ekibe özel "saha-v43.gs" kullanılır. Önceki v42 betiğini ("saha-formlari.gs"), eski bağlantıları ve sonuç tablosunu koruyun. Yeni proje kendi form ve çalışma kitabı kimliklerini Script Properties içinde tutar.
2. `setup43` bir tablo ve başlangıçta yayımlanmamış beş form hazırlar. Tetikleyiciler aynı projede ikinci çalıştırmada çoğaltılmaz. Yarım kalan formda veri varsa kurulum durur. Yarım formu incelemeden proje ayarlarını veya kimlikleri silmeyin.
3. Gönderimden sonra `refresh43` form öğesi kimlikleriyle yanıtları okur. Tetikleyici kesilirse bu işlev tekrar çalıştırılabilir. Ham yanıt sekmeleri üzerindeki elle yapılan değişiklikler Forms yanıtını güncellemez. Çekilme taleplerinde proje veri yönetimi kurallarına göre hem Forms kaydını hem Sheets kopyalarını ele alın.
4. Kurulum günlüğünde beş katılımcı bağlantısını içeren JSON bulunur. Yalnız form adresleri, soru sayısı ve sürümü içeren dosyanın adı `saha-v43.json` olmalıdır. Bağlantıları paylaşıma hazır olana kadar ekip içinde tutun. Cevap anahtarı, düzenleme bağlantıları, erişim izinleri ve bireysel yanıtlar web sitesine konulmaz.
5. Ekip, kurum izinlerini, aydınlatmayı, saklama süresini ve erişim sınırlarını doğrulasın. Yeni formlarda yanıt özetini paylaşmayı, e-posta toplamayı ve tek yanıta zorlamayı kapalı tutun. Katılımcı erişimini hedef grupla sınırlandırın. Editör erişimini katılımcıya vermeyin. Yalnızca onaylanan kapsamda formları yayımlayın. Yayına hazır olduğunda güncel yapılandırmayı web kökünde ayrı `saha-v43.json` olarak sağlayın. Eski `saha-formlari.json` yerinde kalır.
6. Gerçek v43 deneme bağlantısında `index.html?olcum=v43&oturum=test#olcme`, pilotta `index.html?olcum=v43&oturum=pilot#olcme`, asıl sahada `index.html?olcum=v43#olcme` kullanın. Sürüm parametresi olmayan giriş v43’ü kullanır. Önceki beş soruluk oturumlar için `index.html?olcum=v42#olcme` adresi korunur. Eksik v43 yapılandırması sessizce v42'ye yönlenmez. Eski kodları yeni sürüme taşımayın.

## Doğrulama

- Yeni kodun ilk rastgele karakteri, ön ve son testin sırasını belirler. TEST-AAAAAAAAAAAA ön A ve son B, TEST-BAAAAAAAAAAA ön B ve son A seçer. Bunlar yalnızca prova içindir. Üretim kodunu paylaşmayın. İkinci cihazda aynı sürüm, aynı çalışma türü ve tam kodu kullanın.
- Her gönderimde formun onay ekranını ve tabloda ilgili yanıtı görün. Yalnızca formu açmak bu adımı tamamlamaz. Bir ön testte 3 doğru, bağlı son testte 5 doğru kullanın. Özet 30 ve 50 puan, fark +20 yüzde puan olmalıdır. Geri bildirimin ilk maddesi açıklığı ölçer. Olumlu yanıtlar “Çok açıklayıcı” ve “Açıklayıcı”dır.
- Ön testten önceki son yanıt, yanlış sıradaki form, yinelenen yanıt, eksik madde, eksik katılım ve yanlış sürüm yeni çift oluşturmamalıdır. Sayfayı yenileyin, kodu geri yükleyin, farklı bir cihazda aynı sırayı deneyin. Geçersiz kod sayısı Kontrol sekmesine gider.
- Özet TEST, Özet PILOT ve Özet SAHA ayrıdır. Payda geçerli ön testlerdir. Ortalama fark yalnız eşleşmiş çiftlerden hesaplanır. Hangi sürümün hangi tarih aralığını kapsadığını raporda belirtin. “Emin değilim” sıfır puandır ve yanlış karardan ayrı gösterilir. Her dersin tamamlandığı Google Forms yanıtlarından çıkarılamaz.
- Gerekirse yeni v43 davetlerini durdurun, yeni formlarda yanıt alımını kapatın, mevcut veriyi saklayın. v43 bağlantı yapılandırmasını yayından çekin. v42 adresini ve tablo bağlantısını önce TEST koduyla doğrulayın. Web sürümünü geri döndürürken eski HTML ve veri dosyalarını birlikte yükleyin, servis çalışanının önbellek adını benzersiz yeni bir sürüme taşıyın. Form sekmelerini silmeyin.

## Dokuz gönüllüyle saha denemesi

Danışman ve kurum izni doğrulandıktan sonra kampüsten üç yetişkin öğrenci, topluluk üzerinden üç ebeveyn ve üç 60 yaş üstü gönüllü davet edin. Her kişi kendi telefonunda katılsın. Yaş ve cihaz bilgileri isteğe bağlıdır. İnceleme sırasında katılımcının adını, gerçek mesajını, hesabını veya telefon ekranını kaydetmeyin. Gönüllü ayrılma ile teknik kesintiyi farklı kaydedin.

| Yaklaşık süre | Moderatörün kontrolü |
| --- | --- |
| 2 dakika | Gönüllülüğü ve veri akışını açıklayın. Yeni PILOT kodunu kontrol edin. |
| 5 dakika | Ön testi ipucu vermeden tamamlatın. Gönderimi doğrulayın. |
| 6 dakika | Ortak dört dersi aynı sırada uygulayın. Gerekçe seçimindeki duraksamaları izleyin. |
| 5 dakika | Aynı kodla karşı formu tamamlatın. Tabloya düştüğünü teyit edin. |
| 2 dakika | Dört maddelik geri bildirimi ve onay ekranını kontrol edin. |
| 2 dakika | Yeni bir durum gösterin. “İlk ne yaparsınız, neden?” diye sorun. |

Örnek aktarım görevi — “Semt atölyesi, ücretsiz malzeme teslimi için sizden aile kartınızın arkalı önlü fotoğrafını mesajla istiyor. Teslim tarihi daha önce açıklanan tarihle aynı.” İsteğin gereksiz bilgi içerdiğini ve önceden bilinen atölye hattından kontrol etmeyi kendi sözleriyle açıklayıp açıklayamadığını gözleyin. Süre baskısı kurmayın.

| Gözlem no | Grup | Yardımsız gönderim | Gerekçe açıklanabildi mi | Takıldığı adım | Teknik sorun / çekilme | Önerilen değişiklik |
| --- | --- | --- | --- | --- | --- | --- |

Bu satır düzenini yalnız ekip erişimindeki gözlem sekmesinde kullanın. Gözlemi oturum koduyla birleştirmeyin. 9 kişiden en az 8'inin yardımsız tamamlaması ve her gruptan en az 2 kişinin gerekçesini açıklaması pilot hedefidir. Gerekirse hatalı görülen maddeleri yenileyip tekrar test edin. Küçük pilot, formların bilimsel eşdeğerliğini kanıtlamaz. Gönüllü yedinci gün tekrarı cihaz içinde kalır.

Asıl saha hedefleri en az 30 doğrudan katılımcı, eşlenmiş sonuçlarda 20 yüzde puan artış ve %80 olumlu geri bildirimdir. Açıklık yüzdesini genel memnuniyet gibi sunmayın. Fiilî katılımı moderatör ayrıca sayar. Katılımcı hedeflerini gerçekleşen değerlerden ayrı verin.
