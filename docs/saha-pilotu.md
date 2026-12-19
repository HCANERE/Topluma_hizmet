# Saha pilotu ve erişilebilirlik kontrolü

> **19 Aralık 2026** · Güncel on soruluk ölçüm için [v43 kılavuzunu](v43-saha-prova.md) ve [moderatör akışını](saha-moderator-kilavuzu.md) kullanın. Önceki üç formlu kurulum ve puanlama aşağıda eski oturumlar için tutuluyor. Yeni sonuçlar Özet PILOT, Özet TEST ve Özet SAHA sekmelerindedir.

Bu kılavuz, saha çalışmasının hazırlığını ve kontrol adımlarını tarif eder. Uygulamadan önce danışman onayını ve kurumun izin sürecini doğrulayın. Pilotun genç grubuna 18 yaş ve üzeri gönüllüler alın. Daha küçük katılımcıları dahil edecekseniz bunu önceden danışmanla ve kurumla görüşün. Uygulanacak veli izni ve katılımcı onayı süreci tamamlandıktan sonra davet edin.

Katılımcıyla çalışırken [moderatör kılavuzundaki](saha-moderator-kilavuzu.md) giriş metnini, süre planını ve gözlem ölçütlerini kullanın.

GitHub kopyasında [örnek soru seti](../deployment/saha-formlari.example.gs) bulunur. Test ve yerel geliştirme için ayrılmıştır. Mevcut saha formlarına bağlamayın. Aşağıdaki gerçek kurulum adımları, erişimi olan ekibin kendi özel betiği içindir.

## Pilot öncesi deneme

1. Yeni Apps Script ve form ayarları etkinleştikten sonra `index.html?oturum=test#olcme` adresini açın. Sayfa, `TEST-` ile başlayan kod üretmelidir. Google hesabı açık olmayan bir telefon ve masaüstü tarayıcıyla deneyin.
2. Birinci denemede ön testi gönderin, iki eğitim etkinliği tamamlayın, aynı kodla son testi ve geri bildirimi gönderin. Her adımda Google Forms onayını görün ve üç yanıt sekmesinde `TEST-` kodunu kontrol edin.
3. İkinci denemede yeni bir kodla önce son testi gönderin. Ardından ön testi gönderin ve `test-ozet` içindeki tamamlanan çift sayısının aynı kaldığını doğrulayın. Son testi tekrar gönderin. Bu kez çift sayısı bir artmalı. Aynı kodla tekrar geçerli bir son test gönderirseniz yalnızca yinelenen yanıt sayısı artmalı.
4. Üçüncü denemeyi (varsa) sayfa yenileme ve başka cihazda kodu kullanma için ayırın. Ön testten sonra kodu kopyalayın, başka cihazda aynı deneme adresini açıp kodu girin. Yeni kod oluşturmadan son teste geçebildiğinizi kontrol edin.
5. `test-ozet` sekmesindeki çift sayısını, ortalama farkı ve olumlu geri bildirim oranını verdiğiniz cevaplarla karşılaştırın. `pilot-ozet`, `toplu-ozet` ve herkese açılabilecek JSON çıktısı değişmemeli. Özet güncellenmiyorsa Google Apps Script'in **Yürütmeler** ekranından `updateSahaSummary` çalışmasını ve tetikleyicinin tabloya bağlı olduğunu kontrol edin.

