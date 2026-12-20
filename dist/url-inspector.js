(function () {
  'use strict';

  // This local list is the Mozilla Public Suffix List, stored with its MPL 2.0 notice.
  let suffixRules = null;
  let suffixLoading = null;
  const officialDomains = new Map([
    ['turkiye.gov.tr', 'e-Devlet Kapısı'],
    ['ptt.gov.tr', 'PTT'],
    ['mhrs.gov.tr', 'Merkezi Hekim Randevu Sistemi'],
    ['egm.gov.tr', 'Emniyet Genel Müdürlüğü'],
    ['btk.gov.tr', 'Bilgi Teknolojileri ve İletişim Kurumu']
  ]);
  const shorteners = new Set(['bit.ly', 't.co', 'tinyurl.com', 'cutt.ly', 'rebrand.ly']);
  const contextualSuffixes = new Set(['xyz', 'top', 'click', 'tk']);
  function parseSuffixRules(source) {
    const rules = { exact: new Set(), wildcard: new Set(), exception: new Set() };
    for (const line of source.split(/\r?\n/)) {
      const rule = line.trim();
      if (!rule || rule.startsWith('//')) continue;
      const exception = rule.startsWith('!');
      const wildcard = rule.startsWith('*.');
      const name = rule.slice(exception ? 1 : wildcard ? 2 : 0);
      try {
        const ascii = new URL(`https://${name}`).hostname.replace(/\.$/, '').toLowerCase();
        rules[exception ? 'exception' : wildcard ? 'wildcard' : 'exact'].add(ascii);
      } catch (_) { /* Ignore malformed data rather than guessing a domain. */ }
    }
    return rules;
  }
  function registeredDomain(hostname, rules = suffixRules) {
    if (!rules || !hostname || hostname.startsWith('[') || /^\d+(?:\.\d+){3}$/.test(hostname)) return null;
    const labels = hostname.replace(/\.$/, '').toLowerCase().split('.');
    if (labels.length < 2) return null;
    let longest = 1;
    let exception = 0;
    for (let index = 0; index < labels.length; index += 1) {
      const suffix = labels.slice(index).join('.');
      const length = labels.length - index;
      if (rules.exact.has(suffix)) longest = Math.max(longest, length);
      if (index > 0 && rules.wildcard.has(suffix)) longest = Math.max(longest, length + 1);
      if (rules.exception.has(suffix)) exception = Math.max(exception, length);
    }
    const suffixLength = exception ? exception - 1 : longest;
    return labels.length > suffixLength ? labels.slice(-(suffixLength + 1)).join('.') : null;
  }
  function loadSuffixRules() {
    if (suffixRules) return Promise.resolve(suffixRules);
    if (!suffixLoading) suffixLoading = typeof fetch === 'function'
      ? fetch('vendor/public_suffix_list.dat').then((response) => {
        if (!response.ok) throw new Error('Domain list unavailable');
        return response.text();
      }).then((source) => { suffixRules = parseSuffixRules(source); return suffixRules; }).catch(() => null)
      : Promise.resolve(null);
    return suffixLoading;
  }

  function parseAddress(value) {
    const input = String(value || '').trim();
    if (!input) return { error: 'Önce bir web adresi girin.' };
    if (input.length > 2048 || /\s/.test(input)) return { error: 'Tek bir web adresi girin; boşluk veya satır sonu kullanmayın.' };

    const hasScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(input);
    const bareHostWithPort = /^[^/:]+\.[^/:]+:\d{1,5}(?:\/|$)/.test(input);
    if ((!hasScheme && /^[a-z][a-z\d+.-]*:/i.test(input) && !bareHostWithPort) || (hasScheme && !/^https?:\/\//i.test(input))) {
      return { error: 'Bu içerik bir HTTP veya HTTPS web adresi değil. QR kodlar başka işlemler de başlatabilir; açmadan önce ne istediğini kontrol edin.' };
    }

    let url;
    try { url = new URL(hasScheme ? input : `https://${input}`); }
    catch (_) { return { error: 'Bu adres çözümlenemedi. Alan adını kontrol edip yeniden deneyin.' }; }
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname || (!url.hostname.includes('.') && !url.hostname.startsWith('['))) {
      return { error: 'Geçerli bir web alan adı girin. Örnek: https://ornek.example.com' };
    }
    return { url };
  }

  function prepareReputationAddress(value) {
    const { url } = parseAddress(value);
    if (!url || url.username || url.password) return null;
    const hostname = url.hostname.replace(/\.$/, '');
    if (!hostname.includes('.') || hostname.startsWith('[') || /^\d+(?:\.\d+){3}$/.test(hostname) ||
        /\.(localhost|local|internal)$/.test(hostname)) return null;
    url.hostname = hostname;
    url.search = '';
    url.hash = '';
    return url.href.length <= 2048 ? url.href : null;
  }

  // Bu araç yalnızca adresin yapısını açıklar; girilen adrese istek göndermez.
  function analyzeAddress(value) {
    const { url, error } = parseAddress(value);
    if (error) return { error };
    const findings = [];
    if (url.username || url.password) {
      findings.push('Adreste @ işaretiyle ayrılan bir bölüm var. @ işaretinden önceki ad, gerçek alan adı değildir; bağlantı sağda gösterilen alan adına gider.');
    }
    if (url.hostname.includes('xn--')) {
      findings.push('Alan adında uluslararası karakter kodlaması (xn--) var. Bazı harfler tanıdık bir adı taklit edebilir; kurumu bağımsız doğrulayın.');
    }
    if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(url.hostname) || url.hostname.startsWith('[')) {
      findings.push('Adres bir alan adı yerine sayısal IP adresi kullanıyor. Hangi kuruma ait olduğu bu adresten anlaşılamaz.');
    }
    if (url.protocol === 'http:') {
      findings.push('Adres HTTP kullanıyor; bağlantı şifreli değil. Şifre, giriş kodu veya kart bilgisi girmeyin.');
    } else {
      findings.push('Adres HTTPS kullanıyor. Bu, bağlantının şifrelendiğini gösterir; sitenin gerçek veya güvenilir olduğunu kanıtlamaz.');
    }
    if (url.hostname.split('.').length >= 4) {
      findings.push('Alan adında birden fazla alt bölüm var. Tanıdık kurum adı yalnızca alt bölümde geçebilir; gerçek alan adının tamamını kontrol edin.');
    }
    if (url.search || url.hash) {
      findings.push('Adreste ek parametreler veya sayfa içi bölüm var. Bunlar burada gösterilmez; adresi başkalarıyla paylaşmadan önce kişisel bilgi içerip içermediğine bakın.');
    }
    if (url.port) {
      findings.push('Adreste özel bir bağlantı noktası (port) kullanılıyor. Bu tek başına tehlike anlamına gelmez; adresi bağımsız doğrulayın.');
    }

    const registered = registeredDomain(url.hostname);
    if (registered && officialDomains.has(registered)) {
      findings.push(`Ana alan adı, rehberdeki resmî ${officialDomains.get(registered)} alanıyla eşleşiyor. Bu eşleşme sayfadaki içeriği veya mesajın gönderenini doğrulamaz.`);
    }
    const hostname = url.hostname.replace(/\.$/, '');
    const mainHost = registered || hostname;
    const brand = [...officialDomains.keys()].find((domain) => hostname.includes(domain.split('.')[0]) && domain !== registered);
    if (brand && registered) {
      const label = brand.split('.')[0];
      if (hostname.split(/[.-]/).includes(label)) findings.push('Adreste tanınan bir kurum adı geçiyor, ancak ana alanı o kurumun rehberdeki resmî alanıyla eşleşmiyor.');
    }
    if (shorteners.has(mainHost)) findings.push('Adres bilinen bir bağlantı kısaltıcı kullanıyor. Görünen metin son hedefi göstermez.');
    if (contextualSuffixes.has(hostname.split('.').at(-1))) {
      findings.push('Alan adı uzantısı bu isteği gönderen kurumu doğrulamaz. Uzantıya bakarak tek başına karar vermeyin.');
    }
    let path = url.pathname;
    try { path = decodeURIComponent(path); } catch (_) { /* Use the encoded path when it cannot be decoded. */ }
    if (/(?:^|[\/._-])(?:login|verify|giris|odeme|ödeme|hesap-dogrula|hesap-doğrula)(?:[\/._-]|$)/i.test(path)) {
      findings.push('Yolda giriş, ödeme veya doğrulama ile ilgili ifade var. Böyle bir işlem isteniyorsa sayfayı mesajdan bağımsız olarak açın.');
    }
    if (registered && registered !== url.hostname) {
      findings.push(`Bağlantı, ${registered} alan adının altındaki bir adrese gidiyor. Soldaki tanıdık kelimeler ayrı bir kurumun sitesi olduğunu kanıtlamaz.`);
    }
    const mainLabel = registered?.split('.')[0] || '';
    if (mainLabel.includes('-') || /[a-z]\d|\d[a-z]/i.test(mainLabel)) {
      findings.push('Ana alan adında tire veya harfle karışık rakam var. Bu tek başına zararlı olduğu anlamına gelmez; tanıdık bir adı taklit edip etmediğini bağımsız doğrula.');
    }
    if (mainLabel.length > 28) {
      findings.push('Ana alan adı uzun ve okunması güç. Adı dikkatle karşılaştır ve kuruma kendi bulduğun kanaldan ulaş.');
    }

    return {
      host: url.host,
      hostname: url.hostname,
      registered,
      subdomain: registered && url.hostname.endsWith(`.${registered}`) ? url.hostname.slice(0, -registered.length - 1) : '',
      summary: 'Bu işaretler tek başına bir bağlantının zararlı veya güvenli olduğunu belirlemez. Adresin kime ait olduğunu bağımsız kaynaktan doğrulayın.',
      findings
    };
  }

  function exampleParts(value) {
    const url = new URL(value);
    const info = analyzeAddress(value);
    return [
      ['Ana alan adı', info.registered || 'Belirlenemedi'],
      ['Alt alan adı', info.subdomain],
      ['Yol', url.pathname],
      ['Parametre', url.search.slice(1)],
      ['Protokol', url.protocol.slice(0, -1).toUpperCase()]
    ];
  }
  window.TOD_URL_INSPECTOR = { analyzeAddress, parseSuffixRules, registeredDomain, loadSuffixRules, exampleParts, prepareReputationAddress };
  const form = document.getElementById('inspector-form');
  if (!form) return;
  const input = document.getElementById('inspector-input');
  const result = document.getElementById('inspector-result');
  const summary = document.getElementById('inspector-summary');
  const host = document.getElementById('inspector-host');
  const findings = document.getElementById('inspector-findings');
  const qrInput = document.getElementById('inspector-qr');
  const qrStatus = document.getElementById('inspector-qr-status');
  const domainParts = document.getElementById('inspector-domain-parts');
  const liveButton = document.getElementById('live-check');
  const liveConsent = document.getElementById('live-consent');
  const liveStatus = document.getElementById('live-status');
  const liveAttribution = document.getElementById('live-google-attribution');
  const livePreview = document.getElementById('live-address-preview');
  const liveAddress = document.getElementById('live-address');
  let liveAvailable = false;
  let liveRequest = null;
  let lastAnalyzed = null;
  let syncVirusTotal = () => {};

  function updateLiveControls() {
    if (!liveButton) return;
    const address = lastAnalyzed === input.value.trim() ? prepareReputationAddress(lastAnalyzed) : null;
    liveAddress.textContent = address || '';
    livePreview.hidden = !address;
    liveConsent.disabled = !liveAvailable || !address || Boolean(liveRequest);
    liveButton.disabled = liveConsent.disabled || !liveConsent.checked;
  }

  function resetLive() {
    if (!liveButton) return;
    liveRequest = null;
    liveConsent.checked = false;
    liveAttribution.hidden = true;
    liveStatus.textContent = !liveAvailable
      ? 'Canlı sorgu şu anda kullanılamıyor. Yerel incelemeyi kullanabilirsiniz.'
      : !lastAnalyzed ? 'Önce adresi cihazınızda inceleyin.'
        : prepareReputationAddress(lastAnalyzed) ? 'Gösterilen adresi kontrol edin ve göndermek istiyorsanız onay verin.'
          : 'Bu adres yalnızca cihazınızda incelenebilir.';
    updateLiveControls();
  }

  input.addEventListener('input', () => {
    lastAnalyzed = null;
    resetLive();
  });

  if (liveButton && typeof fetch === 'function') {
    fetch('api/reputation.php?action=status', { cache: 'no-store' })
      .then((response) => response.ok ? response.json() : null)
      .catch(() => null)
      .then((data) => { liveAvailable = data?.available === true; resetLive(); });
    liveConsent.addEventListener('change', updateLiveControls);
    liveButton.addEventListener('click', async () => {
      if (!liveAvailable || liveRequest || !liveConsent.checked || lastAnalyzed !== input.value.trim()) return;
      const address = prepareReputationAddress(lastAnalyzed);
      if (!address || liveAddress.textContent !== address) return;
      const request = { address, input: lastAnalyzed };
      const isCurrent = () => liveRequest === request && input.value.trim() === request.input;
      liveRequest = request;
      liveConsent.checked = false;
      updateLiveControls();
      liveAttribution.hidden = true;
      liveStatus.textContent = 'Google Safe Browsing listesi sorgulanıyor…';
      try {
        const response = await fetch('api/reputation.php?action=check', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          referrerPolicy: 'no-referrer', body: JSON.stringify({ address: request.address })
        });
        if (!isCurrent()) return;
        if (response.status === 429) {
          liveStatus.textContent = 'Sorgu sınırına ulaşıldı. Bir süre sonra tekrar deneyebilir veya yerel bulguları kullanabilirsiniz.';
          return;
        }
        if (!response.ok) throw new Error('Safe Browsing sorgusu tamamlanamadı');
        const data = await response.json();
        if (!isCurrent()) return;
        if (data.status === 'flagged') {
          liveStatus.textContent = 'Google Safe Browsing listelerinde olası bir tehdit eşleşmesi bulundu. Bağlantıyı açmadan kurumu bağımsız kanaldan doğrulayın.';
          liveAttribution.hidden = false;
        } else if (data.status === 'no-match') {
          liveStatus.textContent = 'Gösterilen adres için Google Safe Browsing listelerinde eşleşme bulunmadı. İsteği bağımsız kanaldan doğrulayın.';
        } else throw new Error('Beklenmeyen sorgu sonucu');
      } catch (_) {
        if (isCurrent()) liveStatus.textContent = 'Canlı sorgu tamamlanamadı. Yerel bulgulara bakabilir ve isteği bağımsız kanaldan doğrulayabilirsiniz.';
      } finally {
        if (liveRequest === request) {
          liveRequest = null;
          updateLiveControls();
        }
      }
    });
  }

  const vtPanel = document.getElementById('vt-panel');
  if (vtPanel && typeof fetch === 'function') {
    fetch('itibar-sorgu.json?v=1', { cache: 'no-store' }).then((response) => response.ok ? response.json() : {}).then((config) => {
      if (!config.virusTotal) return;
      const endpoint = new URL(config.virusTotal);
      if (endpoint.protocol !== 'https:' || endpoint.pathname !== '/lookup' ||
          endpoint.username || endpoint.password || endpoint.search || endpoint.hash) return;
      const consent = document.getElementById('vt-consent');
      const submit = document.getElementById('vt-check');
      const report = document.getElementById('vt-status');
      const preview = document.getElementById('vt-address-preview');
      const previewAddress = document.getElementById('vt-address');
      const dateFormat = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium', timeStyle: 'short' });
      let active = null;
      function update() {
        const address = lastAnalyzed === input.value.trim() ? prepareReputationAddress(lastAnalyzed) : null;
        vtPanel.hidden = !lastAnalyzed;
        preview.hidden = !address;
        previewAddress.textContent = address || '';
        consent.disabled = !address || Boolean(active);
        submit.disabled = consent.disabled || !consent.checked;
      }
      syncVirusTotal = () => {
        active = null;
        consent.checked = false;
        report.textContent = lastAnalyzed && !prepareReputationAddress(lastAnalyzed)
          ? 'Bu adres yalnızca cihazınızda incelenebilir.' : '';
        update();
      };
      consent.addEventListener('change', update);
      input.addEventListener('input', syncVirusTotal);
      submit.addEventListener('click', async () => {
        if (submit.disabled || !lastAnalyzed) return;
        const previous = lastAnalyzed;
        const address = prepareReputationAddress(previous);
        if (!address || previewAddress.textContent !== address) return;
        const request = {};
        const isCurrent = () => active === request && input.value.trim() === previous;
        active = request;
        consent.checked = false;
        update();
        report.textContent = 'Mevcut VirusTotal raporu sorgulanıyor…';
        try {
          const response = await fetch(endpoint.href, { method: 'POST', headers: { 'Content-Type': 'application/json' },
            credentials: 'omit', referrerPolicy: 'no-referrer', body: JSON.stringify({ address, consent: true }) });
          if (!isCurrent()) return;
          if (response.status === 429) {
            report.textContent = 'VirusTotal sorgu sınırına ulaşıldı. Yerel bulgularla devam edebilirsiniz.';
            return;
          }
          if (!response.ok) throw new Error('Rapor sorgusu tamamlanamadı');
          const payload = await response.json();
          if (!isCurrent()) return;
          if (payload.status === 'unknown') {
            report.textContent = 'Bu adres için yorumlanabilir bir rapor bulunamadı. İsteği bağımsız bir kanaldan doğrulayın.';
            return;
          }
          if (!['flagged', 'no-flags'].includes(payload.status)) throw new Error('Beklenmeyen rapor sonucu');
          const analyzedAt = Date.parse(payload.analyzedAt);
          const date = Number.isFinite(analyzedAt) ? ' Raporun analiz tarihi ' + dateFormat.format(analyzedAt) + '.' : '';
          const verdict = payload.status === 'flagged'
            ? 'VirusTotal raporunda en az bir tarayıcı adresi zararlı veya şüpheli olarak işaretledi.'
            : 'VirusTotal raporunda zararlı veya şüpheli işareti görünmüyor.';
          report.textContent = verdict + date + ' İsteği bağımsız bir kanaldan doğrulayın.';
        } catch (_) {
          if (isCurrent()) report.textContent = 'VirusTotal raporuna şu anda ulaşılamıyor. Yerel bulgularla devam edebilirsiniz.';
        } finally {
          if (active === request) {
            active = null;
            update();
          }
        }
      });
      syncVirusTotal();
    }).catch(() => {});
  }

  async function showAnalysis(value) {
    await loadSuffixRules();
    if (value !== input.value) return;
    const analysis = analyzeAddress(value);
    summary.textContent = analysis.error || analysis.summary;
    host.textContent = analysis.host || '';
    host.hidden = !analysis.host;
    document.querySelector('.inspector-host-label').hidden = !analysis.host;
    byIdRegistered.textContent = analysis.registered ? `Kayıtlı alan adı: ${analysis.registered}` : analysis.host ? 'Kayıtlı alan adı belirlenemedi; tam adresi ayrıca kontrol edin.' : '';
    if (domainParts) {
      domainParts.replaceChildren();
      for (const [label, value, special] of [
        ['Alt alan adı', analysis.subdomain, false],
        ['Asıl alan adı', analysis.registered, true],
        ['Bağlantı noktası', analysis.host && analysis.host !== analysis.hostname ? analysis.host.slice(analysis.hostname.length + 1) : '', false]
      ]) {
        if (!value) continue;
        const part = document.createElement('span');
        const caption = document.createElement('small');
        caption.textContent = label;
        part.textContent = value;
        part.prepend(caption);
        if (special) part.className = 'domain-main';
        domainParts.append(part);
      }
    }
    findings.replaceChildren(...(analysis.findings || []).map((message) => {
      const item = document.createElement('li');
      item.textContent = message;
      return item;
    }));
    result.hidden = false;
    lastAnalyzed = analysis.error ? null : value.trim();
    syncVirusTotal();
    resetLive();
    document.getElementById('inspector-result-title').focus();
  }

  const byIdRegistered = document.getElementById('inspector-registered');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    qrStatus.textContent = '';
    await showAnalysis(input.value);
  });

  let jsQrLoading;
  function loadJsQr() {
    if (typeof window.jsQR === 'function') return Promise.resolve(window.jsQR);
    if (!jsQrLoading) {
      jsQrLoading = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'vendor/jsQR.js';
        script.onload = () => typeof window.jsQR === 'function' ? resolve(window.jsQR) : reject(new Error('QR çözücü yüklenemedi'));
        script.onerror = () => reject(new Error('QR çözücü yüklenemedi'));
        document.head.append(script);
      });
    }
    return jsQrLoading;
  }

  async function decodeLocally(file) {
    const scan = await loadJsQr();
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    try {
      image.src = objectUrl;
      await image.decode();
      const scale = Math.min(1, 1800 / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d', { willReadFrequently: true });
      if (!context) throw new Error('Görsel işlenemedi');
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
      return scan(pixels.data, canvas.width, canvas.height)?.data || null;
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  for(const picker of [qrInput,document.getElementById('inspector-camera')].filter(Boolean))picker.addEventListener('change', async () => {
    const file = picker.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      qrStatus.textContent = 'PNG, JPG veya WebP biçiminde, 5 MB altı bir görsel seçin.';
      return;
    }
    try {
      qrStatus.textContent = 'QR kod cihazınızda okunuyor…';
      let rawValue;
      if ('BarcodeDetector' in window) {
        try {
          const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
          rawValue = (await detector.detect(file))[0]?.rawValue;
        } catch (_) { /* The local JavaScript decoder is used below. */ }
      }
      if (!rawValue) rawValue = await decodeLocally(file);
      if (!rawValue) {
        qrStatus.textContent = 'Bu görselde okunabilir bir QR kod bulunamadı. Adresi elle yazabilirsiniz.';
        return;
      }
      input.value = rawValue;
      qrStatus.textContent = 'QR kod okundu. İçeriği aşağıda inceleyin; bağlantı açılmadı.';
      await showAnalysis(input.value);
    } catch (_) {
      qrStatus.textContent = 'Bu tarayıcı görseldeki QR kodu okuyamadı. Adresi elle yazabilirsiniz.';
    }
  });
})();
