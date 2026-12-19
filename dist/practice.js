(function () {
  'use strict';

  const byId = (id) => document.getElementById(id);
  const scenarios = window.TOD_LAB_SCENARIOS;
  const levels = window.TOD_LEVEL;
  const outcome = byId('lab-outcome');
  const evidence = byId('lab-evidence');
  const picker = byId('lab-scenarios');
  const menuToggle = byId('lab-toggle');
  const scenarioLabels = {
    tanidik: 'Tanıdık hesap veya kurum',
    acele: 'Acele baskısı',
    para: 'Beklenmedik para isteği',
    kod: 'Doğrulama kodu',
    baglanti: 'Mesajdaki bağlantı'
  };
  const completed = new Set();
  const inspected = new Set();
  let currentScenario;
  let variantIndex;
  let labLevel;
  let checkButtons = [];

  function addEntry(list, title, text) {
    const item = document.createElement('li');
    const label = document.createElement('strong');
    label.textContent = title;
    const note = document.createElement('p');
    note.textContent = text;
    item.append(label, note);
    list.append(item);
  }

  function labHelp() {
    labLevel = levels?.get() || 2;
    const area = byId('lab-level-hint');
    area.replaceChildren();
    const check = currentScenario.checks.find(c => c.verifies);
    if (check && !inspected.has(check)) {
      levels?.hint(area, 'Mesajdan bağımsız bir kaynağa ulaşmak için “' + check.label + '” seçeneğini deneyin.', labLevel);
    }
  }

  function showStart(element) {
    element.focus({ preventScroll: true });
    element.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function refreshMenu() {
    const index = scenarios.indexOf(currentScenario);
    byId('lab-current').textContent = currentScenario.title;
    byId('lab-position').textContent = (index + 1) + ' / ' + scenarios.length;
    menuToggle.setAttribute('aria-label', 'Senaryo seçin. ' + currentScenario.title + ', ' + (index + 1) + ' / ' + scenarios.length);
    const count = byId('lab-count');
    count.textContent = completed.size + ' / ' + scenarios.length;
    count.setAttribute('aria-label', completed.size + ' senaryo tamamlandı, toplam ' + scenarios.length);
    scenarioButtons.forEach((button, i) => {
      const done = completed.has(scenarios[i]);
      button.setAttribute('aria-pressed', String(i === index));
      button.setAttribute('data-done', String(done));
      button.setAttribute('aria-label', scenarios[i].title + (done ? ', tamamlandı' : ''));
    });
    byId('lab-next').textContent = completed.size === scenarios.length ? 'Yeni tur başlat' : 'Sıradaki senaryo';
  }

  function resetLab(moveFocus = false, changed = false) {
    inspected.clear();
    evidence.replaceChildren();
    byId('lab-recovery').replaceChildren();
    byId('lab-rating').replaceChildren();
    byId('lab-channel').textContent = currentScenario.channel;
    byId('lab-change').hidden = !changed;
    outcome.hidden = true;
    byId('lab-play').hidden = false;
    labHelp();
    for (const button of checkButtons) {
      button.disabled = false;
      button.setAttribute('aria-pressed', 'false');
      button.removeAttribute('aria-disabled');
    }
    if (moveFocus) showStart(byId('lab-sender'));
  }

  function selectScenario(scenario, moveFocus = false) {
    menuToggle.setAttribute('aria-expanded', 'false');
    if (scenario === currentScenario) {
      if (moveFocus) showStart(byId('lab-sender'));
      return;
    }
    currentScenario = scenario;
    variantIndex = Math.floor(Math.random() * scenario.variants.length);
    byId('lab-sender').textContent = scenario.sender;
    byId('lab-avatar').textContent = scenario.avatar;
    byId('lab-artwork').setAttribute('href', 'media/lesson-art.svg#' + scenario.art);
    byId('laboratuvar').dataset.audience = scenario.audience;
    byId('lab-message').textContent = scenario.message;
    byId('lab-accept').textContent = scenario.acceptLabel;
    byId('lab-hold').textContent = scenario.holdLabel;

    checkButtons = scenario.checks.map((check) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = check.label;
      button.addEventListener('click', () => {
        if (!outcome.hidden || inspected.has(check)) return;
        inspected.add(check);
        button.setAttribute('aria-pressed', 'true');
        button.setAttribute('aria-disabled', 'true');
        const note = check.verifies ? scenario.variants[variantIndex].evidence : check.note;
        addEntry(evidence, check.label, note);
        if (check.verifies) byId('lab-level-hint').replaceChildren();
      });
      return button;
    });
    byId('lab-checks').replaceChildren(...checkButtons);
    refreshMenu();
    resetLab(moveFocus);
  }

  function showRecovery(decision) {
    const recovery = byId('lab-recovery');
    recovery.replaceChildren();
    recovery.hidden = decision !== 'accept' || !currentScenario.followUp;
    if (recovery.hidden) return;
    const { prompt, good, wrong, note, lesson } = currentScenario.followUp;
    const question = document.createElement('p');
    question.textContent = 'Yeni bir durum düşünün. ' + prompt + ' İlk adımınız ne olur?';
    const result = document.createElement('p');
    result.setAttribute('role', 'status');
    const link = document.createElement('a');
    link.href = '#ders-' + lesson;
    link.textContent = 'İlgili dersi aç';
    link.hidden = true;
    const controls = (Math.random() < 0.5 ? [good, wrong] : [wrong, good]).map(text => {
      const answer = document.createElement('button');
      answer.type = 'button';
      answer.textContent = text;
      answer.addEventListener('click', () => {
        if (answer.disabled) return;
        controls.forEach(button => {
          button.disabled = true;
          button.setAttribute('data-correct', String(button.textContent === good));
        });
        result.textContent = (text === good ? '✓ Doğru adım. ' : 'Öncelikli adım “' + good + '” olmalı. ') + note;
        link.hidden = false;
        result.tabIndex = -1;
        result.focus();
      });
      return answer;
    });
    recovery.append(question, ...controls, result, link);
  }

  function finishLab(decision) {
    if (!outcome.hidden) return;
    window.TOD_DEVICE?.record('lab',scenarios.indexOf(currentScenario),labLevel);
    // İki karar da aynı olayı ve karar anındaki aynı bilgileri kullanır.
    const variant = currentScenario.variants[variantIndex];
    const verified = [...inspected].some(check => check.verifies);
    const alternative = decision === 'accept' ? 'hold' : 'accept';
    const explain = item => verified && item.afterCheck ? item.afterCheck : item.text;
    const keyCheck = currentScenario.checks.find(check => check.verifies);
    byId('lab-source').textContent = (verified ? 'Yaptığınız kontrol' : 'Deneyebileceğiniz kontrol') + ' · ' + keyCheck.label;
    byId('lab-finding').textContent = variant.evidence;
    byId('lab-chosen').textContent = currentScenario[decision + 'Label'];
    byId('lab-outcome-title').textContent = variant[decision].title;
    byId('lab-outcome-text').textContent = explain(variant[decision]);
    byId('lab-alternative').textContent = currentScenario[alternative + 'Label'];
    byId('lab-alt-title').textContent = variant[alternative].title;
    byId('lab-alt-text').textContent = explain(variant[alternative]);
    byId('lab-backstage').textContent = variant.backstage;
    showRecovery(decision);
    byId('lab-tactics').replaceChildren(...currentScenario.tactics.map(key => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.setAttribute('href', '#taktik-' + key);
      link.textContent = scenarioLabels[key];
      item.append(link);
      return item;
    }));
    outcome.querySelector('details').open = true;
    for (const button of checkButtons) button.disabled = true;
    byId('lab-play').hidden = true;
    outcome.hidden = false;
    completed.add(currentScenario);
    refreshMenu();
    byId('lab-result-heading').textContent = completed.size === scenarios.length
      ? 'Tüm senaryolar tamamlandı' : 'İki kararın sonucu';
    levels?.rate(byId('lab-rating'), 'lab-' + scenarios.indexOf(currentScenario), labLevel, 'örnek');
    showStart(outcome);
  }

  const scenarioButtons = scenarios.map(scenario => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = scenario.title;
    button.addEventListener('click', () => selectScenario(scenario, true));
    return button;
  });
  picker.replaceChildren(...scenarioButtons);
  selectScenario(scenarios[0]);
  menuToggle.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', String(menuToggle.getAttribute('aria-expanded') !== 'true'));
  });
  byId('lab-menu').addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    }
  });
  byId('lab-accept').addEventListener('click', () => finishLab('accept'));
  byId('lab-hold').addEventListener('click', () => finishLab('hold'));
  byId('lab-rewind').addEventListener('click', () => resetLab(true));
  byId('lab-variant').addEventListener('click', () => {
    variantIndex = (variantIndex + 1) % currentScenario.variants.length;
    resetLab(true, true);
  });
  byId('lab-next').addEventListener('click', () => {
    if (completed.size === scenarios.length) {
      completed.clear();
      currentScenario = null;
      selectScenario(scenarios[0], true);
      return;
    }
    const start = scenarios.indexOf(currentScenario) + 1;
    const order = scenarios.slice(start).concat(scenarios.slice(0, start));
    selectScenario(order.find(item => !completed.has(item)), true);
  });

  const report = {
    label: 'Mesajı platforma bildir',
    note: 'Bildirime mesajın saatini ve gönderen bilgilerini ekledin. Giriş kodunu veya parolanı paylaşmadın.'
  };

  const incidents = {
    link: {
      title: 'Şüpheli bir sayfa açıldı',
      brief: 'Bir mesajdan açtığın sayfa senden giriş yapmanı istiyor. Henüz bilgi girmedin veya dosya indirmedin.',
      steps: [
        { label: 'Şüpheli sayfayı kapat', note: 'Sayfayı bilgi girmeden kapattın.' },
        { label: 'Bildiğin uygulamadan kontrol et', note: 'Uygulamayı kendin açtın. Mesajdaki isteğin hesabında görünmediğini kontrol ettin.' },
        report
      ],
      done: 'Sayfayı kapattın, isteği bağımsız kanaldan kontrol ettin ve mesajı bildirdin. Benzer bir mesaj gelirse aynı adımları hatırla.'
    },
    code: {
      title: 'Giriş kodu paylaşıldı',
      brief: 'Birisi hesabın için gelen giriş kodunu aldı. Kendi uygulamandan hesabına hâlâ erişebiliyorsun.',
      steps: [
        { label: 'Uygulamadan parolanı değiştir', note: 'Bildiğin uygulamadan güçlü ve benzersiz bir parola seçtin.' },
        { label: 'Açık oturumları incele', note: 'Hesabındaki tanımadığın cihazdan çıkış yaptın.' },
        { label: 'Hesap bilgilerini kontrol et', note: 'Kurtarma e-postası ve telefon numarasını kontrol ettin. Tanımadığın bir değişiklik görürsen uygulamanın resmî desteğine ulaşabilirsin.' },
        report
      ],
      done: 'Hesabını kontrol ettin ve şüpheli mesajı bildirdin. Hesaba erişimini kaybedersen uygulamanın resmî hesap kurtarma yolunu kullan.'
    },
    card: {
      title: 'Kart bilgileri paylaşıldı',
      brief: 'Şüpheli bir sayfaya kart bilgilerini girdin. Gerçek bir işlem olup olmadığını henüz bilmiyorsun.',
      steps: [
        { label: 'Bankayı bildiğim kanaldan ararım', note: 'Kartın arkasındaki veya bankanın kendi uygulamasındaki iletişim bilgisini kullandın; şüpheli sayfadaki numarayı aramadın.' },
        { label: 'Kartın kullanımını durdurmayı isterim', note: 'Bankayla birlikte kartı geçici olarak kapatma veya değiştirme seçeneğini değerlendirdin.' },
        { label: 'Hareketleri ve bildirimleri incelerim', note: 'Tanımadığın işlemleri bankaya bildirip itiraz sürecini bankadan öğrendin.' },
        { label: 'İlgili kayıtları saklarım', note: 'Mesajı ve işlem bilgilerini sakladın; şifre veya kart bilgisini başka biriyle paylaşmadın.' }
      ],
      done: 'Bankanla resmî kanaldan görüştün ve kart hareketlerini kontrol ettin. İşlem sonucunu banka belirler; burada para iadesi garantisi verilmez.'
    },
    money: {
      title: 'Şüpheli hesaba para gönderildi',
      brief: 'Acele bir isteğe inanıp para gönderdin. Mesajın sahte olabileceğini fark ettin.',
      steps: [
        { label: 'Bankamla hemen görüşürüm', note: 'Gönderdiğin bankanın kendi uygulamasındaki veya önceden bildiğin numarasındaki desteğe başvurdun.' },
        { label: 'İşlem bilgilerini saklarım', note: 'Tarih, tutar, alıcı ve görüşme kayıtlarını başvuru için sakladın.' },
        { label: 'Resmî başvuru yolunu öğrenirim', note: 'Bankadan sonraki adımları öğrendin; gerekiyorsa kolluk veya ilgili resmî makama başvurursun.' },
        { label: 'Aynı isteği çevreme bildiririm', note: 'Yakınlarına aynı yöntemle mesaj gelebileceğini söyledin; hassas bilgilerini paylaşmadın.' }
      ],
      done: 'Hızlı davranıp bankanla görüştün ve kayıtları korudun. Sonuç olayın koşullarına bağlıdır; bu alıştırma hukuki veya finansal sonuç garantisi vermez.'
    }
  };

  const simulator = byId('recovery-simulator');
  const recoveryActions = byId('recovery-actions');
  const log = byId('recovery-log');
  const count = byId('recovery-count');
  const completion = byId('recovery-complete');
  let currentIncident = null;

  function startIncident(key, focus = true) {
    const incident = incidents[key];
    const level = levels?.get() || 2;
    byId('recovery-rating').replaceChildren();
    const completed = new Set();
    currentIncident = key;
    Object.keys(incidents).forEach((id) => {
      byId('recovery-' + id).setAttribute('aria-pressed', String(id === key));
    });
    byId('recovery-incident').textContent = incident.title;
    byId('recovery-brief').textContent = incident.brief;

    log.replaceChildren();
    completion.hidden = true;
    completion.textContent = '';
    simulator.hidden = false;

    function updateCount() {
      const area = byId('recovery-hint');
      area.replaceChildren();
      const remaining = incident.steps.filter(step=>!completed.has(step));
      if (remaining.length) levels?.hint(area,level===1 ? remaining.map(step=>step.note).join(' ') : remaining[0].note,level);
      count.textContent = completed.size + ' / ' + incident.steps.length + ' adım tamamlandı';
    }

    const order = [...incident.steps];
    if (level === 3) {
      for (let i=order.length-1; i>0; i--) {
        const j=Math.floor(Math.random()*(i+1));
        [order[i], order[j]] = [order[j], order[i]];
      }
    }
    recoveryActions.replaceChildren(...order.map((step) => {
      const action = document.createElement('button');
      action.type = 'button';
      action.textContent = step.label;
      action.setAttribute('aria-pressed', 'false');
      action.addEventListener('click', () => {
        if (completed.has(step)) return;
        completed.add(step);
        action.setAttribute('aria-pressed', 'true');
        addEntry(log, step.label, step.note);
        updateCount();
        if (completed.size === incident.steps.length) {
          completion.hidden = false;
          completion.textContent = incident.done;
          window.TOD_DEVICE?.record('recovery',key,level);
          levels?.rate(byId('recovery-rating'),'recovery-'+key,level,'alıştırma');
        }
      });
      return action;
    }));

    updateCount();
    if (focus) byId('recovery-incident').focus();
  }

  if (levels) document.addEventListener('tod:level',()=>{
    if (outcome.hidden) labHelp();
    if (currentIncident && !log.children.length) {
      startIncident(currentIncident,false);
    }
  });
  Object.keys(incidents).forEach((key) => {
    byId('recovery-' + key).addEventListener('click', () => startIncident(key));
  });
  byId('recovery-reset').addEventListener('click', () => startIncident(currentIncident));
})();
