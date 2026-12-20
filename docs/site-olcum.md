# Site içi ölçüm ve ekip paneli

Ön testin 10 yanıtı kaydedilince **Son teste geç** düğmesi açılır. Puan barajı yoktur. Dört ortak ders isteğe bağlıdır. Paneldeki ders sayısı yalnızca son teste geçmeden önce sunucuya kaydedilen dersleri gösterir. İki test arasındaki fark tek başına eğitim etkisini göstermez.

## Yerel deneme

Ön testten sonra önerilen dört ders, o konudaki doğru sayısı azdan çoğa sıralanır. Yarım kalan ortak derse devam önerisi önceliklidir. “Eğitimi atla ve son teste geç” seçeneği puan ve ders koşulu olmadan kullanılabilir. Ders yanıtları test puanını değiştirmez. Saha grubunda panel, her iki ana grupta da ilk 15 eşleşmiş oturuma ilerlemeyi gösterir. Bu hedef istatistiksel yeterlilik ölçütü değildir.

**Ders katılımı** ekranı, ön ve son testi aynı oturumda tamamlayanları 4, 0 ve 1–3 ders olarak ayırır. “Doğrudan” grubu son testten önce tamamlanmış ortak dersi olmayanları ifade eder. Yarım bırakılan dersler süreye dahildir. Tamamlanan ders sayısını artırmaz. Yarım testler ve ders sayısı bilinmeyen oturumlar karşılaştırma dışındadır. Geri bildirim şartı yoktur.

Sınıfı, ölçüm sürümünü, çalışma grubunu ve tarih aralığını seçebilirsiniz. Değişim farkı, dört ders grubunun ortalama puan değişiminden sıfır ders grubunun ortalama puan değişimi çıkarılarak hesaplanır. Bir grup boşsa fark gösterilmez. **Oturumları incele** ilgili kayıtları açar. **Raporu indir** ile oturum kodu içermeyen grup özeti alınabilir.

**Ders süresi** yeni katılım onayıyla açılan oturumlarda ön testten sonra ölçülür. Ortak ders sonucuna ulaşınca veya son teste geçilince ölçüm biter. Sekme odak dışındayken ve 90 saniyelik hareketsizlikten sonra sayaç durur. Tarayıcı ders başına birikimli saniyeyi yaklaşık 15 saniyede bir ve dersten ayrılırken gönderir. Sunucu en yüksek değeri saklar. Kapanma veya çevrimdışı kullanımda son saniyeler eksik kalabilir. Kişisel dersler izlenmez.

Grup süreleri eşleşmiş oturumları, ders kırılımı ise ön testi bitirenlerin o dersteki kayıtlarını kapsar. Süresiz eski kayıtlar (—) ortalamaya girmez. Yeni oturumda ders açılmadan geçilmişse toplam 0 sn olur. Süre, puan veya katılım koşulu değildir.

Node.js 18+ ile PHP 8+, PDO ve pdo_sqlite kurulu olmalı. `npm start` web kökü olarak yalnızca `dist` dizinini kullanır. İlk çalıştırmada özel soru dosyasından, o yoksa örnek sorulardan bir başlangıç bankası oluşturur. Mevcut veritabanının üzerine yazmaz.

