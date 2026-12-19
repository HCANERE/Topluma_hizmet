// Aynı içerik ağacı ana uygulamada, araçlarda ve bağımsız derslerde kullanılır.
const groups = [
  ['learn', 'Öğren', 'book', [
    ['path', '#ogrenme-yolu', 'Öğrenme yolu', 'Eğitime nereden başlayacağınızı görün.', 'path'],
    ['lessons', '#kisa-dersler', 'Kısa dersler', 'Örnekleri inceleyin, kararınızı deneyin.', 'book'],
    ['videos', '#egitim-videolari', 'Eğitim videoları', 'Kısa videolara ve altyazılı arşive göz atın.', 'video'],
    ['guide', '#taktik-rehberi', 'Dolandırıcılık yöntemleri', 'Mesajlardaki ikna taktiklerini tanıyın.', 'shield'],
    ['gameguide', '#dijital-oyun-secimi', 'Çocuğunuzun oyunları', 'Yaş ve içerik işaretlerini okuyun.', 'game']
  ]],
  ['practice', 'Uygula', 'game', [
    ['games', '#kategoriler', 'Başlangıç turu', 'Bir grup seçin, beş soru çözün.', 'flag'],
    ['training', 'egitim-oyunlari.html', 'Eğitim oyunları', 'Gelen kutusu, bağlantı ve haber oyunları.', 'game'],
    ['decision', '#karar-simulatoru', 'Karar provası', 'Bir olayda adım adım karar verin.', 'fork'],
    ['practice', '#laboratuvar', 'Yanlış kararın sonucu', 'Aynı mesajın farklı sonlarını deneyin.', 'replay'],
    ['recovery', '#zarar-kontrolu', 'Olay sonrası alıştırmaları', 'Bir hata sonrası ilk adımları çalışın.', 'shield']
  ]],
  ['analyze', 'İncele', 'search', [
    ['tools', '#inceleme-araclari', 'Nereden başlamalıyım?', 'Durumunuza uygun aracı bulun.', 'search'],
    ['message', 'mesaj-inceleme.html', 'Mesajı incele', 'SMS, e-posta veya ekran görüntüsü.', 'mail'],
    ['inspector', 'baglanti-inceleme.html', 'Bağlantı veya QR kodu incele', 'Adresi açmadan kontrol edin.', 'link'],
    ['chat', '#rehber-asistani', 'Sorumu sor', 'Dijital güvenlik rehberinden yardım alın.', 'chat'],
    ['photos', '#hangisi-yapay-zeka', 'Fotoğraf atölyesi', 'Hangi fotoğraf değiştirildi?', 'photo'],
    ['listen', '#ses-atolyesi', 'Ses atölyesi', 'Hangi ses yapay zekâ?', 'audio'],
    ['media', '#medya-laboratuvari', 'Video ve ses doğrulama', 'Bir iddianın kaynağını araştırın.', 'video']
  ]],
  ['measure', 'Değerlendir', 'check', [
    ['assessment', '#olcme', 'Ön test ve son test', 'Testleri çözün, geri bildirim verin.', 'check'],
    ['review', '#tekrar-turu', 'Eksiklerimi tekrar et', 'Zorlandığınız konulara geri dönün.', 'replay'],
    ['reports', '#saha-raporu', 'Toplu sonuç raporu', 'Önceki yerel raporları birleştirin.', 'report'],
    ['impact', 'hakkinda.html#saha-etkisi', 'Saha sonuçları', 'Yayımlanan sonuçlara göz atın.', 'chart']
  ]]
];

