# Site ölçüm paneli

[Yeni veritabanı, çalıştırma ve panel kılavuzu](../../docs/site-olcum.md)

## Önceki Sheets sürümünün arşivi

Bu ekran, proje ekibinin iki sınırlı erişimli yanıt tablosunu aynı arayüzde incelemesi içindir. Analiz verileri sitenin web dizini dışında şifreli saklanır. Canlı erişim için yalnızca giriş sayfası herkese açıktır.

## Kullanım

- Proje kökünde `npm run panel:archive` çalıştırıp terminaldeki yerel bağlantıya gidin. Yerel sunucu yalnızca 127.0.0.1 üzerinde 8798 numaralı bağlantı noktasını kullanır. Bağlantıyı paylaşmayın.
- Sunucu olmadan son kopyayı açmak için `outputs/panel/Olcum-Paneli.html` dosyasını kullanın. Bu dosyayı açabilen herkes maskelenmiş verileri ve cevap anahtarını okuyabilir.
- **Veri kaynakları** içinde tabloyu açın. Google Sheets’te **Dosya → İndir → Microsoft Excel (.xlsx)** yoluyla aldığınız tam dosyayı seçip **Kopyayı güncelle** düğmesine basın. Dosyanın ait olduğu sürüm yeniden hesaplanır. Diğer sürüm ve Google tabloları değişmez. Dosya aktarımı otomatik eşitleme sağlamaz.
- **Saha**, **Pilot** ve **Teknik deneme** ayrı izlenir. Güncel sürümde saha verisi yoksa önce pilot, o da yoksa teknik deneme görüntülenir. Ana ekrandaki arşiv bağlantısı önceki saha kayıtlarını açar.
- **Raporu indir** ile seçili oturumları CSV olarak dışa aktarın veya ekrandaki raporu yazdırın. Oturum listesinin araması ve aşama filtresi CSV’ye de uygulanır. Veri kontrolü, seçili sürüm ve türün tamamını gösterir.

## Sayıların anlamı

Bir kod için geçerli ilk ön test bir oturumdur. Bu değer benzersiz ziyaretçi, sayfa görüntüleme veya gerçek kişi sayısı değildir. Yaş ve cihaz beyanları isteğe bağlıdır. Tarayıcıda kalan oyun puanları bu tablolara gelmez.

- Tamamlama oranı, son testi eşleşen oturumların geçerli ön testlere oranıdır. Geri bildirim ayrı izlenir.
- Puan farkı ve konulara göre başarı yalnızca iki testi de bulunan oturumlar üzerinden hesaplanır. 10 soruluk sürümde A ve B form sırası korunur. 5 soruluk arşiv ayrı değerlendirilir.
- Olumlu görüş, geçerli geri bildirimlerde eğitimi “Açıklayıcı” veya “Çok açıklayıcı” bulanların oranıdır. Eksik payda çizgi ile gösterilir.
- Soru analizi ve yanıt dağılımı seçilen aşamadaki geçerli cevapları gösterir. Konu grafiğine tıklayınca yalnızca eşleşen gruptaki seçenek sayıları açılır.
- Geçersiz, yinelenen ve yanlış sıradaki kayıtlar **Veri kontrolü** bölümünde sayılır. Son testten önce alınan, onayı ve seçenekleri geçerli geri bildirimler yalnızca toplu olarak ayrı gösterilir. Tarih filtresi oturumun ön test tarihini kullanır.

## Detaylı analiz

Sol menüdeki **Detaylı analiz** bölümü, seçilen ölçüm sürümünü, oturum türünü ve filtreleri kullanır. Yerel bağlantının sonuna `#analiz` ekleyerek doğrudan açılabilir.