Her denemenin tarihi, kullanılan cihazı, beklenen sonucu ve gözlenen sonucu yazın. Gerçek test sıralamasını doğrulamak için yanıtı Google Forms ekranından gönderin. Apps Script üzerinden programatik yanıt oluşturmak kurulu gönderim tetikleyicisini çalıştırmaz. Deneme satırları ekip erişimindeki tabloda `TEST-` olarak işaretli kalır ve saha etki raporuna girmez. [Google Apps Script tetikleyici kılavuzu](https://developers.google.com/apps-script/guides/triggers/installable#restrictions)

## Kısa pilot akışı

Toplam 12 gönüllü hedeflenir. Kampüsten dört genç, gönüllü aile çevresinden dört ebeveyn ve aile veya yerel topluluk üzerinden 60 yaş ve üzeri dört kişi. Katılımcılar mümkün olduğunda kendi telefonlarında, moderatörle 15–20 dakika çalışır. Yalnızca kurgusal örnekler kullanılır.

1. Moderatör `index.html?oturum=pilot#olcme` adresini paylaşır. Katılımcı gönüllü katılım bilgisini okur ve **Ön testi başlat** ile `PILOT-` kodlu forma geçer. Formun altındaki **Gönder** düğmesine basar ve Google Forms onayını bekler. Ortak cihazda her kişi için **Yeni katılımcı** ile yeni kod açılır.
2. Öğren bölümünden **Sahte mesaj nasıl çalışır?** dersini açar ve dersin bağlantısıyla Gelen Kutusu Simülatörü’ne geçer. **Yeni tur başlat** ile sekiz mesajı değerlendirir. Moderatör, WhatsApp kayıt kodu ve grup oylaması örneklerinde katılımcıya cevabı söylemeden kararları gözlemler.
3. Bağlantı Dedektifi’nde bir örnek cevaplanır. Sayfa kapatılıp aynı tarayıcıda yeniden açılır. **Tura devam et** aynı adres ve cevapları geri getirmelidir.
4. Katılımcı, tanıdığı bir kişiden geldiği görünen kod isteğinde veya grup bağlantısında ne yapacağını kendi sözleriyle açıklar. Moderatör, işlemi durdurmayı ve kayıtlı numara ya da resmî duyuru gibi bağımsız bir doğrulama kanalı kullanmayı söyleyip söylemediğini kaydeder.
5. Katılımcı aynı oturum koduyla son testi ve üç soruluk geri bildirimi açar. Her formu ayrı ayrı gönderir ve onayını bekler. Moderatör oturum sonundaki ön test, son test ve geri bildirim artışını ortak Sheets tablosunda kontrol eder. Öğrenme artışı yalnızca eşleşen ön ve son test çiftlerinden hesaplanır. Oyun puanı ölçme puanına eklenmez.

Harici rapor özelliğini açmadan önce, **Bağlantı kontrolü** dersindeki iki örnek sonucu gösterin. Katılımcıya «Raporda eşleşme yok» veya «Rapor bulunamadı» yazdığında ne yapacağını sorun. Kendi bulduğu bir kanaldan doğrulamayı açıklayabiliyor mu, sonucu bir güvenlik garantisi olarak yorumluyor mu kaydedin.

Çıkış hedefi her grupta en az 3/4 kişinin güvenli adımı yardım almadan açıklaması, yarım turdan devam etme görevinin çalışması ve en az 10 eşleşen test çifti. 10 çift oluşmadığında geçişler gözden geçirilir ve pilot tekrarlanır. Pilot hedefleri, ders teklifindeki 30 katılımcı ve etki hedeflerinden ayrı tutulur.

Ekip ayrıca oturumsuz ilerleme yedeğini ve toplu CSV birleştirmeyi kurgusal dosyalarla kendi cihazlarında sınar. Senaryo atölyesinde üretilen içerik yayımlanmadan önce iki ekip üyesi tarafından dil, eğitim doğruluğu ve kişisel bilgi açısından gözden geçirilir.

## Formlar ve paylaşılabilir özet

Mevcut Google Apps Script projesinde `deployment/saha-formlari.gs` kodunu güncelleyin. `setupSahaForms`, kayıtlı form ve tablo kimliklerini kullanarak üç formu, ortak yanıt dosyasını ve toplu özet tetikleyicisini düzenler. Yeni kurulumda kayıtlı kimlik yoksa bunları oluşturur. Üretim güncellemesinden önce mevcut projede `SHEET` ve üç `FORM_` özelliğinin olduğunu kontrol edin. Yanıt dosyasını ekip erişiminde tutun. Her formun yanıtlayıcı bağlantısını gizli pencerede sınayın. Kurulum günlüğündeki üç önceden doldurulan adresi `dist/saha-formlari.json` dosyasına aktarın. Bu adreslerin her birinde `TODCODEPLACE` ve `TODVERSIONPLACE` yer alır.

`pilot-ozet` ve `test-ozet` sekmeleri ekip içindir. Normal saha çalışmasının bitiminde `exportSahaSummary` çıktısındaki dört toplu değeri `dist/saha-ozeti.json` dosyasına aktarın. Bu çıktı yalnızca öneksiz saha kodlarını sayar. Ön ve son test ile geri bildirim ham yanıtlarını yayımlamayın. İsteğe bağlı yaş ve cihaz yanıtları ön testte alınır. Her özet sekmesi eşleşen çiftlerin yaş grubu ve cihaz türü kırılımını ekip için gösterir.

## Çekilme isteği

Pilot davetinde saha sorumlusuna özel olarak nasıl ulaşılacağını belirtin. Katılımcı çekilmek istediğinde oturum kodunu özel kanaldan alın. Yetkili form sahibi, kurumun saklama politikasına uygun olarak aynı kodun üç formdaki yanıtlarını ve bağlı Sheets ham satırlarını birlikte ele alır. Form ve tablo ayrı kayıt tutar. Sonrasında özeti yeniden hesaplayın ve yayımlanan toplu sonuç etkilenmişse yeni toplamla değiştirin.

## Gözlem notları

Yalnızca toplu ve kimliksiz notlar tutulur: denenen hedef kitle kategorisi, kullanılan cihaz türü, görevde takılınan adım, katılımcının anlamadığı ifade ve önerilen düzeltme. Gerçek mesaj veya bağlantı kopyalanmaz. Pilot verileri dersin resmî etki hedefleri gerçekleşmiş gibi sunulmaz.

## Erişilebilirlik kontrolü

- Telefon genişliklerinde yatay kaydırma olmamalı; menü açılıp kapanmalı ve kapalıyken bağlantıları klavyeyle odaklanmamalı.
- Tab sırası görsel sırayı izlemeli; her düğmede görünür odak olmalı. Sabit başlık odaktaki alanı kapatmamalı.
- Yalnızca renk ile doğru/yanlış veya risk anlatılmamalı. Videoda Türkçe altyazı açılabilmeli.
- İleri yaş senaryolarının metni ve seçenekleri büyük okunmalı; metin büyütme düzeni bozmamalı.
- Dokunma alanları ve odak davranışı [WCAG 2.2](https://www.w3.org/TR/WCAG22/) ölçütlerine göre ayrıca kontrol edilmeli.

Pilot sonrasında gözlemler için `Sorun → Etkilenen bölüm → Düzeltme → Yeniden deneme sonucu` biçiminde kısa bir liste hazırlanır. Değişikliklerin etkisi aynı görevlerle tekrar sınanır.
