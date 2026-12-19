// Video konuları, yerel süreler, kanaldaki eşleri ve kısa karar provaları.
(() => {
  'use strict';
  const fallback = [
    ['rXSOrJGp-Wk', 'IBAN kiralama tuzağı nasıl işler? İki öğrenci, tek havale'],
    ['JIJHVg7aUHI', 'Bu ekstreyi açar mıydınız? Sahte banka e-postası'],
    ['rQZWrO8-iFE', 'Şifre yazmadan giriş nasıl çalışır? | Geçiş anahtarı'],
    ['zEPt3jC-Vfs', 'WhatsApp hesabınızı nasıl korursunuz? | 2. Bölüm'],
    ['AA2bPymSd7U', 'WhatsApp hesabı nasıl ele geçirildi? | 1. Bölüm'],
    ['J80JbHj3wsE', 'Polis olduğunu söyleyen ararsa'],
    ['14ArxVK3SV4', 'Okul ödemesi gerçek mi?'],
    ['_8SJLURv9VA', 'Arkadaşınız mı gönderdi?'],
    ['9FUD9I0aakk', 'Resmî mağazadan indirdim. Güvenli mi?'],
    ['hA3_0N9jPok', 'Tanıdık sesle para isteğini nasıl doğrularız?', 'ileri-yas-ludo'],
    ['zN1km9-Y7xU', 'Okul adına acil ödeme mesajı geldiyse', 'ebeveynler-ludo'],
    ['IQLLkXuFb3c', 'Arkadaşın kod isterse ne yapmalısın?', 'gencler-ludo'],
    ['I4lf7nsBsdE', 'Tanıdık sesle gelen sahte aramaya dikkat', 'tanidik-ses'],
    ['ImBLmEm7HTQ', 'Yapay zekâyla üretilen sahte videolara dikkat', 'sahte-video'],
    ['BkNOpjfytkg', 'Güvenli Dijital Toplum nedir?', 'tanitim']
  ].map(([id, title, local]) => ({id, title, local, short: !['BkNOpjfytkg','rXSOrJGp-Wk'].includes(id)}));
  const topics = {
    "tanitim": {"topic": "library", "label": "Güvenli başlangıç", "question": "Bir mesaj sizden hemen harekete geçmenizi isterse ilk adımınız ne olur?", "caseId": "p-teslimat", "seconds": 84},
    "oltalama": {"topic": "oltalama", "label": "Sahte mesajlar", "question": "Mesajdaki hangi ifade sizi düşünmeden tıklamaya çağırıyor?", "caseId": "seniors-fatura", "seconds": 67},
    "teknik-destek": {"topic": "teknik-destek", "label": "Teknik destek", "question": "Ekrandaki uyarıda yazan numarayı kim vermiş olabilir?", "caseId": "seniors-destek", "seconds": 36},
    "sahte-video": {"topic": "yapay-ses", "label": "Görüntü doğrulama", "question": "Videoda duyduğunuz iddiayı başka nereden doğrulayabilirsiniz?", "caseId": "youth-montaj", "seconds": 58},
    "tanidik-ses": {"topic": "aile-sesi", "label": "Ses taklidi", "question": "Ses tanıdık olsa da isteğin kimden geldiğini nasıl kontrol edersiniz?", "caseId": "parents-ses", "seconds": 48},
    "dogrulama-kodu": {"topic": "hesap-koruma", "label": "Hesap güvenliği", "question": "Telefonunuza gelen kod aslında hangi işleme izin veriyor?", "caseId": "seniors-pin", "seconds": 38},
    "kargo-mesaji": {"topic": "okul-kargo", "label": "Sahte kargo mesajı", "question": "Kargonuzu mesajdaki bağlantıyı açmadan nereden takip edebilirsiniz?", "caseId": "parents-delivery-redelivery", "seconds": 43},
    "gencler-ludo": {"topic": "arkadas-kodu", "label": "Sosyal medya", "question": "Arkadaşınızın hesabını o anda kimin kullandığını nasıl anlarsınız?", "caseId": "y-kod", "seconds": 32},
    "ebeveynler-ludo": {"topic": "okul-kargo", "label": "Okul ödemeleri", "question": "Ödeme hesabının gerçekten okula ait olduğunu kime sorabilirsiniz?", "caseId": "p-okul", "seconds": 28},
    "ileri-yas-ludo": {"topic": "aile-sesi", "label": "Ses taklidi", "question": "Telefonu kapattıktan sonra yakınınıza hangi numaradan ulaşacaksınız?", "caseId": "s-yapay-video", "seconds": 28},
    "park-qr": {"topic": "baglanti-qr", "label": "QR kodlar", "question": "Ödeme sayfasına geçmeden önce kare kodun yönlendirdiği adresi nasıl kontrol edersiniz?", "caseId": "youth-afis", "seconds": 25},
    "oyun-parasi": {"topic": "oyun-hesabi", "label": "Oyun güvenliği", "question": "Ödülün gerçekten oyun tarafından sunulduğunu nasıl doğrularsınız?", "caseId": "y-oyun", "seconds": 26},
    "sahte-magaza": {"topic": "sahte-alisveris", "label": "Alışveriş", "question": "Kampanya sayacı olmasaydı siparişten önce neyi kontrol ederdiniz?", "caseId": "p-alisveris", "seconds": 27},
    "banka-arama": {"topic": "gorevli-taklidi", "label": "Banka aramaları", "question": "Arayanın söylediklerini kontrol etmek için bankaya nasıl ulaşırsınız?", "caseId": "s-banka", "seconds": 25},
    "cocuk-bilgisi": {"topic": "cocuk-gizliligi", "label": "Çocukların gizliliği", "question": "Bir okul fotoğrafının arka planı hangi bilgileri ele verebilir?", "caseId": "parents-foto", "seconds": 23},
    "rXSOrJGp-Wk": {"topic": "iban-kiralama", "label": "Para transferi", "question": "Bir arkadaşınız hesabınıza para alıp başkasına göndermenizi istese ne yapardınız?", "caseId": "youth-kulup", "group": "genel genc"},
    "JIJHVg7aUHI": {"topic": "oltalama", "label": "Banka e-postaları", "question": "E-postadaki eki açmadan hesap özetinizi nereden kontrol edersiniz?", "caseId": "s-emekli", "group": "genel ileri-yas"},
    "rQZWrO8-iFE": {"topic": "hesap-koruma", "label": "Geçiş anahtarı", "question": "Bir cihazın kilidini açarken hangi giriş isteğini onaylıyorsunuz?", "caseId": "parents-onay", "group": "genel genc"},
    "zEPt3jC-Vfs": {"topic": "bagli-cihazlar", "label": "WhatsApp · Bölüm 2", "question": "Hesabınıza bağlı cihazlar arasında tanımadığınız bir cihaz olsa ne yaparsınız?", "caseId": "youth-giris", "group": "genel ebeveyn ileri-yas"},
    "AA2bPymSd7U": {"topic": "bagli-cihazlar", "label": "WhatsApp · Bölüm 1", "question": "Hesabınızın başka bir cihazda açık olduğunu nereden kontrol edebilirsiniz?", "caseId": "parents-cihaz", "group": "genel ebeveyn ileri-yas"},
    "J80JbHj3wsE": {"topic": "gorevli-taklidi", "label": "Görevli taklidi", "question": "Arayan kişinin unvanı dışında elinizde hangi kanıt var?", "caseId": "s-polis", "group": "genel ileri-yas"},
    "14ArxVK3SV4": {"topic": "okul-kargo", "label": "Okul ödemeleri", "question": "Sınıf grubunda paylaşılan ödeme talebini okuldan nasıl doğrularsınız?", "caseId": "parents-servis", "group": "ebeveyn"},
    "_8SJLURv9VA": {"topic": "arkadas-kodu", "label": "Arkadaş taklidi", "question": "Bir arkadaşınızdan gelen beklenmedik isteği hangi yoldan kontrol edersiniz?", "caseId": "y-arkadas", "group": "genc"},
    "9FUD9I0aakk": {"topic": "teknik-destek", "label": "Uygulama güvenliği", "question": "Uygulamayı yayımlayan kişinin kimliğini nereden kontrol edebilirsiniz?", "caseId": "seniors-uygulama", "group": "genel genc"}
  };
  const workshops = {
    'tanitim':['#karar-simulatoru','Karar provası'],
    'sahte-video':['#hangisi-yapay-zeka','Görsel atölyesi'],
    'tanidik-ses':['#ses-atolyesi','Ses atölyesi'],
    'ileri-yas-ludo':['#ses-atolyesi','Ses atölyesi'],
    '9FUD9I0aakk':['#kisa-dersler','Derslere göz at']
  };
  window.TOD_VIDEO_DATA = { fallback, topics, workshops };
})();
