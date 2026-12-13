// Tek tercih tüm alıştırmalarda geçerli. Başlamış turun koşullarını tur saklar.
(function () {
  'use strict';
  const key = 'tod-difficulty-v1';
  const labels = ['Kolay', 'Orta', 'Zor'];
  const choices = ['Kolaydı', 'Tam kararındaydı', 'Zordu'];
  const valid = n => [1, 2, 3].includes(n);
  const descriptions = {
    general: ['İpuçlarını baştan görün ve adım adım ilerleyin.', 'Karışık örnekleri çözün. Gerektiğinde ipucu alın.', 'Önce kendi kararınızı verin. Açıklamayı ardından okuyun.'],
    round: ['5 temel senaryo. Her soruda bir ipucu var.', '2 temel, 2 orta ve 1 ileri senaryo. İpucunu siz açın.', '5 ileri senaryo. İpuçları cevaptan sonra açılır.'],
    review: ['Aynı konuyu temel örnek ve ipucuyla deneyin.', 'Aynı konuyu farklı örneklerle tekrarlayın.', 'Aynı konuda ileri bir örneği yardımsız çözün.'],
    games: ['Öncelik temel örneklerde. İpuçları açık.', 'Temel ve ileri örnekler bir arada. İpucunu siz açın.', 'İleri örneklere öncelik verilir. Önce kendiniz karar verin.'],
    lesson: ['Önce örneği inceleyin. Karar verirken hatırlatmaları görün.', 'Örneği inceleyin. Gerekirse soruda ipucu açın.', 'Önce karar verin. Sonra örnekteki işaretleri inceleyin.'],
    photo: ['Nereye bakacağınızı gösteren ipucu açık.', 'İsterseniz ipucu alın veya iki kareyi üst üste getirin.', 'İpucu ve kaydırma olmadan karşılaştırın. Büyütme açık.'],
    sound: ['Her kayıtta hangi ayrıntıyı dinleyeceğinizi gösterelim.', 'Dinlerken isterseniz ipucunu açın.', 'Sadece dinleyerek karar verin. Ses dalgalarını sonuçta görün.'],
    decision: ['Her adımda nelere dikkat edeceğinizi görün.', 'İsterseniz her adımda bir ipucu açın.', 'Yardımsız karar verin. Gerekçeler seçiminizden sonra açılır.'],
    lab: ['Doğrulama için hangi kontrolü kullanabileceğinizi görün.', 'Gerekirse doğru kontrol için ipucu alın.', 'Kontrolü kendiniz seçin. Sonucu kararınızdan sonra görün.'],
    recovery: ['Adımların nedenlerini baştan okuyabilirsiniz.', 'Gerekirse sıradaki adım için ipucu alın.', 'Adımlar karışık. Önce kendiniz düşünün, sonra açıklamayı okuyun.'],
    read: ['Bir ayrıntıyı hatırlayın.', 'Bilgiyi bir örneğe uygulayın.', 'Seçiminizi gerekçelendirin.']
  };

  let level = 2;
  const ratings = new Map();
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (valid(data?.level)) level = data.level;
    if (Array.isArray(data?.ratings)) {
      for (const row of data.ratings.slice(-120)) {
        if (Array.isArray(row) && typeof row[0] === 'string' && valid(row[1])) ratings.set(row[0], row[1]);
      }
    }
  } catch (_) {}
  function persist() {
    try {
      localStorage.setItem(key, JSON.stringify({ level, ratings: [...ratings].slice(-120) }));
      return true;
    } catch (_) { return false; }
  }
  function node(tag, css, text) {
    const n = document.createElement(tag);
    n.className = css;
    if (text) n.textContent = text;
    return n;
  }
  function button(text) {
    const b = node('button','lvl-btn',text);
    b.type = 'button';
    return b;
  }
  function group(title) {
    const box = node('div','lvl-group');
    box.setAttribute('role','group');
    box.setAttribute('aria-label', title);
    return box;
  }
  function pressed(box, index) {
    [...box.children].forEach((b,i) => b.setAttribute('aria-pressed', String(i === index)));
  }
  function change(next) {
    if (!valid(next) || next === level) return;
    level = next;
    persist();
    document.querySelectorAll('.lvl-picker').forEach(p => p.refreshLevel());
    document.dispatchEvent(new CustomEvent('tod:level', { detail:level }));
  }
  function picker(type, onChange) {
    const panel = node('div','lvl-picker');
    const bar = group('Zorluk seviyesi');
    const note = node('span','lvl-desc');
    note.setAttribute('aria-live','polite');
    const text = node('div','lvl-text');
    text.append(node('strong','lvl-label','Zorluk seviyesi'),note);
    labels.forEach((label,i) => {
      const b = button(label);
      const meter = node('span','lvl-meter');
      meter.setAttribute('aria-hidden','true');
      for (let j=0; j<=i; j++) meter.append(node('i',''));
      b.prepend(meter);
      b.addEventListener('click',()=>change(i+1));
      bar.append(b);
    });
    panel.append(text,bar);
    panel.refreshLevel = () => {
      pressed(bar,level-1);
      note.textContent = (descriptions[type] || descriptions.general)[level-1];
      if (panel.isConnected) onChange?.(level);
    };
    panel.refreshLevel();
    return panel;
  }
  // Kolayda hazır, ortada açılır, zorda yalnızca sonuç açıklaması kullanılır.
  function hint(host, message, at = level) {
    if (!host || !message || at === 3) return;
    const box = node(at === 1 ? 'div' : 'details','lvl-hint');
    box.append(node(at === 1 ? 'strong' : 'summary','',at === 1 ? 'İpucu' : 'İpucu al'),node('p','',message));
    host.append(box);
    return box;
  }
  function feedback(id, at = level, noun = 'etkinlik') {
    const panel = node('section','lvl-feedback');
    const title = 'Bu ' + noun + ' size nasıl geldi?';
    const bar = group(title);
    const msg = node('div','lvl-msg');
    const status = node('span','');
    status.setAttribute('role','status');
    const apply = button('');
    apply.className = 'lvl-apply';
    msg.append(status,apply);
    const fixed = at === 0;
    const sub = fixed ? 'Standart' : labels[at-1];
    const token = id + ':' + at;
    panel.append(node('span','lvl-tag',sub + ' · İsteğe bağlı'),node('strong','lvl-question',title),bar,msg);
    function update(saved = true) {
      const value = ratings.get(token);
      pressed(bar,value-1);
      const recommended = !value || fixed || value===2 ? null : Math.max(1,Math.min(3,at + (value===1 ? 1 : -1)));
      let message = 'Yanıtınız yalnızca bu tarayıcıda kalır. Puanınız değişmez.';
      if (value) {
        message = saved ? 'Yanıtınız bu tarayıcıya kaydedildi.' : 'Yanıtınız yalnızca bu sayfa açıkken geçerli.';
        if (fixed) message += ' Bu bölümün seviyesi sabittir.';
        else if (recommended === at && recommended === level) message += at === 1
          ? ' En kolay seviyedesiniz. Bir örneği adım adım tekrar edebilirsiniz.'
          : ' En zor seviyedesiniz. Farklı bir konuyu deneyebilirsiniz.';
        else if (recommended === level) message += ' Sonraki çalışma için ' + labels[level-1] + ' seçili.';
        else if (recommended) message += ' Sonraki çalışma için önerimiz ' + labels[recommended-1] + '.';
      }
      status.textContent = message;
      apply.hidden = !recommended || recommended === level;
      if (!apply.hidden) {
        apply.textContent = labels[recommended-1] + ' seviyesini seç';
        apply.onclick = () => { change(recommended); bar.children[value-1].focus(); };
      }
    }
    let savedHere = true;
    choices.forEach((label,i) => {
      const b = button(label);
      b.addEventListener('click',()=>{
        ratings.delete(token);
        ratings.set(token, i+1);
        savedHere = persist();
        update(savedHere);
      });
      bar.append(b);
    });
    panel.refreshRating = () => update(savedHere);
    update();
    return panel;
  }
  function rate(host, ...args) {
    host.replaceChildren(feedback(...args));
  }
  // Okuma ve video değişmez. Sondaki uygulama, işaret bulmadan gerekçelendirmeye ilerler.
  const reviewSets = {
    'oltalama': [
      '“Bugün işlem yapmazsanız hesabınız kapanacak.” Hangi ifade baskı kuruyor?',
      'Kapanma uyarısını mesajdaki bağlantıyı kullanmadan nereden kontrol edersiniz?',
      'Adınız ve son siparişiniz doğruysa bu uyarının göndericisini kanıtlar mı? İkinci bir kontrol yolu söyleyin.',
      '“Bugün” ifadesi acele ettiriyor. Kişisel ayrıntıları başkaları da bilebilir. Bildiğiniz uygulamayı kendiniz açıp bildirimleri kontrol edin.'
    ],
    'baglanti-qr': [
      'Bir QR kodun üzerinde yeni bir etiket var. İlk olarak neye bakarsınız?',
      'Adresi açmadan önce QR önizlemesini hangi adresle karşılaştırırsınız?',
      'Hem QR etiketi hem yanına yazılmış adres değiştirilmiş olabilir. İkisinden bağımsız bir kontrol nasıl yapılır?',
      'Etiketi ve önizlemedeki adresi inceleyin. İki adresin aynı olması yeterli değildir. Kurumun bildiğiniz uygulamasından işlemi bulun.'
    ],
    'gorevli-taklidi': [
      'Arayan kişi ünvanını söyledikten sonra kod istiyor. Hangi bilgiyi saklı tutarsınız?',
      'Aramayı kapattınız. Kuruma tekrar ulaşmak için numarayı nereden bulursunuz?',
      'Arayan kişi başka bir görevliye aktarmayı öneriyor. Bu aktarım ile sizin kurumu aramanız arasındaki fark nedir?',
      'Tek kullanımlık kodu paylaşmayın. Aktarmayı ilk arayan kontrol eder. Görüşmeyi kapatıp kuruma kendi bulduğunuz resmî numaradan ulaşın.'
    ],
    'yapay-ses': [
      'Ses tanıdık gelince isteği hemen yerine getirir misiniz?',
      'Yeni numaradan gelen sesli mesajı nasıl doğrularsınız?',
      'İkinci bir sesli mesaj istemekle kayıtlı numarayı kendiniz aramak arasında nasıl bir fark var?',
      'Ses tek başına kimliği kanıtlamaz. Yeni numarayı yöneten kişi bir kayıt daha gönderebilir. Kişiye önceden bildiğiniz kanaldan ulaşın.'
    ],
    'kanit-saklama': [
      'Şüpheli para transferinde ilk hangi kuruma ulaşırsınız?',
      'Bankaya ulaşırken hangi işlem bilgilerini hazır tutarsınız?',
      'Bir yandan işlemi durdurmak, diğer yandan kanıtı korumak için hangi iki adımı hangi sırayla atarsınız?',
      'Bankanızın resmî kanalına gecikmeden ulaşın. Mesajı, işlem saatini ve dekontu koruyun. Bu kayıtları herkese açık paylaşmayın.'
    ],
    pegi: [
      'Kutudaki yaş işareti ile içerik simgesi aynı şeyi mi anlatıyor?',
      'Yaş etiketi uygun bir oyunda başka hangi iki özelliğe bakarsınız?',
      'Aynı yaş işaretli iki oyundan birinde sohbet ve satın alma var. Çocuğunuz için hangi ayarları karşılaştırırsınız?',
      'Yaş etiketi tek ölçüt değildir. İçerik açıklamalarını okuyun, kimlerle konuşulabildiğini ve harcama izinlerini birlikte kontrol edin.'
    ],
    taktikler: [
      '“Son beş dakika” sözü sizde nasıl bir tepki oluşturmaya çalışır?',
      'Tanıdığınız birinden gelen acil para talebini nereden kontrol edersiniz?',
      'Hem tanıdık bir isim hem kısa bir süre kullanıldığında hangi iki etki kararınızı zorlaştırır? Nasıl durursunuz?',
      'Tanıdıklık güven verir, süre baskısı kontrolü atlatabilir. İşlemi bekletip kişiyi bildiğiniz başka bir kanaldan arayın.'
    ],
    video: [
      'Videoda aklınızda kalan tek güvenlik adımı nedir?',
      'Videodaki örnek bugün başınıza gelse ilk ne yapar, hangi kaynaktan kontrol edersiniz?',
      'Aynı isteğin olağan olabileceği ve risk taşıyabileceği iki durum düşünün. Aradaki farkı hangi bağımsız bilgi gösterir?',
      'Kendi örneğinizde istenen işlemi, emin olmadığınız bilgiyi ve kontrol edeceğiniz kaynağı ayrı ayrı söyleyin. Örneğin bir hesap uyarısını, mesajdan bağımsız açtığınız uygulamada arayabilirsiniz.'
    ]
  };
  function reflect(host, topic, id = topic, videoTitle = '') {
    const copy = reviewSets[topic] || reviewSets.video;
    const wrap = node('div','lvl-reflect');
    const question = node('strong','lvl-question');
    const detail = node('details','');
    detail.append(node('summary','','Örnek yanıtı gör'),node('p','',copy[3]));
    const result = node('div','');
    function draw() {
      question.textContent = copy[level-1];
      detail.open = false;
      rate(result,'read-'+id,level,videoTitle ? 'video' : 'çalışma');
    }
    wrap.append(node('span','lvl-tag',videoTitle ? 'İzledikten sonra · '+videoTitle : 'Okuduktan sonra kendinizi deneyin'),picker('read',draw),question,detail,result);
    host.replaceChildren(wrap);
    draw();
  }
  function resetFieldwork() {
    for (const token of ratings.keys()) {
      if (token.endsWith(':0')) ratings.delete(token);
    }
    persist();
    for (const host of document.querySelectorAll('[data-rate-test]')) rate(host,host.dataset.rateTest,0,'test');
  }
  window.TOD_LEVEL = { resetFieldwork, get:()=>level, label:n=>labels[n-1], picker, hint, feedback, rate, reflect };
  for (const host of document.querySelectorAll('[data-reflect]')) reflect(host,host.dataset.reflect);
  for (const host of document.querySelectorAll('[data-difficulty]')) host.append(picker(host.dataset.difficulty));
  for (const host of document.querySelectorAll('[data-rate-test]')) rate(host,host.dataset.rateTest,0,'test');
  document.addEventListener('tod:level',()=>{
    document.querySelectorAll('.lvl-feedback').forEach(panel=>panel.refreshRating());
  });
})();