- **Öğrenme** görünümünde puan aralığını seçerek oturumları açabilirsiniz. Test çiftleri görünümü iki aşamayı tamamlayanları, tüm ön testler görünümü ise başlangıçtaki tüm geçerli kayıtları sayar. Ortanca değişim, bireysel puan farklarının ortancasıdır.
- **Yanıt geçişleri** tablosunda satır ön testteki, sütun son testteki yanıt türüdür. Her satırın paydası o satırdaki yanıt çifti sayısıdır. On soruluk sürümde A ve B formlarında aynı sıra numarasına sahip eşdeğer sorular karşılaştırılır. Bir oturum birden fazla yanıt çiftine katkı verir.
- **Soru sıralaması** seçilen aşamadaki yanıtları inceler. Düşük başarı, düşük doğru oranından başlar. Diğer seçenekler yanlış veya kararsız yanıt oranını büyükten küçüğe sıralar. Her soruda yanıt sayısına da bakın. Yanıtlanmamış sorular sıralamaya girmez.
- **Katılım** görünümünde gün, hafta veya ay seçilebilir. Haftalar pazartesi başlar. Her oturumun tüm adımları, ön testin gönderildiği döneme yazılır. Yalnızca kayıt bulunan dönemler listelenir. Bir döneme basarak oturumları inceleyebilirsiniz.
- **Karşılaştırma** yaş, cihaz ve mevcutsa form sırasına göre grupları gösterir. Konu haritasındaki değişim, eşleşmiş yanıtların doğru oranları arasındaki yüzde puan farkıdır. Hücreleri seçerek gruba ait seçenek sayılarını açabilirsiniz. Beşten az oturum içeren gruplar için hatırlatma gösterilir. Bu eşik istatistiksel anlamlılık ölçütü değildir.
- **Raporu indir → Analiz CSV** oturum kodu içermeyen toplu sonuçlar üretir. Öğrenmede soru bazında her iki aşama, katılımda seçili dönem birimi, karşılaştırmada seçili grup ve konu bazında doğru yanıtlar dışa aktarılır. Ayrıntı pencereleri en yeni 50 kaydı gösterir. Tüm kayıtlara oturum listesi veya maskeli CSV üzerinden ulaşılabilir.

## Kurulum ve özel kaynaklar

Node.js 18+, Python 3 ve openpyxl gerekir. Python yolu gerekirse `PANEL_PYTHON` ile seçilebilir. Özel proje kopyasında `deployment/saha-v43.gs`, `deployment/saha-formlari.gs` ve `outputs/panel/links.json` bulunmalıdır. Bağlantı dosyası `v43` ve `v42` alanlarında ilgili tam Google Sheets düzenleme adreslerini içerir. Bu dosyaları ve panel çıktılarını Git’e, yayın paketine veya ortak klasöre eklemeyin.

İlk veri yüklemesi veya kopyaları yeniden oluşturmak için proje kökünde `node tools/olcum-paneli/import.mjs "guncel.xlsx" "arsiv.xlsx"` çalıştırın. Ardından `npm run panel:archive` komutuyla açın. Testler `npm run test:panel` ile, örnek soru bankaları ve yapay kayıtlar kullanılarak çalışır.

## İsteğe bağlı Google Sheets menüsü

`node tools/olcum-paneli/sheets.mjs` özel `outputs/panel/Panel.gs` ve `outputs/panel/Panel.html` dosyalarını üretir. Bunlar güncel, yalnızca proje ekibiyle paylaşılan ölçüm tablosuna bağlı Apps Script projesi içindir. Mevcut onOpen işlevi varsa menüyü aynı işleve ekleyin. Ekip dışındaki kişilere betik düzenleme yetkisi vermeyin. Web uygulaması olarak yayımlamayın.

Kurulum sonrasında tabloyu yeniden açıp **Ölçüm paneli → Paneli aç** komutunu kullanın. Her iki tabloya da erişim gerekir. Bu modda panel açıldığında veya **Tabloları yeniden oku** seçildiğinde yanıt sekmeleri okunur. Tablolara yazma ya da paylaşım değişikliği yapılmaz.

## Plesk yayını

1. İki tabloyu yerelde yeniledikten sonra `npm run panel:archive:release` çalıştırın. Bu işlem sunucuya dosya yüklemez.
2. Yalnızca `dist/panel.php` giriş sayfasını web dizinine, `outputs/panel/olcum-v1.bin` dosyasını web dizininin **kardeşi** olan `sibertoplum-private` dizinine aktarın. Diğer panel çıktılarını veya anahtarı yüklemeyin. Özel dosyada erişim kanıtının özeti, her yayında yenilenen başlangıç değeri ve AES-256-GCM ile şifrelenmiş rapor bulunur.
3. HTTPS üzerinden `/panel.php` sayfasını açın ve yereldeki `outputs/panel/Panel-Erisim.txt` dosyasını seçin. Anahtar tarayıcıda kalır. Sunucuya yalnızca anahtardan türetilen erişim kanıtı gönderilir. Oturum sayfa yenilendiğinde veya 30 dakika sonra kilitlenir.
4. Bu sürüm son aktarılan tablo kopyasını gösterir. Yeni sonuçlar için kopyayı yenileyin, tekrar paketleyin ve özel dosyayı değiştirin. Anahtarı kaybederseniz veya değiştirmeniz gerekirse yeni bir anahtar ve paket üretip sunucudaki paketi yenileyin. Eski şifreli kopyalar eski anahtarla açılabilir. Giriş anahtarını, kanıtı ve raporları paylaşmayın.
