window.TOD_LAB_SCENARIOS = [
  {
    "title": "Deniz’den mesaj",
    "sender": "Deniz",
    "avatar": "D",
    "channel": "Kurgusal mesaj kutusu",
    "message": "Selam, bugün bana para gönderebilir misin? Şimdi lazım, akşam konuşuruz.",
    "checks": [
      {
        "label": "Eski mesajları aç",
        "note": "Dünkü sohbetiniz tanıdık görünüyor. Eski yazışmalar, bugünkü mesajı kimin yazdığını göstermez."
      },
      {
        "label": "Profile bak",
        "note": "Fotoğraf ve kullanıcı adı aynı. Bu bilgiler, şu anda hesabı kimin kullandığını göstermez."
      },
      {
        "label": "Rehberden ara",
        "verifies": true
      }
    ],
    "acceptLabel": "İsteği kabul et",
    "holdLabel": "Ödemeyi beklet",
    "tactics": [
      "tanidik",
      "acele",
      "para"
    ],
    "variants": [
      {
        "evidence": "Deniz kayıtlı numaradan açtı ve isteği kendisinin gönderdiğini söyledi. İsteğin nedenini de konuşarak doğruladın.",
        "backstage": "Bu kurguda mesajı Deniz yazdı. Acele etmesi tek başına dolandırıcılık kanıtı değildi. Kayıtlı numarasından arayarak mesajın kime ait olduğunu doğrulayabilirsin.",
        "accept": {
          "title": "İstek Deniz’e aitti",
          "text": "Bu kez istek gerçekten Deniz’den geldi. Ödeme kararı vermeden önce kayıtlı numaradan konuşarak isteğin kime ait olduğunu kontrol edebilirsin.",
          "afterCheck": "İsteğin Deniz’e ait olduğunu kayıtlı numarasından konuşarak doğruladıktan sonra karar verdin."
        },
        "hold": {
          "title": "Karar vermek için zaman kazandın",
          "text": "İstek gerçekten Deniz’e aitti. Beklemek, para göndermeden önce durumu kontrol etmen için zaman kazandırdı."
        }
      },
      {
        "evidence": "Deniz kayıtlı numaradan açtı ve para istemediğini söyledi. Mesaj hesabına erişemediğini de belirtti.",
        "backstage": "Bu kurguda hesaba başkası erişti. Tanıdık isim ve eski sohbetler yüzünden gelen mesaj Deniz’denmiş gibi göründü.",
        "accept": {
          "title": "Para yanlış kişiye gidebilirdi",
          "text": "Deniz’in hesabını o sırada başka biri kullanıyordu. Mesajın içeriğine güvenerek ilerlemek yanlış kişiye ödeme yapmana yol açabilirdi.",
          "afterCheck": "Deniz telefonda isteğin kendisine ait olmadığını söyledi. Bu durumda para göndermeden durmak daha güvenliydi.",
          "recovery": "Ödeme yaptıysanız bankanıza hemen bildirin ve dekontunuzu saklayın."
        },
        "hold": {
          "title": "Ödemeyi durdurdun",
          "text": "Hesap başkasının elindeydi. Ödemeyi beklettin ve bağımsız bir kanaldan kontrol etme fırsatını korudun.",
          "afterCheck": "Deniz isteği telefonda reddetti. Ödemeyi durdurarak yanlış kişiye para gitmesini önledin."
        }
      }
    ],
    "audience": "youth",
    "followUp": {
      "prompt": "Sohbetteki hesaba ödeme yaptığınızı varsayın. Deniz isteği reddediyor.",
      "good": "Bankama hemen bildiririm",
      "wrong": "Mesajın silinmesini beklerim",
      "note": "İşlem saatini ve dekontu saklayın. Bildirimi geciktirmeyin.",
      "lesson": "beklenmeyen-havale"
    }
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
        "note": "Gerçekten yolda olan bir siparişin var. Bir paket bekliyor olman, gelen her mesajı doğrulamaz."
      },
      {
        "label": "Mesajı incele",
        "note": "Mesaj bir teslimat değişikliğinden söz ediyor. Güncel saat ve sipariş bilgisi için bağımsız bir kaynağa bakabilirsin."
      },
      {
        "label": "Kargo uygulamasını aç",
        "verifies": true
      }
    ],
    "acceptLabel": "Bildirime güven",
    "holdLabel": "Kararı ertele",
    "tactics": [
      "tanidik",
      "baglanti"
    ],
    "variants": [
      {
        "evidence": "Kargo uygulamasını kendin açtın. Beklediğin siparişte teslimatın bugünden yarına alındığını gördün.",
        "backstage": "Bu kurguda taşıyıcı teslimatı gerçekten erteledi. Doğru teslim saatini uygulamada kendi siparişinden gördün.",
        "accept": {
          "title": "Teslimat gerçekten değişmişti",
          "text": "Bildirimin anlattığı değişiklik gerçekti. Güncel saati doğrudan kargo uygulamasından takip edebilirsin.",
          "afterCheck": "Beklediğin siparişin yeni teslim saatini kargo uygulamasından doğruladın."
        },
        "hold": {
          "title": "Paketini kontrol etmek için bekledin",
          "text": "Teslimat gerçekten ertelenmişti. Uygulamadaki güncel bilgiye bakıp planını ona göre yapabilirsin."
        }
      },
      {
        "evidence": "Kargo uygulamasını kendin açtın. Beklediğin sipariş bugün dağıtımda ve herhangi bir saat değişikliği yok.",
        "backstage": "Bu kurguda mesaj taşıyıcıdan gelmedi. Gerçekten paket bekliyor olman bildirimi inandırıcı gösterdi.",
        "accept": {
          "title": "Bildirime erken güvendin",
          "text": "Teslimat saatinin değiştiği iddiası, siparişindeki güncel bilgiyle uyuşmuyordu. Bir sonraki adımı uygulamadaki bilgiye göre seçebilirsin.",
          "afterCheck": "Uygulamada teslim saati değişmemişti. Bu uyuşmazlık, mesaja göre işlem yapmadan durmak için yeterliydi.",
          "recovery": "Kart bilgisi verdiyseniz kartın arkasındaki numaradan bankayla görüşün."
        },
        "hold": {
          "title": "Siparişini doğrulamak için durdun",
          "text": "Mesajdaki iddiaya göre işlem yapmadın. Kargo durumunu uygulamadaki siparişinden takip edebilirsin.",
          "afterCheck": "Mesajın kargo uygulamasındaki bilgilerle uyuşmadığını gördün ve kararını buna göre verdin."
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
    }
  },
  {
    "title": "Hesaba giriş uyarısı",
    "sender": "Ada Hesap",
    "avatar": "H",
    "channel": "Kurgusal güvenlik bildirimi",
    "message": "Hesabınızda yeni bir oturum bildirildi. Ayrıntıları güvenlik bölümünden kontrol edin.",
    "checks": [
      {
        "label": "Son girişini düşün",
        "note": "Bugün dizüstü bilgisayarından hesabına giriş yaptın. Cihaz ve saat bilgisi, uyarının hangi oturuma ait olduğunu anlamana yardımcı olabilir."
      },
      {
        "label": "Gönderen bilgisini incele",
        "note": "Görünen ad kullandığın hizmetin adıyla aynı. Böyle bir uyarının kaynağını uygulamadaki güvenlik bölümünden kontrol edebilirsin."
      },
      {
        "label": "Uygulamada oturumları aç",
        "verifies": true
      }
    ],
    "acceptLabel": "Uyarıya güven",
    "holdLabel": "Mesajı beklet",
    "tactics": [
      "tanidik",
      "baglanti",
      "kod"
    ],
    "variants": [
      {
        "evidence": "Bildiğin uygulamayı kendin açtın. Güvenlik ekranındaki cihaz ve saat, bugün yaptığın girişle eşleşiyor.",
        "backstage": "Uyarıyı bu kurguda uygulama üretti. Oturumun sana ait olduğunu cihaz ve saati inceleyerek anladın.",
        "accept": {
          "title": "Bildirim kendi girişine aitti",
          "text": "Bu turdaki bildirim gerçekti. Güvenlik ekranındaki cihazı ve saati kontrol ederek uyarının hangi oturumla ilgili olduğunu anlayabilirsin.",
          "afterCheck": "Cihazı ve giriş saatini kendi uygulamanda doğruladın. Bu oturum sana aitti."
        },
        "hold": {
          "title": "Uyarıyı incelemek için zaman ayırdın",
          "text": "Kendi uygulamandaki güvenlik ekranı bu bildirimi doğruluyor. Cihaz ve saati inceleyerek karar verebilirsin."
        }
      },
      {
        "evidence": "Bildiğin uygulamayı kendin açtın. Güvenlik ekranında mesajla eşleşen bir uyarı görünmüyor. Dizüstü bilgisayarındaki önceki oturum kayıtlı.",
        "backstage": "Bu kurguda mesaj hizmetten gelmedi. Güvenlik uyarısı gibi görünmesi, kaynağını kontrol etmeni zorlaştırabilecek bir ayrıntıydı.",
        "accept": {
          "title": "Uyarının kaynağı doğrulanmadı",
          "text": "Bu turda mesaj sahteydi. Hesabınla ilgili işlemleri açtığın resmî uygulamanın güvenlik bölümünden yönetebilirsin.",
          "afterCheck": "Uygulamada mesajla eşleşen bir uyarı bulamadın. Bu durumda mesajdaki iddiaya göre işlem yapmadan beklemek daha güvenliydi.",
          "recovery": "Hesap bilgisi verdiyseniz güvenilir cihazdan şifrenizi değiştirip açık oturumları kontrol edin."
        },
        "hold": {
          "title": "Güvenli kanaldan kontrol etmeyi seçtin",
          "text": "Bu kurguda mesaj sahteydi. Hesap durumunu öğrenmek için uygulamadaki güvenlik ekranını kullanabilirsin.",
          "afterCheck": "Uygulamada eşleşen uyarı olmadığını inceledin ve şüpheli mesaj üzerinden işlem yapmadın."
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
    }
  },
  {
    "title": "Kampüs kaydı",
    "sender": "Kampüs masası",
    "avatar": "K",
    "channel": "Kurgusal görüşme",
    "message": "Atölye listenizi kesinleştirmek için öğrenci numaranızı bu sohbetten iletin.",
    "audience": "youth",
    "acceptLabel": "Bilgiyi ilet",
    "holdLabel": "İşlemi beklet",
    "tactics": [
      "tanidik"
    ],
    "checks": [
      {
        "label": "Adı karşılaştır",
        "note": "Ad bilgisi herkese açık olabilir."
      },
      {
        "label": "Aynı kişiye sor",
        "note": "Aynı kişinin tekrarladığı bilgi yeni bir kanıt sağlamaz."
      },
      {
        "label": "Öğrenci işlerini ara",
        "verifies": true
      }
    ],
    "variants": [
      {
        "evidence": "Etkinlik ekibi başvurunuzu ve bu kanalı doğruladı.",
        "backstage": "Etkinlik ekibi başvurunuzu ve bu kanalı doğruladı. Karşılaştırmak için kurumun kendi hattını kullandınız mı?",
        "accept": {
          "title": "Talep kurumdan gelmiş",
          "text": "Bu kez gerçekti. Bir dahaki istekte önce bağımsız doğrulama yapın.",
          "afterCheck": "Etkinlik ekibi başvurunuzu ve bu kanalı doğruladı. Yalnız gerekli bilgiyi paylaşın."
        },
        "hold": {
          "title": "Kontrol için zaman ayırdınız",
          "text": "Etkinlik ekibi başvurunuzu ve bu kanalı doğruladı. Kurumun kendi kanalından ilerleyin."
        }
      },
      {
        "evidence": "Kurum bu hesabın kendisine ait olmadığını bildirdi.",
        "backstage": "Kurum bu hesabın kendisine ait olmadığını bildirdi. Karşılaştırmak için kurumun kendi hattını kullandınız mı?",
        "accept": {
          "title": "İsteği yapan yetkili değildi",
          "text": "Kurum bu hesabın kendisine ait olmadığını bildirdi. Öğrenci işlerine haber verin ve başka bilgi iletmeyin.",
          "afterCheck": "Kurum bu hesabın kendisine ait olmadığını bildirdi. Öğrenci işlerine haber verin ve başka bilgi iletmeyin."
        },
        "hold": {
          "title": "Riskli işlemi durdurdunuz",
          "text": "Kurum bu hesabın kendisine ait olmadığını bildirdi. Kurumun kendi kanalından ilerleyin."
        }
      }
    ],
    "followUp": {
      "prompt": "Öğrenci numaranızı paylaştınız. Şimdi de giriş kodu istiyorlar.",
      "good": "Kodu vermeyip okula bildiririm",
      "wrong": "Onaydan sonra hesabı incelerim",
      "note": "Paylaşımı durdurun. Okulun bildiğiniz hattından destek alın.",
      "lesson": "hesap-koruma"
    }
  },
  {
    "title": "Servis ödemesi",
    "sender": "Servis ofisi",
    "avatar": "S",
    "channel": "Kurgusal görüşme",
    "message": "Bu ayki servis ücretini bildirilen yeni hesaba yatırabilirsiniz.",
    "audience": "parents",
    "acceptLabel": "Ödeme yap",
    "holdLabel": "İşlemi beklet",
    "tactics": [
      "tanidik",
      "para"
    ],
    "checks": [
      {
        "label": "Adı karşılaştır",
        "note": "Ad bilgisi herkese açık olabilir."
      },
      {
        "label": "Aynı kişiye sor",
        "note": "Aynı kişinin tekrarladığı bilgi yeni bir kanıt sağlamaz."
      },
      {
        "label": "Sözleşmedeki hattı ara",
        "verifies": true
      }
    ],
    "variants": [
      {
        "evidence": "Şirket hesap değişikliğini ve yeni alıcıyı doğruladı.",
        "backstage": "Şirket hesap değişikliğini ve yeni alıcıyı doğruladı. Karşılaştırmak için kurumun kendi hattını kullandınız mı?",
        "accept": {
          "title": "Talep kurumdan gelmiş",
          "text": "Bu kez gerçekti. Bir dahaki istekte önce bağımsız doğrulama yapın.",
          "afterCheck": "Şirket hesap değişikliğini ve yeni alıcıyı doğruladı. Yalnız gerekli bilgiyi paylaşın."
        },
        "hold": {
          "title": "Kontrol için zaman ayırdınız",
          "text": "Şirket hesap değişikliğini ve yeni alıcıyı doğruladı. Kurumun kendi kanalından ilerleyin."
        }
      },
      {
        "evidence": "Şirket hesap değiştirmediğini açıkladı.",
        "backstage": "Şirket hesap değiştirmediğini açıkladı. Karşılaştırmak için kurumun kendi hattını kullandınız mı?",
        "accept": {
          "title": "İsteği yapan yetkili değildi",
          "text": "Şirket hesap değiştirmediğini açıkladı. Ödeme yaptıysanız hemen bankanızla görüşüp dekontu saklayın.",
          "afterCheck": "Şirket hesap değiştirmediğini açıkladı. Ödeme yaptıysanız hemen bankanızla görüşüp dekontu saklayın."
        },
        "hold": {
          "title": "Riskli işlemi durdurdunuz",
          "text": "Şirket hesap değiştirmediğini açıkladı. Kurumun kendi kanalından ilerleyin."
        }
      }
    ],
    "followUp": {
      "prompt": "Ödeme yaptınız. Servis şirketi tutarın ulaşmadığını söyledi.",
      "good": "Bankaya işlem kaydıyla ulaşırım",
      "wrong": "Yeni bir ödeme daha yaparım",
      "note": "Yeni bir ödeme yapmadan önce ilk işlemi bankaya bildirin.",
      "lesson": "kanit-saklama"
    }
  },
  {
    "title": "Klinikten arama",
    "sender": "Klinik danışma",
    "avatar": "K",
    "channel": "Kurgusal görüşme",
    "message": "Sizi yarınki kontrol için yeni binaya yönlendiriyoruz. Adresinizi teyit eder misiniz?",
    "audience": "seniors",
    "acceptLabel": "Adresi doğrula",
    "holdLabel": "İşlemi beklet",
    "tactics": [
      "tanidik"
    ],
    "checks": [
      {
        "label": "Adı karşılaştır",
        "note": "Ad bilgisi herkese açık olabilir."
      },
      {
        "label": "Aynı kişiye sor",
        "note": "Aynı kişinin tekrarladığı bilgi yeni bir kanıt sağlamaz."
      },
      {
        "label": "Kliniği rehberden ara",
        "verifies": true
      }
    ],
    "variants": [
      {
        "evidence": "Klinik taşınmayı ve sizi arayan birimi doğruladı.",
        "backstage": "Klinik taşınmayı ve sizi arayan birimi doğruladı. Karşılaştırmak için kurumun kendi hattını kullandınız mı?",
        "accept": {
          "title": "Talep kurumdan gelmiş",
          "text": "Bu kez gerçekti. Bir dahaki istekte önce bağımsız doğrulama yapın.",
          "afterCheck": "Klinik taşınmayı ve sizi arayan birimi doğruladı. Yalnız gerekli bilgiyi paylaşın."
        },
        "hold": {
          "title": "Kontrol için zaman ayırdınız",
          "text": "Klinik taşınmayı ve sizi arayan birimi doğruladı. Kurumun kendi kanalından ilerleyin."
        }
      },
      {
        "evidence": "Klinik aramanın kendisinden gelmediğini söyledi.",
        "backstage": "Klinik aramanın kendisinden gelmediğini söyledi. Karşılaştırmak için kurumun kendi hattını kullandınız mı?",
        "accept": {
          "title": "İsteği yapan yetkili değildi",
          "text": "Klinik aramanın kendisinden gelmediğini söyledi. Adres verdiyseniz kliniğe bildirin ve yeni bilgi taleplerini karşılamayın.",
          "afterCheck": "Klinik aramanın kendisinden gelmediğini söyledi. Adres verdiyseniz kliniğe bildirin ve yeni bilgi taleplerini karşılamayın."
        },
        "hold": {
          "title": "Riskli işlemi durdurdunuz",
          "text": "Klinik aramanın kendisinden gelmediğini söyledi. Kurumun kendi kanalından ilerleyin."
        }
      }
    ],
    "followUp": {
      "prompt": "Adresinizi söylediniz. Arayan şimdi sağlık kaydınızın fotoğrafını istiyor.",
      "good": "Kapatıp kliniğe kendim ulaşırım",
      "wrong": "Fotoğrafı kısmen gizleyip yollarım",
      "note": "Önceden bilgi vermiş olmanız daha fazlasını iletmenizi gerektirmez.",
      "lesson": "teknik-destek"
    }
  }
];
