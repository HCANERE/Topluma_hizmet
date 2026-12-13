window.TOD_DECISIONS = [
  {
    "id": "burs",
    "title": "Burs başvurusu",
    "audience": "Gençler",
    "tag": "para",
    "channel": "SMS",
    "sender": "Ada Öğrenim Desteği",
    "message": "Başvurunuz kabul edildi. Ödemenizi alabilmeniz için bugün 90 TL işlem ücreti yatırın. Form: burs.example.com",
    "example": "burs.example.com yalnızca eğitim amaçlı örnek adrestir; bağlantı açılmaz.",
    "stages": [
      {
        "prompt": "İlk dikkat edeceğin işaret hangisi?",
        "context": "Mesajı okumak başvurunun gerçekten kabul edildiğini kanıtlamaz.",
        "options": [
          {
            "text": "Mesajın kısa ve anlaşılır olması",
            "feedback": "Düzgün yazılmış bir mesaj da sahte olabilir. Asıl isteğin ne olduğuna bak.",
            "id": "burs-0-a"
          },
          {
            "text": "Bugün ödeme yapma zorunluluğu",
            "correct": true,
            "feedback": "Ödeme ve süre baskısı birlikte dikkat gerektirir. Gerçek bir burs duyurusu olup olmadığını ayrıca doğrula.",
            "id": "burs-0-b"
          },
          {
            "text": "Gönderen adının kuruma benzemesi",
            "feedback": "Gönderen adı taklit edilebilir. Yalnızca görünen ada güvenme.",
            "id": "burs-0-c"
          }
        ]
      },
      {
        "prompt": "Başvurunu nereden doğrularsın?",
        "context": "Ödemeden veya form doldurmadan önce kurumun gerçek kanalını bul.",
        "options": [
          {
            "text": "Önceden bildiğim resmî başvuru kanalından",
            "correct": true,
            "feedback": "Doğru. Mesajdaki yönlendirmeden bağımsız bir kaynaktan başvuru durumunu kontrol et.",
            "id": "burs-1-a"
          },
          {
            "text": "SMS içindeki form ve iletişim numarasından",
            "feedback": "Mesaj sahteyse bağlantı ve numara da aynı kişiye ait olabilir.",
            "id": "burs-1-b"
          },
          {
            "text": "Mesajı ileten tanımadığım kişiye sorarak",
            "feedback": "Tanımadığın bir kişinin sözü başvuru durumunu doğrulamaz.",
            "id": "burs-1-c"
          }
        ]
      },
      {
        "prompt": "Şimdi hangi adımı atarsın?",
        "verifiedContext": "Resmî kanalda bu ödeme isteğini bulamadın.",
        "unverifiedContext": "Ödeme isteği henüz bağımsız bir kanaldan doğrulanmadı.",
        "options": [
          {
            "text": "Küçük tutar olduğu için parayı gönderirim",
            "feedback": "Tutar küçük olsa da istek sahte olabilir; ödeme yapma.",
            "id": "burs-2-a"
          },
          {
            "text": "Formu doldurup sonra durumu araştırırım",
            "feedback": "Formda kişisel bilgi istenebilir. Önce doğrulama yap.",
            "id": "burs-2-b"
          },
          {
            "text": "Ödemeyi bekletip burs kurumunu ararım",
            "correct": true,
            "feedback": "Güvenli adım bu. Para göndermeden önce iddiayı doğrula.",
            "id": "burs-2-c"
          }
        ]
      }
    ],
    "takeaway": "Burs veya iş fırsatı için beklenmedik işlem ücreti istenirse işlemi durdur ve ilanı resmî kanaldan kontrol et."
  },
  {
    "id": "oyun",
    "title": "Ücretsiz oyun eşyası",
    "audience": "Gençler",
    "tag": "kod",
    "channel": "Sosyal medya mesajı",
    "sender": "Oyun Arkadaşı",
    "message": "Hesabına ücretsiz eşya yükletebilirim. Giriş kodun birazdan gelecek, bana yazman yeterli.",
    "example": "Bu mesaj gerçek bir oyun veya platformdan gönderilmedi.",
    "stages": [
      {
        "prompt": "Mesajın en riskli isteği hangisi?",
        "context": "Hediye vaadi kulağa çekici gelebilir.",
        "options": [
          {
            "text": "Oyun içi eşya teklif etmesi",
            "feedback": "Teklif dikkat çekici, fakat asıl risk giriş kodunun istenmesi.",
            "id": "oyun-0-a"
          },
          {
            "text": "Sosyal medyadan yazılmış olması",
            "feedback": "Mesajın geldiği kanal tek başına karar verdirmez; istenen bilgiye bak.",
            "id": "oyun-0-b"
          },
          {
            "text": "Tek kullanımlık giriş kodunu istemesi",
            "correct": true,
            "feedback": "Giriş kodu hesabına erişim sağlayabilir; başka biriyle paylaşma.",
            "id": "oyun-0-c"
          }
        ]
      },
      {
        "prompt": "Teklifin gerçekliğini nasıl kontrol edersin?",
        "context": "Mesajdaki kişinin gönderdiği bağlantıyı kullanmak zorunda değilsin.",
        "options": [
          {
            "text": "Mesajdaki bağlantıdan giriş yaparak",
            "feedback": "Bağlantı sahte bir giriş ekranına gidebilir.",
            "id": "oyun-1-a"
          },
          {
            "text": "Oyunun resmî uygulamasındaki duyurudan",
            "correct": true,
            "feedback": "Doğru. Uygulamayı kendin aç ve kampanyayı orada ara.",
            "id": "oyun-1-b"
          },
          {
            "text": "Kod geldiyse teklif gerçek sayarak",
            "feedback": "Kod gelmesi birinin hesabına giriş denediğini gösterebilir.",
            "id": "oyun-1-c"
          }
        ]
      },
      {
        "prompt": "Kod geldiğinde ne yaparsın?",
        "verifiedContext": "Oyunun resmî duyurularında böyle bir kampanya yok.",
        "unverifiedContext": "Teklif bağımsız bir kanaldan doğrulanmadı.",
        "options": [
          {
            "text": "Kodu vermeden oturumları incelerim",
            "correct": true,
            "feedback": "Güvenli seçim. Beklemediğin kodlar için hesap güvenliğini kontrol et.",
            "id": "oyun-2-a"
          },
          {
            "text": "Kod kısa süreli olduğu için gönderirim",
            "feedback": "Kısa süreli kodlar da hesabı ele geçirmek için kullanılabilir.",
            "id": "oyun-2-b"
          },
          {
            "text": "Yalnızca kodun bir kısmını iletirim",
            "feedback": "Kodun hiçbir bölümünü paylaşman gerekmez.",
            "id": "oyun-2-c"
          }
        ]
      }
    ],
    "takeaway": "Hediye veya destek bahanesiyle istenen giriş kodunu asla paylaşma."
  },
  {
    "id": "okul",
    "title": "Okuldan acil ödeme",
    "audience": "Ebeveynler",
    "tag": "para",
    "channel": "E-posta",
    "sender": "Ada Okul İletişim Birimi",
    "message": "Gezi ödemesi bugün tamamlanmalı. Ücreti aşağıdaki kişisel hesaba gönderip dekontu yanıtlayın.",
    "example": "Bu okul ve ödeme talebi eğitim için kurgulanmıştır.",
    "stages": [
      {
        "prompt": "Neyi özellikle sorgularsın?",
        "context": "Okul adının yazması tek başına yeterli değildir.",
        "options": [
          {
            "text": "Kişisel hesaba acil ödeme istemesini",
            "correct": true,
            "feedback": "Evet. Alıcı ve ödeme yöntemi kurumun bilinen süreciyle uyuşuyor mu kontrol et.",
            "id": "okul-0-a"
          },
          {
            "text": "E-postanın düzgün Türkçe yazılmasını",
            "feedback": "Yazım kalitesi güvenilirlik kanıtı değildir.",
            "id": "okul-0-b"
          },
          {
            "text": "Gezi konusunun tanıdık gelmesini",
            "feedback": "Tanıdık bir konu da kötüye kullanılabilir; ödeme ayrıntılarını doğrula.",
            "id": "okul-0-c"
          }
        ]
      },
      {
        "prompt": "Ödeme duyurusunu nereden doğrularsın?",
        "context": "E-postaya yanıt vermek bağımsız doğrulama sağlamaz.",
        "options": [
          {
            "text": "E-postadaki yeni numarayı arayarak",
            "feedback": "Sahte e-postadaki numara da sahte olabilir.",
            "id": "okul-1-a"
          },
          {
            "text": "Dekont gönderen başka bir veliye sorarak",
            "feedback": "Başka birinin ödeme yapması alıcının doğru olduğunu kanıtlamaz.",
            "id": "okul-1-b"
          },
          {
            "text": "Okulun önceden kayıtlı telefonuyla",
            "correct": true,
            "feedback": "Doğru. İletişim bilgisini e-postadan alma.",
            "id": "okul-1-c"
          }
        ]
      },
      {
        "prompt": "Ödeme talebini nasıl ele alırsın?",
        "verifiedContext": "Okulun bilinen kanalında bu kişisel hesap doğrulanmadı.",
        "unverifiedContext": "Ödeme talebi hâlâ bağımsız doğrulanmadı.",
        "options": [
          {
            "text": "Süre bitmesin diye hemen gönderirim",
            "feedback": "Acele baskısı yanlış hesaba ödeme yaptırabilir.",
            "id": "okul-2-a"
          },
          {
            "text": "Ödemeden önce okulu kendim ararım",
            "correct": true,
            "feedback": "Doğru. Özellikle alıcı hesap değiştiyse dur ve doğrula.",
            "id": "okul-2-b"
          },
          {
            "text": "Önce küçük bir tutar gönderip denerim",
            "feedback": "Küçük deneme ödemesi bile doğru alıcıyı kanıtlamaz.",
            "id": "okul-2-c"
          }
        ]
      }
    ],
    "takeaway": "Okul veya kurum adına gelen ödeme talebini, önceden bildiğin iletişim kanalından doğrula."
  },
  {
    "id": "kargo",
    "title": "Teslim edilemeyen paket",
    "audience": "Ebeveynler",
    "tag": "baglanti",
    "channel": "SMS",
    "sender": "Yıldız Teslimat",
    "message": "Paketiniz adres eksikliği nedeniyle bekliyor. 14 TL yeniden teslim ücreti için kargo.example.com adresine girin.",
    "example": "Kargo adı ve adres kurgudur; örnek bağlantı tıklanamaz.",
    "stages": [
      {
        "prompt": "Hangi ayrıntı dikkat gerektirir?",
        "context": "Beklediğin bir paket olsa bile mesajın kaynağını kontrol et.",
        "options": [
          {
            "text": "Paketin beklediğini söylemesi",
            "feedback": "Gerçek bir teslimat sorunu olabilir; asıl kritik nokta mesajdaki ödeme yönlendirmesidir.",
            "id": "kargo-0-a"
          },
          {
            "text": "Beni ödeme sayfasına yönlendirmesi",
            "correct": true,
            "feedback": "Beklenmedik ödeme bağlantısı önemli bir işarettir.",
            "id": "kargo-0-b"
          },
          {
            "text": "Teslimat adının tanıdık görünmesi",
            "feedback": "Görünen gönderen adı taklit edilebilir.",
            "id": "kargo-0-c"
          }
        ]
      },
      {
        "prompt": "Paket durumunu nereden öğrenirsin?",
        "context": "Mesajdaki adrese tıklamadan da kontrol edebilirsin.",
        "options": [
          {
            "text": "Kendi açtığım kargo uygulamasından",
            "correct": true,
            "feedback": "Doğru. Sipariş numaranı kendi açtığın uygulamada kontrol et.",
            "id": "kargo-1-a"
          },
          {
            "text": "SMS bağlantısındaki takip ekranından",
            "feedback": "Bağlantı sahte bir ödeme ekranı gösterebilir.",
            "id": "kargo-1-b"
          },
          {
            "text": "SMS gönderenine kart bilgilerimi sorarak",
            "feedback": "Kart bilgilerini mesaj üzerinden verme.",
            "id": "kargo-1-c"
          }
        ]
      },
      {
        "prompt": "Şimdi ne yaparsın?",
        "verifiedContext": "Bilinen uygulamada ek ödeme görünmüyor.",
        "unverifiedContext": "Ek ücret henüz bağımsız doğrulanmadı.",
        "options": [
          {
            "text": "Küçük ücret için kartıma devam ederim",
            "feedback": "Küçük tutar bahanesi kart bilgisi toplamak için kullanılabilir.",
            "id": "kargo-2-a"
          },
          {
            "text": "Bağlantıyı aileme iletip tıklatırım",
            "feedback": "Şüpheli bağlantıyı başkasına yönlendirmek yerine doğrulama adımını anlat.",
            "id": "kargo-2-b"
          },
          {
            "text": "Kart bilgisi vermeden kargoyu ararım",
            "correct": true,
            "feedback": "Güvenli seçim. Şüpheli ödeme ekranını kullanma.",
            "id": "kargo-2-c"
          }
        ]
      }
    ],
    "takeaway": "Kargo bağlantısı veya QR kodu ödeme istiyorsa siparişi bildiğin uygulamada kendin kontrol et."
  },
  {
    "id": "tanidik-ses",
    "title": "Tanıdık sesle yardım isteği",
    "audience": "İleri yaş",
    "tag": "tanidik",
    "channel": "Telefon görüşmesi metni",
    "sender": "Bilinmeyen numara",
    "message": "Ben torununum, telefonum değişti. Sesimden tanıdın mı? Acilen para göndermen gerekiyor; lütfen aileye söyleme.",
    "example": "Ses kaydı çalınmaz. Bu konuşma yapay ses taklidini anlatan kurgusal örnektir.",
    "stages": [
      {
        "prompt": "Hangi istek seni durdurmalı?",
        "context": "Tanıdık ses duymak kişinin kimliğini tek başına kanıtlamaz.",
        "options": [
          {
            "text": "Yeni telefon kullandığını söylemesi",
            "feedback": "Numara değişebilir; fakat para isteği bağımsız doğrulama gerektirir.",
            "id": "tanidik-ses-0-a"
          },
          {
            "text": "Sesinin tanıdık gelmesi",
            "feedback": "Ses taklit edilebilir. Sesi tek başına kimlik kanıtı sayma.",
            "id": "tanidik-ses-0-b"
          },
          {
            "text": "Acil ve gizli havale istemesi",
            "correct": true,
            "feedback": "Acele ve gizlilik isteği güçlü bir uyarıdır.",
            "id": "tanidik-ses-0-c"
          }
        ]
      },
      {
        "prompt": "Kişiyi nasıl doğrularsın?",
        "context": "Arayanın verdiği yeni numaradan farklı bir kanal seç.",
        "options": [
          {
            "text": "Yeni numarada sesi tekrar dinleyerek",
            "feedback": "Ses tekrar duyulsa da taklit ihtimali ortadan kalkmaz.",
            "id": "tanidik-ses-1-a"
          },
          {
            "text": "Rehberimde kayıtlı numarasını arayarak",
            "correct": true,
            "feedback": "Doğru. Önceden bildiğin numarayı veya başka bir aile bireyini ara.",
            "id": "tanidik-ses-1-b"
          },
          {
            "text": "Mesaj attığı banka hesabına bakarak",
            "feedback": "Banka hesabı arayanın kimliğini doğrulamaz.",
            "id": "tanidik-ses-1-c"
          }
        ]
      },
      {
        "prompt": "Para isteğine ne dersin?",
        "verifiedContext": "Eski numaradan ulaştığın yakınınız bu isteği doğrulamadı.",
        "unverifiedContext": "Arayanın kimliği hâlâ doğrulanmadı.",
        "options": [
          {
            "text": "Ödeme yapmadan ailemle görüşürüm",
            "correct": true,
            "feedback": "Doğru. Baskı altında tek başına karar vermen gerekmez.",
            "id": "tanidik-ses-2-a"
          },
          {
            "text": "Gizli tutup bir miktar para yollarım",
            "feedback": "Gizlilik baskısı gerçek yakınından gelmeyebilir.",
            "id": "tanidik-ses-2-b"
          },
          {
            "text": "Önce hesap adını öğrenip sonra yollarım",
            "feedback": "Hesap adı arayanın gerçekten yakınınız olduğunu kanıtlamaz.",
            "id": "tanidik-ses-2-c"
          }
        ]
      }
    ],
    "takeaway": "Tanıdık ses veya video bile sahte olabilir. Para isteğini önceden bildiğin numaradan doğrula."
  },
  {
    "id": "banka",
    "title": "Banka görevlisi araması",
    "audience": "İleri yaş",
    "tag": "kod",
    "channel": "Telefon görüşmesi metni",
    "sender": "Banka görevlisi olduğunu söyleyen kişi",
    "message": "Hesabınızda şüpheli işlem var. İşlemi durdurmak için telefonunuza gelen doğrulama kodunu bana okuyun.",
    "example": "Kurum ve görüşme eğitim amacıyla kurgulanmıştır.",
    "stages": [
      {
        "prompt": "En önemli uyarı nedir?",
        "context": "Korkutucu bir iddia hemen işlem yapmaya zorlayabilir.",
        "options": [
          {
            "text": "Tek kullanımlık kodumu istemesi",
            "correct": true,
            "feedback": "Bu kodlar başka biriyle paylaşılmamalıdır.",
            "id": "banka-0-a"
          },
          {
            "text": "Banka çalışanı olduğunu söylemesi",
            "feedback": "Bu iddia doğrulanmalı; en kritik tehlike kodun istenmesidir.",
            "id": "banka-0-b"
          },
          {
            "text": "Hesapta işlem olduğunu söylemesi",
            "feedback": "İşlemi kontrol etmelisin, fakat kodu arayana okumamalısın.",
            "id": "banka-0-c"
          }
        ]
      },
      {
        "prompt": "İşlemi nasıl kontrol edersin?",
        "context": "Aramayı sonlandırmak doğrulama için zaman kazandırır.",
        "options": [
          {
            "text": "Arayanın aktardığı başka bir görevliyle",
            "feedback": "Aktarılan kişi de aynı aramanın parçası olabilir.",
            "id": "banka-1-a"
          },
          {
            "text": "Arayanın mesajla yolladığı sayfadan",
            "feedback": "Mesajdaki sayfa sahte olabilir.",
            "id": "banka-1-b"
          },
          {
            "text": "Kartımın arkasındaki banka hattıyla",
            "correct": true,
            "feedback": "Doğru. Uygulamayı kendin aç veya kartındaki resmî numarayı ara.",
            "id": "banka-1-c"
          }
        ]
      },
      {
        "prompt": "Arayana nasıl yanıt verirsin?",
        "verifiedContext": "Bilinen kanaldan kontrol ettiğinde bu arama doğrulanmadı.",
        "unverifiedContext": "Aramanın kaynağı bağımsız doğrulanmadı.",
        "options": [
          {
            "text": "İşlem dursun diye kodu okurum",
            "feedback": "Kod paylaşmak hesabındaki işlemi onaylayabilir.",
            "id": "banka-2-a"
          },
          {
            "text": "Kodu vermeden aramayı kapatırım",
            "correct": true,
            "feedback": "Doğru. Gerekirse bankanın resmî desteğine kendin ulaş.",
            "id": "banka-2-b"
          },
          {
            "text": "Kodu mesajla göndermeyi teklif ederim",
            "feedback": "Kodu hangi yolla olursa olsun paylaşma.",
            "id": "banka-2-c"
          }
        ]
      }
    ],
    "takeaway": "Şifre ve tek kullanımlık kodları paylaşma; bankana kendi açtığın kanaldan ulaş."
  },
  {
    "id": "gercek-bildirim",
    "title": "Doğrulanmış teslimat",
    "audience": "Ebeveynler",
    "tag": "baglanti",
    "channel": "Uygulama bildirimi",
    "sender": "Ada Sipariş Uygulaması",
    "message": "Siparişin teslimat aşamasına geçti. Durumu uygulamanın Siparişler bölümünde görebilirsin. Ek ödeme istenmiyor.",
    "example": "Bu örnekte kullanıcı uygulamayı kendisi açtı; olay kurgudur.",
    "stages": [
      {
        "prompt": "Burada en yararlı ipucu hangisi?",
        "context": "Her bildirim dolandırıcılık değildir; doğrulama yolu önemlidir.",
        "options": [
          {
            "text": "Bildirimin markaya benzer görünmesi",
            "feedback": "Görünüş tek başına yeterli değildir.",
            "id": "gercek-bildirim-0-a"
          },
          {
            "text": "Kendi uygulamamdaki sipariş kaydı",
            "correct": true,
            "feedback": "Doğru. Bilinen uygulamada aynı bilgiyi görmek iyi bir doğrulama adımıdır.",
            "id": "gercek-bildirim-0-b"
          },
          {
            "text": "Mesajda yazım hatası bulunmaması",
            "feedback": "Yazım hatasının olmaması güvenilirlik kanıtı değildir.",
            "id": "gercek-bildirim-0-c"
          }
        ]
      },
      {
        "prompt": "Teslimat bilgisini nasıl doğrularsın?",
        "context": "Bağımsız doğrulama burada da işe yarar.",
        "options": [
          {
            "text": "Kendim açtığım uygulamanın siparişlerinde",
            "correct": true,
            "feedback": "Doğru. Sipariş ve teslimat durumunu uygulamada kontrol ettin.",
            "id": "gercek-bildirim-1-a"
          },
          {
            "text": "Bildirimden gelen her bağlantıyı açarak",
            "feedback": "Bağlantı olsa bile kendin açtığın uygulamayı tercih et.",
            "id": "gercek-bildirim-1-b"
          },
          {
            "text": "Yalnızca bildirimin görseline bakarak",
            "feedback": "Görsel kurum kimliğini doğrulamaz.",
            "id": "gercek-bildirim-1-c"
          }
        ]
      },
      {
        "prompt": "Sonraki adımın ne olur?",
        "verifiedContext": "Siparişin gerçekten uygulamada görünüyor ve ek ödeme yok.",
        "unverifiedContext": "Sipariş henüz bilinen uygulamada doğrulanmadı.",
        "options": [
          {
            "text": "Bilmediğim ödeme sayfasına geçerim",
            "feedback": "Doğrulanmış bir sipariş, başka bir ödeme sayfasını güvenilir kılmaz.",
            "id": "gercek-bildirim-2-a"
          },
          {
            "text": "Kart bilgimi bildirim yanıtında gönderirim",
            "feedback": "Kart bilgisini mesaj yanıtında paylaşma.",
            "id": "gercek-bildirim-2-b"
          },
          {
            "text": "Kendi uygulamamdan işleme devam ederim",
            "correct": true,
            "feedback": "Doğru. Kaynağı doğruladıktan sonra olağan işlemini uygulamada sürdür.",
            "id": "gercek-bildirim-2-c"
          }
        ]
      }
    ],
    "takeaway": "Güvenli bir bildirimde de alışkanlık aynı: uygulamayı kendin aç, işlemi orada doğrula."
  },
  {
    "id": "iban",
    "title": "Ek gelir önerisi",
    "audience": "Gençler",
    "tag": "para",
    "channel": "İş panosu",
    "example": "Eğitim için hazırlanmış kurgusal bir örnek.",
    "sender": "İş panosu",
    "message": "İnternet satışlarımızın ödemelerini hesabınıza alın, akşam yönlendirin. Her gün komisyon öderiz.",
    "takeaway": "Başkası adına para toplamak hesabınızı o işlemin parçası yapar.",
    "stages": [
      {
        "prompt": "Kararınızı en çok hangi ayrıntı etkiler?",
        "context": "İsteğin bağlamını değerlendirin.",
        "options": [
          {
            "text": "İşin yarı zamanlı olarak sunulması",
            "feedback": "Çalışma süresi para akışını açıklamaz.",
            "id": "iban-0-a"
          },
          {
            "text": "Ücretin komisyonla hesaplanması",
            "feedback": "Komisyon, hesabı kimin kullanacağını açıklamaz.",
            "id": "iban-0-b"
          },
          {
            "text": "Müşteri parasının hesabıma gelmesi",
            "correct": true,
            "feedback": "Başkası adına para toplamak hesabınızı o işlemin parçası yapar.",
            "id": "iban-0-c"
          }
        ]
      },
      {
        "prompt": "Hangi kaynaktan kontrol edersiniz?",
        "context": "İkinci bir görüş için bir kanal seçin.",
        "options": [
          {
            "text": "İlanı gönderen kişinin yöneticisi",
            "feedback": "Bu kaynak da aynı mesajı hazırlayan kişi tarafından yönlendirilebilir.",
            "id": "iban-1-a"
          },
          {
            "text": "Şirketin bilinen insan kaynakları",
            "correct": true,
            "feedback": "Bu kanala ilk mesajdan bağımsız ulaşabilirsiniz.",
            "id": "iban-1-b"
          },
          {
            "text": "İlandaki ödeme grubunun üyeleri",
            "feedback": "Bu bilgi için doğrudan ilgili kuruma başvurun.",
            "id": "iban-1-c"
          }
        ]
      },
      {
        "prompt": "Bundan sonra ne yaparsınız?",
        "verifiedContext": "Firma böyle bir işi olmadığını bildirdi.",
        "unverifiedContext": "İlk bilgiyi henüz bağımsız olarak doğrulamadınız.",
        "options": [
          {
            "text": "Kendi hesabımı kullandırmam",
            "correct": true,
            "feedback": "Başkası adına para toplamak hesabınızı o işlemin parçası yapar. Hesabımı kullanıma açmam.",
            "id": "iban-2-a"
          },
          {
            "text": "Önce tek ödeme ile denerim",
            "feedback": "Deneme transferi de sizin hesabınızdan geçer.",
            "id": "iban-2-b"
          },
          {
            "text": "Tutar sınırı koyarak kabul ederim",
            "feedback": "Sınır koymak yetki sorununu çözmez.",
            "id": "iban-2-c"
          }
        ]
      }
    ]
  },
  {
    "id": "bilet",
    "title": "Festival bileti",
    "audience": "Gençler",
    "tag": "baglanti",
    "channel": "Festival afişi",
    "example": "Eğitim için hazırlanmış kurgusal bir örnek.",
    "sender": "Festival afişi",
    "message": "Biletinizin geçerli olması için afişteki yeni kodu okutun. Eski uygulamanın dışında yeniden ödeme yapın.",
    "takeaway": "Mevcut bilet için ek bedelin kaynağı belirsiz.",
    "stages": [
      {
        "prompt": "Kararınızı en çok hangi ayrıntı etkiler?",
        "context": "İsteğin bağlamını değerlendirin.",
        "options": [
          {
            "text": "Uygulama dışına yönlendirilmem",
            "correct": true,
            "feedback": "Mevcut bilet için ek bedelin kaynağı belirsiz.",
            "id": "bilet-0-a"
          },
          {
            "text": "Afişin etkinlik alanında olması",
            "feedback": "Afişin yeri yetkiyi kanıtlamaz.",
            "id": "bilet-0-b"
          },
          {
            "text": "Etkinlik tarihinin doğru yazılması",
            "feedback": "Tarih herkese açık olabilir.",
            "id": "bilet-0-c"
          }
        ]
      },
      {
        "prompt": "Hangi kaynaktan kontrol edersiniz?",
        "context": "İkinci bir görüş için bir kanal seçin.",
        "options": [
          {
            "text": "Afişteki yeni yardım numarası",
            "feedback": "Bu kaynak da aynı mesajı hazırlayan kişi tarafından yönlendirilebilir.",
            "id": "bilet-1-a"
          },
          {
            "text": "Kodun açtığı yerdeki yorumlar",
            "feedback": "Bu bilgi için doğrudan ilgili kuruma başvurun.",
            "id": "bilet-1-b"
          },
          {
            "text": "Bilet aldığım uygulamadaki destek",
            "correct": true,
            "feedback": "Bu kanala ilk mesajdan bağımsız ulaşabilirsiniz.",
            "id": "bilet-1-c"
          }
        ]
      },
      {
        "prompt": "Bundan sonra ne yaparsınız?",
        "verifiedContext": "Destek ekibi biletinizin geçerli olduğunu doğruladı.",
        "unverifiedContext": "İlk bilgiyi henüz bağımsız olarak doğrulamadınız.",
        "options": [
          {
            "text": "Kodu okutup ikinci bilet alırım",
            "feedback": "İkinci ödeme gereksiz olabilir.",
            "id": "bilet-2-a"
          },
          {
            "text": "Uygulamadaki biletimi korurum",
            "correct": true,
            "feedback": "Mevcut bilet için ek bedelin kaynağı belirsiz. Biletimin kaydını korurum.",
            "id": "bilet-2-b"
          },
          {
            "text": "Afişteki hesaba dekont yollarım",
            "feedback": "Dekont kişisel bilgi taşıyabilir.",
            "id": "bilet-2-c"
          }
        ]
      }
    ]
  },
  {
    "id": "gezi",
    "title": "Gezi haberi",
    "audience": "Ebeveynler",
    "tag": "tanidik",
    "channel": "Veli sohbeti",
    "example": "Eğitim için hazırlanmış kurgusal bir örnek.",
    "sender": "Veli sohbeti",
    "message": "Bir ekran görüntüsüne göre yarın tüm geziler iptal. Görüntüde gün ve okul adı kesilmiş.",
    "takeaway": "Eksik tarih eski haberi güncel gösterebilir.",
    "stages": [
      {
        "prompt": "Kararınızı en çok hangi ayrıntı etkiler?",
        "context": "İsteğin bağlamını değerlendirin.",
        "options": [
          {
            "text": "Görselin renkli olarak paylaşılması",
            "feedback": "Görselin rengi zamanı göstermez.",
            "id": "gezi-0-a"
          },
          {
            "text": "Duyurunun tarihinin eksik olması",
            "correct": true,
            "feedback": "Eksik tarih eski haberi güncel gösterebilir.",
            "id": "gezi-0-b"
          },
          {
            "text": "Birçok velinin haberi iletmesi",
            "feedback": "Paylaşımlar aynı kaynaktan çıkabilir.",
            "id": "gezi-0-c"
          }
        ]
      },
      {
        "prompt": "Hangi kaynaktan kontrol edersiniz?",
        "context": "İkinci bir görüş için bir kanal seçin.",
        "options": [
          {
            "text": "Okulun kendi duyuru arşivi",
            "correct": true,
            "feedback": "Bu kanala ilk mesajdan bağımsız ulaşabilirsiniz.",
            "id": "gezi-1-a"
          },
          {
            "text": "Görüntünün altındaki yorumlar",
            "feedback": "Bu kaynak da aynı mesajı hazırlayan kişi tarafından yönlendirilebilir.",
            "id": "gezi-1-b"
          },
          {
            "text": "Paylaşımı ilk ileten veli",
            "feedback": "Bu bilgi için doğrudan ilgili kuruma başvurun.",
            "id": "gezi-1-c"
          }
        ]
      },
      {
        "prompt": "Bundan sonra ne yaparsınız?",
        "verifiedContext": "Görüntü geçen döneme ait. Yarınki gezi planlandığı gibi sürecek.",
        "unverifiedContext": "İlk bilgiyi henüz bağımsız olarak doğrulamadınız.",
        "options": [
          {
            "text": "Görüntüyü iptal duyurusu diye iletirim",
            "feedback": "Eski metin bugünkü durumu göstermiyor.",
            "id": "gezi-2-a"
          },
          {
            "text": "Gruptaki çoğunluğa göre karar veririm",
            "feedback": "Oy çokluğu okul kararını göstermez.",
            "id": "gezi-2-b"
          },
          {
            "text": "Okulun güncel açıklamasını esas alırım",
            "correct": true,
            "feedback": "Eksik tarih eski haberi güncel gösterebilir. Güncel okul kaydını esas alırım.",
            "id": "gezi-2-c"
          }
        ]
      }
    ]
  },
  {
    "id": "yardim",
    "title": "Cihazda sorun uyarısı",
    "audience": "İleri yaş",
    "tag": "kod",
    "channel": "Teknik servis",
    "example": "Eğitim için hazırlanmış kurgusal bir örnek.",
    "sender": "Teknik servis",
    "message": "Telefonunuz yavaşlamış. Hattı kapatmadan ekran denetimini açarsanız şimdi düzeltiriz.",
    "takeaway": "Ekran denetimi cihazınıza erişim sağlayabilir.",
    "stages": [
      {
        "prompt": "Kararınızı en çok hangi ayrıntı etkiler?",
        "context": "İsteğin bağlamını değerlendirin.",
        "options": [
          {
            "text": "Sorunun yavaşlıkla ilgili olması",
            "feedback": "Yavaşlık farklı nedenlerle oluşabilir.",
            "id": "yardim-0-a"
          },
          {
            "text": "İşlemin kısa süreceğini söylemesi",
            "feedback": "Süre arayanın yetkisini göstermez.",
            "id": "yardim-0-b"
          },
          {
            "text": "Ekran denetimi için izin istemesi",
            "correct": true,
            "feedback": "Ekran denetimi cihazınıza erişim sağlayabilir.",
            "id": "yardim-0-c"
          }
        ]
      },
      {
        "prompt": "Hangi kaynaktan kontrol edersiniz?",
        "context": "İkinci bir görüş için bir kanal seçin.",
        "options": [
          {
            "text": "Telefonda aktarılan servis müdürü",
            "feedback": "Bu kaynak da aynı mesajı hazırlayan kişi tarafından yönlendirilebilir.",
            "id": "yardim-1-a"
          },
          {
            "text": "Kendi garanti belgemdeki servis",
            "correct": true,
            "feedback": "Bu kanala ilk mesajdan bağımsız ulaşabilirsiniz.",
            "id": "yardim-1-b"
          },
          {
            "text": "Arayanın mesajla gönderdiği hat",
            "feedback": "Bu bilgi için doğrudan ilgili kuruma başvurun.",
            "id": "yardim-1-c"
          }
        ]
      },
      {
        "prompt": "Bundan sonra ne yaparsınız?",
        "verifiedContext": "Servis herhangi bir destek kaydı açılmadığını söyledi.",
        "unverifiedContext": "İlk bilgiyi henüz bağımsız olarak doğrulamadınız.",
        "options": [
          {
            "text": "Uzaktan erişim isteğini reddederim",
            "correct": true,
            "feedback": "Ekran denetimi cihazınıza erişim sağlayabilir. Erişim isteğini reddederim.",
            "id": "yardim-2-a"
          },
          {
            "text": "Kısa süreli denetime izin veririm",
            "feedback": "Kısa sürede de işlem yapılabilir.",
            "id": "yardim-2-b"
          },
          {
            "text": "Yalnız ilk ekranı paylaşırım",
            "feedback": "Ekranda özel bildirimler görünebilir.",
            "id": "yardim-2-c"
          }
        ]
      }
    ]
  },
  {
    "id": "ilac",
    "title": "İlaç teslim duyurusu",
    "audience": "İleri yaş",
    "tag": "tanidik",
    "channel": "Mahalle eczanesi",
    "example": "Eğitim için hazırlanmış kurgusal bir örnek.",
    "sender": "Mahalle eczanesi",
    "message": "Sipariş verdiğiniz ilacınız geldi. Mesai saatlerinde teslim alabilirsiniz. Ödeme ya da yanıt talebi yok.",
    "takeaway": "Beklediğiniz teslimle uyuşması anlamlı bir işarettir.",
    "stages": [
      {
        "prompt": "Kararınızı en çok hangi ayrıntı etkiler?",
        "context": "İsteğin bağlamını değerlendirin.",
        "options": [
          {
            "text": "Önceden beklediğim sipariş olması",
            "correct": true,
            "feedback": "Beklediğiniz teslimle uyuşması anlamlı bir işarettir.",
            "id": "ilac-0-a"
          },
          {
            "text": "Mesajın kısa cümlelerden oluşması",
            "feedback": "Kısa metin gerçekliği kanıtlamaz.",
            "id": "ilac-0-b"
          },
          {
            "text": "Eczanenin adının büyük yazılması",
            "feedback": "Yazı biçimi kimlik kanıtı sayılmaz.",
            "id": "ilac-0-c"
          }
        ]
      },
      {
        "prompt": "Hangi kaynaktan kontrol edersiniz?",
        "context": "İkinci bir görüş için bir kanal seçin.",
        "options": [
          {
            "text": "Gönderenin hesabındaki yeni numara",
            "feedback": "Bu kaynak da aynı mesajı hazırlayan kişi tarafından yönlendirilebilir.",
            "id": "ilac-1-a"
          },
          {
            "text": "Mesaj uygulamasındaki profil adı",
            "feedback": "Bu bilgi için doğrudan ilgili kuruma başvurun.",
            "id": "ilac-1-b"
          },
          {
            "text": "Önceden kaydettiğim eczane hattı",
            "correct": true,
            "feedback": "Bu kanala ilk mesajdan bağımsız ulaşabilirsiniz.",
            "id": "ilac-1-c"
          }
        ]
      },
      {
        "prompt": "Bundan sonra ne yaparsınız?",
        "verifiedContext": "Eczacı siparişinizin hazır olduğunu doğruladı.",
        "unverifiedContext": "İlk bilgiyi henüz bağımsız olarak doğrulamadınız.",
        "options": [
          {
            "text": "Mesajla kimlik fotoğrafı yollarım",
            "feedback": "Kimlik fotoğrafı talep edilmedi.",
            "id": "ilac-2-a"
          },
          {
            "text": "Teslimi eczanede yüz yüze yaparım",
            "correct": true,
            "feedback": "Beklediğiniz teslimle uyuşması anlamlı bir işarettir. Teslimi eczanede yaparım.",
            "id": "ilac-2-b"
          },
          {
            "text": "Yeni numaraya avans teklif ederim",
            "feedback": "Mesaj ön ödeme gerektirmiyor.",
            "id": "ilac-2-c"
          }
        ]
      }
    ]
  }
];
