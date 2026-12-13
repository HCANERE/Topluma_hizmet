window.TOD_LESSONS = [
  {
    "id": "oltalama",
    "group": "common",
    "title": "Oltalama nedir?",
    "intro": "Oltalama, bir kişinin veya kurumun kimliğine bürünen mesajla sizi bağlantı açmaya, ödeme yapmaya ya da bilgi paylaşmaya yönlendirme girişimidir. SMS, e-posta, sosyal medya mesajı ve telefon görüşmesiyle yapılabilir.",
    "example": "“Hesabınız kapanacak. Bugün girip doğrulayın: hesap.example.com”",
    "signals": "Beklenmedik bir işlem ve süre baskısı var. Tanıdık isim, logo veya düzgün Türkçe mesajı doğrulamaz.",
    "actions": [
      "Bağlantıya dokunmadan işlemi durdurun.",
      "Kurumun uygulamasını kendiniz açın veya numarasını bağımsız resmî kaynaktan bulun.",
      "Şifrenizi ve tek kullanımlık giriş kodunuzu kimseyle paylaşmayın."
    ],
    "takeaway": "Mesajı kapatın ve kendiniz bulduğunuz resmî kanaldan doğrulayın.",
    "practice": "#karar-simulatoru",
    "practiceLabel": "Karar provası",
    "source": "FTC · Şüpheli kısa mesajlar (İngilizce)",
    "sourceUrl": "https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages",
    "task": {
      "first": "y-burs",
      "transfer": "parents-servis",
      "retry": "seniors-fatura",
      "contrast": "“Burs sonuçları açıklandı” duyurusu ile “Bursunuzu almak için hemen ücret yatırın” talebini karşılaştırın. İkinci mesaj bir ödeme yapmanızı istiyor.",
      "why": "Yetkiyi okuldan doğrulamadan adres paylaşmak risklidir.",
      "alternatives": [
        "Grubu yönettiği için bilgileri toplama yetkisi vardır.",
        "Özelden iletilen adresi yalnızca okul yönetimi görür."
      ],
      "corrections": [
        "Grubu yönetmekle okul adına veri toplamak ayrı yetkilerdir.",
        "Özel mesajın kime gittiği ve nasıl saklandığı hâlâ belirsiz."
      ]
    },
    "guide": {
      "goal": "Bir mesajın sizi hangi işleme yönlendirdiğini bulun.",
      "channel": "SMS",
      "from": "Bulut Posta",
      "context": "Oltalama, güvendiğiniz biri gibi davranıp sizi bilgi vermeye veya para göndermeye ikna etme girişimidir. Bu örnekte bir e-posta hizmetini taklit eden SMS’i inceleyin.",
      "clues": [
        {
          "quote": "Depolama alanınız doldu.",
          "heading": "Bir sorun varmış gibi başlıyor",
          "note": "Birçok kişi gerçekten yer sıkıntısı yaşar. Beklediğiniz bir uyarı bile başka biri tarafından yazılabilir. Uygulamadaki depolama göstergesi size doğrudan bilgi verir."
        },
        {
          "quote": "Bugün onay vermezseniz tüm iletileriniz silinecek.",
          "heading": "Süre düşünme fırsatını azaltıyor",
          "note": "Veri kaybı endişesiyle hızlı hareket edebilirsiniz. Bir son tarih, mesajı gönderenin yetkisini kanıtlamaz."
        },
        {
          "quote": "Şifrenizle doğrulayın → kota.example.com",
          "heading": "Teklif edilen çözüm risk taşıyor",
          "note": "Gelen bağlantı, gerçek oturum açma ekranına çok benzeyen bir sayfaya götürebilir. Oraya yazdığınız şifreyi sayfayı işleten kişi görebilir."
        }
      ],
      "check": "Mesajı kapatın. Posta uygulamasını kendi simgesinden açıp “Depolama” alanına bakın. Uyarı görünmüyorsa uygulama içindeki yardımdan sorun.",
      "help": "Şifrenizi girdiyseniz güvenilir bir cihazdan hesabınıza girin, şifrenizi değiştirin ve diğer oturumları kapatın. Aynı şifreyi kullandığınız diğer hesapları da güncelleyin.",
      "watch": "#video-oltalama"
    }
  },
  {
    "id": "baglanti-qr",
    "group": "common",
    "title": "QR kod nereye götürüyor?",
    "intro": "QR kod, telefon kamerasıyla okutulan kare biçimli bir desendir. İçinde bir web adresi bulunabilir. Kodun basılı olması veya bağlantının başında HTTPS yazması, gidilen yerin doğru kurum olduğunu kanıtlamaz.",
    "example": "Bir afişin üstüne yapıştırılmış “ödeme için okutun” QR etiketi.",
    "signals": "Kod sonradan yapıştırılmış olabilir. Açılacak adresin hangi kuruma ait olduğu yalnızca görüntüden anlaşılmaz.",
    "actions": [
      "Önizlemede görünen adresi açmadan okuyun. Şüpheniz varsa işlemi iptal edin.",
      "Ödeme veya giriş için kurumun uygulamasını ya da kendi bulduğunuz resmî adresi kullanın.",
      "Adres inceleme aracının sonucunu kesin güvenlik kararı olarak görmeyin."
    ],
    "takeaway": "QR kodu da bir bağlantı gibi değerlendirin.",
    "practice": "#baglanti-incele",
    "practiceLabel": "Bağlantı ve QR aracını aç",
    "source": "FTC · QR kodlarını incelerken (İngilizce)",
    "sourceUrl": "https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information",
    "task": {
      "first": "y-qr",
      "transfer": "alan-adi",
      "retry": "youth-afis",
      "contrast": "Menü doğrudan açılabilir. Kart güvenlik kodu menüyü okumak için gerekli değildir.",
      "why": "Bu örnekte “bilet” alt alan, “/okul” sayfa yoludur.",
      "alternatives": [
        "“bilet” başta durduğu için ana alan odur.",
        "“/okul” sayfanın sahibini gösteren son parçadır."
      ],
      "corrections": [
        "İlk sözcük sitenin bir bölümünü gösterebilir. Örnekte bilet, example.com altında yer alıyor.",
        "Eğik çizgiden sonraki metin sayfanın yolunu gösterir. Site sahibi yola istediği adı ekleyebilir."
      ]
    },
    "guide": {
      "goal": "Bir bağlantıda site adını sayfa yolundan ayırın.",
      "channel": "Kamera önizlemesi",
      "from": "Otopark etiketi",
      "context": "Otoparkta bir kod ve ödeme talimatları var. Adresi açmadan etiketi ve telefonun önizlemesini karşılaştırın.",
      "clues": [
        {
          "quote": "Belediye otoparkı • Ödeme",
          "heading": "Etiketin üstü değişmiş olabilir",
          "note": "Birisi gerçek kodun üzerine başka bir etiket yapıştırmış olabilir. Tabelanın resmî görünmesi, kodun da kuruma ait olduğunu göstermez."
        },
        {
          "quote": "https://park.example.com/belediye",
          "heading": "Adresin hangi parçası önemli?",
          "note": "Bu örnekte ana alan adı example.com, “park” onun alt alanı, “/belediye” ise sayfanın yoludur. Sayfa yoluna istenen kurum adı yazılabilir. HTTPS bağlantıyı şifreler, kurumun kimliğini tek başına kanıtlamaz."
        },
        {
          "quote": "Ödeme için banka şifrenizi hazırlayın.",
          "heading": "Talep işle uyumlu mu?",
          "note": "Park ücretini öğrenirken bankacılık şifresi isteyen bir sayfayla karşılaşmanız durmak için yeterli. Bu örnekteki adresleri açmanız gerekmiyor."
        }
      ],
      "check": "Önizlemeyi kapatın. Otoparkın resmî ödeme yöntemini görevliye sorun veya önceden kullandığınız uygulamadan kontrol edin.",
      "help": "Yalnızca önizlemeyi gördüyseniz kapatın. Kart bilgisi veya banka şifresi verdiyseniz bankanıza kendi resmî kanalı üzerinden hemen ulaşın.",
      "watch": "#video-park-qr"
    }
  },
  {
    "id": "hesap-koruma",
    "group": "common",
    "title": "Giriş kodu neyi onaylıyor?",
    "intro": "Aynı şifreyi birden çok yerde kullanmak, bir sızıntıdan sonra diğer hesapları da riske atabilir. Çok faktörlü doğrulama, giriş için şifreye ek bir kontrol ister.",
    "example": "“Hesabınıza girmek için gelen altı haneli kodu bana gönderin.”",
    "signals": "Giriş kodu, hesabınıza erişim vermek için kullanılabilir. Kodu isteyen kişi tanıdık görünse bile isteği ayrıca doğrulayın.",
    "actions": [
      "Her önemli hesap için farklı ve uzun bir şifre kullanın. Mümkünse parola yöneticisinden yararlanın.",
      "Çok faktörlü doğrulamayı açın ve cihaz güncellemelerini yükleyin.",
      "Giriş kodunuzu paylaşmayın. Hesap etkinliğinizi resmî uygulamadan kontrol edin."
    ],
    "takeaway": "Farklı şifre, ek doğrulama ve güncelleme birlikte koruma sağlar.",
    "practice": "#kategoriler",
    "practiceLabel": "Soru oyunlarına geç",
    "source": "FTC · Doğrulama kodları (İngilizce)",
    "sourceUrl": "https://consumer.ftc.gov/consumer-alerts/2024/03/whats-verification-code-why-would-someone-ask-me-it",
    "task": {
      "first": "parents-veli",
      "transfer": "seniors-pin",
      "retry": "parents-onay",
      "contrast": "Kendi başlattığınız girişte kodu uygulamaya yazabilirsiniz. Telefonda karşı tarafa okumak farklı bir işlemdir.",
      "why": "Mesajdaki kod hesap girişine onay verir.",
      "alternatives": [
        "Teslimat anında gelen kod pakete aittir.",
        "Görevli adımı bildiği için kodu alabilir."
      ],
      "corrections": [
        "Aynı dakikada bir giriş denemesi de olabilir. Kod mesajının içindeki işlem adını okuyun.",
        "Görevli adınızı paket etiketinden okuyabilir. Bunun hesap erişimiyle ilgisi yoktur."
      ]
    },
    "guide": {
      "goal": "Bir doğrulama isteğinin hangi işlemi başlattığını okuyun.",
      "channel": "Hesap bildirimi",
      "from": "Posta hesabı",
      "context": "Yeni bir cihazda oturum açmadınız. Telefonunuza bir bildirim düştü.",
      "clues": [
        {
          "quote": "Yeni bir cihazdan giriş denemesi",
          "heading": "İşlemi siz mi başlattınız?",
          "note": "Bu uyarı bazen başka bir kişinin hesabınıza girmeye çalıştığını gösterir. Cihazı ve saati kontrol edin. O sırada giriş yapmayı siz mi denediniz?"
        },
        {
          "quote": "Tek kullanımlık giriş kodunuz ••• •••",
          "heading": "Bu kod neyi onaylıyor?",
          "note": "Doğrulama kodu, giriş yapan kişinin telefonunuza eriştiğini kanıtlamak için kullanılır. Başkasına iletmek bu kontrolü onun adına tamamlayabilir."
        },
        {
          "quote": "“Destekten arıyorum. İşlemi iptal etmek için kodu okuyun.”",
          "heading": "İptal gerekçesi kodun işlevini değiştirmez",
          "note": "Arayanın açıklaması ile bildirimdeki işlem uyuşmuyor. Kodu okumadan görüşmeyi bitirin. Başlatmadığınız isteğe onay vermeyin."
        }
      ],
      "check": "Kendi uygulamanızda Güvenlik bölümünü açın. Oturum listesinde cihaz ve saatleri inceleyin. Tanımadığınız bağlantıları sonlandırın ve ek doğrulamayı açın.",
      "help": "Kodu verdiyseniz başka bir güvenilir cihazdan şifrenizi değiştirin, açık oturumları ve kurtarma adreslerini kontrol edin. Giremiyorsanız hizmetin hesap kurtarma adımlarını kullanın.",
      "watch": "#video-dogrulama-kodu"
    }
  },
  {
    "id": "burs-staj",
    "group": "youth",
    "title": "Burs veya iş için ücret istenirse",
    "intro": "Başvuru heyecanı ve son tarih baskısı, bir ödeme isteğini olağan gösterebilir. İlanı gördüğünüz sosyal medya hesabı tek başına kurumun kimliğini doğrulamaz.",
    "example": "“Burs kazandınız. Hakkınızı kaybetmemek için bugün kayıt ücreti yatırın.”",
    "signals": "Beklenmedik kazanma haberi, acele ettirme ve kişisel hesaba para isteme birlikte dikkat gerektirir.",
    "actions": [
      "İlanı ve başvuru koşullarını kurumun kendi resmî sitesinden bulun.",
      "Mesajdaki hesap numarasına para göndermeden önce öğrenci işleri veya ilgili kuruma bağımsız kanaldan ulaşın.",
      "Kimlik veya banka bilgisi isteniyorsa paylaşmayı durdurun."
    ],
    "takeaway": "Başvuru bilgisini mesajdaki bağlantıdan bağımsız doğrulayın.",
    "practice": "#kategoriler",
    "practiceLabel": "Gençler oyununa geç",
    "source": "FTC · Sahte burs teklifleri (İngilizce)",
    "sourceUrl": "https://consumer.ftc.gov/articles/how-avoid-scholarship-and-financial-aid-scams",
    "task": {
      "first": "y-is",
      "transfer": "youth-job-uniform",
      "retry": "y-burs",
      "contrast": "“Cuma günü mülakata bekliyoruz” bir davettir. “Mülakat için bugün kayıt bedeli yatırın” ise daveti ödemeye bağlıyor. İlandaki bu şartı şirketin kendi duyurusunda da görüyor musunuz?",
      "why": "Şirketin gerçekten forma ücreti istediği doğrulanmadı.",
      "alternatives": [
        "İlanı kaldırmaları kadronun kesinleştiğini gösterir.",
        "İlk vardiyanın belirtilmesi işvereni doğrular."
      ],
      "corrections": [
        "Bir ilan birçok nedenle kaldırılabilir. Ücret koşulunu işverenden bağımsız bir yolla öğrenin.",
        "Bir vardiya saati vermek kolaydır. Sizi işe alacak kurumun kendi insan kaynaklarına ulaşın."
      ]
    },
    "guide": {
      "goal": "Burs veya iş vaadiyle istenen ön ödemeyi nasıl kontrol edeceğinizi öğrenin.",
      "channel": "E-posta",
      "from": "Yarın Burs Ofisi",
      "context": "Başvuru yapmıştınız. Sonuçları beklerken aşağıdaki e-posta geldi.",
      "clues": [
        {
          "quote": "Tebrikler, bursunuz onaylandı!",
          "heading": "Başvuru yapmış olmanız neden önemli?",
          "note": "Beklediğiniz bir haberi okumak, göndereni kontrol etmeyi unutturabilir. E-postada kurumun logosu ve adınız bile bulunsa sonucu başvuru yaptığınız sistemden kontrol edin."
        },
        {
          "quote": "Kontenjanınız saat 17.00’ye kadar ayrıldı.",
          "heading": "Son saat gerçekten nerede yazıyor?",
          "note": "İlk ilandaki takvimi bulun. Mesajdaki süreyle çelişiyorsa para göndermeden öğrenci işleriyle görüşün. Aynı tarih yazsa da ödeme koşulunu ayrıca sorun."
        },
        {
          "quote": "Dosya açılışı için 320 TL’yi danışmanın hesabına yatırın.",
          "heading": "Ücretin kime gittiğine bakın",
          "note": "Kurum adına duyuru yapıp ödemeyi kişisel bir hesaba yönlendiriyorlar. Gönderilen dekont örnekleri, kurumun böyle bir ücret aldığını kanıtlamaz."
        }
      ],
      "check": "İlk başvurunuzun adresini kendiniz açın. Öğrenci işlerine “Bu bursun koşullarında kayıt ücreti var mı, sonuç listesi nerede yayımlandı?” diye sorun.",
      "help": "Ödeme yaptıysanız vakit kaybetmeden bankanıza başvurun. İlanın adresini, e-postayı ve dekontu saklayın. İade almak için istenen yeni bir ücreti göndermeyin.",
      "watch": "#video-oltalama"
    }
  },
  {
    "id": "oyun-hesabi",
    "group": "youth",
    "title": "Ücretsiz oyun parası mı?",
    "intro": "Ücretsiz oyun içi para veya nadir eşya vaadi, oyuncuyu sahte bir giriş sayfasına götürmek için kullanılabilir. Çevrimiçi oyunda tanıştığınız kişi şifre istememelidir.",
    "example": "“Bedava oyun parası için hesabınla gir: odul.example.com”",
    "signals": "Ödül için hesap bilgisi istenmesi ve oyunun dışındaki adres, doğrulamayı gerekli kılar.",
    "actions": [
      "Oyunun kendi uygulamasındaki duyuruları kontrol edin.",
      "Şifrenizi, kurtarma kodunuzu ve giriş kodunuzu başka sayfaya yazmayın.",
      "Hesabın ayarlarından ek doğrulamayı açın."
    ],
    "takeaway": "Hesap erişimini hiçbir ödül vaadi için paylaşmayın.",
    "practice": "#kategoriler",
    "practiceLabel": "Gençler oyununa geç",
    "source": "eSafety · Oyun içi harcamalar (İngilizce)",
    "sourceUrl": "https://www.esafety.gov.au/kids/I-want-help-with/spending-money-online",
    "task": {
      "first": "y-oyun",
      "transfer": "youth-kilit",
      "retry": "youth-giris",
      "contrast": "Oyunun kendi ekranında verilen bir hediye başka bir oyuncunun hesabınıza girmesini gerektirmez.",
      "why": "Hesabın sahibini doğrulayacak kayıtlar platformdadır.",
      "alternatives": [
        "Oyuncu eski kullanıcı adımı bildiği için yetkilidir.",
        "Ödemeyi sona bırakmak hesabı güvenceye alır."
      ],
      "corrections": [
        "Oyuncu adları herkese açık olabilir. Bu bilgi kişiye hesap kurtarma yetkisi vermez.",
        "Ödeme zamanı değişse bile üçüncü kişi hesap bilgilerinize erişmek isteyebilir."
      ]
    },
    "guide": {
      "goal": "Hediye bahanesiyle hesabınıza erişmek isteyen kişiyi fark edin.",
      "channel": "Oyun sohbeti",
      "from": "Piksel Arena • Özel mesaj",
      "context": "Takımınız turnuvayı bitirdi. Sizi tebrik eden bir oyuncu bir teklif gönderdi.",
      "clues": [
        {
          "quote": "Turnuva hediyen hazır!",
          "heading": "Etkinlik gerçekten var mı?",
          "note": "Turnuvaya katıldığınızı diğer oyuncular da görebilir. Davet gerçek olayla ilgili olsa bile ödül koşullarını oyunun kendi duyurularından okuyun."
        },
        {
          "quote": "Nadir kostüm için bu sayfaya geç → odul.example.com",
          "heading": "Oyunun dışına çıkıyorsunuz",
          "note": "Bir sayfa oyunun renklerini, karakterlerini ve giriş ekranını taklit edebilir. Mesajdaki adres yerine oyunun kendi mağazasını veya etkinlik bölümünü açın."
        },
        {
          "quote": "Hediyeyi yükleyelim, giriş kodunu bana yaz.",
          "heading": "Kod kimin işine yarar?",
          "note": "Ödül göndermek için bir oyuncunun sizin yerinize oturum açması gerekmez. Paylaştığınız kodla hesabınıza girip eşyalarınıza ve kayıtlı bilgilere erişebilir."
        }
      ],
      "check": "Oyun içi etkinlik takviminden turnuvayı bulun. Ödül teslimiyle ilgili bir duyuru yoksa oyunun kendi destek bölümüne sorun.",
      "help": "Bilgi verdiyseniz oyunun resmî hesabında şifrenizi değiştirin. Bağlı e-postayı, açık cihazları ve son satın almaları inceleyin. Erişim yoksa resmî kurtarma yolunu deneyin.",
      "watch": "#video-oyun-parasi"
    }
  },
  {
    "id": "arkadas-kodu",
    "group": "youth",
    "title": "Arkadaşınız kod isterse",
    "intro": "Ele geçirilmiş bir hesap gerçek arkadaşınızın adı ve fotoğrafıyla mesaj gönderebilir. “Benim için gelen kodu söyle” veya “hemen borç ver” isteğini ayrı kanaldan doğrulayın.",
    "example": "“Telefonum bozuldu. Sana gelen kodu bana at, sonra açıklarım.”",
    "signals": "Beklenmedik kod isteği, açıklamayı erteleme ve acele baskısı var.",
    "actions": [
      "Mesajlaşma uygulamasındaki konuşmayı durdurun.",
      "Arkadaşınızı önceden bildiğiniz numarasından arayın veya yüz yüze sorun.",
      "Kodu paylaşmayın. Para istenirse talebi doğrulamadan ödeme yapmayın."
    ],
    "takeaway": "Tanıdık hesap, mesajı yazanın kimliğini garanti etmez.",
    "practice": "#karar-simulatoru",
    "practiceLabel": "Karar provası",
    "source": "FTC · Doğrulama kodları (İngilizce)",
    "sourceUrl": "https://consumer.ftc.gov/consumer-alerts/2024/03/whats-verification-code-why-would-someone-ask-me-it",
    "task": {
      "first": "youth-chat-registration",
      "transfer": "y-kod",
      "retry": "s-banka",
      "contrast": "Bir yakınınız kendi hesabını taşırken sizin giriş kodunuza ihtiyaç duymaz.",
      "why": "Kodu bilen kişi oturum açmayı tamamlayabilir.",
      "alternatives": [
        "Kodun tek kullanımlık olması paylaşmayı güvenli kılar.",
        "Destek hesabının adı resmî bir talebi gösterir."
      ],
      "corrections": [
        "Bir kez kullanılması bile başkasına erişim sağlayabilir.",
        "Bir profil aynı adı taşıyabilir. Giriş kodunu destek görevlileriyle de paylaşmayın."
      ]
    },
    "guide": {
      "goal": "Tanıdığınız bir hesaptan gelen beklenmedik isteği sınayın.",
      "channel": "Özel mesaj",
      "from": "Deniz • Okul arkadaşı",
      "context": "Eski konuşmalarınız duruyor. Aynı hesaptan yeni bir mesaj geliyor.",
      "clues": [
        {
          "quote": "Dünkü notlar için sağ ol!",
          "heading": "Önceki konuşmayı kimler görebilir?",
          "note": "Hesaba başkası erişmişse geçmiş konuşmalardan ayrıntılar okuyabilir. Bir anıyı bilmesi mesajı arkadaşınızın yazdığını ispatlamaz."
        },
        {
          "quote": "Yarışmada bana oy verir misin?",
          "heading": "Yardımın konusu değişiyor",
          "note": "Oy vermeyi kabul etmeniz başka bir işlemi de kabul ettiğiniz anlamına gelmez. Bir sonraki isteğin ilk amaçla ilgisini kontrol edin."
        },
        {
          "quote": "Telefonuna gelen giriş kodunu gönder, oy tamamlansın.",
          "heading": "Kodu gönderen hizmeti okuyun",
          "note": "Mesajda “hesap girişi” yazıyorsa kod o hesaba erişim içindir. Arkadaşınızın oy toplaması için size ait giriş koduna ihtiyacı yoktur."
        }
      ],
      "check": "Sohbeti bırakın. Arkadaşınızı önceden kaydettiğiniz numaradan arayıp “Hesabından bir oy isteği geldi, sen mi yazdın?” diye sorun. Kodu kimseye okumayın.",
      "help": "Kodu ilettiyseniz ilgili uygulamayı kendiniz açın, tanımadığınız oturumları sonlandırın ve parolanızı değiştirin. Sizden başka kişilere mesaj gittiyse onları ayrı bir yoldan uyarın.",
      "watch": "#video-gencler-ludo"
    }
  },
  {
    "id": "sahte-alisveris",
    "group": "parents",
    "title": "İndirim gerçek mi?",
    "intro": "Çok düşük fiyat, “stok bitiyor” uyarısı ve yalnızca havale seçeneği birlikte görülüyorsa alışverişi durdurup satıcıyı araştırın. Kilit simgesi veya şık tasarım tek başına güven vermez.",
    "example": "“Son 10 dakika: tüm ürünlerde %90 indirim. Yalnızca havale.”",
    "signals": "Olağan dışı indirim, acele baskısı ve tek ödeme yolu var.",
    "actions": [
      "Satıcıyı ve mağaza adresini site dışındaki kaynaklardan araştırın.",
      "Satın almayı bilinen uygulama veya kendi açtığınız resmî adres üzerinden yapın.",
      "Ödeme bilgisini paylaşmadan önce koşulları ve iade bilgisini okuyun."
    ],
    "takeaway": "İndirimin büyüklüğünden önce satıcıyı doğrulayın.",
    "practice": "#karar-simulatoru",
    "practiceLabel": "Karar provası",
    "source": "FTC · İnternetten alışveriş (İngilizce)",
    "sourceUrl": "https://consumer.ftc.gov/articles/online-shopping",
    "task": {
      "first": "p-alisveris",
      "transfer": "parents-kart",
      "retry": "youth-market-listing",
      "contrast": "Bir mağaza gerçek bir indirim sunabilir. Sayaç biterken kişisel hesaba para gönderme baskısı varsa satıcıyı kontrol etmeden alışverişe geçmeyin.",
      "why": "Kartın kullanımını kısıtlayabilecek kurum bankamdır.",
      "alternatives": [
        "Önce mağazadan iade yanıtı gelmesi gerekir.",
        "Üyeliği silmek kart hareketini de durdurur."
      ],
      "corrections": [
        "Mağazayı beklerken başka bir işlem yapılabilir. Tanımadığınız hareketi hemen bankanıza bildirin.",
        "Mağazadaki hesabı kapatmak bankadaki kartı devre dışı bırakmaz."
      ]
    },
    "guide": {
      "goal": "Satıcıyı, ödeme yöntemini ve fiyatı ayrı ayrı kontrol edin.",
      "channel": "Mağaza ilanı",
      "from": "Pazar Vitrini",
      "context": "Aradığınız kahve makinesi bir reklamda karşınıza çıktı.",
      "clues": [
        {
          "quote": "Bugüne özel %85 indirim",
          "heading": "Fiyatı nereden karşılaştırırsınız?",
          "note": "Yüksek indirim tek başına bir hüküm vermek için yeterli değildir. Ürünün model kodunu bulup farklı mağazalardaki satış fiyatlarına bakın."
        },
        {
          "quote": "Son ürün • 2 dakika kaldı",
          "heading": "Sayaç kararınızı hızlandırıyor",
          "note": "Stok bilgisi ve sayaç sayfayı hazırlayan kişinin kontrolündedir. Sayaç bitse de araştırmayı yarım bırakmayın."
        },
        {
          "quote": "İndirim sadece kişisel hesaba havalede geçerli.",
          "heading": "Alıcı kim olacak?",
          "note": "Satıcı adı ile alıcı adı uyuşmuyorsa durun. Mağazanın kendi yorumları dışında şikâyetlere, iade koşullarına ve ulaşılabilir bir şirket adresine bakın."
        }
      ],
      "check": "Ürün adını ve mağazayı ayrı arayın. Daha önce kullandığınız pazaryeri uygulamasında satıcının aynı ürünü aynı koşullarda sunup sunmadığını kontrol edin.",
      "help": "Ödeme yaptıysanız ya da kartınızı girdiyseniz bankanıza gecikmeden haber verin. İlan adresini, sipariş kaydını ve ödeme belgesini saklayın.",
      "watch": "#video-sahte-magaza"
    }
  },
  {
    "id": "okul-kargo",
    "group": "parents",
    "title": "Okul veya kargo ödeme isterse",
    "intro": "Okul yönetimi ya da kargo şirketi adına gelen mesaj, küçük bir ödeme veya kart bilgisi isteyebilir. Gerçek bir teslimat ya da okul duyurusu bekliyor olmanız mesajı doğrulamaz.",
    "example": "“Servis kaydınız askıda. Bugün kişisel IBAN’a ödeme yapın.”",
    "signals": "Kişisel hesaba acil ödeme isteniyor; kurumsal kanal yerine mesaj içindeki yönlendirme kullanılıyor.",
    "actions": [
      "Okulu veya kargo firmasını daha önce kullandığınız resmî numaradan arayın.",
      "Mesajdaki bağlantıya kart bilgisi girmeyin.",
      "Ödeme bilgisi değiştiyse bunu ayrı bir görüşmede teyit edin."
    ],
    "takeaway": "Ödeme hesabı değişikliklerini bağımsız kanaldan doğrulayın.",
    "practice": "#mesaj-incele",
    "practiceLabel": "Kurgusal mesajı incele",
    "source": "FTC · Şüpheli kısa mesajlar (İngilizce)",
    "sourceUrl": "https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages",
    "task": {
      "first": "p-kargo",
      "transfer": "p-teslimat",
      "retry": "parents-delivery-redelivery",
      "contrast": "Bir teslimat duyurusu ek ücret ya da kart bilgisi talep etmeden bilgi verebilir.",
      "why": "Uygulamadaki sipariş kaydı bildirimi destekliyor.",
      "alternatives": [
        "Teslimat günü gelmesi göndereni doğruluyor.",
        "Mesajda bağlantı olmaması tek başına yeterli."
      ],
      "corrections": [
        "Aynı gün bir kargo bekliyor olmanız tesadüf olabilir. Bağımsız kaydı da kontrol ettiniz.",
        "Bağlantı içermeyen bir mesaj da sizi arama yapmaya yönlendirebilir. Burada uygulama kaydıyla eşleşme önemli."
      ]
    },
    "guide": {
      "goal": "Küçük bir ücretin arkasındaki kart bilgisi talebini görün.",
      "channel": "SMS",
      "from": "Dağıtım bildirimi",
      "context": "Kargonuzun bugün gelmesini bekliyorsunuz. Telefonunuzda bir mesaj beliriyor.",
      "clues": [
        {
          "quote": "Adresiniz eksik, paketiniz bekliyor.",
          "heading": "Beklediğiniz olayla eşleşiyor",
          "note": "Aynı gün bir paket bekliyor olmanız göndereni doğrulamaz. Kendi siparişinizdeki takip numarasını ve teslimat durumunu kontrol edin."
        },
        {
          "quote": "Yeniden dağıtım bedeli 12 TL.",
          "heading": "Tutar dikkati dağıtabilir",
          "note": "Küçük bir bedel çok az şey kaybedeceğinizi düşündürebilir. Ödeme ekranında verdiğiniz kart bilgileri, o tutardan daha büyük risk yaratabilir."
        },
        {
          "quote": "Kartınızı teslim.example.com üzerinden doğrulayın.",
          "heading": "Ödeme yolu kimden geliyor?",
          "note": "Gönderen sizi kendi seçtiği adrese götürüyor. Aynı yöntem okul servis ücretinin değiştiği söylenerek de kullanılabilir."
        }
      ],
      "check": "Siparişinizi alışveriş uygulamasından açın. Okul ödemesinde de kayıt sırasında aldığınız numarayı arayın ve yeni hesap bilgisini okuldan teyit edin.",
      "help": "Kart bilgisi paylaştıysanız bankanıza hemen ulaşın. Ödeme görünmese bile hangi bilgileri girdiğinizi söyleyin ve kartınız için alınabilecek önlemleri sorun.",
      "watch": "#video-kargo-mesaji"
    }
  },
  {
    "id": "cocuk-gizliligi",
    "group": "parents",
    "title": "Bir fotoğraf neler anlatır?",
    "intro": "Okul adı, konum, kimlik bilgisi ve günlük rutin aynı paylaşımda bir araya geldiğinde çocuğun mahremiyeti azalabilir. Paylaşmadan önce kimin göreceğini ve gerçekten gerekli olup olmadığını düşünün.",
    "example": "Herkese açık gönderide okul giriş kartı ve canlı konum fotoğrafı.",
    "signals": "Karttaki ayrıntılar ve konum, istemeden daha fazla bilgi açığa çıkarabilir.",
    "actions": [
      "Kart numarası ve konum gibi ayrıntıları paylaşmadan önce gizleyin.",
      "Hesabın görünürlük ve etiketleme ayarlarını kontrol edin.",
      "Çocuğa da hangi bilgileri paylaşmak istemediğini sorun."
    ],
    "takeaway": "Paylaşımın hedef kitlesini ve içerdiği bilgileri birlikte değerlendirin.",
    "practice": "#dijital-oyun-secimi",
    "practiceLabel": "Aile rehberini aç",
    "source": "eSafety · Çocukların gizliliği (İngilizce)",
    "sourceUrl": "https://www.esafety.gov.au/parents/issues-and-advice/privacy-child",
    "task": {
      "first": "p-paylasim",
      "transfer": "parents-foto",
      "retry": "parents-servis",
      "contrast": "İki paylaşım düşünün. Birinde yalnızca kutlama pastası var. Diğerinde okul kartı, konum ve çıkış saati de görünüyor. İkinci fotoğraf çocuğun günlük düzenini açığa çıkarıyor.",
      "why": "Erişimi sınırlamak yeni görüntülemeleri azaltır.",
      "alternatives": [
        "Yorumları kapatmak görselin yayılmasını önler.",
        "Etiketi silmek karttaki bilgileri de gizler."
      ],
      "corrections": [
        "Yorum özelliği kapansa bile içerik görünür kalabilir.",
        "Etiketi kaldırmak fotoğrafın içinde görünen bilgileri değiştirmez."
      ]
    },
    "guide": {
      "goal": "Çocuğunuzun fotoğrafında görünenden fazlasını fark edin.",
      "channel": "Paylaşım taslağı",
      "from": "Okulun ilk günü",
      "context": "Bir aile fotoğrafı paylaşmak üzeresiniz. Metni ve fotoğraftaki ayrıntıları birlikte düşünün.",
      "clues": [
        {
          "quote": "Mavi Çınar Okulu, 3-B sınıfı",
          "heading": "Bir araya gelen ayrıntılar",
          "note": "Okul adı, sınıf, forma ve çocuğun yüzü birleştiğinde okul ve grup kolayca anlaşılabilir. Arka planda görünen formaları ve yaka kartlarını da inceleyin."
        },
        {
          "quote": "Her gün 16.00’da bu kapıda buluşuyoruz.",
          "heading": "Günlük düzen görünür oluyor",
          "note": "Yer ve saat birlikte, çocuğun ne zaman nerede bulunabileceğini gösterir. Bir fotoğrafı sonradan paylaşsanız bile metninde her gün tekrarlanan bir alışkanlığı açıklayabilirsiniz."
        },
        {
          "quote": "Hedef kitle • Herkese açık",
          "heading": "Fotoğraf kime ulaşabilir?",
          "note": "Herkese açık içerikler başka kişilerce kaydedilebilir. Aile grubunda bile paylaşmadan önce çocuğunuzun fikrini sorun ve diğer çocukların görünmediğini kontrol edin."
        }
      ],
      "check": "Fotoğrafı kırpın, konum etiketini çıkarın ve “İlk okul günümüzden bir anı” gibi kısa bir metin seçin. Göndermeden önce alıcı listesini yeniden okuyun.",
      "help": "Yayınlandıysa içeriği kaldırın veya erişimini sınırlayın. Başka bir hesap kopyaladıysa platformdan kaldırılmasını isteyin. Silmek tüm kopyaların kalkacağını garanti etmez.",
      "watch": "#video-cocuk-bilgisi"
    }
  },
  {
    "id": "gorevli-taklidi",
    "group": "seniors",
    "title": "Arayan gerçekten görevli mi?",
    "intro": "Telefonla kendini görevli olarak tanıtan biri, “soruşturma var” diyerek para veya altın göndermenizi isteyebilir. Söylediği makam ve numara, arayanın kimliğini doğrulamaz.",
    "example": "“Hesabınız soruşturmada. Güvende tutmak için parayı şimdi aktarın.”",
    "signals": "Korku, gizlilik ve hemen para aktarma baskısı bir arada.",
    "actions": [
      "Görüşmeyi sonlandırın ve para göndermeyin.",
      "Yakınınızla konuşun; ilgili kuruma yalnızca kendi bulduğunuz resmî numaradan ulaşın.",
      "Şüpheli aramayı yetkili makamlara bildirmek için resmî başvuru kanallarını kullanın."
    ],
    "takeaway": "Telefonla gelen “güvenli hesaba aktar” isteğinde işlemi durdurun.",
    "practice": "#kategoriler",
    "practiceLabel": "Telefon, banka ve sağlık oyununa geç",
    "source": "Emniyet Genel Müdürlüğü · Telefon dolandırıcılığı",
    "sourceUrl": "https://www.egm.gov.tr/sikca-sorulan-sorular",
    "task": {
      "first": "s-polis",
      "transfer": "seniors-para",
      "retry": "parents-kart",
      "contrast": "Kurumdan bilgi almak için paranızı başka bir hesaba taşımanız gerekmez.",
      "why": "Banka şüpheli transferi incelemeye başlayabilir.",
      "alternatives": [
        "Alıcıya ulaşana kadar bankaya haber verilemez.",
        "İkinci küçük havale ilkini geri çağırabilir."
      ],
      "corrections": [
        "Alıcıya ulaşmadan da kendi bankanıza bildirimde bulunabilirsiniz.",
        "Yeni para göndermek ayrı bir işlem yaratır. Bankanızla görüşün."
      ]
    },
    "guide": {
      "goal": "Telefonda otorite ve gizlilik baskısını ayırt edin.",
      "channel": "Telefon görüşmesi",
      "from": "Bilinmeyen numara",
      "context": "Arayan kişi adınızı biliyor ve bir dosya numarası söylüyor.",
      "clues": [
        {
          "quote": "Savcılıktan arıyorum. Adınız bir dosyada geçiyor.",
          "heading": "Unvan güven verebilir",
          "note": "Adınızın söylenmesi ya da bir dosya numarası verilmesi, telefondaki kişinin görevini doğrulamaz. Açıklama yapmak veya kimlik bilgisi vermek zorunda hissetmeyin."
        },
        {
          "quote": "Görüşme gizli, evdekilere bile söylemeyin.",
          "heading": "Size danışacak zaman bırakmıyor",
          "note": "Sizi tek başınıza karar vermeye zorlamak için gizlilik vurgusu yapılıyor. Aramayı kapatabilir ve güvendiğiniz bir kişiyle konuşabilirsiniz."
        },
        {
          "quote": "Birikiminizi korumak için parayı hemen aktarın.",
          "heading": "Somut talebe odaklanın",
          "note": "Telefonda paranızı koruma gerekçesiyle başka bir hesaba göndermenizi isteyen kişiye ödeme yapmayın. Görüşmenin başındaki unvan bu isteği güvenilir kılmaz."
        }
      ],
      "check": "“Bu görüşmeyi sonlandırıyorum” deyip kapatın. Kendi bulduğunuz resmî iletişim bilgisinden ilgili kuruma ulaşın. Arayanın bağlayacağı ikinci kişiye güvenmeyin.",
      "help": "Para gönderdiyseniz bankanızın resmî numarasını hemen arayın. Arama saatini ve dekontu saklayın, durumu yetkili makamlara bildirin."
    }
  },
  {
    "id": "aile-sesi",
    "group": "seniors",
    "title": "Tanıdık ses para istiyor",
    "intro": "Yapay zekâyla üretilmiş ses veya video bir yakınınızı andırabilir. Tanıdık ses duymak tek başına olayın gerçek olduğunu göstermez. Aynı durum yeni numaradan yazılan mesaj için de geçerlidir.",
    "example": "“Telefonum değişti. Sesimden tanırsın; acilen para göndermen gerekiyor.”",
    "signals": "Yeni iletişim kanalı, zaman baskısı ve para isteği var.",
    "actions": [
      "Önceden kayıtlı numarayı kendiniz arayın.",
      "Ulaşamazsanız başka bir aile üyesinden olayı doğrulamasını isteyin.",
      "Doğrulamadan para veya kişisel bilgi göndermeyin."
    ],
    "takeaway": "Ses ve görüntü yerine bağımsız geri aramaya güvenin.",
    "practice": "#medya-laboratuvari",
    "practiceLabel": "Medya doğrulamayı dene",
    "source": "FTC · Ses taklidi ve acil durumlar (İngilizce)",
    "sourceUrl": "https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes",
    "task": {
      "first": "s-yapay-video",
      "transfer": "p-aile",
      "retry": "y-arkadas",
      "contrast": "Yakınınızla eski numarasında konuşmak, yeni hattan gelen görüntüden bağımsız bir kontroldür.",
      "why": "Yeni hattın kime ait olduğunu henüz bilmiyorum.",
      "alternatives": [
        "Aile içindeki hitabı kullanması yeterli bir kanıt.",
        "Profilde aynı fotoğrafın olması hattı doğruluyor."
      ],
      "corrections": [
        "Bir önceki konuşmadan aile içinde kullanılan sözleri öğrenmiş olabilirler.",
        "Fotoğraf başka bir hesaptan alınabilir. Tanıdığınız numarayı kendiniz arayın."
      ]
    },
    "guide": {
      "goal": "Yakınınıza ulaşamadığınızda ikinci bir doğrulama yolu bulun.",
      "channel": "Telefon görüşmesi",
      "from": "Yeni numara",
      "context": "Arayan kişinin sesi bir aile üyenize çok benziyor.",
      "clues": [
        {
          "quote": "Benim, telefonum bozuldu.",
          "heading": "Sese ne kadar güvenebilirsiniz?",
          "note": "Kısa bir kayıttan bir kişiye benzeyen ses üretilebilir. Sesin doğal gelmesi arayanı kesin olarak tanıyabileceğiniz anlamına gelmez."
        },
        {
          "quote": "Bu hesaba hemen yol parası gönder.",
          "heading": "Yeni bir alıcı var",
          "note": "Tanıdığınız kişinin adını duymakla para gidecek hesabı tanımak iki ayrı konudur. Talebi ve alıcıyı ayrıca kontrol edin."
        },
        {
          "quote": "Geri arama, şarjım bitiyor.",
          "heading": "Kontrol yolu kapatılıyor",
          "note": "Söylenen durum mümkün olabilir. Yine de sizi tanıdık bir kanaldan doğrulama yapmaktan vazgeçirmesine izin vermeyin."
        }
      ],
      "check": "Görüşmeyi bitirip yakınınızı rehberinizden arayın. Ulaşamıyorsanız onu görebilecek başka bir yakınınıza siz ulaşın. Doğrulama bitene kadar ödemeyi bekletin.",
      "help": "Ödeme yaptıysanız bankanıza hemen bildirin. Aile üyelerinize benzer bir talep alabileceklerini ayrı bir görüşmeyle haber verin.",
      "watch": "#video-ileri-yas-ludo"
    }
  },
  {
    "id": "banka-promosyon",
    "group": "seniors",
    "title": "Promosyon mesajı geldiğinde",
    "intro": "Banka çalışanı olduğunu söyleyen biri şifrenizi veya tek kullanımlık kodu isteyebilir. Promosyon haberi içeren bir mesaj da sizi sahte başvuru sayfasına götürebilir.",
    "example": "“Promosyonunuz hazır. Banka kodunuzu söyleyin ya da basvuru.example.com adresine girin.”",
    "signals": "Kod isteniyor ve başvuru mesajdaki adrese taşınıyor.",
    "actions": [
      "Şifre veya giriş kodunu telefonda ve mesajda paylaşmayın.",
      "Bankanın uygulamasını kendiniz açın veya kartınızdaki resmî numarayı arayın.",
      "Bilgi paylaştıysanız bankanızla hemen kendi resmî kanalı üzerinden görüşün."
    ],
    "takeaway": "Promosyonu ve hesap işlemini doğrudan bankadan doğrulayın.",
    "practice": "#zarar-kontrolu",
    "practiceLabel": "İlk güvenli adımları gör",
    "source": "Türkiye Bankalar Birliği · Hesap güvenliği",
    "sourceUrl": "https://www.tbb.org.tr/sites/default/files/son-eklenenler/finansal_guvenliginizi_artiracak_davranis_onerileri.pdf#page=1",
    "task": {
      "first": "s-emekli",
      "transfer": "seniors-public-benefit",
      "retry": "s-saglik",
      "contrast": "Telefonunuza bağlantı gelmeden de bankanızın kendi kampanyalarına ulaşabilirsiniz.",
      "why": "Mesajdaki sayfanın kime ait olduğu belirsiz.",
      "alternatives": [
        "Başvuru süresinin kısalığı mesajı doğruluyor.",
        "Sayfanın resmî renkleri kullanması yeterli."
      ],
      "corrections": [
        "Bir son tarih sizi kontrol etmeden başvurmaya yönlendirebilir.",
        "Renkler ve logolar kolayca kopyalanabilir. Uygulamaya kendi simgesinden ulaşın."
      ]
    },
    "guide": {
      "goal": "Kampanya duyurusuyla giriş izni isteyen mesajı ayırın.",
      "channel": "SMS",
      "from": "Birikim Duyuru",
      "context": "Bir banka kampanyasını araştırdığınız gün bir mesaj aldınız.",
      "clues": [
        {
          "quote": "Emekli promosyonunuz hazır.",
          "heading": "Kampanyanın adını biliyorlar",
          "note": "Gerçek bir kampanyanın adı ve görseli başka bir mesajda da kullanılabilir. Kampanya koşullarını bankanın kendi uygulamasında bulun."
        },
        {
          "quote": "Bugün son gün → bonus.example.com",
          "heading": "Başvuru yolu size gönderiliyor",
          "note": "Bir bağlantının içinde bankanın adının geçmesi onu bankanın adresi yapmaz. Adresi açmadan uygulamanın simgesine kendiniz dokunun."
        },
        {
          "quote": "Aradığımızda onay kodunu okuyun.",
          "heading": "Kod hangi işleme ait?",
          "note": "Giriş veya para transferi kodu bir başkasının sizin adınıza işlem yapmasına yarayabilir. Bankacılık şifrenizi ve tek kullanımlık kodu telefonda söylemeyin."
        }
      ],
      "check": "Kartınızın arkasındaki banka numarasını kendiniz arayın. “Bu isimde bir kampanya var mı, başvuru bankanın uygulamasında hangi bölümde?” diye sorun.",
      "help": "Şifre veya kod verdiyseniz bankaya hemen ulaşın. Şüpheli giriş ya da ödeme olup olmadığını kontrol ettirin. Arayan kişinin tekrar dönüş yapmasını beklemeyin.",
      "watch": "#video-banka-arama"
    }
  },
  {
    "id": "iban-kiralama",
    "group": "common",
    "title": "Hesabıma gelen para kimin?",
    "intro": "Bir iş teklifi, müşterilerin parasını kendi hesabınıza alıp başkasına göndermenizi istiyorsa hesabınız bu işlemlerde kullanılmış olur. Şifreniz istenmese de risk vardır.",
    "example": "Bir mağaza her aktarım için komisyon öneriyor.",
    "signals": "Kişisel hesabınızda başkalarının ödemeleri dolaşıyor.",
    "actions": [
      "Tahsilat teklifini reddedin.",
      "Hesabınızı kullandırmayın.",
      "Para geldiyse kendi bankanızla görüşün."
    ],
    "takeaway": "Ücret almakla başkası adına para aktarmayı ayırın.",
    "source": "Türkiye Bankalar Birliği · Hesap güvenliği",
    "sourceUrl": "https://www.tbb.org.tr/sites/default/files/son-eklenenler/finansal_guvenliginizi_artiracak_davranis_onerileri.pdf#page=1",
    "practice": "#tekrar-turu",
    "practiceLabel": "Tekrar planı",
    "task": {
      "first": "deniz",
      "transfer": "youth-kulup",
      "retry": "ara-hesap",
      "contrast": "Bir arkadaşınız yemekte kendi payına düşen tutarı size geri gönderiyor. Burada başkaları adına tahsilat yapma ve parayı aktarma görevi yok.",
      "why": "Aidatlar kişisel hesabıma gelip başka yere aktarılacak.",
      "alternatives": [
        "Şifreyi kendim girdiğim için hesap riske girmez.",
        "Aynı gün aktarmak işlemin sorumluluğunu kaldırır."
      ],
      "corrections": [
        "Parayı sizin aktarmanız da hesabınızın başkaları için kullanılmasına yol açar.",
        "Hesabınızdaki işlemler süreleri kısa olsa da kayda geçer."
      ]
    },
    "video": "https://youtu.be/rXSOrJGp-Wk",
    "guide": {
      "goal": "Kazancınızla başkaları adına para aktarmayı ayırt edin.",
      "channel": "İş teklifi",
      "from": "Evden çalışma ilanı",
      "context": "Derslerinizin yanında yapabileceğiniz bir ek iş arıyorsunuz.",
      "clues": [
        {
          "quote": "Müşteriler ödemeyi sizin hesabınıza yapacak.",
          "heading": "Para nereden geliyor?",
          "note": "Bir işte kazancınızı kendi hesabınıza almanız olağandır. Burada size gelen para, tanımadığınız müşterilerin mağazaya yaptığı ödemelerden oluşuyor."
        },
        {
          "quote": "Payınızı ayırıp kalanı verdiğimiz hesaba gönderin.",
          "heading": "Para nereden geçiyor?",
          "note": "Müşteri ile son alıcı arasındaki transferlerde hesap sahibi olarak siz görünürsünüz. Paranın kaynağını ve alıcısını bilmeden bu akışta yer alırsınız."
        },
        {
          "quote": "Şifre istemiyoruz, yalnızca IBAN yeterli.",
          "heading": "Şifre vermeseniz de risk var",
          "note": "IBAN, hesabı tanımlayan uluslararası hesap numarasıdır. Bu olayda kritik ayrıntı başkalarının parasını kendi hesabınızdan geçirmek için anlaşmanızdır."
        }
      ],
      "check": "Teklifi reddedin. İşin tanımını bir cümleye indirin. Bir müşterinin parasını alıp başkasına gönderiyorsanız hesabınızı bu işlem için kullandırmayın.",
      "help": "Hesabınıza beklenmedik para geldiyse harcamayın, çekmeyin veya başka bir hesaba aktarmayın. Bankanıza resmî kanaldan ulaşın ve teklif yazışmalarını saklayın."
    }
  },
  {
    "id": "beklenmeyen-havale",
    "group": "seniors",
    "title": "Yanlış havale mi geldi?",
    "intro": "Bir dekont görüntüsü bankanızın kayıtlarının yerini tutmaz. Para gerçekten gelmiş olsa bile arayanın istediği yeni hesap aynı kişiye ait olmayabilir.",
    "example": "“Yanlış gönderdim. Kardeşime geri gönderir misiniz?”",
    "signals": "İade için farklı hesap bildiriliyor.",
    "actions": [
      "Yeni transfer yapmayın.",
      "Banka uygulamanızı kendiniz açın.",
      "İade işlemini bankanıza sorun."
    ],
    "takeaway": "İadeyi arayan kişinin tarif ettiği yoldan yapmayın.",
    "source": "Türkiye Bankalar Birliği · Hesap güvenliği",
    "sourceUrl": "https://www.tbb.org.tr/sites/default/files/son-eklenenler/finansal_guvenliginizi_artiracak_davranis_onerileri.pdf#page=1",
    "practice": "#tekrar-turu",
    "practiceLabel": "Tekrar planı",
    "task": {
      "first": "seniors-return-transfer",
      "transfer": "yanlis-iade",
      "retry": "seniors-para",
      "contrast": "Beklediğiniz bir arkadaş ödemesinde amaç ve gönderen bellidir. Beklenmedik transferde yeni alıcıyı bilmiyorsunuz.",
      "why": "Yeni alıcının iadeye yetkisi henüz doğrulanmadı.",
      "alternatives": [
        "Tutar aynı kalırsa transfer iade sayılır.",
        "Arayanın tutarı bilmesi alıcıyı doğrular."
      ],
      "corrections": [
        "Başka bir hesaba yapacağınız havale ayrı bir ödemedir. İade sürecini bankanızdan sorun.",
        "Tutarı bilmek, paranın gönderileceği hesabın sahibini doğrulamaz."
      ]
    },
    "guide": {
      "goal": "Bir dekontla gerçek hesap hareketini ayırın ve iadeyi doğrulayın.",
      "channel": "Telefon görüşmesi",
      "from": "Tanımadığınız biri",
      "context": "Bir kişi size yanlışlıkla havale yaptığını söylüyor.",
      "clues": [
        {
          "quote": "Dekontu gönderdim, bakar mısınız?",
          "heading": "Ekran görüntüsü yeterli mi?",
          "note": "Dekont görüntüsü düzenlenebilir veya başka bir işleme ait olabilir. Hesabınızdaki hareketi bankanızın uygulamasından ya da doğrudan bankadan kontrol edin."
        },
        {
          "quote": "Para size gelmiş, hemen geri gönderin.",
          "heading": "Gelen para neyi gösterir?",
          "note": "Hesapta para görünmesi yalnızca bir hareket olduğunu gösterir. Arayanın yetkisini ve anlattığı olayın doğru olduğunu ayrıca kontrol etmek gerekir."
        },
        {
          "quote": "Kardeşimin hesabına atın, benimki kapalı.",
          "heading": "Farklı bir alıcı öneriliyor",
          "note": "Bu talebi yerine getirirseniz hesabınızdan yeni bir ödeme yapmış olursunuz. İade için bankanızın yönlendirmesini isteyin."
        }
      ],
      "check": "Görüşmeyi kapatın. Bankanıza “Tanımadığım birinden havale geldi. Benden farklı bir hesaba para isteniyor. Nasıl ilerlemeliyim?” diye sorun.",
      "help": "Yeni bir transfer yaptıysanız bankayla hemen görüşün. Gelen ve giden işlemin saatini, alıcıyı ve size ulaşan numarayı güvenli bir yerde saklayın."
    }
  },
  {
    "id": "bagli-cihazlar",
    "group": "youth",
    "title": "Hangi cihazlar bağlı?",
    "intro": "Mesajlaşma hesabınıza bağlanan ikinci bir cihaz, siz telefonunuzu kullanırken de açık kalabilir. Bağlantı izni bir gruba katılmaktan farklıdır.",
    "example": "“Takıma girmek için cihaz bağla ekranından bu kodu okut.”",
    "signals": "Katılım için yeni bir tarayıcıyı yetkilendirmeniz isteniyor.",
    "actions": [
      "Uygulamanın cihaz listesini kendiniz açın.",
      "Tanımadığınız oturumları sonlandırın.",
      "Hesap ayarlarını ve son etkinliği gözden geçirin."
    ],
    "takeaway": "Karekodun hangi işlemi başlattığını okuyun.",
    "source": "Meta · Cihaz bağlama istekleri (İngilizce)",
    "sourceUrl": "https://about.fb.com/news/2026/03/meta-launches-new-anti-scam-tools-deploys-ai-technology-to-fight-scammers-and-protect-people/",
    "practice": "#tekrar-turu",
    "practiceLabel": "Tekrar planı",
    "task": {
      "first": "parents-cihaz",
      "transfer": "youth-giris",
      "retry": "parents-onay",
      "contrast": "Kendiniz bağladığınız bir bilgisayarı tanırsınız. Bir daveti kabul ederken yeni cihaz bağlanması beklenmez.",
      "why": "Açık oturumu hesap ayarlarından sonlandırabilirim.",
      "alternatives": [
        "Telefonumun geçmişini temizlemem yeterli olur.",
        "Ekran kilitlenince hesaptan da çıkış yapılır."
      ],
      "corrections": [
        "Telefonunuzdaki tarama kayıtları diğer bilgisayardaki açık oturumdan bağımsızdır.",
        "Ekran kilidini açan kişi önceki oturuma dönebilir. Hesap ayarlarından çıkış yapın."
      ]
    },
    "guide": {
      "goal": "Bir grup daveti ile yeni cihaz bağlama iznini ayırın.",
      "channel": "Uygulama bildirimi",
      "from": "Mesajlaşma hesabı",
      "context": "Takım sohbetine katılmanız için arkadaşınız bir karekod gönderdi. Ekrandaki metin değişti.",
      "clues": [
        {
          "quote": "Takıma katılmak için okut.",
          "heading": "Size söylenen amaç",
          "note": "Bir sohbete katılmak istiyorsunuz. Kodun yanında yazan notu herhangi biri ekleyebilir. Asıl izin ekranında hangi işlemin yapılacağını okuyun."
        },
        {
          "quote": "Yeni bir tarayıcı bağlamak istiyor.",
          "heading": "Uygulamanın istediği izin",
          "note": "Bağlı cihaz, hesabınıza ikinci bir ekrandan erişebilir. Siz telefonunuzu kullanırken de açık kalabilir. Hangi bilgisayarın bağlanacağını bilmiyorsanız iptal edin."
        },
        {
          "quote": "Bu cihaz mesajlarınıza erişebilecek.",
          "heading": "Onayın etkisi devam edebilir",
          "note": "Telefonu kilitlemeniz ya da davet mesajını silmeniz, önceden verilmiş oturum iznini kaldırmayabilir. Bağlı cihazları uygulamanın ayarlarından yönetin."
        }
      ],
      "check": "Uygulamada “Bağlı cihazlar” veya “Oturumlar” bölümüne girin. Cihaz adıyla son kullanım saatini karşılaştırın. Davet için arkadaşınıza başka bir yoldan sorun.",
      "help": "İzin verdiyseniz tanımadığınız cihazın oturumunu kapatın, hesap güvenliği ayarlarını ve gönderilen mesajları kontrol edin. Şüpheli mesaj giden kişileri uyarın.",
      "watch": "#video-gencler-ludo"
    }
  },
  {
    "id": "teknik-destek",
    "group": "common",
    "title": "Arayan teknik servis mi?",
    "intro": "Kendiliğinden gelen bir destek araması, bilgisayarınızda sorun olduğunun kanıtı değildir. Uzaktan denetim izni, başka birinin cihazınızda işlem yapmasına imkân verebilir.",
    "example": "“Hemen bağlanıp telefonunuzu onaralım.”",
    "signals": "Siz destek talebinde bulunmadınız.",
    "actions": [
      "Denetim izni vermeyin.",
      "Aramayı sonlandırın.",
      "Gerekirse kendi seçtiğiniz servise ulaşın."
    ],
    "takeaway": "Destek talebini kendi kanalınızdan başlatın.",
    "source": "FTC · Sahte teknik destek (İngilizce)",
    "sourceUrl": "https://consumer.ftc.gov/features/pass-it-on/impersonator-scams/tech-support-scams",
    "practice": "#tekrar-turu",
    "practiceLabel": "Tekrar planı",
    "task": {
      "first": "seniors-destek",
      "transfer": "seniors-uygulama",
      "retry": "parents-cihaz",
      "contrast": "Servisle görüşmeyi kendiniz başlatsanız bile cihaz denetimi ayrı bir izindir.",
      "why": "İnterneti kesmek canlı bağlantıyı durdurabilir.",
      "alternatives": [
        "Ekranı karartmam uzaktan erişimi sona erdirir.",
        "Uygulamayı küçültünce verilen izin geri alınır."
      ],
      "corrections": [
        "Ekranın kararması iletişim bağlantısının kesildiğini göstermez.",
        "Arka planda çalışan uygulamanın yetkisi sürebilir. Cihazı kontrol ettirin."
      ]
    },
    "guide": {
      "goal": "Yardım teklifinin ne zaman cihazınızı kontrol etme iznine dönüştüğünü görün.",
      "channel": "Telefon görüşmesi",
      "from": "Bilgisayar destek hattı",
      "context": "Siz arıza kaydı açmadınız. Arayan kişi bağlantınızda sorun gördüğünü söylüyor.",
      "clues": [
        {
          "quote": "Cihazınızdan hata bildirimi aldık.",
          "heading": "Aramayı siz mi başlattınız?",
          "note": "Beklenmedik bir aramayı doğrulamak için kişinin verdiği numarayı aramak sizi yine aynı gruba ulaştırabilir. Kendi servisinizin iletişim bilgisini bağımsız olarak bulun."
        },
        {
          "quote": "Ekrandaki paylaşım iznini kabul edin.",
          "heading": "Neyin görünmesine izin veriyorsunuz?",
          "note": "Ekranınızda özel mesajlar ve kodlar görünebilir. Uzaktan denetimi de açarsanız karşıdaki kişi cihazınızda işlem yapabilir."
        },
        {
          "quote": "Şimdi banka uygulamanızı açın.",
          "heading": "Konu değişti",
          "note": "Bağlantı sorununu incelemek için hesabınızdaki bakiyeyi görmeleri gerekmez. Görüşmeyi bitirin ve bankacılık işlemi yapmayın."
        }
      ],
      "check": "Kendi başınıza çözemediğiniz bir hata varsa cihazın yardım menüsünden destek isteyin. Destek talebini kendiniz başlatmış olsanız bile her iznin gerekçesini ayrı sorun.",
      "help": "Uzaktan denetim açıksa cihazın internet bağlantısını kesin. Güvenilir başka bir cihazdan ilgili hesapları koruyun. Banka bilgileri görünmüşse bankaya ulaşın ve cihazı güvendiğiniz bir uzmana kontrol ettirin.",
      "watch": "#video-teknik-destek"
    }
  },
  {
    "id": "yapay-ses",
    "group": "parents",
    "title": "Sesli not gerçekten çocuğunuzdan mı?",
    "intro": "Kısa bir kayıttan tanıdık bir sese benzeyen yeni sözler üretilebilir. Duyduğunuz sesi çözümlemeye çalışırken asıl talebi gözden kaçırmayın.",
    "example": "“Baba, şimdi arama. Bilet parasını bu hesaba yolla.”",
    "signals": "Para isteniyor ve kontrol etmeniz engelleniyor.",
    "actions": [
      "Havaleyi bekletin.",
      "Önceden bildiğiniz numarayı arayın.",
      "Ulaşamazsanız bir başka yakınınıza sorun."
    ],
    "takeaway": "Tanıdık sesi ayrı kanaldan kontrol edin.",
    "source": "FTC · Ses taklidi ve acil durumlar (İngilizce)",
    "sourceUrl": "https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes",
    "practice": "#tekrar-turu",
    "practiceLabel": "Tekrar planı",
    "task": {
      "first": "parents-ses",
      "transfer": "s-yapay-video",
      "retry": "y-arkadas",
      "contrast": "Sıradan bir aile selamıyla hemen para isteyen ve geri aramayı yasaklayan bir ses kaydını karşılaştırın.",
      "why": "Ses ve görüntü taklit edilebilir veya yeniden kullanılabilir.",
      "alternatives": [
        "Yüz ile sesin uyuşması arayanın kimliğini doğrular.",
        "Aile grubunda paylaşılması görüntüyü doğrular."
      ],
      "corrections": [
        "Ses ve görüntü birlikte de taklit edilebilir. Yakınınıza ayrı bir kanaldan ulaşın.",
        "Gerçek bir aile üyesi de kontrol etmeden bir kaydı başkasına iletebilir."
      ]
    },
    "guide": {
      "goal": "Sesi tanısanız bile olayın nerede ve kiminle doğrulanacağını planlayın.",
      "channel": "Sesli not dökümü",
      "from": "Gezi grubundan iletildi",
      "context": "Çocuğunuz bugün okul gezisinde. Tanımadığınız bir numaradan bir ses kaydı geliyor.",
      "clues": [
        {
          "quote": "Anne, müzenin önündeyim.",
          "heading": "Yer bilgisini başkası bilebilir mi?",
          "note": "Gezi güzergâhı okul duyurusunda veya bir aile paylaşımında yer almış olabilir. Doğru bir ayrıntı, kaydın kimden geldiğini tek başına açıklamaz."
        },
        {
          "quote": "Bilet için hemen bu numaraya para gönder.",
          "heading": "Sesin ötesindeki istek",
          "note": "Bir ses kaydı yapay zekâyla oluşturulabilir veya eski bir kayıttan alınabilir. Sesin kusurlarını aramak yerine ödeme koşulunu ve alıcıyı kontrol edin."
        },
        {
          "quote": "Öğretmeni arama, otobüs kalkıyor.",
          "heading": "Bağımsız doğrulama engelleniyor",
          "note": "Acele etmek çocuğunuza yardım etmek gibi gelebilir. Gezi sorumlusuna doğrudan ulaşmak hem durumu anlamanıza hem de doğru kişiye yardım etmenize yarar."
        }
      ],
      "check": "Geziden önce kaydettiğiniz öğretmen numarasını kullanın veya okulu kendiniz arayın. Hem çocuğunuzun durumunu hem de ek ücret talebini ayrı ayrı sorun.",
      "help": "Ödemeyi yaptıysanız önce bankanızı arayın. Okula haber verin ve ses kaydını özel olarak saklayın. Kaydı veli grubuna yaymadan diğer aileleri uyarın.",
      "watch": "#video-tanidik-ses"
    }
  },
  {
    "id": "kanit-saklama",
    "group": "common",
    "title": "Olaydan sonra neyi saklamalıyım?",
    "intro": "Acil önlemleri aldıktan sonra olayın ne zaman gerçekleştiğini ve hangi işlemin yapıldığını gösteren bilgileri saklayın. Özel kayıtları açık gruplarda paylaşmayın.",
    "example": "“Artık konuşmayı silin. İadeyi yapacağız.”",
    "signals": "Mesajlar veya ilan kaybolabilir.",
    "actions": [
      "Gerekirse önce bankanıza ulaşın.",
      "Tarihli mesaj ve işlem kayıtlarını saklayın.",
      "Belgeleri yalnız yetkili başvuru kanalında kullanın."
    ],
    "takeaway": "Kanıtı saklarken özel bilgileri koruyun.",
    "source": "Report Fraud · Olay kayıtları (İngilizce)",
    "sourceUrl": "https://www.reportfraud.police.uk/faqs",
    "practice": "#tekrar-turu",
    "practiceLabel": "Tekrar planı",
    "task": {
      "first": "youth-iz",
      "transfer": "seniors-delil",
      "retry": "seniors-para",
      "contrast": "Profildeki ad değişebilir. Tarihli konuşma ve dekont, işlemi birlikte açıklar.",
      "why": "Tarih ve işlem kaydı konuşmayla ödemeyi ilişkilendirir.",
      "alternatives": [
        "Görünen profil fotoğrafı başvuru için yeterlidir.",
        "Herkese açık paylaşım resmî başvurunun yerine geçer."
      ],
      "corrections": [
        "Aynı fotoğraf pek çok hesapta bulunabilir. Olayı zaman ve işlem bilgileriyle destekleyin.",
        "Açık paylaşım özel bilgilerinizi yayabilir. Yetkili kurumun başvuru yolunu kullanın."
      ]
    },
    "guide": {
      "goal": "Bir başvuru için olayın zamanını, kaynağını ve işlemi bir araya getirin.",
      "channel": "Olay notları",
      "from": "İkinci el alışverişi",
      "context": "Siparişiniz ulaşmadı, satıcı sizi engelledi. Bankanıza haber verdiniz. Hangi kayıtları tutarsınız?",
      "clues": [
        {
          "quote": "10.15 • İlanı gördüm.",
          "heading": "Kaynağı kaydedin",
          "note": "İlan başlığı, profil adı, varsa ilan numarası ve adresi daha sonra içeriği tanımlamaya yardımcı olur. Kanıt toplamak için şüpheli bağlantıyı yeniden açmayın."
        },
        {
          "quote": "10.22 • Ödeme hesabı mesajla geldi.",
          "heading": "Konuşmanın bağlamını koruyun",
          "note": "Tek bir cümle yerine mümkünse talep, tarih, saat ve gönderenin birlikte göründüğü kaydı saklayın. Asıl konuşmayı değiştirmeyin."
        },
        {
          "quote": "10.30 • Ödeme yaptım.",
          "heading": "İşlemle yazışmayı eşleştirin",
          "note": "Bankanızdaki işlem tarihi ve referans numarası, mesajdaki istekle hangi işlem arasında ilişki olduğunu açıklamanıza yardım eder. Dekontu herkese açık paylaşmayın."
        }
      ],
      "check": "Kısa bir zaman çizelgesi yazın. İlan, mesaj ve işlem kaydını ayrı tutun. Asıllarını özel bir klasörde koruyun ve yalnızca gereken belgeleri yetkili kanala iletin.",
      "help": "Bir kaydı kaybettiyseniz var olanları saklayın. Bankanızdan işlem kaydını isteyin. Eksik bilgiyi tahmin etmek yerine hatırladığınız yaklaşık zamanı belirtin."
    }
  }
];
window.TOD_EXAMPLES = [
  {
    "id": "deniz",
    "message": "Deniz, bir mağazanın müşteri ödemelerini kendi hesabında toplayıp başka hesaplara aktaracağı esnek bir iş teklifi alıyor. Her işlem için komisyon var. Hangi ayrıntı en belirleyici?",
    "explanation": "Şifre istenmese bile Deniz başkası adına tahsilat yapacak.",
    "choiceIds": [
      "a",
      "b",
      "c"
    ],
    "choices": [
      "Çalışma saatlerinin esnek bırakılması",
      "Müşteri ödemelerinin kişisel hesaba gelmesi",
      "İşlem başına komisyon hesaplanması"
    ],
    "correct": 1,
    "feedback": [
      "Çalışma saati para akışını açıklamaz.",
      "Şifre istenmese bile Deniz başkası adına tahsilat yapacak.",
      "Komisyon ücret yöntemini gösterir."
    ]
  },
  {
    "id": "alan-adi",
    "message": "Karekodun önizlemesinde bilet.example.com/okul yazıyor. Adresi açmadan kayıtlı ana alan adını seçin.",
    "explanation": "bilet alt alan, okul sayfa yoludur. Ana alan adı example.com olarak okunur.",
    "choiceIds": [
      "a",
      "b",
      "c"
    ],
    "choices": [
      "bilet",
      "example.com",
      "okul"
    ],
    "correct": 1,
    "feedback": [
      "Bu parça alt alan adıdır.",
      "bilet alt alan, okul sayfa yoludur. Ana alan adı example.com olarak okunur.",
      "Bu parça sayfa yoludur."
    ]
  },
  {
    "id": "ara-hesap",
    "message": "İşveren size bir IBAN listesi yolladı. Müşterilerden gelen paraları kendi hesabınızdan bu listeye dağıtmanızı istiyor.",
    "explanation": "Gelen parayı başkaları için dağıtmanız isteniyor.",
    "choiceIds": [
      "a",
      "b",
      "c"
    ],
    "choices": [
      "İlk gün yalnız küçük tutarları iletirim",
      "Kendi hesabımla aracılığı reddederim",
      "Listede şirket adı varsa kabul ederim"
    ],
    "correct": 1,
    "feedback": [
      "Küçük tutarlar da hesabınızdan geçer.",
      "Gelen parayı başkaları için dağıtmanız isteniyor.",
      "Hesap adı bu işleme yetki vermez."
    ]
  },
  {
    "id": "yanlis-iade",
    "message": "Hesabınıza gerçekten para geldi. Arayanın önerdiği alıcı ise gönderen kişi değil. İlk adımınız nedir?",
    "explanation": "İade için kendi bankanızın yönlendirmesini alın.",
    "choiceIds": [
      "a",
      "b",
      "c"
    ],
    "choices": [
      "Tutar eşleştiği için alıcıya gönderirim",
      "İadeyi bankamın kendi hattına sorarım",
      "Arayanın verdiği danışmanı ararım"
    ],
    "correct": 1,
    "feedback": [
      "Tutar yalnızca miktarı gösterir.",
      "İade için kendi bankanızın yönlendirmesini alın.",
      "Danışmanı da arayan seçmiş olur."
    ]
  }
];
