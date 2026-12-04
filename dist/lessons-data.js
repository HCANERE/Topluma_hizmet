(function () {
  'use strict';
  window.TOD_LESSONS = [
    {
      id: 'oltalama', group: 'common', title: 'Oltalama nedir?',
      intro: 'Oltalama, bir kişinin veya kurumun kimliğine bürünen mesajla sizi bağlantı açmaya, ödeme yapmaya ya da bilgi paylaşmaya yönlendirme girişimidir. SMS, e-posta, sosyal medya mesajı ve telefon görüşmesiyle yapılabilir.',
      example: '“Hesabınız kapanacak. Bugün girip doğrulayın: hesap.example.com”',
      signals: 'Beklenmedik bir işlem ve süre baskısı var. Tanıdık isim, logo veya düzgün Türkçe mesajı doğrulamaz.',
      actions: ['Bağlantıya dokunmadan işlemi durdurun.', 'Kurumun uygulamasını kendiniz açın veya numarasını bağımsız resmî kaynaktan bulun.', 'Şifrenizi ve tek kullanımlık giriş kodunuzu kimseyle paylaşmayın.'],
      takeaway: 'Mesajın içinden değil, bağımsız resmî kanaldan doğrulayın.', practice: '#karar-simulatoru', practiceLabel: 'Karar simülatöründe dene',
      source: 'CISA — çevrimiçi güvenlik adımları', sourceUrl: 'https://www.cisa.gov/secure-our-world'
    },
    {
      id: 'baglanti-qr', group: 'common', title: 'Bağlantı ve QR kodu nasıl kontrol ederim?',
      intro: 'QR kod, telefon kamerasının okuduğu kare biçimli bir bağlantı taşıyabilir. Kodun basılı olması veya bağlantının başında HTTPS yazması, gidilen yerin doğru kurum olduğunu kanıtlamaz.',
      example: 'Bir afişin üstüne yapıştırılmış “ödeme için okutun” QR etiketi.',
      signals: 'Kod sonradan yapıştırılmış olabilir. Açılacak adresin hangi kuruma ait olduğu yalnızca görüntüden anlaşılmaz.',
      actions: ['QR önizlemesindeki adresi açmadan okuyun; şüphe varsa iptal edin.', 'Ödeme veya giriş için kurumun uygulamasını ya da kendi bulduğunuz resmî adresi kullanın.', 'Adres inceleme aracının sonucunu kesin güvenlik kararı olarak görmeyin.'],
      takeaway: 'QR kodu da bir bağlantı gibi değerlendirin.', practice: '#baglanti-incele', practiceLabel: 'Bağlantı ve QR aracını aç',
      source: 'FTC — QR kod dolandırıcılığı uyarısı', sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet'
    },
    {
      id: 'hesap-koruma', group: 'common', title: 'Hesabımı nasıl korurum?',
      intro: 'Aynı şifreyi birden çok yerde kullanmak, bir sızıntıdan sonra diğer hesapları da riske atabilir. Çok faktörlü doğrulama, giriş için şifreye ek bir kontrol ister.',
      example: '“Hesabınıza girmek için gelen altı haneli kodu bana gönderin.”',
      signals: 'Giriş kodu, hesabınıza erişim vermek için kullanılabilir. Kodu isteyen kişi tanıdık görünse bile isteği ayrıca doğrulayın.',
      actions: ['Her önemli hesap için farklı ve uzun bir şifre kullanın; mümkünse parola yöneticisinden yararlanın.', 'Çok faktörlü doğrulamayı açın ve cihaz güncellemelerini yükleyin.', 'Beklemediğiniz giriş kodunu paylaşmayın; hesap etkinliğinizi resmî uygulamadan kontrol edin.'],
      takeaway: 'Farklı şifre, ek doğrulama ve güncelleme birlikte koruma sağlar.', practice: '#kategoriler', practiceLabel: 'Soru oyunlarına geç',
      source: 'CISA — dört temel güvenlik adımı', sourceUrl: 'https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf'
    },
    {
      id: 'burs-staj', group: 'youth', title: 'Burs veya staj için işlem ücreti istenirse',
      intro: 'Başvuru heyecanı ve son tarih baskısı, bir ödeme isteğini olağan gösterebilir. İlanı gördüğünüz sosyal medya hesabı tek başına kurumun kimliğini doğrulamaz.',
      example: '“Burs kazandınız. Hakkınızı kaybetmemek için bugün kayıt ücreti yatırın.”',
      signals: 'Beklenmedik kazanma haberi, acele ettirme ve kişisel hesaba para isteme birlikte dikkat gerektirir.',
      actions: ['İlanı ve başvuru koşullarını kurumun kendi resmî sitesinden bulun.', 'Mesajdaki hesap numarasına para göndermeden önce öğrenci işleri veya ilgili kuruma bağımsız kanaldan ulaşın.', 'Kimlik veya banka bilgisi isteniyorsa paylaşmayı durdurun.'],
      takeaway: 'Başvuru bilgisini mesajdaki bağlantıdan bağımsız doğrulayın.', practice: '#kategoriler', practiceLabel: 'Gençler oyununa geç',
      source: 'CISA — oltalama işaretleri', sourceUrl: 'https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf'
    },
    {
      id: 'oyun-hesabi', group: 'youth', title: 'Ücretsiz oyun parası ve eşya vaatleri',
      intro: 'Ücretsiz oyun içi para veya nadir eşya vaadi, oyuncuyu sahte bir giriş sayfasına götürmek için kullanılabilir. Çevrimiçi oyunda tanıştığınız kişi şifre istememelidir.',
      example: '“Bedava oyun parası için hesabınla gir: odul.example.com”',
      signals: 'Ödül için hesap bilgisi istenmesi ve oyunun dışındaki adres, doğrulamayı gerekli kılar.',
      actions: ['Oyunun kendi uygulamasındaki duyuruları kontrol edin.', 'Şifrenizi, kurtarma kodunuzu ve giriş kodunuzu başka sayfaya yazmayın.', 'Hesabın ayarlarından ek doğrulamayı açın.'],
      takeaway: 'Hesap erişimini hiçbir ödül vaadi için paylaşmayın.', practice: '#kategoriler', practiceLabel: 'Gençler oyununa geç',
      source: 'CISA — çevrimiçi güvenlik adımları', sourceUrl: 'https://www.cisa.gov/secure-our-world'
    },
    {
      id: 'arkadas-kodu', group: 'youth', title: 'Arkadaş hesabından gelen kod veya para isteği',
      intro: 'Ele geçirilmiş bir hesap gerçek arkadaşınızın adı ve fotoğrafıyla mesaj gönderebilir. “Benim için gelen kodu söyle” veya “hemen borç ver” isteğini ayrı kanaldan doğrulayın.',
      example: '“Telefonum bozuldu. Sana gelen kodu bana at, sonra açıklarım.”',
      signals: 'Beklenmedik kod isteği, açıklamayı erteleme ve acele baskısı var.',
      actions: ['Mesajlaşma uygulamasındaki konuşmayı durdurun.', 'Arkadaşınızı önceden bildiğiniz numarasından arayın veya yüz yüze sorun.', 'Kodu paylaşmayın; para isteğini de doğrulamadan yerine getirmeyin.'],
      takeaway: 'Tanıdık hesap, mesajı yazanın kimliğini garanti etmez.', practice: '#karar-simulatoru', practiceLabel: 'Karar simülatöründe dene',
      source: 'CISA — oltalama işaretleri', sourceUrl: 'https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf'
    },
    {
      id: 'sahte-alisveris', group: 'parents', title: 'Sahte alışveriş sitesini fark etmek',
      intro: 'Çok düşük fiyat, “stok bitiyor” uyarısı ve yalnızca havale seçeneği birlikte görülüyorsa alışverişi durdurup satıcıyı araştırın. Kilit simgesi veya şık tasarım tek başına güven vermez.',
      example: '“Son 10 dakika: tüm ürünlerde %90 indirim. Yalnızca havale.”',
      signals: 'Olağan dışı indirim, acele baskısı ve tek ödeme yolu var.',
      actions: ['Satıcıyı ve mağaza adresini site dışındaki kaynaklardan araştırın.', 'Satın almayı bilinen uygulama veya kendi açtığınız resmî adres üzerinden yapın.', 'Ödeme bilgisini paylaşmadan önce koşulları ve iade bilgisini okuyun.'],
      takeaway: 'İndirimin büyüklüğünden önce satıcıyı doğrulayın.', practice: '#karar-simulatoru', practiceLabel: 'Karar simülatöründe dene',
      source: 'FTC — çevrimiçi alışveriş uyarıları', sourceUrl: 'https://consumer.ftc.gov/articles/online-shopping'
    },
    {
      id: 'okul-kargo', group: 'parents', title: 'Okul veya kargo adına ödeme istendiğinde',
      intro: 'Okul yönetimi ya da kargo şirketi adına gelen mesaj, küçük bir ödeme veya kart bilgisi isteyebilir. Gerçek bir teslimat ya da okul duyurusu bekliyor olmanız mesajı doğrulamaz.',
      example: '“Servis kaydınız askıda. Bugün kişisel IBAN’a ödeme yapın.”',
      signals: 'Kişisel hesaba acil ödeme isteniyor; kurumsal kanal yerine mesaj içindeki yönlendirme kullanılıyor.',
      actions: ['Okulu veya kargo firmasını daha önce kullandığınız resmî numaradan arayın.', 'Mesajdaki bağlantıya kart bilgisi girmeyin.', 'Ödeme bilgisi değiştiyse bunu ayrı bir görüşmede teyit edin.'],
      takeaway: 'Ödeme hesabı değişikliklerini bağımsız kanaldan doğrulayın.', practice: '#mesaj-incele', practiceLabel: 'Kurgusal mesajı incele',
      source: 'CISA — oltalama işaretleri', sourceUrl: 'https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf'
    },
    {
      id: 'cocuk-gizliligi', group: 'parents', title: 'Çocuğun bilgilerini paylaşmadan önce',
      intro: 'Okul adı, konum, kimlik bilgisi ve günlük rutin aynı paylaşımda bir araya geldiğinde çocuğun mahremiyeti azalabilir. Paylaşmadan önce kimin göreceğini ve gerçekten gerekli olup olmadığını düşünün.',
      example: 'Herkese açık gönderide okul giriş kartı ve canlı konum fotoğrafı.',
      signals: 'Karttaki ayrıntılar ve konum, istemeden daha fazla bilgi açığa çıkarabilir.',
      actions: ['Kart numarası ve konum gibi ayrıntıları paylaşmadan önce gizleyin.', 'Hesabın görünürlük ve etiketleme ayarlarını kontrol edin.', 'Çocuğa da hangi bilgileri paylaşmak istemediğini sorun.'],
      takeaway: 'Paylaşımın hedef kitlesini ve içerdiği bilgileri birlikte değerlendirin.', practice: '#dijital-oyun-secimi', practiceLabel: 'Aile rehberini aç',
      source: 'FTC — çocukların çevrimiçi gizliliği', sourceUrl: 'https://consumer.ftc.gov/articles/protecting-your-childs-privacy-online'
    },
    {
      id: 'gorevli-taklidi', group: 'seniors', title: 'Polis veya savcı olduğunu söyleyen arama',
      intro: 'Telefonla kendini görevli olarak tanıtan biri, “soruşturma var” diyerek para veya altın göndermenizi isteyebilir. Söylediği makam ve numara, arayanın kimliğini doğrulamaz.',
      example: '“Hesabınız soruşturmada. Güvende tutmak için parayı şimdi aktarın.”',
      signals: 'Korku, gizlilik ve hemen para aktarma baskısı bir arada.',
      actions: ['Görüşmeyi sonlandırın ve para göndermeyin.', 'Yakınınızla konuşun; ilgili kuruma yalnızca kendi bulduğunuz resmî numaradan ulaşın.', 'Şüpheli aramayı yetkili makamlara bildirmek için resmî başvuru kanallarını kullanın.'],
      takeaway: 'Telefonla gelen “güvenli hesaba aktar” isteğinde işlemi durdurun.', practice: '#kategoriler', practiceLabel: 'İleri yaş oyununa geç',
      source: 'Emniyet Genel Müdürlüğü — sıkça sorulan sorular', sourceUrl: 'https://www.egm.gov.tr/sikca-sorulan-sorular'
    },
    {
      id: 'aile-sesi', group: 'seniors', title: 'Yeni numaradan veya tanıdık sesle gelen acil istek',
      intro: 'Yapay zekâyla üretilmiş ses veya video bir yakınınızı andırabilir. Tanıdık ses duymak tek başına olayın gerçek olduğunu göstermez; aynı durum yeni numaradan yazılan mesaj için de geçerlidir.',
      example: '“Telefonum değişti. Sesimden tanırsın; acilen para göndermen gerekiyor.”',
      signals: 'Yeni iletişim kanalı, zaman baskısı ve para isteği var.',
      actions: ['Önceden kayıtlı numarayı kendiniz arayın.', 'Ulaşamazsanız başka bir aile üyesinden olayı doğrulamasını isteyin.', 'Doğrulamadan para veya kişisel bilgi göndermeyin.'],
      takeaway: 'Ses ve görüntü yerine bağımsız geri aramaya güvenin.', practice: '#medya-laboratuvari', practiceLabel: 'Medya doğrulamayı dene',
      source: 'FTC — aile aciliyeti ve ses taklidi', sourceUrl: 'https://consumer.ftc.gov/articles/scammers-use-fake-emergencies-steal-your-money'
    },
    {
      id: 'banka-promosyon', group: 'seniors', title: 'Banka kodu ve emekli promosyonu bağlantısı',
      intro: 'Banka çalışanı olduğunu söyleyen biri şifrenizi veya tek kullanımlık kodu isteyebilir. Promosyon haberi içeren bir mesaj da sizi sahte başvuru sayfasına götürebilir.',
      example: '“Promosyonunuz hazır. Banka kodunuzu söyleyin ya da basvuru.example.com adresine girin.”',
      signals: 'Kod isteniyor ve başvuru mesajdaki adrese taşınıyor.',
      actions: ['Şifre veya giriş kodunu telefonda ve mesajda paylaşmayın.', 'Bankanın uygulamasını kendiniz açın veya kartınızdaki resmî numarayı arayın.', 'Bilgi paylaştıysanız bankanızla hemen kendi resmî kanalı üzerinden görüşün.'],
      takeaway: 'Promosyonu ve hesap işlemini doğrudan bankadan doğrulayın.', practice: '#zarar-kontrolu', practiceLabel: 'İlk güvenli adımları gör',
      source: 'CISA — oltalama işaretleri', sourceUrl: 'https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf'
    }
  ];
})();
