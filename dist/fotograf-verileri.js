// Görsellerin yerleri ve seçenekler her denemede yeniden karıştırılır. Kaynaklar ve üretim notları docs/fotograf-atolyesi.md içinde.
// options dizisinin ilk öğesi güvenli davranış ve açıklamasıdır.
window.TOD_PHOTO_PAIRS = [
  {
    name: 'Yardım çağrısı', original: '03d', edited: '03b', point: [58, 82],
    description: {
      original: 'Yeşil gözlü tekir kedinin burnu kiremit kırmızısı ve kenarları koyu.',
      edited: 'Yeşil gözlü tekir kedinin burnu koyu kahverengi ve gölgeli.'
    },
    hint: 'Gözlerden başlayıp bıyıkların birleştiği yere kadar inin. İki karede renkler aynı mı?',
    change: 'Kedinin burnunu karşılaştırın. Kaynak fotoğrafta kiremit kırmızısı olan burnu yapay zekâyla koyu kahverengiye çevirdik.',
    context: 'Bu kediye Chelsea adı verilmiş. Fotoğrafı bir görüntü işleme arşivinde bulabilirsiniz. Bu bilgi, kedinin bugün nerede olduğunu göstermez.',
    check: 'Kaynak fotoğrafı açın. Görselle arama özelliğini kullanarak daha önce nerede yayımlandığını araştırın. Gördüğünüz en eski tarih, fotoğrafın o tarihte zaten var olduğunu gösterir. Çekim tarihi daha eski olabilir.',
    credit: 'Stefan van der Walt · CC0',
    source: 'https://scikit-image.org/docs/stable/api/skimage.data.html#skimage.data.chelsea',
    photo: 'https://raw.githubusercontent.com/scikit-image/scikit-image/v0.18.3/skimage/data/chelsea.png',
    claim: '“Bugün sokağımızda bulduk. Tedavi için hemen para gönderebilir misiniz?”',
    question: 'Bir hesap, dernek adına bu fotoğrafla para istiyor. İlk adımınız ne olur?',
    options: [
      ['Yardımı topladığını söyleyen derneği kendi sitesindeki numaradan ararım.', 'Derneğe kampanyanın adını ve bağış kanalını sorun. Paylaşımı yapan kişinin verdiği numara sizi yine aynı kişiye bağlayabilir.'],
      ['Aynı hesaptan kedinin başka bir fotoğrafını göndermesini isterim.', 'Başka bir kare de arşivden alınabilir. Derneğin kendi iletişim bilgilerini bulun ve kampanyayı oradan sorun.'],
      ['Gönderideki ilk bağışçıların yorumlarına bakıp karar veririm.', 'Yorumlar da aynı kişiler tarafından yazılabilir. Kampanyayı paylaşımın dışındaki bir kanaldan derneğe sorun.']
    ],
    takeaway: 'Bağış çağrısını doğrudan derneğe sorun.',
    guide: 'https://consumer.ftc.gov/articles/giving-charity'
  },
  {
    name: 'Hediye kuponu', original: '01c', edited: '01a', point: [22, 52],
    description: {
      original: 'Ahşap masada kırmızı fincan. Tabakta sağda bir çay kaşığı var, sol taraf boş.',
      edited: 'Ahşap masada kırmızı fincan. Tabakta sağda bir çay kaşığı, solda iki kahve çekirdeği var.'
    },
    hint: 'Kaşığın karşı tarafına bakın. Tabakta neler görüyorsunuz?',
    change: 'Tabağın soluna iki kahve çekirdeği ekledik. Gölgeleri masadaki ışıkla uyumlu görünebilir. Bu yüzden yalnızca gölgeye bakarak karar vermek zor.',
    context: 'Arşivde bu kareyle birlikte Pikolo Espresso Bar’ın adı geçiyor. Aynı fotoğrafı bir kupon mesajında görmek, kafenin o kampanyayı düzenlediğini göstermez.',
    check: 'Fotoğrafçının adını seçerek arşivi açın. “Coffee cup” kaydında kafenin adı yer alıyor. Hediye koşullarını da bulabiliyor musunuz? Görselin kaynağı ile kampanya duyurusu iki ayrı bilgidir.',
    credit: 'Rachel Michetti · CC0',
    source: 'https://scikit-image.org/docs/stable/api/skimage.data.html#skimage.data.coffee',
    photo: 'https://raw.githubusercontent.com/scikit-image/scikit-image/v0.18.3/skimage/data/coffee.png',
    claim: '“İki kahve hediye! Kuponunuz için bağlantıyı açıp telefonunuza gelen kodu yazın.”',
    question: 'Fotoğrafı bir kafenin sayfasında da gördünüz. Kuponu nasıl kontrol edersiniz?',
    options: [
      ['Mesajı kapatır, kafenin kendi uygulamasındaki kampanyalara bakarım.', 'Kampanyayı doğrudan işletmenin kanalından arayın. Beklenmedik bir doğrulama kodunu kupon almak için paylaşmayın.'],
      ['Kampanyadaki fotoğrafı kafenin paylaştığı kareyle eşleştiririm.', 'Fotoğraf kopyalanmış olabilir. Kampanyanın kendisini kafenin uygulamasından veya bilinen numarasından doğrulayın.'],
      ['Mesajdaki sayfanın kilit simgesini ve logosunu kontrol ederim.', 'Bir logo kopyalanabilir. Kilit simgesi de sayfanın kime ait olduğunu kanıtlamaz. Kafenin uygulamasını kendiniz açın.']
    ],
    takeaway: 'Kampanyayı işletmenin kendi kanalında arayın.',
    guide: 'https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams'
  },
  {
    name: 'Tatil ilanı', original: '02a', edited: '02f', point: [64.8, 70],
    description: {
      original: 'Dağ gölündeki ahşap evin çatısının solunda ince kahverengi bir baca yükseliyor.',
      edited: 'Dağ gölündeki ahşap evin çatısı soldan sağa kesintisiz uzanıyor.'
    },
    hint: 'Gölün sağındaki ahşap yapıyı bulun. Çatının ormanla birleştiği çizgiyi takip edin.',
    change: 'Çatıdaki ince bacayı yapay zekâyla kaldırdık. Arka plandaki orman ve çatı çizgisi boşluğu dolduruyor. Burada bir ayrıntı eklenmedi, silindi.',
    context: 'Luca Bravo’nun 9 Ağustos 2016’da yayımladığı bu karede İtalya’daki Braies Gölü kıyısında bir kayıkhane görünüyor. Kaynağın yeri ve tarihi, aşağıdaki ilanı sorgulamak için güçlü bir ipucu.',
    check: 'Fotoğrafçının bağlantısında konum ve yayın tarihini bulun. İlandaki şehir ve tarihle yan yana yazın. Aynı binayı gösterseler bile yer ve zaman anlatıları uyuşuyor mu?',
    credit: 'Luca Bravo · Unsplash',
    source: 'https://unsplash.com/photos/brown-house-near-body-of-water-zAjdgNXsMeg',
    photo: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=88',
    claim: '“Sapanca’daki evimizin bu sabah çekilmiş fotoğrafı. Son boş hafta için bugün kapora gönderin.”',
    question: 'İlanın adresini nasıl kontrol edersiniz?',
    options: [
      ['Ödemeyi durdurur, ilandaki adresi ve işletmeyi bağımsız kaynaklardan araştırırım.', 'Önce fotoğrafın daha eski kullanımlarına bakın. Sonra haritadaki adresi ve işletmenin kendi iletişim bilgilerini karşılaştırın. Çelişki çözülmeden ödeme yapmayın.'],
      ['İlan sahibinden aynı evin bugünün tarihi eklenmiş fotoğrafını isterim.', 'Bir görsele sonradan tarih eklenebilir. Kaynaktaki ülke bilgisiyle ilan uyuşmuyor. Ödeme yapmadan adresi bağımsız olarak kontrol edin.'],
      ['Hesabın eski ilanlarını ve takipçi sayısını inceleyip kapora yollarım.', 'Eski bir hesap da el değiştirebilir. Fotoğrafın ilk yayımlandığı yeri bulup ilandaki adresle karşılaştırın.']
    ],
    takeaway: 'İlandaki konumu ve fotoğrafın geçmişini karşılaştırın.',
    guide: 'https://consumer.ftc.gov/articles/rental-listing-scams'
  }
];
