(function () {
  'use strict';
  const questions = [
    { key: 'topic', label: 'Önce hangi konuyu öğrenmek istersiniz?', options: {
      suspicious: 'Şüpheli mesajlar', account: 'Hesabımı koruma', payment: 'Güvenli ödeme',
      family: 'Çocuğumun dijital güvenliği', synthetic: 'Sahte ses ve videolar', general: 'Henüz karar vermedim'
    } },
    { key: 'uses', label: 'İnterneti en çok ne için kullanıyorsunuz?', multi: true, options: {
      messages: 'Mesajlaşma', social: 'Sosyal medya', games: 'Oyun', shopping: 'Alışveriş',
      banking: 'Bankacılık', work: 'Okul veya iş'
    } },
    { key: 'age', label: 'Hangi yaş aralığındasınız?', options: {
      teen: '17 ve altı', young: '18–29', adult: '30–59', senior: '60 ve üzeri', none: 'Belirtmek istemiyorum'
    } },
    { key: 'format', label: 'Nasıl başlamak istersiniz?', options: {
      lesson: 'Kısa bir anlatımla', video: 'Videoyla', practice: 'Bir örnek çözerek'
    } }
  ];

  // Each row pairs a lesson, a video and an existing practice activity.
  const paths = [
    { id: 'basics', topic: 'suspicious', uses: ['messages', 'work'], lesson: 'oltalama', video: 'oltalama', practice: 'Bir mesajı incele', route: 'mesaj-inceleme.html' },
    { id: 'links', topic: 'suspicious', uses: ['shopping'], lesson: 'baglanti-qr', video: 'park-qr', practice: 'Bağlantı ve QR aracını dene', route: 'baglanti-inceleme.html' },
    { id: 'password', topic: 'account', uses: ['banking', 'work'], ages: ['senior', 'adult'], lesson: 'hesap-koruma', video: 'dogrulama-kodu', practice: 'Güvenli bir karar ver', route: '#karar-simulatoru' },
    { id: 'games', topic: 'account', uses: ['games'], ages: ['teen', 'young'], lesson: 'oyun-hesabi', video: 'oyun-parasi', practice: 'Hesap güvenliği senaryolarını dene', route: '#kategoriler' },
    { id: 'friend', topic: 'account', uses: ['messages', 'social'], lesson: 'arkadas-kodu', video: 'gencler-ludo', practice: 'Güvenli bir karar ver', route: '#karar-simulatoru' },
    { id: 'store', topic: 'payment', uses: ['shopping'], lesson: 'sahte-alisveris', video: 'sahte-magaza', practice: 'Sahte ödeme örneğini incele', route: 'mesaj-inceleme.html' },
    { id: 'school', topic: 'payment', uses: ['work', 'messages'], lesson: 'okul-kargo', video: 'ebeveynler-ludo', practice: 'Ödeme isteğini incele', route: 'mesaj-inceleme.html' },
    { id: 'bank', topic: 'payment', uses: ['banking'], ages: ['senior'], lesson: 'banka-promosyon', video: 'banka-arama', practice: 'Güvenli bir karar ver', route: '#karar-simulatoru' },
    { id: 'family', topic: 'family', uses: ['social', 'games', 'work'], lesson: 'cocuk-gizliligi', video: 'cocuk-bilgisi', practice: 'Aile için oyun rehberini aç', route: '#dijital-oyun-secimi' },
    { id: 'voice', topic: 'synthetic', uses: ['messages', 'banking'], lesson: 'aile-sesi', video: 'ileri-yas-ludo', practice: 'İki ses kaydını karşılaştır', route: '#ses-atolyesi' },
    { id: 'synthetic-video', topic: 'synthetic', uses: ['social', 'work'], lesson: 'aile-sesi', video: 'sahte-video', practice: 'Ses ve video iddialarını incele', route: '#medya-laboratuvari' }
  ];

  function option(key, value) {
    return Object.hasOwn(questions.find((item) => item.key === key).options, value);
  }

  function normalize(input = {}) {
    const choice = (key) => typeof input?.[key] === 'string' && option(key, input[key]) ? input[key] : '';
    const uses = Array.isArray(input?.uses) ? input.uses.filter((value) => typeof value === 'string' && option('uses', value)) : [];
    return { age: choice('age'), uses: [...new Set(uses)], topic: choice('topic'), format: choice('format') };
  }

  function recommend(input) {
    const prefs = normalize(input);
    const selectedTopic = prefs.topic && prefs.topic !== 'general' ? prefs.topic : '';
    const matches = (path) => path.uses.filter((use) => prefs.uses.includes(use));
    const score = (path) => 2 * matches(path).length + Number(path.ages?.includes(prefs.age) ?? false);
    const candidates = selectedTopic ? paths.filter((path) => path.topic === selectedTopic) : paths.filter((path) => path.topic !== 'family');
    const path = selectedTopic || prefs.uses.length
      ? [...candidates].sort((first, second) => score(second) - score(first))[0]
      : paths[0];
    const topicLabels = questions.find(q => q.key === 'topic').options;
    const useLabels = questions.find(q => q.key === 'uses').options;
    const selected = [selectedTopic && '“' + topicLabels[selectedTopic] + '”', ...matches(path).map((use) => useLabels[use])].filter(Boolean);
    return { path, selected, format: prefs.format || 'lesson' };
  }

  window.TOD_ONBOARDING_DATA = { questions, normalize, recommend };
})();
