/* Seçenek kimliği içerikle birlikte saklanır. Ekrandaki konum puana etki etmez. */
window.TOD_DATA = {
  "youth": {
    "title": "Gençler",
    "description": "Burs, oyun, sosyal medya ve iş fırsatlarında güvenli kararlar.",
    "questions": [
      {
        "id": "y-qr",
        "topic": "Kafedeki QR kod",
        "kind": "social",
        "from": "Masadaki menü kartının açıklaması",
        "message": "Menüyü görmek için masadaki QR kodu okuttunuz. Açılan menu.example.com sayfası kart numaranızı ve güvenlik kodunu istiyor. Karekod başka bir etiketin üzerine yapıştırılmış.",
        "choices": [
          "Kilit işaretini arayıp devam ederim",
          "Menüyü doğrudan görevliye sorarım",
          "Etiket masadaysa kartımı girerim"
        ],
        "correct": 1,
        "explanation": "QR kodun masada olması veya sayfanın kilit işareti göstermesi güvenilirliği kanıtlamaz. Menü için kart bilgisi istenmesi ve üst üste yapıştırılan etiket, durup işletmeden doğrulamak için nedenlerdir.",
        "clues": [
          "Menü görüntülemek için kart bilgisi istenmesi",
          "Başka bir etiketin üzerine yapıştırılmış QR etiketi"
        ],
        "tip": "QR kodla açılan beklenmedik işlemi işletmeden doğrulayın.",
        "review": "QR kodla açılan sayfalarda beklenmedik bilgi taleplerini kontrol etme",
        "skill": "adres",
        "level": 1,
        "feedback": [
          "Kilit, sayfanın kime ait olduğunu göstermez.",
          "QR kodun masada olması veya sayfanın kilit işareti göstermesi güvenilirliği kanıtlamaz. Menü için kart bilgisi istenmesi ve üst üste yapıştırılan etiket, durup işletmeden doğrulamak için nedenlerdir.",
          "Etiket sonradan değiştirilmiş olabilir."
        ],
        "choiceIds": [
          "y-qr-a",
          "y-qr-b",
          "y-qr-c"
        ],
        "lesson": "baglanti-qr"
      },
      {
        "id": "y-burs",
        "topic": "Burs başvurusu hakkında bir mesaj",
        "kind": "sms",
        "from": "Kampüs Burs Birimi",
        "message": "Tebrikler! Burs aday listesine seçildin. Dosyanı bugün tamamlamak için 290 TL işlem ücreti yatırman gerekiyor.",
        "choices": [
          "Burs kurumunun duyurusuna bakarım",
          "Mesajdan başvuru belgesi isterim",
          "Dosya kapanmadan ücreti yatırırım"
        ],
        "correct": 0,
        "explanation": "Burs vaadi karşılığında istenen ön ödeme şüphelidir. Bursu veren kurumun resmî adresini kendiniz bulun ve başvuru koşullarını oradan doğrulayın.",
        "clues": [
          "Beklenmedik burs müjdesi",
          "Bugün ödeme yapma baskısı"
        ],
        "tip": "Burs ödemesi istenirse önce kurumun kendi duyurusunu okuyun.",
        "review": "Burs ve işlem ücreti tekliflerini bağımsız doğrulama",
        "skill": "mesaj",
        "level": 1,
        "feedback": [
          "Burs vaadi karşılığında istenen ön ödeme şüphelidir. Bursu veren kurumun resmî adresini kendiniz bulun ve başvuru koşullarını oradan doğrulayın.",
          "Belgeyi de aynı kişi hazırlayabilir.",
          "Süre baskısı ücreti haklı çıkarmaz."
        ],
        "choiceIds": [
          "y-burs-a",
          "y-burs-b",
          "y-burs-c"
        ],
        "lesson": "burs-staj"
      },
      {
        "id": "y-oyun",
        "topic": "Oyun hesabına bir hediye",
        "kind": "social",
        "from": "Arena Oyun Hediyeleri",
        "message": "Hesabına ücretsiz 5.000 oyun parası yükleyebiliriz. Kullanıcı adını ve parolanı bize özel mesajla gönder; ödül hemen tanımlansın.",
        "choices": [
          "Şifremi verip sonra yenilerim",
          "Önce ödülün fotoğrafını isterim",
          "Ödülü oyun içinden araştırırım"
        ],
        "correct": 2,
        "explanation": "Ücretsiz ödül vaadi, hesap bilgilerini almak için kullanılabilir. Parola hiçbir özel mesajda paylaşılmamalıdır.",
        "clues": [
          "Gerçek dışı ücretsiz ödül",
          "Parolanın özel mesajla istenmesi"
        ],
        "tip": "Oyun kampanyalarını uygulamanın kendi duyurularından kontrol edin.",
        "review": "Oyun hesabı parolasını ve giriş bilgilerini koruma",
        "skill": "hesap",
        "level": 1,
        "feedback": [
          "Şifreyi hemen kullanabilirler.",
          "Ödül görseli kopyalanabilir.",
          "Ücretsiz ödül vaadi, hesap bilgilerini almak için kullanılabilir. Parola hiçbir özel mesajda paylaşılmamalıdır."
        ],
        "choiceIds": [
          "y-oyun-a",
          "y-oyun-b",
          "y-oyun-c"
        ],
        "lesson": "oyun-hesabi"
      },
      {
        "id": "y-kod",
        "topic": "Sosyal medya giriş kodu",
        "kind": "social",
        "from": "FotoPaylaş Destek",
        "message": "Hesabında sorun tespit ettik. Telefonuna gelen altı haneli doğrulama kodunu hemen yanıt olarak gönderirsen hesabını koruyabiliriz.",
        "choices": [
          "Gönderene destek kaydını sorarım",
          "Süresi dolmadan kodu bildiririm",
          "Uygulamadan girişleri incelerim"
        ],
        "correct": 2,
        "explanation": "Tek kullanımlık kod hesabınıza giriş sağlayabilir. Yardım teklifiyle gelen kod isteklerini yanıtlamayın.",
        "clues": [
          "Giriş kodunun istenmesi",
          "Hemen yanıt verme baskısı"
        ],
        "tip": "Doğrulama kodunu arkadaşınızla veya destek hesabıyla paylaşmayın.",
        "review": "Tek kullanımlık doğrulama kodunu paylaşmama",
        "skill": "hesap",
        "level": 2,
        "feedback": [
          "Aynı sohbet bağımsız destek kanalı sayılmaz.",
          "Kısa süreli kod da erişim sağlayabilir.",
          "Tek kullanımlık kod hesabınıza giriş sağlayabilir. Yardım teklifiyle gelen kod isteklerini yanıtlamayın."
        ],
        "choiceIds": [
          "y-kod-a",
          "y-kod-b",
          "y-kod-c"
        ],
        "lesson": "arkadas-kodu"
      },
      {
        "id": "y-is",
        "topic": "Evden çalışma teklifi",
        "kind": "email",
        "from": "İlk Adım İş Ekibi",
        "subject": "Evden çalışma başvurunuz",
        "message": "Haftada birkaç saat çalışarak yüksek gelir elde edebilirsiniz. Başvurunuzu açmak için 450 TL kayıt bedelini bugün yatırın.",
        "choices": [
          "Ücreti makbuz karşılığı öderim",
          "Başvuruyu şirketten kendim doğrularım",
          "Önce yarısını yatırmayı öneririm"
        ],
        "correct": 1,
        "explanation": "İş başvurusu için ön ödeme istenmesi ve hızlı karar baskısı önemli uyarılardır. Şirketin kendi sitesindeki ilanla karşılaştırın. Başvuru koşullarını insan kaynaklarına sorun.",
        "clues": [
          "İşe başlamadan ücret istenmesi",
          "Kolay ve yüksek gelir vaadi"
        ],
        "tip": "Başvuru için ücret isteyen şirketi bağımsız kaynaklardan araştırın.",
        "review": "İş ilanlarında ön ödeme ve kolay kazanç vaatleri",
        "skill": "para",
        "level": 1,
        "feedback": [
          "Makbuz işe alımı kanıtlamaz.",
          "İş başvurusu için ön ödeme istenmesi ve hızlı karar baskısı önemli uyarılardır. Şirketin kendi sitesindeki ilanla karşılaştırın. Başvuru koşullarını insan kaynaklarına sorun.",
          "Tutarın düşmesi alıcıyı doğrulamaz."
        ],
        "choiceIds": [
          "y-is-a",
          "y-is-b",
          "y-is-c"
        ],
        "lesson": "burs-staj"
      },
      {
        "id": "y-arkadas",
        "topic": "Arkadaş hesabından borç isteği",
        "kind": "social",
        "from": "Mert",
        "message": "Telefonum bozuldu, şu an çok sıkıştım. Bana hemen para yollar mısın? Akşama geri göndereceğim, kimseye söyleme.",
        "choices": [
          "Mert’i rehberimdeki numaradan ararım",
          "Eski yazışmalarla karşılaştırırım",
          "Aynı hesaptan ses kaydı isterim"
        ],
        "correct": 0,
        "explanation": "Bir arkadaş hesabı ele geçirilmiş olabilir; profil ve ses de tek başına yeterli kanıt değildir. Bildiğin numaradan bağımsız ulaş.",
        "clues": [
          "Acil para isteği",
          "Kimseye söylememe talebi"
        ],
        "tip": "Yakınınızdan para isteği gelirse kayıtlı numarasından geri arayın.",
        "review": "Tanıdık hesaptan gelen para isteğini doğrulama",
        "skill": "mesaj",
        "level": 2,
        "feedback": [
          "Bir arkadaş hesabı ele geçirilmiş olabilir; profil ve ses de tek başına yeterli kanıt değildir. Bildiğin numaradan bağımsız ulaş.",
          "Önceki konuşmalar hesaba erişen kişiye de görünebilir.",
          "Aynı kanaldaki kayıt kimliği tek başına kanıtlamaz."
        ],
        "choiceIds": [
          "y-arkadas-a",
          "y-arkadas-b",
          "y-arkadas-c"
        ],
        "lesson": "aile-sesi"
      },
      {
        "id": "youth-chat-registration",
        "kind": "social",
        "topic": "Sohbet hesabınızın doğrulama kodu",
        "from": "Kayıtlı bir arkadaş hesabı",
        "message": "Yeni telefonuma geçiyorum. Yanlışlıkla senin numaranı yazmışım. Birazdan gelen doğrulama kodunu iletebilir misin?",
        "choices": [
          "Kodu aynı sohbet içinde paylaşırım",
          "Arkadaşıma kayıtlı hattan ulaşırım",
          "Numaramı silme sözüyle iletirim"
        ],
        "correct": 1,
        "explanation": "Tek kullanımlık kod hesabınıza giriş için kullanılabilir. Arkadaş hesabı ele geçirilmiş olabilir.",
        "clues": [
          "Size gelen kodun başka birinin işlemi için istenmesi",
          "İsteğin doğrulanmamış bir sohbetten gelmesi"
        ],
        "tip": "WhatsApp gibi mesajlaşma uygulamalarında kayıt ve giriş kodlarınızı kendinize saklayın.",
        "review": "Kodu paylaşmadan, tanıdığınız kişiye başka bir kanaldan ulaşın.",
        "skill": "hesap",
        "level": 3,
        "feedback": [
          "Sohbeti bir başkası kullanıyor olabilir.",
          "Tek kullanımlık kod hesabınıza giriş için kullanılabilir. Arkadaş hesabı ele geçirilmiş olabilir.",
          "Bir söz kodun kullanımını engellemez."
        ],
        "choiceIds": [
          "youth-chat-registration-a",
          "youth-chat-registration-b",
          "youth-chat-registration-c"
        ],
        "lesson": "arkadas-kodu"
      },
      {
        "id": "youth-job-uniform",
        "kind": "email",
        "topic": "İlk iş günü için forma parası",
        "from": "Kıyı Etkinlik Hizmetleri",
        "subject": "İşe giriş hazırlıkları",
        "message": "Hafta sonu etkinlik ekibine kabul edildiniz. Forma bedelini bugün yatırınca ilk vardiyanız kesinleşecek. İlan artık başvuru sitesinde görünmeyecek.",
        "choices": [
          "Önce formanın resmini isterim",
          "Yazılı söz alıp ücreti öderim",
          "Şirketin kendi hattını ararım"
        ],
        "correct": 2,
        "explanation": "İş başlamadan ve resmî koşullar doğrulanmadan para istenmesi durup araştırmak için bir nedendir.",
        "clues": [
          "İşe başlamadan önce ödeme istenmesi",
          "Asıl ilan kaynağının ortadan kalkacağının söylenmesi"
        ],
        "tip": "İşe alım koşullarını şirketin kariyer sayfası veya daha önce doğruladığınız numara üzerinden sorun.",
        "review": "Ön ödeme yapmadan iş ilanını bağımsız bir kaynaktan doğrulayın.",
        "skill": "para",
        "level": 2,
        "feedback": [
          "Resim vardiyayı doğrulamaz.",
          "Söz veren kişinin yetkisi belirsiz.",
          "İş başlamadan ve resmî koşullar doğrulanmadan para istenmesi durup araştırmak için bir nedendir."
        ],
        "choiceIds": [
          "youth-job-uniform-a",
          "youth-job-uniform-b",
          "youth-job-uniform-c"
        ],
        "lesson": "burs-staj"
      },
      {
        "id": "youth-market-listing",
        "kind": "social",
        "topic": "Satış uygulamasının dışına çıkan ödeme",
        "from": "Kurgusal ilan alıcısı",
        "message": "Kulaklığı alıyorum. Ödemeyi almak için uygulamadan çıkıp alici.example.com sayfasında kartını doğrula. İşlemi oradan bitirelim.",
        "choices": [
          "Uygulamadaki ödemeye bakarım",
          "Alıcıdan ikinci bir adres isterim",
          "Sayfa aynı logoyu taşıyorsa girerim"
        ],
        "correct": 0,
        "explanation": "Platformda gerçekleşen bir işlem, aynı platformun sipariş veya satış ekranından bağımsız olarak kontrol edilebilir.",
        "clues": [
          "Ödeme için platformdan çıkmanızın istenmesi",
          "Para almak için kart doğrulaması talep edilmesi"
        ],
        "tip": "Alışveriş uygulaması dışındaki ödeme veya iade bağlantılarına kart bilgisi girmeyin.",
        "review": "Satışın durumunu uygulamadaki satış ekranından kontrol edin.",
        "skill": "adres",
        "level": 2,
        "feedback": [
          "Platformda gerçekleşen bir işlem, aynı platformun sipariş veya satış ekranından bağımsız olarak kontrol edilebilir.",
          "İkinci adres de alıcının kontrolünde olabilir.",
          "Logo başka bir sayfaya taşınabilir."
        ],
        "choiceIds": [
          "youth-market-listing-a",
          "youth-market-listing-b",
          "youth-market-listing-c"
        ],
        "lesson": "sahte-alisveris"
      }
    ]
  },
  "parents": {
    "title": "Ebeveynler",
    "description": "Okul, alışveriş, aile ve kargo mesajlarında dikkat edilmesi gerekenler.",
    "questions": [
      {
        "id": "p-teslimat",
        "topic": "Beklediğiniz paket geliyor",
        "kind": "sms",
        "from": "Sipariş verdiğiniz mağazanın teslimat bildirimi",
        "message": "Siparişiniz bugün dağıtıma çıkmıştır. Teslimat durumunu alışveriş uygulamanızdan takip edebilirsiniz. Mesajda bağlantı, ödeme veya bilgi talebi yok. Uygulamayı kendiniz açtığınızda sipariş numarası ve dağıtım durumu da eşleşiyor.",
        "choices": [
          "Bu mesajı kesin sahte diye bildiririm",
          "Uygulamadan teslimatı izlerim",
          "Gönderene adresimi tekrar yollarım"
        ],
        "correct": 1,
        "explanation": "Bu örnekte bildirimi bağımsız açtığınız uygulamadaki gerçek siparişinizle doğruladınız. Teslimatı takip edebilirsiniz. Bu mesajın doğrulanmış olması, aynı adla gelen sonraki istekleri otomatik olarak güvenilir yapmaz.",
        "clues": [
          "Bildirimin bağımsız açılan uygulamadaki siparişle eşleşmesi",
          "Mesajda bağlantı, ödeme veya bilgi talebi olmaması"
        ],
        "tip": "Her mesajı reddetmek yerine bilgiyi bağımsız kanaldan doğrulayın; yeni talepleri ayrıca değerlendirin.",
        "review": "Teslimat bildirimini bağımsız uygulamada doğrulayıp uygun davranışı seçme",
        "skill": "mesaj",
        "level": 1,
        "feedback": [
          "Uygulama kaydıyla çelişen bir durum yok.",
          "Bu örnekte bildirimi bağımsız açtığınız uygulamadaki gerçek siparişinizle doğruladınız. Teslimatı takip edebilirsiniz. Bu mesajın doğrulanmış olması, aynı adla gelen sonraki istekleri otomatik olarak güvenilir yapmaz.",
          "Adresinizi tekrar iletmeniz istenmiyor."
        ],
        "choiceIds": [
          "p-teslimat-a",
          "p-teslimat-b",
          "p-teslimat-c"
        ],
        "lesson": "okul-kargo"
      },
      {
        "id": "p-okul",
        "topic": "Okul adına ödeme isteği",
        "kind": "sms",
        "from": "Okul Duyuru Hattı",
        "message": "Çocuğunuzun gezi katılımı için bugün 680 TL ödemeniz gerekiyor. Açıklamaya öğrencinin adını yazıp bu kişisel hesaba gönderin.",
        "choices": [
          "Okulu önceden kayıtlı hattan ararım",
          "Gruptaki ilk dekontu beklerim",
          "Hesap adını mesajdan teyit ederim"
        ],
        "correct": 0,
        "explanation": "Okul adı kullanılması ve çocuğunuzun bilinmesi mesajın gerçek olduğunu kanıtlamaz. Ödeme bilgisini okulun bağımsız resmî kanalından kontrol edin.",
        "clues": [
          "Kişisel hesaba para istenmesi",
          "Aynı gün ödeme baskısı"
        ],
        "tip": "Okul ödemelerini mesajdaki numaradan değil okulun bilinen iletişim kanalından doğrulayın.",
        "review": "Okul adına gelen ödeme taleplerini doğrulama",
        "skill": "para",
        "level": 1,
        "feedback": [
          "Okul adı kullanılması ve çocuğunuzun bilinmesi mesajın gerçek olduğunu kanıtlamaz. Ödeme bilgisini okulun bağımsız resmî kanalından kontrol edin.",
          "Bir başka veli de aynı talebe inanmış olabilir.",
          "Mesajın kaynağı hâlâ belirsiz."
        ],
        "choiceIds": [
          "p-okul-a",
          "p-okul-b",
          "p-okul-c"
        ],
        "lesson": "okul-kargo"
      },
      {
        "id": "p-alisveris",
        "topic": "Alışverişte büyük indirim",
        "kind": "social",
        "from": "AileSepeti Fırsatları",
        "message": "Bugüne özel yüzde 90 indirim! Ürün yalnızca firsat.example.com adresinde. Son on dakika; kart bilgilerinizi girip siparişi tamamlayın.",
        "choices": [
          "Site içindeki yorumlara göre alırım",
          "Kilit simgesi varsa alışveriş yaparım",
          "Satıcıyı başka kaynaktan araştırırım"
        ],
        "correct": 2,
        "explanation": "Aşırı indirim ve süre baskısı şüphe nedenidir. HTTPS veya iyi görünen tasarım tek başına satıcının güvenilirliğini kanıtlamaz.",
        "clues": [
          "Gerçekçi olmayan indirim",
          "Son dakika baskısı"
        ],
        "tip": "Siparişten önce satıcıyı mesaj ve reklam dışındaki kaynaklarda araştırın.",
        "review": "Sahte alışveriş ilanlarında satıcıyı doğrulama",
        "skill": "adres",
        "level": 1,
        "feedback": [
          "Site içindeki yorumları satıcı seçebilir.",
          "Kilit simgesi ürünü teslim alacağınızı göstermez.",
          "Aşırı indirim ve süre baskısı şüphe nedenidir. HTTPS veya iyi görünen tasarım tek başına satıcının güvenilirliğini kanıtlamaz."
        ],
        "choiceIds": [
          "p-alisveris-a",
          "p-alisveris-b",
          "p-alisveris-c"
        ],
        "lesson": "sahte-alisveris"
      },
      {
        "id": "p-paylasim",
        "topic": "Çocuğun bilgilerinin paylaşılması",
        "kind": "social",
        "from": "Paylaşım taslağınız",
        "message": "Canım kızım Ece, Işık Okulu 4-A sınıfında! Okul çıkışı her gün 15.30’da alıyorum. Kimlik kartı fotoğrafını da anı olsun diye ekledim.",
        "choices": [
          "Sadece çocuğumun yüzünü örterim",
          "Konum etiketini kapatıp yayımlarım",
          "Kimlik ve okul bilgilerini çıkarırım"
        ],
        "correct": 2,
        "explanation": "Okul, düzenli saat ve kimlik görseli birlikte çocuğun mahremiyetini zedeler. Paylaşımın kimler tarafından görüleceğini ve içeriğini azaltın.",
        "clues": [
          "Okul ve sınıfın açık yazılması",
          "Düzenli saat ve kimlik görseli"
        ],
        "tip": "Çocuğa ait okul ve kimlik bilgilerini herkese açık paylaşmayın.",
        "review": "Çocuğun kişisel bilgilerini çevrim içi koruma",
        "skill": "medya",
        "level": 1,
        "feedback": [
          "Yazıdaki bilgiler çocuğunuzu tanıtabilir.",
          "Metin okul ve çıkış saatini açıklıyor.",
          "Okul, düzenli saat ve kimlik görseli birlikte çocuğun mahremiyetini zedeler. Paylaşımın kimler tarafından görüleceğini ve içeriğini azaltın."
        ],
        "choiceIds": [
          "p-paylasim-a",
          "p-paylasim-b",
          "p-paylasim-c"
        ],
        "lesson": "cocuk-gizliligi"
      },
      {
        "id": "p-aile",
        "topic": "Yeni numaradan aile isteği",
        "kind": "sms",
        "from": "Kızınız olduğunu söyleyen kişi",
        "message": "Anne, numaram değişti. Telefonum da bozuldu. Şimdi ödeme yapmam gerek; bu hesaba para gönderir misin? Sonra anlatırım.",
        "choices": [
          "Yeni numaradan resim isterim",
          "Çocuğumu eski numaradan ararım",
          "Aile lakabımızı doğru yazarsa öderim"
        ],
        "correct": 1,
        "explanation": "Yeni numara ve acil para talebi, aile bireyi taklidinde kullanılabilir. Mesajın içinden gelen kanıt yerine önceden bildiğiniz kanalı kullanın.",
        "clues": [
          "Yeni numara iddiası",
          "Hemen para gönderme isteği"
        ],
        "tip": "Yakınınızın numarası değişti denirse eski kayıtlı numarayı veya başka aile bireyini arayın.",
        "review": "Yeni numaradan gelen aile içi para isteğini doğrulama",
        "skill": "mesaj",
        "level": 2,
        "feedback": [
          "Eski bir fotoğraf yeniden gönderilebilir.",
          "Yeni numara ve acil para talebi, aile bireyi taklidinde kullanılabilir. Mesajın içinden gelen kanıt yerine önceden bildiğiniz kanalı kullanın.",
          "Lakap başka sohbetlerde bulunabilir."
        ],
        "choiceIds": [
          "p-aile-a",
          "p-aile-b",
          "p-aile-c"
        ],
        "lesson": "aile-sesi"
      },
      {
        "id": "p-kargo",
        "topic": "Kargonuz hakkında bir mesaj",
        "kind": "sms",
        "from": "Paket Bilgilendirme",
        "message": "Paketiniz dağıtıma çıkamadı. Teslim için 24 TL fark ödeyin ve kart bilgilerinizi paket.example.com sayfasına girin.",
        "choices": [
          "Kargo uygulamasından kontrol ederim",
          "Küçük tutarı kartımla öderim",
          "Paket simgesine göre karar veririm"
        ],
        "correct": 0,
        "explanation": "Küçük tutarlı ödeme ve kart bilgisi isteği de risklidir. Kargo durumunu mesajdaki bağlantıdan bağımsız kontrol edin.",
        "clues": [
          "Kart bilgisi istenmesi",
          "Mesaj içindeki ödeme adresine yönlendirme"
        ],
        "tip": "Kargo için ödeme istenirse şirketin uygulamasını kendiniz açın.",
        "review": "Kargo mesajındaki ödeme bağlantılarını doğrulama",
        "skill": "adres",
        "level": 2,
        "feedback": [
          "Küçük tutarlı ödeme ve kart bilgisi isteği de risklidir. Kargo durumunu mesajdaki bağlantıdan bağımsız kontrol edin.",
          "Küçük tutar için de kart bilgileri isteniyor.",
          "Simge taşıyıcıyı doğrulamaz."
        ],
        "choiceIds": [
          "p-kargo-a",
          "p-kargo-b",
          "p-kargo-c"
        ],
        "lesson": "okul-kargo"
      },
      {
        "id": "parents-delivery-redelivery",
        "kind": "sms",
        "topic": "Kargo yeniden teslim bedeli",
        "from": "Kent Gönderi",
        "message": "Adres eksik olduğu için dağıtım gerçekleşmedi. Yeniden teslim için adres ve kart bilgilerinizi gonderi.example.com üzerinden güncelleyin.",
        "choices": [
          "Bağlantıdaki takip koduna bakarım",
          "Sipariş ekranını kendim açarım",
          "Önce yalnızca ev adresimi girerim"
        ],
        "correct": 1,
        "explanation": "Teslimat iddiasını mesajdaki adresi kullanmadan, alışveriş veya kargo uygulamanızdan doğrulayın.",
        "clues": [
          "Teslimat bahanesiyle kart bilgilerinin istenmesi",
          "Bilgilerin mesajdaki bir sayfada güncellenmesinin talep edilmesi"
        ],
        "tip": "Beklediğiniz bir paket olsa bile takip ekranını kendiniz açın.",
        "review": "Kargo hareketlerini alışveriş ya da kargo uygulamasından doğrulayın.",
        "skill": "adres",
        "level": 3,
        "feedback": [
          "Kod gerçek bir kayıttan alınmış olabilir.",
          "Teslimat iddiasını mesajdaki adresi kullanmadan, alışveriş veya kargo uygulamanızdan doğrulayın.",
          "Ev adresiniz de korunması gereken bir bilgidir."
        ],
        "choiceIds": [
          "parents-delivery-redelivery-a",
          "parents-delivery-redelivery-b",
          "parents-delivery-redelivery-c"
        ],
        "lesson": "okul-kargo"
      },
      {
        "id": "parents-disaster-donation",
        "kind": "social",
        "topic": "Deprem sonrası acil bağış çağrısı",
        "from": "Kurgusal Dayanışma Paylaşımı",
        "message": "Deprem bölgesi için bu akşam malzeme alıyoruz. Kurum hesabı yoğun, bağışı mesajla vereceğimiz kişisel hesaba gönderin.",
        "choices": [
          "Grup yöneticisinin sözünü yeterli bulurum",
          "Hesapta vakıf adı geçerse yollarım",
          "Yardım kuruluşunun kendi ilanına bakarım"
        ],
        "correct": 2,
        "explanation": "Zaman baskısı veya tanıdık birinin paylaşması hesabın yetkili olduğunu göstermez. Bağış kanalını kuruluşun açıklamasından doğrulayın.",
        "clues": [
          "Kuruluş adına kişisel hesaba para istenmesi",
          "Resmî bağış kanalı yerine mesajlaşmaya yönlendirilmesi"
        ],
        "tip": "Bağış ekranını doğruladığınız kurumun resmî sitesinden açın.",
        "review": "Bağışta alıcı hesabı kuruluşun kendi duyurusundan doğrulayın.",
        "skill": "para",
        "level": 2,
        "feedback": [
          "Yönetici hesabın sahibini araştırmamış olabilir.",
          "Açıklamadaki ad tahsilat yetkisini göstermez.",
          "Zaman baskısı veya tanıdık birinin paylaşması hesabın yetkili olduğunu göstermez. Bağış kanalını kuruluşun açıklamasından doğrulayın."
        ],
        "choiceIds": [
          "parents-disaster-donation-a",
          "parents-disaster-donation-b",
          "parents-disaster-donation-c"
        ],
        "lesson": "iban-kiralama"
      },
      {
        "id": "parents-rental-listing",
        "kind": "social",
        "topic": "Evi görmeden kapora isteme",
        "from": "Kurgusal kiralık ev ilanı",
        "message": "Evi henüz gösteremiyoruz. Çok talep var. İlanı sizin için tutmak üzere bugün kapora gönderirseniz randevu ayarlarız.",
        "choices": [
          "Yetkiyi ve evi kontrol ederim",
          "Önce küçük kapora teklif ederim",
          "Kimlik fotoğrafı gelince öderim"
        ],
        "correct": 0,
        "explanation": "Fotoğraf ve acele talebi, ilana kimin yetkili olduğunu göstermez. Kapora öncesinde tarafları ve koşulları bağımsız olarak kontrol edin.",
        "clues": [
          "Evi görmeden kapora istenmesi",
          "Başka adaylar olduğu söylenerek acele ettirilmesi"
        ],
        "tip": "İlanın doğruluğu ve karşı tarafın yetkisi belirsizse para göndermeyin.",
        "review": "Kapora talebinde acele etmeyin ve ilanı doğrulayın.",
        "skill": "para",
        "level": 3,
        "feedback": [
          "Fotoğraf ve acele talebi, ilana kimin yetkili olduğunu göstermez. Kapora öncesinde tarafları ve koşulları bağımsız olarak kontrol edin.",
          "Az para da geri alınamayabilir.",
          "Kimliğin kopyası ilan yetkisi vermez."
        ],
        "choiceIds": [
          "parents-rental-listing-a",
          "parents-rental-listing-b",
          "parents-rental-listing-c"
        ],
        "lesson": "sahte-alisveris"
      }
    ]
  },
  "seniors": {
    "title": "Telefon, banka ve sağlık",
    "description": "Telefon, banka, emeklilik ve sağlık mesajlarında sakin doğrulama.",
    "questions": [
      {
        "id": "s-polis",
        "topic": "Bir soruşturma hakkında arama",
        "kind": "call",
        "from": "Kendisini polis olarak tanıtan kişi",
        "message": "Hesabınız bir soruşturmada geçiyor. Paranızı korumak için hemen vereceğim güvenli hesaba aktarın. Bu görüşmeyi kimseye söylemeyin.",
        "choices": [
          "Arayandan dosya numarası isterim",
          "Kapatıp kuruma kendim ulaşırım",
          "Parayı parça parça gönderirim"
        ],
        "correct": 1,
        "explanation": "Resmî görevli olduğunu söylemek ve gizli para transferi istemek ciddi bir dolandırıcılık işaretidir. Görüşmeyi sonlandırıp kuruma bağımsız ulaşın.",
        "clues": [
          "Güvenli hesaba para aktarımı isteği",
          "Kimseye söylemeyin baskısı"
        ],
        "tip": "Telefondaki kişinin verdiği numarayı değil resmî kanaldan bulduğunuz numarayı kullanın.",
        "review": "Polis veya savcı taklidiyle para transferi isteği",
        "skill": "para",
        "level": 1,
        "feedback": [
          "Dosya numarasını arayan kişi de uydurabilir.",
          "Resmî görevli olduğunu söylemek ve gizli para transferi istemek ciddi bir dolandırıcılık işaretidir. Görüşmeyi sonlandırıp kuruma bağımsız ulaşın.",
          "Parçalara ayırmak alıcıyı değiştirmez."
        ],
        "choiceIds": [
          "s-polis-a",
          "s-polis-b",
          "s-polis-c"
        ],
        "lesson": "gorevli-taklidi"
      },
      {
        "id": "s-banka",
        "topic": "Banka şifresi ve kodu",
        "kind": "call",
        "from": "Kendisini banka çalışanı olarak tanıtan kişi",
        "message": "Hesabınızda sorun var. İşlemi durdurmak için internet şifrenizi ve telefonunuza gelen doğrulama kodunu şimdi söyleyin.",
        "choices": [
          "Bankamı karttaki hattan ararım",
          "Yalnızca geçici kodu söylerim",
          "Aramanın aktarılmasını isterim"
        ],
        "correct": 0,
        "explanation": "Şifre ve tek kullanımlık kodu isteyen aramaya güvenmeyin. Arayan kişi bazı bilgilerinizi bilse bile bankaya kart üzerindeki numaradan kendiniz ulaşın.",
        "clues": [
          "Şifre ve doğrulama kodu isteği",
          "Hemen karar verme baskısı"
        ],
        "tip": "Banka şifrenizi ve telefonunuza gelen kodu kimseyle paylaşmayın.",
        "review": "Banka şifresi ve doğrulama kodunu koruma",
        "skill": "hesap",
        "level": 1,
        "feedback": [
          "Şifre ve tek kullanımlık kodu isteyen aramaya güvenmeyin. Arayan kişi bazı bilgilerinizi bilse bile bankaya kart üzerindeki numaradan kendiniz ulaşın.",
          "Tek kod bile bir işlemi onaylayabilir.",
          "Aktarımı aynı arayan yönetiyor."
        ],
        "choiceIds": [
          "s-banka-a",
          "s-banka-b",
          "s-banka-c"
        ],
        "lesson": "hesap-koruma"
      },
      {
        "id": "s-emekli",
        "topic": "Emekli promosyonu bağlantısı",
        "kind": "sms",
        "from": "Emek Destek Duyuru",
        "message": "Yeni emekli promosyonunuz hazır. Hakkınızı kaybetmemek için bugün promosyon.example.com adresinden hesabınıza giriş yapın.",
        "choices": [
          "Mesajdaki sayfadan giriş yaparım",
          "Tanıdık banka logosuna bakarım",
          "Bankamın uygulamasını açarım"
        ],
        "correct": 2,
        "explanation": "Promosyon hakkını kaybetme baskısıyla giriş bağlantısına yönlendirmek şüphelidir. Bankanın kendi uygulaması veya şubesi üzerinden kontrol edin.",
        "clues": [
          "Hak kaybı korkusu",
          "Mesaj içindeki giriş adresi"
        ],
        "tip": "Banka bağlantılarını mesajdan açmak yerine uygulamayı kendiniz başlatın.",
        "review": "Promosyon mesajındaki bağlantıyı doğrulama",
        "skill": "adres",
        "level": 1,
        "feedback": [
          "Gönderilen sayfanın sahibi belirsiz.",
          "Logo kolayca kopyalanabilir.",
          "Promosyon hakkını kaybetme baskısıyla giriş bağlantısına yönlendirmek şüphelidir. Bankanın kendi uygulaması veya şubesi üzerinden kontrol edin."
        ],
        "choiceIds": [
          "s-emekli-a",
          "s-emekli-b",
          "s-emekli-c"
        ],
        "lesson": "banka-promosyon"
      },
      {
        "id": "s-saglik",
        "topic": "Sağlık randevunuz hakkında mesaj",
        "kind": "sms",
        "from": "Randevu Bilgilendirme",
        "message": "Sağlık randevunuz iptal edilmemesi için 39 TL onay ücreti gerekiyor. Ödemeyi bugün randevu.example.com adresinden yapın.",
        "choices": [
          "Mesaja randevu saatimi yazarım",
          "Ücret düşük olduğu için öderim",
          "Randevu kaydıma kendim bakarım"
        ],
        "correct": 2,
        "explanation": "Randevu iptali korkusuyla ödeme istemek şüphelidir. Mesajdaki adres veya numara yerine resmî randevu kanalı üzerinden doğrulayın.",
        "clues": [
          "İptal edilme baskısı",
          "Mesajdaki adresten ödeme isteği"
        ],
        "tip": "Sağlık randevusunu resmî sistemden veya doğrudan sağlık kuruluşundan kontrol edin.",
        "review": "Sağlık randevusu ve ödeme mesajlarını doğrulama",
        "skill": "mesaj",
        "level": 1,
        "feedback": [
          "Saati açıklamak kaydı doğrulamaz.",
          "Tutarın düşüklüğü gerekçeyi kanıtlamaz.",
          "Randevu iptali korkusuyla ödeme istemek şüphelidir. Mesajdaki adres veya numara yerine resmî randevu kanalı üzerinden doğrulayın."
        ],
        "choiceIds": [
          "s-saglik-a",
          "s-saglik-b",
          "s-saglik-c"
        ],
        "lesson": "banka-promosyon"
      },
      {
        "id": "s-odul",
        "topic": "Ödül için işlem ücreti",
        "kind": "call",
        "from": "Kendisini çekiliş görevlisi olarak tanıtan kişi",
        "message": "Büyük ödül kazandınız! Hediyeyi göndermemiz için önce küçük bir işlem ücreti yatırın. Bugün ödemezseniz hakkınız yanacak.",
        "choices": [
          "Fotoğraf gelirse ücreti öderim",
          "Çekilişin asıl düzenleyicisine ulaşırım",
          "Kargo bedelini pazarlık ederim"
        ],
        "correct": 1,
        "explanation": "Beklenmedik ödül karşılığında ücret istenmesi ve zaman baskısı dolandırıcılık işaretidir. Katıldığınız bir çekiliş varsa duyuruyu kendi kaynağından kontrol edin.",
        "clues": [
          "Beklenmedik ödül vaadi",
          "Ödül için peşin ücret isteği"
        ],
        "tip": "Ödülü almak için para istenirse ödeme yapmadan görüşmeyi durdurun.",
        "review": "Ödül vaadiyle istenen işlem ücretini sorgulama",
        "skill": "para",
        "level": 2,
        "feedback": [
          "Fotoğraf ödül kazandığınızı kanıtlamaz.",
          "Beklenmedik ödül karşılığında ücret istenmesi ve zaman baskısı dolandırıcılık işaretidir. Katıldığınız bir çekiliş varsa duyuruyu kendi kaynağından kontrol edin.",
          "Pazarlık sonucu değiştirmez."
        ],
        "choiceIds": [
          "s-odul-a",
          "s-odul-b",
          "s-odul-c"
        ],
        "lesson": "oltalama"
      },
      {
        "id": "s-yapay-video",
        "topic": "Aile grubundaki acil video",
        "kind": "social",
        "from": "Aile grubunda paylaşılan video",
        "message": "Videodaki kişi yeğeninize hem görüntü hem ses olarak çok benziyor. “Telefonum bozuldu, 20 dakika içinde bu yeni hesaba para göndermen gerekiyor; kimseyi arama” diyor.",
        "choices": [
          "Yeğenimi kayıtlı hattan ararım",
          "Yeni numaraya görüntülü dönerim",
          "Sesi tanırsam havaleyi yaparım"
        ],
        "correct": 0,
        "explanation": "Yapay zekâ ile üretilen görüntü ve sesler tanıdığınız birini taklit edebilir. Video tek başına kanıt değildir; para isteğini önceden bildiğiniz, bağımsız bir yoldan doğrulayın.",
        "clues": [
          "Çok kısa sürede para gönderme baskısı",
          "Kimseyi aramama isteği ve yeni hesap bilgisi"
        ],
        "tip": "Yakınınızdan acil para isteği gelirse kayıtlı numarasından geri arayın.",
        "review": "Yapay zekâ ile taklit edilen görüntü ve sesi bağımsız doğrulama",
        "skill": "medya",
        "level": 1,
        "feedback": [
          "Yapay zekâ ile üretilen görüntü ve sesler tanıdığınız birini taklit edebilir. Video tek başına kanıt değildir; para isteğini önceden bildiğiniz, bağımsız bir yoldan doğrulayın.",
          "Yeni hattın sahibini hâlâ bilmiyorsunuz.",
          "Ses tek başına kimlik kanıtı değildir."
        ],
        "choiceIds": [
          "s-yapay-video-a",
          "s-yapay-video-b",
          "s-yapay-video-c"
        ],
        "lesson": "yapay-ses"
      },
      {
        "id": "seniors-public-benefit",
        "kind": "sms",
        "topic": "Emekli ödemesi bildirimi",
        "from": "Kurgusal Sosyal Ödeme Birimi",
        "message": "Ek ödemeniz onaylandı. Bugün bitmeden e-Devlet hesabınızı odeme.example.com üzerinden doğrulayın.",
        "choices": [
          "Mesajdaki forma şifremi girerim",
          "Resmî uygulamayı kendim açarım",
          "Sayfada kurum amblemini ararım"
        ],
        "correct": 1,
        "explanation": "Kimlik, şifre ve ödeme bilgilerinizi doğrulamak için e-Devlet’e mesajdan bağımsız olarak ulaşın.",
        "clues": [
          "Beklenmedik bir ek ödeme vaadi",
          "e-Devlet doğrulamasının mesajdaki sayfadan istenmesi"
        ],
        "tip": "SGK ve benzeri kurumlara ait işlemleri resmî e-Devlet Kapısı üzerinden kontrol edin.",
        "review": "Kamu ödemesi mesajlarında e-Devlet’i kendiniz açın.",
        "skill": "adres",
        "level": 2,
        "feedback": [
          "Şifreyi alan sayfanın sahibi belirsiz.",
          "Kimlik, şifre ve ödeme bilgilerinizi doğrulamak için e-Devlet’e mesajdan bağımsız olarak ulaşın.",
          "Amblem kopyalanabilir."
        ],
        "choiceIds": [
          "seniors-public-benefit-a",
          "seniors-public-benefit-b",
          "seniors-public-benefit-c"
        ],
        "lesson": "banka-promosyon"
      },
      {
        "id": "seniors-return-transfer",
        "kind": "call",
        "topic": "Yanlışlıkla gönderilen para iddiası",
        "from": "Tanımadığınız bir arayan",
        "message": "Size yanlışlıkla para yolladım. Banka kapanmadan başka bir hesabıma aynısını gönderebilir misiniz? Hesap numarasını mesajla atacağım.",
        "choices": [
          "Dekont gelince parayı yollarım",
          "Bakiye arttıysa yeni hesaba öderim",
          "Bankama iade yolunu sorarım"
        ],
        "correct": 2,
        "explanation": "Gerçek bir havale olsa bile, bilinmeyen bir hesaba ayrı bir transfer yapmadan bankanızla konuşun.",
        "clues": [
          "İadenin başka bir hesaba yapılmasının istenmesi",
          "Hızlı karar vermeye zorlanmanız"
        ],
        "tip": "Aramayı kapatıp bankanızın uygulamasını veya kartınızın üzerindeki resmî numarayı kullanın.",
        "review": "Beklenmedik transfer iadesini bankanız üzerinden yürütün.",
        "skill": "para",
        "level": 3,
        "feedback": [
          "Görsel tek başına hesap kaydı sayılmaz.",
          "Para gelse bile diğer hesap farklı olabilir.",
          "Gerçek bir havale olsa bile, bilinmeyen bir hesaba ayrı bir transfer yapmadan bankanızla konuşun."
        ],
        "choiceIds": [
          "seniors-return-transfer-a",
          "seniors-return-transfer-b",
          "seniors-return-transfer-c"
        ],
        "lesson": "beklenmeyen-havale"
      },
      {
        "id": "seniors-appointment-change",
        "kind": "sms",
        "topic": "Randevu değişikliği için işlem ücreti",
        "from": "Kurgusal Randevu Birimi",
        "message": "Sağlık randevunuz ertelendi. Yeni saatinizi korumak için randevu.example.com üzerinden işlem ücreti ödeyin.",
        "choices": [
          "Randevumu kurumdan doğrularım",
          "Yeni saati verilen siteden seçerim",
          "Telefonuma gelen sayfadan öderim"
        ],
        "correct": 0,
        "explanation": "Randevunun gerçekten değişip değişmediğini mesajdaki bağlantıyı kullanmadan kontrol edin.",
        "clues": [
          "Randevu değişikliği bahanesiyle ödeme istenmesi",
          "İşlem durumunu yalnızca mesajdaki sayfadan doğrulamanızın istenmesi"
        ],
        "tip": "Sağlık randevularını kendi açtığınız MHRS ekranından veya sağlık kurumundan teyit edin.",
        "review": "Sağlık randevusu için mesajdaki ödeme bağlantısını kullanmayın.",
        "skill": "adres",
        "level": 3,
        "feedback": [
          "Randevunun gerçekten değişip değişmediğini mesajdaki bağlantıyı kullanmadan kontrol edin.",
          "Yeni saat gerçekte ayrılmamış olabilir.",
          "Mesajın telefonunuza gelmesi kaynağını kanıtlamaz."
        ],
        "choiceIds": [
          "seniors-appointment-change-a",
          "seniors-appointment-change-b",
          "seniors-appointment-change-c"
        ],
        "lesson": "banka-promosyon"
      }
    ]
  }
};
