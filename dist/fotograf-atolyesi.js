(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const screen = $('photo-screen');
  if (!screen) return;
  const pairs = window.TOD_PHOTO_PAIRS;
  const viewer = $('lens-viewer');
  const stage = $('lens-stage');
  const range = $('lens-range');
  const labels = ['A', 'B'];
  const title = $('photo-title').textContent;
  const sourcePath = key => `media/bakis-${key}.jpg`;
  let rounds, current, answer, results;
  let zoomed, center;
  const create = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  function shuffle(values) {
    const list = [...values];
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }
  function moveTo(id) {
    $(id).focus({ preventScroll: true });
    $(id).scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  // Yalnızca bu sayfa açıkken tutulur. Eğitim ölçümüyle veya saha formlarıyla paylaşılmaz.
  const levels = window.TOD_LEVEL;
  let level;
  function showHelp() {
    if (answer || results.length || $('lens-round').hidden) return;
    level = levels.get();
    photoTools();
  }
  function photoTools() {
    const open = level === 1;
    $('lens-hint').hidden = !open;
    $('lens-hint-btn').hidden = $('lens-compare').hidden = level === 3;
    $('lens-hint-btn').setAttribute('aria-expanded',String(open));
    $('lens-hint-btn').textContent = open ? 'İpucunu gizle' : 'İpucu al';
  }
  function restart() {
    $('lens-level').hidden = false;
    $('lens-level').replaceChildren(levels.picker('photo',showHelp));
    const first = Math.random() < 0.5 ? 0 : 1;
    const sides = shuffle(pairs.map((_, i) => (first + i) % 2));
    rounds = pairs.map((pair, i) => ({ pair, side: sides[i], options: shuffle(pair.options) }));
    results = [];
    level = levels.get();
    $('photo-title').textContent = title;
    $('lens-summary').hidden = true;
    $('lens-round').hidden = false;
    render();
  }

  function render() {
    current = rounds[results.length];
    answer = null;
    const { pair, side } = current;
    $('lens-step').textContent = `Tur ${results.length + 1} / ${rounds.length}`;
    $('lens-dots').replaceChildren(...rounds.map((_, i) => create('i', i <= results.length ? 'lit' : '')));
    $('lens-explanation').hidden = $('lens-feedback').hidden = $('lens-hint').hidden = true;
    $('lens-tools').hidden = false;
    $('lens-hint-btn').setAttribute('aria-expanded', 'false');
    $('lens-hint-btn').textContent = 'İpucu al';
    $('lens-hint').textContent = pair.hint;
    photoTools();
    $('lens-pair').replaceChildren(...labels.map((letter, index) => {
      const key = index === side ? 'edited' : 'original';
      const card = create('div', 'lens-card');
      const expand = create('button', 'lens-image');
      expand.type = 'button';
      expand.setAttribute('aria-label', `${letter} karesini büyüt. ${pair.description[key]}`);
      const image = create('img');
      image.alt = pair.description[key];
      image.src = sourcePath(pair[key]);
      image.loading = 'lazy';
      const marker = create('span', 'lens-marker');
      marker.style.left = pair.point[0] + '%';
      marker.style.top = pair.point[1] + '%';
      marker.hidden = true;
      expand.append(image, create('span', 'lens-id', letter), create('span', 'lens-magnify'), marker);
      expand.addEventListener('click', () => openViewer(index === 0 ? 100 : 0, false));
      const select = create('button', 'lens-pick', `${letter} değiştirildi`);
      select.type = 'button';
      select.addEventListener('click', () => reveal(index));
      card.append(expand, select);
      return card;
    }));
  }

  function reveal(guess) {
    if (answer !== null) return;
    const { pair, side, options } = current;
    answer = { guess, correct: guess === side };
    $('lens-level').hidden = true;
    $('lens-tools').hidden = $('lens-hint').hidden = true;
    Array.from($('lens-pair').children).forEach((card, i) => {
      const pick = card.querySelector('.lens-pick');
      pick.disabled = true;
      pick.textContent = `${labels[i]} · ${i === side ? 'Yapay zekâ' : 'Kaynak fotoğraf'}`;
      if (i === side) card.classList.add('lens-edited');
      card.querySelector('.lens-marker').hidden = false;
    });
    const verdict = guess === -1 ? 'Emin olmamanız doğal.' :
      answer.correct ? '✓ Doğru tahmin!' : `${labels[guess]} kaynak fotoğraftı.`;
    $('lens-verdict').textContent = `${verdict} ${labels[side]} değiştirildi.`;
    $('lens-change').textContent = pair.change;
    $('lens-context').textContent = pair.context;
    $('lens-how').open = false;
    $('lens-check').textContent = pair.check;
    $('lens-source').textContent = pair.credit + ' ↗';
    $('lens-source').href = pair.source;
    $('lens-original').href = pair.photo;
    $('lens-guide').href = pair.guide;
    $('lens-topic').textContent = `Kurgusal örnek · ${pair.name}`;
    $('lens-claim').textContent = pair.claim;
    $('lens-question').textContent = pair.question;
    $('lens-options').replaceChildren(...options.map(option => {
      const button = create('button', 'lens-choice', option[0]);
      button.type = 'button';
      button.addEventListener('click', () => decide(option));
      return button;
    }));
    $('lens-explanation').hidden = false;
    $('lens-verdict').focus({ preventScroll: true });
    // İşaretlenen ayrıntı ile açıklamayı aynı ekranda tut.
    const viewport = window.innerHeight;
    const pairBox = $('lens-pair').getBoundingClientRect();
    const top = document.querySelector('.site-header').offsetHeight + 18;
    const space = Math.max(0, viewport - top - 245);
    window.scrollBy({ top: pairBox.top - top + Math.max(0, pairBox.height - space), behavior: 'instant' });
  }

  function decide(option) {
    if (!answer || 'safe' in answer) return;
    const { pair, options } = current;
    answer.safe = option === pair.options[0];
    results.push(answer);
    Array.from($('lens-options').children).forEach((button, i) => {
      button.disabled = true;
      if (options[i] === pair.options[0]) {
        button.classList.add('lens-good');
        button.prepend('✓ Güvenli adım · ');
      } else if (options[i] === option) {
        button.classList.add('lens-review');
        button.prepend('Seçiminiz · ');
      }
    });
    $('lens-status').textContent = answer.safe ? '✓ Güvenli bir yol seçtiniz.' : 'Bu adımda bir risk var.';
    $('lens-reason').textContent = option[1];
    $('lens-next').textContent = results.length === rounds.length ? 'Sonuçları gör →' : 'Sonraki fotoğraf →';
    $('lens-feedback').hidden = false;
    moveTo('lens-status');
  }

  function finish() {
    $('lens-round').hidden = true;
    $('lens-summary').hidden = false;
    window.TOD_DEVICE?.record('photo','photo',level,results.filter(r=>r.safe).length,results.length);
    levels.rate($('lens-rating'),'photo',level,'atölye');
    $('photo-title').textContent = 'Atölyeyi tamamladınız';
    $('lens-step').textContent = `${results.length} tur tamamlandı`;
    const unsure = results.filter(item => item.guess === -1).length;
    const scores = [
      ['Doğru fotoğraf tahmini', results.filter(item => item.correct).length, unsure ? `${unsure} turda “Emin değilim” dediniz.` : 'Her turda bir kare seçtiniz.'],
      ['Güvenli karar', results.filter(item => item.safe).length, 'Bu sonuç yalnızca bu alıştırmaya aittir.']
    ];
    $('lens-scores').replaceChildren(...scores.map(([label, count, note]) => {
      const card = create('div');
      card.append(create('strong', '', `${count} / ${rounds.length}`), create('h2', '', label), create('p', '', note));
      return card;
    }));
    $('lens-review').replaceChildren(...rounds.map(({ pair }, i) => {
      const li = create('li');
      li.append(create('strong', '', `${results[i].safe ? '✓ Güvenli karar' : 'Tekrar edin'} · ${pair.name}`), create('p', '', pair.takeaway));
      return li;
    }));
  }

  // İki kareyi aynı merkezden büyütüp A katmanını kırparak karşılaştır.
  function split(percent) {
    range.value = Math.round(Math.max(0, Math.min(100, percent)));
    stage.style.setProperty('--split', range.value + '%');
    stage.classList.toggle('lens-only-b', range.value === '0');
    stage.classList.toggle('lens-only-a', range.value === '100');
    range.setAttribute('aria-valuetext', `A yüzde ${range.value}, B yüzde ${100 - range.value}`);
  }
  function setZoom(on) {
    zoomed = on;
    stage.classList.toggle('lens-zoomed', on);
    const scale = on ? 2.5 : 1;
    const offset = n => Math.min(0, Math.max(100 - 100 * scale, 50 - scale * n));
    stage.style.setProperty('--scale', scale);
    stage.style.setProperty('--dx', offset(center[0]) + '%');
    stage.style.setProperty('--dy', offset(center[1]) + '%');
    $('lens-zoom').setAttribute('aria-pressed', String(on));
    $('lens-zoom').textContent = on ? 'Tüm kareyi göster' : 'Yakınlaştır';
    if (range.parentElement.hidden) {
      $('lens-instructions').textContent = on
        ? 'Görüntüyü sürükleyin veya ok tuşlarıyla gezinin. Diğer kareyi görmek için büyütmeyi kapatın.'
        : 'Bu kareyi yakınlaştırabilirsiniz. Kaydırmalı karşılaştırma tahmininizden sonra açılır.';
      return;
    }
    $('lens-instructions').textContent = on
      ? 'A ve B arasında geçiş yapın. Görüntüyü sürükleyin veya kaydırıcının dışındayken ok tuşlarını kullanın.'
      : 'A veya B ile tek kareyi görün. Karşılaştırmak için çizgiyi sürükleyin ya da alttaki kaydırıcıyı kullanın.';
  }
  function openViewer(percent, detail) {
    range.parentElement.hidden = level === 3 && !answer;
    const { pair, side } = current;
    $('lens-overlay').src = sourcePath(side === 0 ? pair.edited : pair.original);
    $('lens-base').src = sourcePath(side === 1 ? pair.edited : pair.original);
    center = detail ? [...pair.point] : [50, 50];
    split(percent);
    setZoom(detail);
    viewer.showModal();
    viewer.scrollTop = 0;
  }
  range.addEventListener('input', () => split(+range.value));
  $('lens-all-a').addEventListener('click', () => split(100));
  $('lens-all-b').addEventListener('click', () => split(0));
  $('lens-zoom').addEventListener('click', () => setZoom(!zoomed));
  $('lens-close').addEventListener('click', () => viewer.close());
  $('lens-detail').addEventListener('click', () => openViewer(23, true));
  $('lens-compare').addEventListener('click', () => openViewer(50, false));
  const pan = (x, y) => {
    const clamp = n => Math.max(20, Math.min(80, n));
    center = [clamp(center[0] + x), clamp(center[1] + y)];
    setZoom(true);
  };
  viewer.addEventListener('keydown', event => {
    if (event.target === range || !zoomed) return;
    const delta = { ArrowLeft: [-6,0], ArrowRight: [6,0], ArrowUp: [0,-6], ArrowDown: [0,6] }[event.key];
    if (delta) { event.preventDefault(); pan(...delta); }
  });
  let last, movingImage;
  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || (range.parentElement.hidden && !zoomed)) return;
    stage.setPointerCapture(event.pointerId);
    last = [event.clientX, event.clientY];
    const x = event.clientX - stage.getBoundingClientRect().left;
    movingImage = zoomed && (range.parentElement.hidden || Math.abs(x - stage.clientWidth * range.value / 100) > 19);
    if (!movingImage) split(x / stage.clientWidth * 100);
  });
  stage.addEventListener('pointermove', event => {
    if (!event.isPrimary || !stage.hasPointerCapture(event.pointerId)) return;
    if (movingImage) pan((last[0] - event.clientX) * 40 / stage.clientWidth, (last[1] - event.clientY) * 40 / stage.clientHeight);
    else split((event.clientX - stage.getBoundingClientRect().left) / stage.clientWidth * 100);
    last = [event.clientX, event.clientY];
  });
  stage.addEventListener('dragstart', event => event.preventDefault());
  window.addEventListener('hashchange', () => { if (viewer.open) viewer.close(); });
  $('lens-hint-btn').addEventListener('click', () => {
    const show = $('lens-hint').hidden;
    $('lens-hint').hidden = !show;
    $('lens-hint-btn').setAttribute('aria-expanded', String(show));
    $('lens-hint-btn').textContent = show ? 'İpucunu gizle' : 'İpucu al';
  });
  $('lens-unsure').addEventListener('click', () => reveal(-1));
  $('lens-next').addEventListener('click', () => {
    if (!answer || !('safe' in answer) || $('lens-round').hidden) return;
    if (results.length < rounds.length) render();
    else finish();
    focusTitle();
  });
  function focusTitle() {
    $('photo-title').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  $('lens-again').addEventListener('click', () => { restart(); focusTitle(); });
  restart();
})();
