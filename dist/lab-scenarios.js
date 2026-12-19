window.TOD_LAB_SCENARIOS = [
  {
    "title": "Deniz’den mesaj",
    "sender": "Deniz",
    "avatar": "D",
    "channel": "Kurgusal sohbet",
    "message": "Selam, bugün bana para gönderebilir misin? Şimdi lazım, akşam konuşuruz.",
    "checks": [
      {
        "label": "Eski mesajları aç",
        "note": "Dünkü konuşma tanıdık. Ancak aynı hesabı bugün başka biri kullanıyor olabilir."
      },
      {
        "label": "Profile bak",
        "note": "Fotoğraf ve kullanıcı adı değişmemiş. Bunlar mesajı kimin yazdığını göstermez."
      },
      {
        "label": "Rehberden ara",
        "verifies": true
      }
    ],
    "acceptLabel": "Para gönderirim",
    "holdLabel": "Ödemeyi bekletirim",
    "tactics": [
      "tanidik",
      "acele",
      "para"
    ],
    "variants": [
      {
        "evidence": "Deniz, kayıtlı numarasından konuştuğunuzda parayı kendisinin istediğini doğruladı.",
        "backstage": "Mesajdaki acele gerçek bir ihtiyaçtan kaynaklanıyordu. İsteğin kime ait olduğunu anlamanızı sağlayan şey Deniz’le yaptığınız ayrı görüşmeydi.",
        "accept": {
          "title": "İstek Deniz’e aitti",
          "text": "Bu kez para doğru kişiye gitti. Ancak sohbetten yola çıkarak bunu önceden bilemezdiniz.",
          "afterCheck": "Ödemeden önce isteği Deniz’le konuştunuz. Para göndermek yine sizin kararınız."
        },
        "hold": {
          "title": "Konuşmak için zaman kazandınız",
          "text": "Deniz’le nedeni ve tutarı konuşup ardından karar verebilirsiniz."
        }
      },
      {
        "evidence": "Deniz, kayıtlı numarasından aradığınızda para istemediğini ve hesabına giremediğini söyledi.",
        "backstage": "Başka biri Deniz’in hesabından yazdı. Eski konuşmalar ve profil fotoğrafı aynı kaldığı için mesaj tanıdık görünüyordu.",
        "accept": {
          "title": "Para başka birine gidebilirdi",
          "text": "Hesabı başka biri kullanıyordu. Sohbetteki talimata göre ödeme yapmak riskliydi.",
          "afterCheck": "Deniz talebi reddetti. Buna rağmen ödeme yapmak parayı başka birine gönderebilirdi."
        },
        "hold": {
          "title": "Paranız sizde kaldı",
          "text": "Ödemeyi durdurdunuz. Deniz’e daha önceden bildiğiniz numarasından ulaşabilirsiniz.",
          "afterCheck": "Deniz’in yanıtıyla mesajın çeliştiğini gördünüz ve ödeme yapmadınız."
        }
      }
    ],
    "audience": "youth",
    "followUp": {
      "prompt": "Sohbetteki hesaba ödeme yaptığınızı varsayın. Deniz isteği reddediyor.",
      "good": "Bankama hemen bildiririm",
      "wrong": "Önce sohbetten yanıt beklerim",
      "note": "İşlem saatini ve dekontu saklayın. Bildirimi geciktirmeyin.",
      "lesson": "arkadas-kodu"
    },
    "art": "arkadas-kodu"
  },
  {
    "title": "Kargo bildirimi",
    "sender": "Ada Teslimat",
    "avatar": "K",
    "channel": "Kurgusal SMS",
    "message": "Paketinizin teslim saatinde değişiklik var. Ayrıntıları öğrenmek için siparişinizi kontrol edin.",
    "checks": [
      {
        "label": "Sipariş geçmişine bak",
        "note": "Yolda bir paketiniz var. Paket bekliyor olmanız bu mesajın taşıyıcıdan geldiğini göstermez."
      },
      {
        "label": "Mesajı incele",
        "note": "SMS’te yeni teslim saati ve sipariş numarası yok. Hangi paketin kastedildiği belirsiz."
      },
      {
        "label": "Kargo uygulamasını aç",
        "verifies": true
      }
    ],
    "acceptLabel": "Planımı SMS’e göre değiştiririm",
    "holdLabel": "Teslimat bilgisini beklerim",
    "tactics": [
      "tanidik",
      "baglanti"
    ],
    "variants": [
      {
        "evidence": "Kargo uygulamasında siparişinizin teslim tarihi yarına alınmış.",
        "backstage": "Mesaj ve sipariş kaydı aynı değişikliği gösteriyor. Kendi açtığınız uygulamadaki kayıt doğrudan sizin paketinize ait.",
        "accept": {
          "title": "Teslimat gerçekten değişti",
          "text": "Bu kez tahmininiz tuttu. Yine de hangi siparişin değiştiğini kontrol etmeden plan yaptınız.",
          "afterCheck": "Sipariş kaydını kontrol ettiğiniz için planınızı yeni tarihe göre yapabilirsiniz."
        },
        "hold": {
          "title": "Yeni saati öğrenebilirsiniz",
          "text": "Taşıyıcının kendi uygulamasından tarih ve saati kontrol ederek plan yapabilirsiniz."
        }
      },
      {
        "evidence": "Kendi açtığınız uygulamada paket bugün dağıtımda. Teslim saati değişmemiş.",
        "backstage": "Bu mesajı taşıyıcı göndermedi. Paket beklemek mesajı inandırıcı kıldı, ancak sipariş kaydı değişikliği desteklemiyordu.",
        "accept": {
          "title": "Paketi kaçırabilirsiniz",
          "text": "SMS’e göre evden ayrılırsanız bugün gelen paketi alamayabilirsiniz.",
          "afterCheck": "Uygulama bugünü gösterirken SMS’e göre plan yapmak teslimatı kaçırmanıza yol açabilir."
        },
        "hold": {
          "title": "Teslimatı takip edebilirsiniz",
          "text": "Planınızı korudunuz. Güncel saati sipariş kaydından takip edebilirsiniz."
        }
      }
    ],
    "audience": "parents",
    "followUp": {
      "prompt": "Teslimat ekranında kart bilgisi de verdiğinizi ve tanımadığınız bir işlem gördüğünüzü varsayın.",
      "good": "Kartın arkasındaki hattı ararım",
      "wrong": "Önce satıcının cevabını beklerim",
      "note": "Kart işlemini değerlendirecek olan bankanızdır.",
      "lesson": "sahte-alisveris"
    },
    "art": "okul-kargo"
  },
  {
    "title": "Hesaba giriş uyarısı",
    "sender": "Ada Hesap",
    "avatar": "H",
    "channel": "Kurgusal bildirim",
    "message": "Hesabınıza yeni bir giriş yapıldı. Bu oturum size mi ait?",
    "checks": [
      {
        "label": "Son girişi hatırla",
        "note": "Bugün dizüstü bilgisayarınızdan giriş yaptınız. Mesajda hangi cihazdan söz edildiği yazmıyor."
      },
      {
        "label": "Göndereni incele",
        "note": "Görünen ad hizmetin adıyla aynı. Bu adı başka bir gönderen de kullanabilir."
      },
      {
        "label": "Uygulamada oturumları aç",
        "verifies": true
      }
    ],
    "acceptLabel": "Girişi kendime ait sayarım",
    "holdLabel": "Kararımı ertelerim",
    "tactics": [
      "tanidik",
      "baglanti",
      "kod"
    ],
    "variants": [
      {
        "evidence": "Uygulamadaki güvenlik kaydında cihaz ve saat, bugün yaptığınız girişle eşleşiyor.",
        "backstage": "Bildirimi hizmet gönderdi. Cihazın ve saatin birlikte eşleşmesi bu oturumu diğerlerinden ayırdı.",
        "accept": {
          "title": "Giriş size aitti",
          "text": "Bu kez kendi girişinizdi. Yalnızca gönderen adına bakarak cihazı tanıyamazdınız.",
          "afterCheck": "Kayıttaki cihaz ve saatle kendi girişinizi doğruladınız."
        },
        "hold": {
          "title": "Oturumu inceleyebilirsiniz",
          "text": "Güvenlik bölümündeki cihazı ve saati kontrol etmek için zaman ayırdınız."
        }
      },
      {
        "evidence": "Kendi açtığınız uygulamada bu uyarıyla eşleşen yeni bir oturum yok.",
        "backstage": "Bu kurguda uyarı hizmetten gelmedi. Hesaba gerçekten giriş yapmış olmanız aynı gün gelen başka bir mesajı da inandırıcı kılabilir.",
        "accept": {
          "title": "Uyarıyı erken kabul ettiniz",
          "text": "Bu mesaj uygulamadaki girişle eşleşmiyor. Hesap hareketlerinizi kendi açtığınız uygulamadan inceleyin."
        },
        "hold": {
          "title": "İşlemi durdurdunuz",
          "text": "Uyarıyı size ait saymadan önce hesap kaydına bakabilirsiniz.",
          "afterCheck": "Cihaz kayıtlarındaki uyumsuzluğu dikkate aldınız. Mesaj üzerinden işlem yapmadınız."
        }
      }
    ],
    "audience": "seniors",
    "followUp": {
      "prompt": "Bir sayfaya parolanızı girdiniz. Tanımadığınız bir cihaz da bağlı görünüyor.",
      "good": "Parolayı değiştirip o cihazı çıkarırım",
      "wrong": "Uyarıyı silip bildirimleri kapatırım",
      "note": "Şifrenizi güvenilir bir cihazdan değiştirin ve açık oturumları inceleyin.",
      "lesson": "bagli-cihazlar"
    },
    "art": "hesap-koruma"
  },
  {
    "title": "Kampüs kaydı",
    "sender": "Kampüs masası",
    "avatar": "K",
    "channel": "Kurgusal sohbet",
    "message": "Atölye listenizi kesinleştirmek için öğrenci numaranızı bu sohbetten iletin.",
    "audience": "youth",
    "acceptLabel": "Numaramı iletirim",
    "holdLabel": "Bilgi vermeden beklerim",
    "tactics": [
      "tanidik"
    ],
    "checks": [
      {
        "label": "Hesap adını incele",
        "note": "Kullanıcı adı etkinliğin afişinde yazan birimle aynı. Afişi herkes görebilir."
      },
      {
        "label": "Yazışmayı kontrol et",
        "note": "Hesap, katılmak istediğiniz atölyenin adını biliyor. Atölye ilanı da herkese açık."
      },
      {
        "label": "Öğrenci işlerini ara",
        "verifies": true
      }
    ],
    "variants": [
      {
        "evidence": "Öğrenci işleri başvurunuzu ve bu hesabın etkinlik ekibine ait olduğunu doğruladı.",
        "backstage": "Etkinliğe kayıt yaptırmış olmak ile size yazan hesabın görevli olduğunu bilmek ayrı konular. Öğrenci işleri ikisini de doğrulayabildi.",
        "accept": {
          "title": "Hesap yetkiliydi",
          "text": "Talep bu kez görevliye aitti. Önceden teyit etmek, numarayı kimin alacağını bilmenizi sağlar.",
          "afterCheck": "Yetkili hesabı teyit ettiniz. Kayıt için yalnızca gereken bilgiyi iletin."
        },
        "hold": {
          "title": "Kaydınızı kontrol edebilirsiniz",
          "text": "Öğrenci işlerinden kaydın nasıl tamamlanacağını öğrenmek için zaman ayırdınız."
        }
      },
      {
        "evidence": "Öğrenci işleri bu hesabın etkinlik ekibine ait olmadığını bildirdi.",
        "backstage": "Gerçek atölyenin adını kullanan bir hesap size ulaştı. Kayıtla ilgili talebin kaynağını öğrenci işleri açıklığa kavuşturdu.",
        "accept": {
          "title": "Numaranız yabancı birine ulaştı",
          "text": "Daha fazla bilgi vermeden öğrenci işlerine durumu bildirebilirsiniz."
        },
        "hold": {
          "title": "Bilginizi korudunuz",
          "text": "Numaranızı paylaşmadınız. Kayıt işlemini okulun kendi kanalından takip edebilirsiniz."
        }
      }
    ],
    "followUp": {
      "prompt": "Öğrenci numaranızı paylaştınız. Şimdi de giriş kodu istiyorlar.",
      "good": "Kodu vermeyip okula bildiririm",
      "wrong": "Onaydan sonra hesabı incelerim",
      "note": "Paylaşımı durdurun. Okulun bildiğiniz hattından destek alın.",
      "lesson": "hesap-koruma"
    },
    "art": "burs-staj"
  },
  {
    "title": "Servis ödemesi",
    "sender": "Servis ofisi",
    "avatar": "S",
    "channel": "Kurgusal mesaj",
    "message": "Bu ayki servis ücretini bildirilen yeni hesaba yatırabilirsiniz.",
    "audience": "parents",
    "acceptLabel": "Yeni hesaba ödeme yaparım",
    "holdLabel": "Ödemeyi bekletirim",
    "tactics": [
      "tanidik",
      "para"
    ],
    "checks": [
      {
        "label": "Gönderen adına bak",
        "note": "Servis şirketinin ismi görünüyor. Bu isim, yeni hesabın şirkete ait olduğunu göstermez."
      },
      {
        "label": "Önceki dekonta bak",
        "note": "Geçen ayki hesap farklı. Bu değişikliğin nedenini şirketten öğrenebilirsiniz."
      },
      {
        "label": "Sözleşmedeki hattı ara",
        "verifies": true
      }
    ],
    "variants": [
      {
        "evidence": "Sözleşmedeki numaradan ulaştığınız şirket, yeni hesabı ve alıcı adını doğruladı.",
        "backstage": "Şirket bu ay hesap değiştirmiş. Ödeme yapılacak hesabı teyit etmenizi sağlayan kaynak daha önce imzaladığınız sözleşmedeki iletişim bilgisiydi.",
        "accept": {
          "title": "Ödeme şirkete ulaştı",
          "text": "Yeni hesap bu kez şirkete aitti. Teyit etmeden önce alıcının kimliğinden emin olamazdınız.",
          "afterCheck": "Şirketin bildirdiği alıcıyı ve hesap bilgisini kontrol ettikten sonra ödeme yaptınız."
        },
        "hold": {
          "title": "Ödeme için zaman ayırdınız",
          "text": "Son ödeme tarihini ve yeni hesap bilgisini şirketle görüşebilirsiniz."
        }
      },
      {
        "evidence": "Sözleşmedeki numaradan ulaştığınız şirket hesap değiştirmediğini söyledi.",
        "backstage": "Aylık servis bedeli tanıdık olsa bile alıcı değişti. Şirketin resmî hattı bu değişikliği reddetti.",
        "accept": {
          "title": "Servis borcu kapanmadı",
          "text": "Para şirketin hesabına ulaşmadı. Ödeme yaptıysanız bankanıza haber verip dekontu saklayın."
        },
        "hold": {
          "title": "Yanlış ödemeyi önlediniz",
          "text": "Yeni hesaba para göndermediniz. Şirketle ödeme bilgilerini netleştirebilirsiniz."
        }
      }
    ],
    "followUp": {
      "prompt": "Ödeme yaptınız. Servis şirketi tutarın ulaşmadığını söyledi.",
      "good": "Bankaya işlem kaydıyla ulaşırım",
      "wrong": "Önce servisten haber beklerim",
      "note": "Yeni bir ödeme yapmadan önce ilk işlemi bankaya bildirin.",
      "lesson": "kanit-saklama"
    },
    "art": "banka-promosyon"
  },
  {
    "title": "Klinikten arama",
    "sender": "Klinik danışma",
    "avatar": "K",
    "channel": "Kurgusal arama",
    "message": "Sizi yarınki kontrol için yeni binaya yönlendiriyoruz. Adresinizi teyit eder misiniz?",
    "audience": "seniors",
    "acceptLabel": "Ev adresimi söylerim",
    "holdLabel": "Adresimi paylaşmam",
    "tactics": [
      "tanidik"
    ],
    "checks": [
      {
        "label": "Arayanın adına bak",
        "note": "Ekrandaki isim kliniğe benziyor. Görünen ad, arayanın yetkisini doğrulamaz."
      },
      {
        "label": "Randevuya bak",
        "note": "Yarın gerçekten randevunuz var. Randevunun olması, ev adresinizin neden istendiğini açıklamıyor."
      },
      {
        "label": "Kliniği rehberden ara",
        "verifies": true
      }
    ],
    "variants": [
      {
        "evidence": "Kayıtlı hattan aradığınız klinik yeni binayı ve arayan birimi doğruladı.",
        "backstage": "Arayan görevli olsa bile yeni binanın yerini öğrenmek için ev adresinizi vermeniz gerekmiyor. Bilginin ne amaçla istendiğini sorabilirsiniz.",
        "accept": {
          "title": "Adresinizi paylaşmış oldunuz",
          "text": "Arama gerçekten klinikten geldi. Yine de ev adresinize neden ihtiyaç duyulduğu açıklanmadı."
        },
        "hold": {
          "title": "Randevunuz geçerli",
          "text": "Ev adresinizi söylemeden kliniğin yeni adresini öğrenebilirsiniz."
        }
      },
      {
        "evidence": "Klinik, aramayı kendi ekibinin yapmadığını ve binanın değişmediğini söyledi.",
        "backstage": "Arayan kişi gerçek bir randevudan söz etti. Klinikle ayrı bir görüşme yaptığınızda taşınma iddiasının doğru olmadığı ortaya çıktı.",
        "accept": {
          "title": "Adresiniz yabancı birine ulaştı",
          "text": "Başka bilgi vermeden görüşmeyi bitirip kliniğe durumu bildirebilirsiniz."
        },
        "hold": {
          "title": "Adresiniz sizde kaldı",
          "text": "Arayanla bilgi paylaşmadınız. Randevu yerini klinikten doğrudan öğrenebilirsiniz."
        }
      }
    ],
    "followUp": {
      "prompt": "Adresinizi söylediniz. Arayan şimdi sağlık kaydınızın fotoğrafını istiyor.",
      "good": "Kapatıp kliniğe kendim ulaşırım",
      "wrong": "Fotoğrafı kısmen gizleyip yollarım",
      "note": "Önceden bilgi vermiş olmanız daha fazlasını iletmenizi gerektirmez.",
      "lesson": "gorevli-taklidi"
    },
    "art": "aile-sesi"
  }
];