- [Deneme oturumunu açın](http://127.0.0.1:8811/index.html?oturum=test#olcme). Saha bağlantısında `oturum=test` parametresini kaldırın. Pilot için `oturum=pilot` kullanın.
- [Ölçüm paneline](http://127.0.0.1:8811/panel.php) `outputs/panel/Panel-Erisim.txt` ile girin. Bu dosyayı paylaşmayın veya siteye yüklemeyin. Bu adres eski yerel Sheets okuyucusundan ayrıdır.
- **Canlı takip** ekranında Teknik deneme, Pilot veya Saha grubunu seçin. Liste açıkken 15 saniyede bir yenilenir. Bağlantı kesilirse son okuma zamanını kontrol edin. Başlayan kişi sayısı yerine oturum sayılır. Kayıt kodu katılımcının oturum açma anahtarı değildir.
- **Sınıf oluştur** ile kişisel bilgi içermeyen bir etiket girin. Bağlantı ve QR seçili grubu, sınıfı ve soru sürümünü korur. Bilgisayardaki 127.0.0.1 bağlantısı yalnız o bilgisayarda çalışır. Öğrencilere sunucudaki panelde üretilen bağlantıyı verin.
- **Genel bakış** ve **Detaylı analiz** tamamlanmış ön testleri kullanır. Puan değişimi için son testin de bitmesi gerekir. İsteğe bağlı geri bildirimi eksik olanlar eşleşmiş puanlara dahildir. CSV çıktısı Excel ile açılır.
- **Soru kalitesi** yaklaşık aktif yanıt sürelerini ve son kayıtları gösterir. Süreler katılımcı tarayıcısından gelir. Açık sekmeler, yenileme ve bağlantı kesintisi ölçümü etkileyebilir. Bekleme oranı kesin terk oranı değildir.
- **Soru bankası** her konu için ikişer sorudan oluşan A ve B setlerini korur. Bir soru değiştirildiğinde yeni sürüm oluşur. Aynı konumdaki sorunun konusunu ve öğrenme hedefini koruyun. Önceki sürümler ve açık oturumlar etkilenmez. Yeni sınıfları güncel sürümde açın.

## Kurulum ve geçiş

1. `npm run build:release` ve `npm run olcum:setup` çalıştırın. Saha için gerçek banka kullanıldığını kontrol edin. Kurulum sırasında `deployment/saha-v43.gs` yalnızca yerel soru kaynağı olarak okunur. Çalışma sırasında Google hesabı, uygulama betiği veya tablo bağlantısı gerekmez.
2. Web köküne `dist` içeriğini yükleyin. Web kökünün kardeşi `sibertoplum-private` dizinine yalnızca `bank.json` ve `olcum-site.bin` dosyalarını ayrı aktarın. `TOD_PRIVATE_DIR` ile web kökü dışında başka bir yol tanımlanabilir. Yerel veritabanını, anahtarı veya önceki panel çıktısını dağıtmayın. Panel değişikliğinde şifreli paketi yeniden oluşturup eşzamanlı güncelleyin.
3. Sunucuda veritabanına özel `TOD_DSN` (örneğin `mysql:host=localhost;dbname=tod;charset=utf8mb4`), `TOD_DB_USER` ve `TOD_DB_PASSWORD` ortam değişkenlerini ayarlayın. İlk kurulumda tablo oluşturma yetkisi gerekir. Ortam değişkeni olmayan Plesk kurulumunda yalnız web kökü dışındaki özel dizinde `olcum-mariadb.txt` oluşturulabilir. UTF-8 (BOM olmadan) üç satıra sırasıyla veritabanı adını, kullanıcı adını ve parolayı yazın. Yalnızca localhost:3306 ve belirtilen veritabanıyla sınırlı hesap kullanın. Bu dosyayı Git’e veya arşive eklemeyin. Öncelik TOD_DSN, ardından özel MariaDB dosyasıdır. Yapılandırma hatasında SQLite’a geçiş yapılmaz. SQLite tercih edilirse yazılabilir özel dizin ve `TOD_SQLITE=1` gerekir. Ortam değişkeni tanımlanamayan Plesk kurulumlarında aynı ayarı özel dizinde `olcum-sqlite.enabled` dosyasıyla etkinleştirebilirsiniz. Üretimde yapılandırma yoksa API kayıt yapılmış gibi davranmaz. HTTPS ve aynı kaynak gereklidir. Kayıt endpoint'i için barındırma katmanında istek sınırı belirleyin.
4. `npm test` ve `npm run test:olcum` çalıştırın. İkinci komut geçici bir SQLite veritabanı kullanır. MySQL denemesini yalnız ayrı, boş bir test şemasında `TOD_TEST_DSN` ile çalıştırın. Üretim bağlantısı kullanmayın.
5. Yayına geçerken önce özel dosyaları ve API'yi hazırlayın. Teknik deneme grubunda bir oturumu yarıda bırakın, diğerini 10 ön soru, dört ders, 10 son soru ve dört geri bildirimle bitirin. Panelde aynı kodun yalnız bir kez sayıldığını, 24 yanıtı, puanları ve saha grubundan ayrımı kontrol edin. Tarayıcı kapalıyken gönderim yapılmaz. Bekleyen kaydın iletilmesi için aynı tarayıcıda aynı bağlantıyı tekrar açın.
6. Eski Forms ve Sheets verileri yeni ölçüme karışmaz. Önceki paylaşımlardaki doğrudan Forms adreslerini ve veri saklama süresini proje sorumlusuyla ayrıca gözden geçirin. Veritabanı yedekleriyle yerel profil birbirinden bağımsızdır. Tarayıcıyı temizlemek veya yeni katılımcı seçmek sunucu kayıtlarını silmez.
