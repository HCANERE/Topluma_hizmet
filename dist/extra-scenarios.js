(function () {
  const scenarios = [
  {
    "category": "youth",
    "id": "youth-kutuphane",
    "topic": "Kitap iadesi",
    "kind": "sms",
    "from": "Kütüphane",
    "message": "Yarın kitabınızı teslim edebilirsiniz. Kendi açtığınız öğrenci ekranında da aynı kitap ve tarih görünüyor. Sizden bilgi istenmiyor.",
    "clues": [
      "Beklenen hatırlatma",
      "Kayıtlar eşleşiyor"
    ],
    "tip": "İade tarihini kendi hesabınızda görmeniz yeterli.",
    "review": "İade tarihini kendi hesabınızda görmeniz yeterli.",
    "explanation": "Hatırlatmadaki kitap ve tarih kütüphanenin kendi ekranıyla uyuşuyor. Ek bir yanıt gerekmiyor.",
    "skill": "mesaj",
    "level": 3,
    "choices": [
      "Öğrenci numaramı yanıtlarım",
      "Takvimime iade gününü eklerim",
      "Bildirimi dolandırıcılık sayarım"
    ],
    "correct": 1,
    "feedback": [
      "Numaraya gerek yok.",
      "Hatırlatmadaki kitap ve tarih kütüphanenin kendi ekranıyla uyuşuyor. Ek bir yanıt gerekmiyor.",
      "Çelişki görünmüyor."
    ],
    "choiceIds": [
      "youth-kutuphane-a",
      "youth-kutuphane-b",
      "youth-kutuphane-c"
    ],
    "lesson": "oltalama"
  },
  {
    "category": "youth",
    "id": "youth-kulup",
    "topic": "Kulüp tahsilatı",
    "kind": "social",
    "from": "Topluluk ekibi",
    "message": "Üyeler aidatı sizin hesabınıza göndersin. Siz de akşam vereceğimiz hesaba topluca aktarın. Şifreniz gerekmiyor.",
    "clues": [
      "Başkaları adına tahsilat",
      "Sonradan belirlenecek alıcı"
    ],
    "tip": "Kulübün kendi ödeme kanalını kullanmasını isteyin.",
    "review": "Kulübün kendi ödeme kanalını kullanmasını isteyin.",
    "explanation": "Şifrenizi paylaşmasanız bile başkalarına ait paralar sizin hesabınızdan geçecek. İşlemin sorumluluğu konusunda açıklık yok.",
    "skill": "para",
    "level": 3,
    "choices": [
      "Kendi hesabımdan tahsilatı reddederim",
      "Üyelerin listesini alıp kabul ederim",
      "Yalnız bir gün için kabul ederim"
    ],
    "correct": 0,
    "feedback": [
      "Şifrenizi paylaşmasanız bile başkalarına ait paralar sizin hesabınızdan geçecek. İşlemin sorumluluğu konusunda açıklık yok.",
      "Liste tahsilat yetkisi vermez.",
      "Kısa süre de olsa para sizin hesabınızdan geçer."
    ],
    "choiceIds": [
      "youth-kulup-a",
      "youth-kulup-b",
      "youth-kulup-c"
    ],
    "lesson": "iban-kiralama"
  },
  {
    "category": "youth",
    "id": "youth-afis",
    "topic": "Kampüs afişi",
    "kind": "social",
    "from": "Etkinlik masası",
    "message": "Kampüsün kayıt adresi kayit.example.com olarak ilan edilmiş. Yeni afişin QR önizlemesinde form.example.com/kayit yazıyor.",
    "clues": [
      "Farklı adres",
      "Benzer sayfa adı"
    ],
    "tip": "Adresteki ilk eğik çizgiden önceki bölümü karşılaştırın.",
    "review": "Adresteki ilk eğik çizgiden önceki bölümü karşılaştırın.",
    "explanation": "İki adresteki kayıt ifadesi aynı yerde geçmiyor. Afişteki adresin kime ait olduğunu yalnızca son sözcüğe bakarak anlayamazsınız.",
    "skill": "adres",
    "level": 3,
    "choices": [
      "Sonda kayıt yazdığı için açarım",
      "Afiş kampüsteyse doğru sayarım",
      "Adresi etkinlik birimine sorarım"
    ],
    "correct": 2,
    "feedback": [
      "Son kelime sayfa yolunun parçası.",
      "Afişin kaynağı doğrulanmadı.",
      "İki adresteki kayıt ifadesi aynı yerde geçmiyor. Afişteki adresin kime ait olduğunu yalnızca son sözcüğe bakarak anlayamazsınız."
    ],
    "choiceIds": [
      "youth-afis-a",
      "youth-afis-b",
      "youth-afis-c"
    ],
    "lesson": "baglanti-qr"
  },
  {
    "category": "youth",
    "id": "youth-ceklis",
    "topic": "Çekiliş yayını",
    "kind": "social",
    "from": "Kampüs ekranı",
    "message": "Bir videoda sevdiğiniz yayıncı ödül için mesaj atmanızı istiyor. Görüntü bir hayran sayfasında ve yayın tarihi yok.",
    "clues": [
      "Başka hesap",
      "Eksik tarih"
    ],
    "tip": "Ödül koşullarını ilk yayıncının kanalında kontrol edin.",
    "review": "Ödül koşullarını ilk yayıncının kanalında kontrol edin.",
    "explanation": "Bir videonun hayran hesabında görünmesi, yayıncının bugün ödül dağıttığını göstermiyor.",
    "skill": "medya",
    "level": 1,
    "choices": [
      "Takipçi sayısına göre karar veririm",
      "Ses doğal gelirse mesaj atarım",
      "İlk yayını kendi kanalında ararım"
    ],
    "correct": 2,
    "feedback": [
      "Takipçi sayısı içeriğin kaynağını göstermez.",
      "Doğal ses kaydın güncel olduğunu göstermez.",
      "Bir videonun hayran hesabında görünmesi, yayıncının bugün ödül dağıttığını göstermiyor."
    ],
    "choiceIds": [
      "youth-ceklis-a",
      "youth-ceklis-b",
      "youth-ceklis-c"
    ],
    "lesson": "yapay-ses"
  },
  {
    "category": "youth",
    "id": "youth-tatil",
    "topic": "Ders iptali",
    "kind": "social",
    "from": "Sınıf grubu",
    "message": "Bir haber görseli yarın derslerin iptal edildiğini söylüyor. Haberin altında geçen yılın tarihi var.",
    "clues": [
      "Eski haber",
      "Yeni iddia"
    ],
    "tip": "Olay tarihini mevcut duyuruyla karşılaştırın.",
    "review": "Olay tarihini mevcut duyuruyla karşılaştırın.",
    "explanation": "Görsel doğru bir haberi içeriyor olabilir. Geçen yılın duyurusu yarınki derslerin durumunu açıklamıyor.",
    "skill": "medya",
    "level": 2,
    "choices": [
      "Görseli arkadaşlarıma iletirim",
      "Okulun güncel duyurusuna bakarım",
      "Yorumların çoğunluğuna uyarım"
    ],
    "correct": 1,
    "feedback": [
      "Paylaşmak hatayı büyütebilir.",
      "Görsel doğru bir haberi içeriyor olabilir. Geçen yılın duyurusu yarınki derslerin durumunu açıklamıyor.",
      "Yorumlar aynı eski habere dayanabilir."
    ],
    "choiceIds": [
      "youth-tatil-a",
      "youth-tatil-b",
      "youth-tatil-c"
    ],
    "lesson": "oltalama"
  },
  {
    "category": "youth",
    "id": "youth-montaj",
    "topic": "Kesilmiş söyleşi",
    "kind": "social",
    "from": "Kariyer kulübü",
    "message": "Burs söyleşisinden bir kesitte tüm öğrencilere ödeme sözü var. Tam kayıtta cümlenin başında “Sponsor bulunursa” deniyor.",
    "clues": [
      "Eksik koşul",
      "Tam kayıt mevcut"
    ],
    "tip": "Bir cümlenin öncesini ve sonrasını dinleyin.",
    "review": "Bir cümlenin öncesini ve sonrasını dinleyin.",
    "explanation": "Tam kayıt, ödemenin henüz gerçekleşmemiş bir koşula bağlı olduğunu gösteriyor.",
    "skill": "medya",
    "level": 3,
    "choices": [
      "Koşulu belirterek düzeltirim",
      "Kısa kesiti müjde olarak yayarım",
      "İki kaydı da kesin sahte sayarım"
    ],
    "correct": 0,
    "feedback": [
      "Tam kayıt, ödemenin henüz gerçekleşmemiş bir koşula bağlı olduğunu gösteriyor.",
      "Kesit koşulu dışarıda bırakıyor.",
      "Gerçek bir kayıt da eksik aktarılabilir."
    ],
    "choiceIds": [
      "youth-montaj-a",
      "youth-montaj-b",
      "youth-montaj-c"
    ],
    "lesson": "yapay-ses"
  },
  {
    "category": "youth",
    "id": "youth-giris",
    "topic": "Açık oturum",
    "kind": "social",
    "from": "Ortak bilgisayar",
    "message": "Okuldaki bilgisayarda e-postanızı açık unuttunuz. Telefonunuzdaki hesap ayarlarından o bilgisayarı görebiliyorsunuz.",
    "clues": [
      "Ortak cihaz",
      "Oturum erişilebilir"
    ],
    "tip": "Açık kalan cihazın oturumunu hesabınızdan sonlandırın.",
    "review": "Açık kalan cihazın oturumunu hesabınızdan sonlandırın.",
    "explanation": "Telefonunuzdan yönetebildiğiniz oturumu kapatırsanız ortak bilgisayardaki açık hesabın erişimini kesebilirsiniz.",
    "skill": "kurtarma",
    "level": 1,
    "choices": [
      "Telefondaki geçmişi temizlerim",
      "O oturumu uzaktan kapatırım",
      "Bilgisayarın kapanmasını beklerim"
    ],
    "correct": 1,
    "feedback": [
      "Telefon geçmişi diğer cihazı etkilemez.",
      "Telefonunuzdan yönetebildiğiniz oturumu kapatırsanız ortak bilgisayardaki açık hesabın erişimini kesebilirsiniz.",
      "Beklerken posta açık kalabilir."
    ],
    "choiceIds": [
      "youth-giris-a",
      "youth-giris-b",
      "youth-giris-c"
    ],
    "lesson": "bagli-cihazlar"
  },
  {
    "category": "youth",
    "id": "youth-kilit",
    "topic": "Giriş yapılamıyor",
    "kind": "social",
    "from": "Oyun desteği",
    "message": "Hesabınıza giremiyorsunuz. Şifreniz değiştirilmiş. Bir oyuncu ücretle hesabı kurtarabileceğini yazmış.",
    "clues": [
      "Erişim kaybı",
      "Ücretli yardım teklifi"
    ],
    "tip": "Oyunun resmî destek ekranına kendiniz gidin.",
    "review": "Oyunun resmî destek ekranına kendiniz gidin.",
    "explanation": "Oyuncunun hesabı açmaya yetkili olduğunu gösteren bir bilgi yok. Hesabın gerçek sahibini platform değerlendirebilir.",
    "skill": "kurtarma",
    "level": 2,
    "choices": [
      "Oyuncuya eski şifremi gönderirim",
      "Oyuncuya küçük bir avans veririm",
      "Oyunun kurtarma yolunu açarım"
    ],
    "correct": 2,
    "feedback": [
      "Eski şifre başka yerde de kullanılıyor olabilir.",
      "Ödeme yapan kişinin yetkisini kanıtlamaz.",
      "Oyuncunun hesabı açmaya yetkili olduğunu gösteren bir bilgi yok. Hesabın gerçek sahibini platform değerlendirebilir."
    ],
    "choiceIds": [
      "youth-kilit-a",
      "youth-kilit-b",
      "youth-kilit-c"
    ],
    "lesson": "oyun-hesabi"
  },
  {
    "category": "youth",
    "id": "youth-iz",
    "topic": "Kaybolan ilan",
    "kind": "social",
    "from": "İlan sohbeti",
    "message": "Ödeme sonrası satıcı sizi engelledi. Bankanıza bildirdiniz. İlan hâlâ açık ama silinebilir. Başvuruya ne eklersiniz?",
    "clues": [
      "Geçici ilan",
      "Ödeme kaydı"
    ],
    "tip": "Tarih ve işlem kanıtlarını özel bir yerde saklayın.",
    "review": "Tarih ve işlem kanıtlarını özel bir yerde saklayın.",
    "explanation": "Bankaya bildirim yapıldı. Artık başvuru için satış koşullarını ve ödemeyi birlikte gösteren kayıtları korumak önemli.",
    "skill": "kurtarma",
    "level": 3,
    "choices": [
      "İlanı, yazışmayı ve dekontu saklarım",
      "Yalnız satıcının görünen adını yazarım",
      "Tüm yazışmayı herkese açık paylaşırım"
    ],
    "correct": 0,
    "feedback": [
      "Bankaya bildirim yapıldı. Artık başvuru için satış koşullarını ve ödemeyi birlikte gösteren kayıtları korumak önemli.",
      "Görünen ad tek başına yetersiz.",
      "Kayıtlar özel bilgi içerebilir."
    ],
    "choiceIds": [
      "youth-iz-a",
      "youth-iz-b",
      "youth-iz-c"
    ],
    "lesson": "kanit-saklama"
  },
  {
    "category": "parents",
    "id": "parents-servis",
    "topic": "Servis listesi",
    "kind": "social",
    "from": "Veli grubu",
    "message": "Servis listesini yenilediğini söyleyen yeni bir yönetici, çocuğunuzun açık adresini özelden yazmanızı istiyor.",
    "clues": [
      "Yeni yönetici",
      "Adres istiyor"
    ],
    "tip": "Servis değişimini okuldan teyit edin.",
    "review": "Servis değişimini okuldan teyit edin.",
    "explanation": "Grup yönetimi değişmiş ve yeni kişi adres topluyor. Bu görevi okulun verip vermediğini bilmiyorsunuz.",
    "skill": "mesaj",
    "level": 3,
    "choices": [
      "Özel sohbetten adresi yazarım",
      "Okulun kayıtlı hattını ararım",
      "Gruptakiler yazınca ben de iletirim"
    ],
    "correct": 1,
    "feedback": [
      "Özel sohbet kişinin yetkisini göstermez.",
      "Grup yönetimi değişmiş ve yeni kişi adres topluyor. Bu görevi okulun verip vermediğini bilmiyorsunuz.",
      "Diğer veliler de yanılabilir."
    ],
    "choiceIds": [
      "parents-servis-a",
      "parents-servis-b",
      "parents-servis-c"
    ],
    "lesson": "cocuk-gizliligi"
  },
  {
    "category": "parents",
    "id": "parents-veli",
    "topic": "Veli girişi",
    "kind": "call",
    "from": "Okul destek hattı",
    "message": "Veli uygulamasını kurmanıza yardım eden kişi telefona gelen giriş kodunu okumak istiyor.",
    "clues": [
      "Giriş kodu",
      "Üçüncü kişi"
    ],
    "tip": "Kodu yalnız kendi başlattığınız işlemde kullanın.",
    "review": "Kodu yalnız kendi başlattığınız işlemde kullanın.",
    "explanation": "Giriş kodunu bilen biri hesabınızı kendi cihazında açabilir. Yardım eden kişinin kodu bilmesi gerekmiyor.",
    "skill": "hesap",
    "level": 1,
    "choices": [
      "Kodu sadece kendi ekranıma girerim",
      "Yardımcıya geçici kodu söylerim",
      "Kodu yazıp sonra mesajı silerim"
    ],
    "correct": 0,
    "feedback": [
      "Giriş kodunu bilen biri hesabınızı kendi cihazında açabilir. Yardım eden kişinin kodu bilmesi gerekmiyor.",
      "Yardım teklifi erişim yetkisi vermez.",
      "Silmeden önce kod kullanılabilir."
    ],
    "choiceIds": [
      "parents-veli-a",
      "parents-veli-b",
      "parents-veli-c"
    ],
    "lesson": "hesap-koruma"
  },
  {
    "category": "parents",
    "id": "parents-cihaz",
    "topic": "Bağlı cihaz",
    "kind": "social",
    "from": "Aile sohbeti",
    "message": "Çocuğunuzun takımına katılım için bir karekod okuttunuz. Mesajlaşma uygulamanız tanımadığınız bir tarayıcının bağlandığını gösteriyor.",
    "clues": [
      "Yeni tarayıcı",
      "Beklenmeyen cihaz bağlantısı"
    ],
    "tip": "Bağlı cihazları uygulama içinden inceleyin.",
    "review": "Bağlı cihazları uygulama içinden inceleyin.",
    "explanation": "Takıma katılmak için tanımadığınız bir tarayıcının mesajlarınızı okuması gerekmez. Bu bağlantı ayrı bir oturum açmış.",
    "skill": "hesap",
    "level": 2,
    "choices": [
      "Takım grubundan çıkıp beklerim",
      "Sohbetin bildirimlerini kapatırım",
      "Tanımadığım oturumu kapatırım"
    ],
    "correct": 2,
    "feedback": [
      "Gruptan çıkmak erişimi kesmez.",
      "Bildirim ayarı oturumu kapatmaz.",
      "Takıma katılmak için tanımadığınız bir tarayıcının mesajlarınızı okuması gerekmez. Bu bağlantı ayrı bir oturum açmış."
    ],
    "choiceIds": [
      "parents-cihaz-a",
      "parents-cihaz-b",
      "parents-cihaz-c"
    ],
    "lesson": "bagli-cihazlar"
  },
  {
    "category": "parents",
    "id": "parents-onay",
    "topic": "Bekleyen işlem",
    "kind": "social",
    "from": "Ortak tablet",
    "message": "Siz fotoğraf yüklerken giriş onayı geldi. Ekranda başka bir şehir ve kullanmadığınız bir bilgisayar yazıyor. Bu girişi başlatmadınız.",
    "clues": [
      "Yabancı cihaz",
      "Başlatılmayan giriş"
    ],
    "tip": "Ekrandaki işlemi kendi başlattığınız işlemle karşılaştırın.",
    "review": "Ekrandaki işlemi kendi başlattığınız işlemle karşılaştırın.",
    "explanation": "Fotoğraf yüklemeniz kullanmadığınız başka bir cihazdan giriş isteğini açıklamıyor.",
    "skill": "hesap",
    "level": 3,
    "choices": [
      "Fotoğraf işlemi için onay veririm",
      "Bildirim tekrarlanırsa onaylarım",
      "İsteği reddedip girişleri incelerim"
    ],
    "correct": 2,
    "feedback": [
      "Fotoğraf yüklemek başka bir giriş gerektirmez.",
      "Tekrar gelen istek yetki sağlamaz.",
      "Fotoğraf yüklemeniz kullanmadığınız başka bir cihazdan giriş isteğini açıklamıyor."
    ],
    "choiceIds": [
      "parents-onay-a",
      "parents-onay-b",
      "parents-onay-c"
    ],
    "lesson": "hesap-koruma"
  },
  {
    "category": "parents",
    "id": "parents-ses",
    "topic": "Yeni numaradan ses",
    "kind": "social",
    "from": "Sesli not",
    "message": "Çocuğunuza benzeyen bir ses okul gezisinde kaldığını söylüyor. Yeni bir numaradan bilet parası istiyor.",
    "clues": [
      "Yeni numara",
      "Sesle ödeme talebi"
    ],
    "tip": "Önceden bildiğiniz bir kanaldan yakınınıza ulaşın.",
    "review": "Önceden bildiğiniz bir kanaldan yakınınıza ulaşın.",
    "explanation": "Ses benzerliği yeni hattın sahibini doğrulamıyor. Kayıtlı numara başka bir iletişim yolu sağlıyor.",
    "skill": "medya",
    "level": 2,
    "choices": [
      "Yine aynı numaradan ses isterim",
      "Çocuğumu bildiğim hattan ararım",
      "Ses tanıdıksa bileti öderim"
    ],
    "correct": 1,
    "feedback": [
      "Yeni bir kayıt aynı kaynaktan gelir.",
      "Ses benzerliği yeni hattın sahibini doğrulamıyor. Kayıtlı numara başka bir iletişim yolu sağlıyor.",
      "Ses gerçek bir kayıttan alınabilir."
    ],
    "choiceIds": [
      "parents-ses-a",
      "parents-ses-b",
      "parents-ses-c"
    ],
    "lesson": "yapay-ses"
  },
  {
    "category": "parents",
    "id": "parents-duyuru",
    "topic": "Yemek listesi",
    "kind": "social",
    "from": "Okul panosu",
    "message": "Okul yemeğinin kaldırıldığını öne süren ekran görüntüsü dolaşıyor. Tam duyuruda yalnız bir binada tadilat olduğu yazıyor.",
    "clues": [
      "Eksik metin",
      "Sınırlı kapsam"
    ],
    "tip": "Tam duyurudaki bina ve tarih bilgisini kontrol edin.",
    "review": "Tam duyurudaki bina ve tarih bilgisini kontrol edin.",
    "explanation": "Tam metin tadilatın kapsamını tek binayla sınırlıyor. Kırpılmış görüntü bunu bütün okula yayıyor.",
    "skill": "medya",
    "level": 3,
    "choices": [
      "Tam metindeki kapsamı paylaşırım",
      "Görselin altındaki yorumu aktarırım",
      "Okul logosu varsa görsele inanırım"
    ],
    "correct": 0,
    "feedback": [
      "Tam metin tadilatın kapsamını tek binayla sınırlıyor. Kırpılmış görüntü bunu bütün okula yayıyor.",
      "Yorum metni genişletiyor.",
      "Logo eksik kısmı tamamlamaz."
    ],
    "choiceIds": [
      "parents-duyuru-a",
      "parents-duyuru-b",
      "parents-duyuru-c"
    ],
    "lesson": "oltalama"
  },
  {
    "category": "parents",
    "id": "parents-kart",
    "topic": "Kart hareketi",
    "kind": "sms",
    "from": "Sipariş ekranı",
    "message": "Satış sayfasına kart bilgisi girdiniz. Banka uygulamasında tanımadığınız bir işlem görüyorsunuz.",
    "clues": [
      "Kart bilgisi girildi",
      "Tanımadığınız işlem"
    ],
    "tip": "Kartın arkasındaki numaradan bankaya hemen ulaşın.",
    "review": "Kartın arkasındaki numaradan bankaya hemen ulaşın.",
    "explanation": "Tanımadığınız kart hareketini inceleyebilecek ve gerekli önlemleri alabilecek yer kartınızı veren bankadır.",
    "skill": "kurtarma",
    "level": 1,
    "choices": [
      "Satıcının geri dönmesini beklerim",
      "Bankamın kart hattını ararım",
      "Alışveriş hesabımı kapatırım"
    ],
    "correct": 1,
    "feedback": [
      "Beklemek bildirimi geciktirir.",
      "Tanımadığınız kart hareketini inceleyebilecek ve gerekli önlemleri alabilecek yer kartınızı veren bankadır.",
      "Mağaza hesabı kart işlemini durdurmaz."
    ],
    "choiceIds": [
      "parents-kart-a",
      "parents-kart-b",
      "parents-kart-c"
    ],
    "lesson": "sahte-alisveris"
  },
  {
    "category": "parents",
    "id": "parents-sifre",
    "topic": "Ortak parola",
    "kind": "social",
    "from": "Üyelik ekranı",
    "message": "Yanlış bir sayfaya girdiğiniz parolayı e-posta hesabınızda da kullanıyorsunuz. Hâlâ giriş yapabiliyorsunuz.",
    "clues": [
      "Paylaşılan parola",
      "İki hesapta aynı şifre"
    ],
    "tip": "Güvendiğiniz cihazdan etkilenen hesapları güvenceye alın.",
    "review": "Güvendiğiniz cihazdan etkilenen hesapları güvenceye alın.",
    "explanation": "Aynı parolayı bilen biri iki hesaba da girebilir. Birbirinden farklı yeni parolalar bu ortak riski azaltır.",
    "skill": "kurtarma",
    "level": 2,
    "choices": [
      "Sadece o sayfanın geçmişini silerim",
      "Mevcut parolaya bir rakam eklerim",
      "İki hesapta farklı şifreler belirlerim"
    ],
    "correct": 2,
    "feedback": [
      "Geçmişi silmek parolayı değiştirmez.",
      "Tahmin edilebilir değişiklik yetersiz kalır.",
      "Aynı parolayı bilen biri iki hesaba da girebilir. Birbirinden farklı yeni parolalar bu ortak riski azaltır."
    ],
    "choiceIds": [
      "parents-sifre-a",
      "parents-sifre-b",
      "parents-sifre-c"
    ],
    "lesson": "hesap-koruma"
  },
  {
    "category": "parents",
    "id": "parents-foto",
    "topic": "Sınıf fotoğrafı",
    "kind": "social",
    "from": "Paylaşım sayfası",
    "message": "Çocuğunuzun kimlik kartını gösteren paylaşımınızın herkese açık olduğunu fark ettiniz. Paylaşım hâlâ yayında.",
    "clues": [
      "Herkese açık fotoğraf",
      "Okunabilen kimlik"
    ],
    "tip": "Önce yayımdaki kişisel bilginin görünürlüğünü kesin.",
    "review": "Önce yayımdaki kişisel bilginin görünürlüğünü kesin.",
    "explanation": "Kimlik bilgileri fotoğrafta okunuyor. Görünürlüğü değiştirmek veya içeriği kaldırmak yeni erişimleri sınırlar.",
    "skill": "kurtarma",
    "level": 3,
    "choices": [
      "Paylaşımı hemen kaldırırım",
      "Yeni bir açıklama eklerim",
      "Yorum yapılmasını engellerim"
    ],
    "correct": 0,
    "feedback": [
      "Kimlik bilgileri fotoğrafta okunuyor. Görünürlüğü değiştirmek veya içeriği kaldırmak yeni erişimleri sınırlar.",
      "Açıklama fotoğrafı gizlemez.",
      "Yorum kapansa da fotoğraf görünür."
    ],
    "choiceIds": [
      "parents-foto-a",
      "parents-foto-b",
      "parents-foto-c"
    ],
    "lesson": "cocuk-gizliligi"
  },
  {
    "category": "seniors",
    "id": "seniors-muayene",
    "topic": "Muayene hatırlatması",
    "kind": "sms",
    "from": "Klinik",
    "message": "Yarın saat onda muayeneniz var. Kendi açtığınız randevu ekranında aynı saat görünüyor. Mesaj yanıt istemiyor.",
    "clues": [
      "Beklenen tarih",
      "Kayıtla uyumlu"
    ],
    "tip": "Randevuyu kendi kaydınızdan takip edin.",
    "review": "Randevuyu kendi kaydınızdan takip edin.",
    "explanation": "Randevunuz kendi ekranınızda doğru saatte görünüyor. Bildirime özel bilgiyle yanıt vermeniz gerekmiyor.",
    "skill": "mesaj",
    "level": 2,
    "choices": [
      "Kimlik numaramı yanıtlarım",
      "Mevcut randevuya giderim",
      "Mesaj geldi diye iptal ederim"
    ],
    "correct": 1,
    "feedback": [
      "Kimlik numarası istenmiyor.",
      "Randevunuz kendi ekranınızda doğru saatte görünüyor. Bildirime özel bilgiyle yanıt vermeniz gerekmiyor.",
      "Bilgiler birbiriyle uyumlu."
    ],
    "choiceIds": [
      "seniors-muayene-a",
      "seniors-muayene-b",
      "seniors-muayene-c"
    ],
    "lesson": "oltalama"
  },
  {
    "category": "seniors",
    "id": "seniors-fatura",
    "topic": "Eski abonelik",
    "kind": "sms",
    "from": "Abone merkezi",
    "message": "Geçen yıl kapattığınız hat için geçmiş borç mesajı geldi. Tutar ve adınız doğru görünüyor. Mesaj yeni bir hat aramanızı istiyor.",
    "clues": [
      "Eski abonelik",
      "Yeni telefon numarası"
    ],
    "tip": "Aboneliği bildiğiniz kurum kanalından kontrol edin.",
    "review": "Aboneliği bildiğiniz kurum kanalından kontrol edin.",
    "explanation": "Eski borç iddiası doğru da olabilir. Yeni numara yerine eski faturanızdaki kurum hattı bağımsız bir kontrol sağlar.",
    "skill": "mesaj",
    "level": 3,
    "choices": [
      "Önceki faturamdaki numarayı ararım",
      "Mesajdaki birime geri dönerim",
      "Adım yazdığı için ödeme yaparım"
    ],
    "correct": 0,
    "feedback": [
      "Eski borç iddiası doğru da olabilir. Yeni numara yerine eski faturanızdaki kurum hattı bağımsız bir kontrol sağlar.",
      "Yeni numarayı gönderen belirledi.",
      "Ad bilgisi borcu doğrulamaz."
    ],
    "choiceIds": [
      "seniors-fatura-a",
      "seniors-fatura-b",
      "seniors-fatura-c"
    ],
    "lesson": "gorevli-taklidi"
  },
  {
    "category": "seniors",
    "id": "seniors-destek",
    "topic": "Ekran yardımı",
    "kind": "call",
    "from": "Telefon servisi",
    "message": "Siz yardım istemediniz. Arayan kişi telefonunuzu onarabilmek için ekranı kontrol etme izni istiyor.",
    "clues": [
      "İstenmeyen destek",
      "Uzaktan kontrol"
    ],
    "tip": "Tanımadığınız kişiye cihaz erişimi vermeyin.",
    "review": "Tanımadığınız kişiye cihaz erişimi vermeyin.",
    "explanation": "Ekran denetimi, arayan kişiye sizden habersiz işlem yapma fırsatı verebilir.",
    "skill": "hesap",
    "level": 2,
    "choices": [
      "Bir dakika için izin veririm",
      "Önce fotoğrafları kapatırım",
      "Görüşmeyi sonlandırırım"
    ],
    "correct": 2,
    "feedback": [
      "Kısa süre de erişim verir.",
      "Diğer ekranlar açık kalabilir.",
      "Ekran denetimi, arayan kişiye sizden habersiz işlem yapma fırsatı verebilir."
    ],
    "choiceIds": [
      "seniors-destek-a",
      "seniors-destek-b",
      "seniors-destek-c"
    ],
    "lesson": "teknik-destek"
  },
  {
    "category": "seniors",
    "id": "seniors-pin",
    "topic": "İki ayrı kod",
    "kind": "sms",
    "from": "Market desteği",
    "message": "Teslimat görevlisi teslim kodu istedi. Telefonunuzdaki son mesaj ise hesap giriş kodu olduğunu söylüyor.",
    "clues": [
      "İşlemler farklı",
      "Giriş kodu"
    ],
    "tip": "Kodu kullanmadan önce neyi onayladığını okuyun.",
    "review": "Kodu kullanmadan önce neyi onayladığını okuyun.",
    "explanation": "Görevlinin ihtiyacı teslimatı doğrulamak. Mesajdaki kod ise hesabınıza erişimi onaylıyor.",
    "skill": "hesap",
    "level": 3,
    "choices": [
      "Son gelen kodu görevliye okurum",
      "Mesajın görüntüsünü yollarım",
      "Giriş kodunu kendime saklarım"
    ],
    "correct": 2,
    "feedback": [
      "En son gelen kod başka bir işleme ait.",
      "Görüntü de kodu açığa çıkarır.",
      "Görevlinin ihtiyacı teslimatı doğrulamak. Mesajdaki kod ise hesabınıza erişimi onaylıyor."
    ],
    "choiceIds": [
      "seniors-pin-a",
      "seniors-pin-b",
      "seniors-pin-c"
    ],
    "lesson": "hesap-koruma"
  },
  {
    "category": "seniors",
    "id": "seniors-yatirim",
    "topic": "Görüntülü duyuru",
    "kind": "social",
    "from": "Mahalle grubu",
    "message": "Tanıdık bir sunucu videoda çok yüksek kazançtan söz ediyor. Altta yalnızca özel bir telefon numarası var.",
    "clues": [
      "Özel hat",
      "Kaynağı belirsiz video"
    ],
    "tip": "Videonun ilk yayımlandığı kaynağı bulun.",
    "review": "Videonun ilk yayımlandığı kaynağı bulun.",
    "explanation": "Tanıdığınız kişi videoda izinsiz gösterilmiş olabilir. İlk yayını bulmadan onun adına iletilen teklife güvenmeyin.",
    "skill": "medya",
    "level": 2,
    "choices": [
      "Numarayı arayıp referans isterim",
      "İlk yayını sunucunun kanalında araştırırım",
      "Sunucuyu tanıdığım için katılırım"
    ],
    "correct": 1,
    "feedback": [
      "Aynı numara kendi referansını seçer.",
      "Tanıdığınız kişi videoda izinsiz gösterilmiş olabilir. İlk yayını bulmadan onun adına iletilen teklife güvenmeyin.",
      "Bir yüz izin alınmadan kullanılabilir."
    ],
    "choiceIds": [
      "seniors-yatirim-a",
      "seniors-yatirim-b",
      "seniors-yatirim-c"
    ],
    "lesson": "yapay-ses"
  },
  {
    "category": "seniors",
    "id": "seniors-kopru",
    "topic": "Yol kapalı mı?",
    "kind": "social",
    "from": "Gezi grubu",
    "message": "Bir fotoğrafta köprünün kapandığı yazıyor. Belediyenin güncel duyurusu yalnızca gece bakım yapılacağını söylüyor.",
    "clues": [
      "Eksik saat",
      "Güncel açıklama"
    ],
    "tip": "Duyurunun kapsadığı saatleri okuyun.",
    "review": "Duyurunun kapsadığı saatleri okuyun.",
    "explanation": "Fotoğraf bir anı gösterir. Güncel duyuruda ise çalışmanın hangi saatlerde yapılacağı yazıyor.",
    "skill": "medya",
    "level": 3,
    "choices": [
      "Duyurudaki saatleri esas alırım",
      "Fotoğrafı tüm gün için paylaşırım",
      "Paylaşım sayısına göre karar veririm"
    ],
    "correct": 0,
    "feedback": [
      "Fotoğraf bir anı gösterir. Güncel duyuruda ise çalışmanın hangi saatlerde yapılacağı yazıyor.",
      "Fotoğraf gün boyu kapanmayı göstermiyor.",
      "Paylaşım sayısı süreyi belirlemez."
    ],
    "choiceIds": [
      "seniors-kopru-a",
      "seniors-kopru-b",
      "seniors-kopru-c"
    ],
    "lesson": "oltalama"
  },
  {
    "category": "seniors",
    "id": "seniors-uygulama",
    "topic": "Uzaktan işlem",
    "kind": "call",
    "from": "Yardım masası",
    "message": "Arayanın önerdiği uygulamayı kurdunuz. Ekranı başkası hareket ettiriyor. Yanınızda başka bir telefon var.",
    "clues": [
      "Aktif erişim",
      "Başka telefon var"
    ],
    "tip": "Bağlantıyı kesin ve güvenilir başka bir cihazdan yardım alın.",
    "review": "Bağlantıyı kesin ve güvenilir başka bir cihazdan yardım alın.",
    "explanation": "Ekranda dışarıdan işlem yapılıyor. İnterneti kesmeniz bu uzaktan bağlantıyı durdurabilir. Cihazı kontrol ettirmeden bankacılık için kullanmayın.",
    "skill": "kurtarma",
    "level": 1,
    "choices": [
      "Ekrandan bankama giriş yaparım",
      "Telefonun internet bağlantısını keserim",
      "Arayana işlemi bitirmesini söylerim"
    ],
    "correct": 1,
    "feedback": [
      "Giriş bilgileri görülebilir.",
      "Ekranda dışarıdan işlem yapılıyor. İnterneti kesmeniz bu uzaktan bağlantıyı durdurabilir. Cihazı kontrol ettirmeden bankacılık için kullanmayın.",
      "Kontrolü arayana bırakmak erişimi sürdürür."
    ],
    "choiceIds": [
      "seniors-uygulama-a",
      "seniors-uygulama-b",
      "seniors-uygulama-c"
    ],
    "lesson": "teknik-destek"
  },
  {
    "category": "seniors",
    "id": "seniors-para",
    "topic": "Gönderilmiş havale",
    "kind": "social",
    "from": "Mesaj arşivi",
    "message": "Bir yakınınız adına para gönderdiniz. Yakınınız kendi numarasından böyle bir talebi olmadığını söyledi.",
    "clues": [
      "Gönderilmiş tutar",
      "Yakınınız doğrulamadı"
    ],
    "tip": "İşlemi bankanıza bildirin ve dekontu saklayın.",
    "review": "İşlemi bankanıza bildirin ve dekontu saklayın.",
    "explanation": "Yakınınız talebi reddetti. Bankanıza hızlı bildirim işlemle ilgili inceleme başlatılmasına yardımcı olabilir.",
    "skill": "kurtarma",
    "level": 2,
    "choices": [
      "Parayı alanın yanıtını beklerim",
      "Yeni bir iade ücreti teklif ederim",
      "Kendi bankama hemen bildirim yaparım"
    ],
    "correct": 2,
    "feedback": [
      "Beklemek müdahaleyi geciktirir.",
      "Yeni ödeme kaybı artırabilir.",
      "Yakınınız talebi reddetti. Bankanıza hızlı bildirim işlemle ilgili inceleme başlatılmasına yardımcı olabilir."
    ],
    "choiceIds": [
      "seniors-para-a",
      "seniors-para-b",
      "seniors-para-c"
    ],
    "lesson": "beklenmeyen-havale"
  },
  {
    "category": "seniors",
    "id": "seniors-delil",
    "topic": "Silinen konuşma",
    "kind": "social",
    "from": "Telefon kayıtları",
    "message": "Şüpheli işlemi bankanıza bildirdiniz. Mesajlar silinmeye başladı. Resmî başvurunuz için hangi bilgiyi tutarsınız?",
    "clues": [
      "Silinen kayıtlar",
      "Başvuru hazırlığı"
    ],
    "tip": "İşlem ve konuşma kayıtlarını herkese açmadan koruyun.",
    "review": "İşlem ve konuşma kayıtlarını herkese açmadan koruyun.",
    "explanation": "Tarihli kayıtlar, konuşma ile para transferi arasındaki ilişkiyi gösterir. Belgelerin herkese açık olması gerekmez.",
    "skill": "kurtarma",
    "level": 3,
    "choices": [
      "Tarih, numara ve dekontu saklarım",
      "Yalnız profil resmini kaydederim",
      "Mesajları açık grupta yayımlarım"
    ],
    "correct": 0,
    "feedback": [
      "Tarihli kayıtlar, konuşma ile para transferi arasındaki ilişkiyi gösterir. Belgelerin herkese açık olması gerekmez.",
      "Fotoğraf işlem zamanını göstermez.",
      "Gruba göndermek özel bilgileri yayabilir."
    ],
    "choiceIds": [
      "seniors-delil-a",
      "seniors-delil-b",
      "seniors-delil-c"
    ],
    "lesson": "kanit-saklama"
  }
];
  for (const { category, ...question } of scenarios) window.TOD_DATA[category].questions.push(question);
})();
