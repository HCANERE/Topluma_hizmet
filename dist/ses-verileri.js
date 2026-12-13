// İnsan kaydı ve sentez aynı cümleyi okur. Senaryo metinlerini konuşmacılar seslendirmedi.
// Dosya anahtarları cevap etiketlerinden bağımsızdır. İlk seçenek güvenli karardır.
window.TOD_LISTENING = [
  {
    human: 'm7', synthetic: 'n2', recording: 1162869, sentence: 4547592, writer: 'maydoo',
    text: 'Size yardım etmek istiyorum.',
    topic: 'Teknik destek',
    situation: 'Bilgisayarınızda bir uyarı çıktı. Hemen ardından birisi arayıp sorunu çözmek için ekranınızı görmek istediğini söylüyor.',
    question: 'Yardım teklifini nasıl kontrol edersiniz?',
    choices: [
      ['Görüşmeyi bitirir, cihazın kendi destek menüsünden yardım isterim.', 'Aramayı siz başlatmadınız. Ekran erişimi vermeden cihazın destek kanalını kendiniz açın ve gerçekten bir sorun olup olmadığını sorun.'],
      ['Önce arayandan uyarıda yazan hata kodunu söylemesini isterim.', 'Uyarıyı hazırlayan kişi hata kodunu da bilebilir. Ekranınızı paylaşmadan cihazın destek kanalını kendiniz açın.'],
      ['Özel dosyalarımı kapatıp sadece uyarı penceresini gösteririm.', 'Ekranınızdaki bilgiler ve sonraki yönlendirmeler de risk taşıyabilir. Bağlantıyı başlatmayın ve kendi seçtiğiniz destek kanalını kullanın.']
    ],
    takeaway: 'Beklenmedik teknik destek aramasında ekran erişimi vermeyin.',
    listen: '“Yardım” ile “etmek” arasındaki geçişi karşılaştırın. Sözcüklerin akıcı bağlanması arayanın teknik destek çalışanı olduğunu göstermez.',
    guide: 'https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams'
  },
  {
    human: 'h4', synthetic: 'c9', recording: 1162920, sentence: 4652979, writer: 'duran',
    text: 'Ben kimle konuşuyorum?',
    topic: 'Banka araması',
    situation: 'Arayan kişi bankadan olduğunu söylüyor. Bir kart işlemini kontrol edebilmek için kimlik bilgilerinizi ve telefonunuza gelen kodu istiyor.',
    question: 'Bankanızın aradığını nasıl kontrol edersiniz?',
    choices: [
      ['Telefonu kapatır, kartın arkasındaki numarayı kendim ararım.', 'Arayanın verdiği numarayı kullanmadan bankanıza ulaşırsınız. Kart işlemini oradan sorun. Tek kullanımlık kodu telefonda kimseyle paylaşmayın.'],
      ['Arama ekranındaki numarayı bankanın sitesindekiyle karşılaştırırım.', 'Ekranda görünen numara taklit edilebilir. Aramayı kapatın ve kartın arkasındaki numarayı kendiniz tuşlayın.'],
      ['Banka çalışanından önce kartımın son dört hanesini söylemesini isterim.', 'Bazı bilgilerinizi bilmesi bankadan aradığını kanıtlamaz. Kodu vermeyin ve karttaki numaradan bankaya ulaşın.']
    ],
    takeaway: 'Banka işlemini kartın arkasındaki numaradan doğrulayın.',
    listen: 'İki kayıtta sorunun son hecesini dinleyin. Sesin yükselmesi ya da alçalması kişiye ve konuşma biçimine göre değişebilir.',
    guide: 'https://consumer.ftc.gov/articles/phone-scams'
  },
  {
    human: 'p3', synthetic: 's8', recording: 1161852, sentence: 12165880, writer: 'languagelerner',
    text: 'Sana göz kulak olacağıma dair babana söz verdim.',
    topic: 'Tanıdık olduğunu söyleyen biri',
    situation: 'Bir öğrenciye yeni bir hesaptan bu sesli mesaj geliyor. Gönderen, okul çıkışında onu alacağını söylüyor ve canlı konum istiyor.',
    question: 'Öğrenciye ne önerirsiniz?',
    choices: [
      ['Konum vermeden ailesini kayıtlı numaradan arasın ve öğretmenine haber versin.', 'Öğrenci güvendiği bir yetişkinin yanında kalsın. Aileyle önceden bilinen bir kanaldan konuşmadan konum paylaşmasın ve buluşmaya gitmesin.'],
      ['Gönderenden babasının tam adını ve iş yerini söylemesini istesin.', 'Bu bilgiler herkese açık profillerde olabilir. Konum vermeden ailesini kendisi arasın ve güvendiği bir yetişkine haber versin.'],
      ['Tam konum yerine okulun yakınındaki bir buluşma noktasını göndersin.', 'Yakındaki bir adres de öğrencinin bulunduğu yeri ele verebilir. Ailesine ve öğretmenine ulaşana kadar konum paylaşmasın.']
    ],
    takeaway: 'Aileden onay almadan konum paylaşmayın veya buluşmaya gitmeyin.',
    listen: 'Uzun cümlede durakların nerede olduğuna dikkat edin. Nefes sesi duymanız ya da duymamanız, konuşanın kimliğini doğrulamaz.',
    guide: 'https://www.unicef.org/turkiye/çevrimiçi-güvenlik', turkish: true
  },
  {
    human: 'f6', synthetic: 'r1', recording: 1162919, sentence: 4637758, writer: 'duran',
    text: 'Onlara yardım etmeliyiz.',
    topic: 'Acil bağış çağrısı',
    situation: 'Arkadaşınızın hesabından bir sesli mesaj geliyor. Bir dernek için akşama kadar bağış toplandığını söylüyor ve bir kişinin hesap numarasını gönderiyor.',
    question: 'Yardımın doğru yere ulaşması için ne yaparsınız?',
    choices: [
      ['Derneğin adresini kendim bulur, yardım çağrısını ve ödeme kanalını oradan kontrol ederim.', 'Kampanyanın varlığını ve paranın nereye gideceğini ayrı ayrı kontrol edin. Arkadaşınız da fark etmeden yanlış bir çağrıyı iletmiş olabilir.'],
      ['Arkadaşımı eski numarasından arar, mesajı o gönderdiyse verilen hesaba yatırırım.', 'Arkadaşınızı geri aramak iyi bir adım. Bu, derneğin hesap numarasını doğrulamaz. Derneğin bağımsız olarak bulduğunuz kanalından ödeme bilgilerini karşılaştırın.'],
      ['Hesap sahibinin adını aratır, önce küçük bir tutar gönderip dekont isterim.', 'Küçük bir ödeme bile paranın yardım için kullanılacağını göstermez. Kampanyayı ve ödeme kanalını doğrudan derneğe sorun.']
    ],
    takeaway: 'Bağışın alıcısını kampanyayı yürüten kuruluştan teyit edin.',
    listen: '“Etmeliyiz” sözcüğünün vurgusunu karşılaştırın. Duygulu bir ton, çağrının gerçek olduğuna dair kanıt sağlamaz.',
    guide: 'https://consumer.ftc.gov/articles/giving-charity'
  }
];