const paths = {
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-1q0-6 8-6t8 6v1',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  path: 'M7 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0h10a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h10m5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  video: 'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM10 9l5 3-5 3Z',
  shield: 'M12 2 3.5 5v6c0 5 4 9 8.5 11 4.5-2 8.5-6 8.5-11V5ZM8.5 12l2 2 5-5',
  game: 'M8 6h8q4 0 5 5l1 6q0 4-4 1l-3-3H9l-3 3q-4 3-4-1l1-6q1-5 5-5ZM6 11h4m-2-2v4m7-2h.1m2.4-2h.1',
  flag: 'M5 21V4q4-2 8 0t7 0v10q-3 2-7 0t-8 0',
  fork: 'M12 21v-6Q12 7 4 5v0m0 5V5h5m3 11q0-9 8-11m-5 0h5v5',
  replay: 'M3 4v6h6M3 10a9 9 0 1 1 1 7',
  search: 'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  mail: 'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 7l9 6 9-6',
  link: 'M10 13a5 5 0 0 1 1-7l2-2a5 5 0 0 1 7 7l-2 2m-4-2a5 5 0 0 1-1 7l-2 2a5 5 0 0 1-7-7l2-2',
  chat: 'M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2ZM8 9h9m-9 4h5',
  photo: 'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM4 17l5-5 4 4 3-3 5 5M17 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
  audio: 'M2 10v4m4-9v14m4-16v18m4-14v10m4-12v14m4-9v4',
  check: 'M8 5H5v16h14V5h-3m-8-2h8v4H8zM8.5 13l2.5 2.5 5-5',
  report: 'M6 2h8l5 5v15H5V2ZM14 2v6h5M9 12h6m-6 4h5',
  chart: 'M3 3v18h18M8 16v-5m5 5V5m5 11V8',
  close: 'M6 6l12 12M18 6 6 18',
  down: 'M6 9l6 6 6-6'
};

const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;

export function navigation(name = 'index', prefix = '') {
  const app = name === 'index';
  const home = app ? '' : prefix + 'index.html';
  const target = href => (href.startsWith('#') ? home : prefix) + href;
  const items = groups.map(([id,title,symbol,links]) => {
    const rows = links.map(([key,href,label,description,mark]) => {
      const divider = key === 'photos' ? '<span class="tn-divider">Medya atölyeleri</span>\n              ' : '';
      return `${divider}<a href="${target(href)}" data-section-link="${key}">
                ${icon(mark)}<span><strong>${label}</strong><small>${description}</small></span>
              </a>`;
    });
    return `<details class="tn-group" name="site-navigation">
          <summary data-site-nav="${id}" aria-controls="tn-${id}">${icon(symbol)}<span>${title}</span>${icon('down')}</summary>
          <div class="tn-panel" id="tn-${id}">
            <div class="tn-panel-head"><strong>${title}</strong><button type="button" aria-label="${title} menüsünü kapat">${icon('close')}</button></div>
            <div class="tn-links">
              ${rows.join('\n              ')}
            </div>
          </div>
        </details>`;
  });
  return `<header class="tn-header">
    <div class="tn-bar">
      <a class="tn-brand" href="${home}#icerikler" aria-label="Tıklamadan Önce Düşün ana sayfa"><span class="brand-mark brand-shield" aria-hidden="true"></span><span>Tıklamadan <br>Önce Düşün</span></a>
      <nav class="tn-nav" aria-label="Ana gezinme">
        ${items.join('\n        ')}
      </nav>
      <div class="tn-shade" aria-hidden="true"></div>
      <div class="tn-actions">
        <a href="${home}#profilim" class="tn-profile" aria-label="Profilim" title="Profilim">${icon('user')}<span>Profilim</span></a>
        <button class="text-size-button" ${app ? 'id="text-size"' : 'data-public-text-size'} type="button" aria-pressed="false" aria-label="Büyük metni aç"><span class="text-size-icon" aria-hidden="true">Aa</span><span>Büyük metin</span></button>
        <a class="nav-emergency" href="${name === 'acil-yardim' ? '#help-choice-title' : prefix + 'acil-yardim.html'}" aria-label="Acil yardım: Bir şey yaptım, ne olacak?"><span aria-hidden="true">!</span>Acil yardım</a>
      </div>
    </div>
${app ? '    <span class="tn-status" id="offline-status" role="status"></span>' : ''}
  </header>`;
}
