(() => {
  'use strict';
  const get = name => document.getElementById('listen-' + name);
  const screen = get('screen');
  if (!screen) return;

  const records = window.TOD_LISTENING;
  const title = get('title').textContent;
  const votes = Array.from(screen.querySelectorAll('[data-vote]'));
  const letter = i => i === 0 ? 'A' : 'B';
  const source = id => 'media/duy-' + id + '.mp3';
  const blobs = new Map();
  let trials, current, index, playing;
  const create = (tag, text, className) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    if (tag === 'button') el.type = 'button';
    return el;
  };
  const external = (label, href) => {
    const link = create('a', label + ' ↗');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  };
  function shuffled(items) {
    const list = items.slice();
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  // Bir seferde tek kayıt. Yarım dinlenen ses, tamamlandı olarak işaretlenmez.
  function pause() {
    playing?.pause();
    playing = null;
  }
  function player(id, name, onHeard) {
    const track = new Audio();
    const button = create('button', '', 'listen-player');
    const heading = create('span', name, 'listen-name');
    const caption = create('span', 'Dinle', 'listen-caption');
    const icon = create('span', '', 'listen-play');
    const wave = create('span', '', 'listen-wave');
    const data = window.TOD_WAVEFORMS[id];
    for (const node of [icon, wave]) node.setAttribute('aria-hidden', 'true');
    for (const level of data.bars) {
      const bar = create('i');
      bar.style.height = level + '%';
      wave.append(bar);
    }
    const time = create('span', Math.round(data.seconds) + ' sn', 'listen-time');
    button.append(heading, time, icon, wave, caption);
    let heard = false;
    function status(text) {
      caption.textContent = text;
      button.setAttribute('aria-label', name + ' · ' + text + (heard ? ' · Dinlendi' : ''));
    }
    function paint(ratio) {
      Array.from(wave.children).forEach((node, i) => node.classList.toggle('heard', i < data.bars.length * ratio));
    }
    function failed() {
      if (playing === track) playing = null;
      button.classList.remove('listening');
      status('Yüklenemedi · Tekrar dene');
      track.removeAttribute('src');
      if (onHeard && button.isConnected && !get('vote').hidden) {
        get('progress').textContent = 'Ses açılamadı. Tekrar deneyin veya metinle devam edin.';
      }
    }
    function completed() {
      if (playing === track) playing = null;
      heard = true;
      button.classList.add('played');
      paint(1);
      status('Tekrar dinle');
      if (onHeard) onHeard();
    }
    status('Dinle');
    track.addEventListener('timeupdate', () => {
      if (track.duration > 0) paint(track.currentTime / track.duration);
    });
    track.addEventListener('playing', () => {
      button.classList.add('listening');
      status('Duraklat');
    });
    track.addEventListener('pause', () => {
      button.classList.remove('listening');
      if (!track.ended) status('Devam et');
    });
    track.addEventListener('ended', completed);
    button.addEventListener('click', () => {
      if (!track.paused) {
        track.pause();
        return;
      }
      if (playing !== track) pause();
      playing = track;
      if (!track.hasAttribute('src')) track.src = blobs.get(id) || source(id);
      if (track.ended) track.currentTime = 0;
      status('Açılıyor…');
      track.play().catch(error => { if (error.name !== 'AbortError') failed(); });
    });
    return button;
  }

  // Önbellekteki tam dosyayı okuyarak tarayıcıların parça isteklerini çevrimdışı da destekle.
  async function prepareAudio() {
    if (location.hash !== '#ses-atolyesi' || location.protocol === 'file:') return;
    const keys = records.flatMap(item => [item.human, item.synthetic]);
    await Promise.all(keys.filter(id => !blobs.has(id)).map(async id => {
      try {
        const response = await fetch(source(id));
        if (!response.ok || !response.headers.get('Content-Type')?.startsWith('audio/')) return;
        const blob = await response.blob();
        if (!blobs.has(id)) blobs.set(id, URL.createObjectURL(blob));
      } catch { /* Doğrudan oynatma veya metinle devam etme yöntemi kullanılabilir. */ }
    }));
  }
  function updateVoting() {
    const { heard } = current;
    const ready = heard.every(Boolean);
    votes.forEach(button => { button.disabled = !ready; });
    get('progress').textContent = ready ? 'Hangisi yapay zekâyla üretildi?' :
      heard.some(Boolean) ? letter(heard.indexOf(false)) + ' kaydını da sonuna kadar dinleyin.' :
      'Seçim yapmak için iki kaydı da sonuna kadar dinleyin.';
    get('skip').hidden = ready;
  }
  const levels = window.TOD_LEVEL;
  let level;
  function listenHint() {
    get('players').classList.toggle('listen-blind',level === 3);
    get('hint').replaceChildren();
    levels.hint(get('hint'),current.item.listen,level);
  }
  function start() {
    level = levels.get();
    get('level').hidden = false;
    get('level').replaceChildren(levels.picker('sound', n=>{
      if (index || current.vote !== undefined) return;
      level = n;
      listenHint();
    }));
    // Aynı seslerin kullanıldığını ilk cevaptan öğrenmemek için anahtar sona saklanır.
    const sides = shuffled(records.map((_, i) => i % 2));
    trials = shuffled(records).map((item, i) => {
      const side = sides[i];
      return {
        item, side, heard: [false, false],
        ids: side === 0 ? [item.synthetic, item.human] : [item.human, item.synthetic]
      };
    });
    index = 0;
    get('title').textContent = title;
    get('review').replaceChildren();
    get('end').hidden = true;
    get('round').hidden = false;
    renderRound();
  }
  function renderRound() {
    current = trials[index];
    listenHint();
    const trial = current;
    get('step').textContent = `Tur ${index + 1} / ${trials.length}`;
    get('text').textContent = `“${current.item.text}”`;
    get('players').replaceChildren(...current.ids.map((id, i) =>
      player(id, letter(i) + ' kaydı', () => {
        if (trial !== current || trial.vote !== undefined) return;
        trial.heard[i] = true;
        updateVoting();
      })));
    get('vote').hidden = false;
    get('action').hidden = get('feedback').hidden = true;
    updateVoting();
  }
  function choose(value) {
    if (current.vote !== undefined || (value !== 'skip' && !current.heard.every(Boolean))) return;
    pause();
    current.vote = value;
    get('level').hidden = true;
    get('hint').replaceChildren();
    const { item } = current;
    get('vote').hidden = true;
    get('selection').textContent = value === 'skip' ? 'Metinle devam ettiniz. Bu örnek ses tahminine dahil edilmeyecek.' :
      value === 'unsure' ? '“Emin değilim” dediniz. Şimdi isteği değerlendirin.' :
      `Tahmininiz: ${letter(Number(value))} yapay zekâ. Cevabı tur sonunda göreceksiniz.`;
    get('topic').textContent = 'Kurgusal durum · ' + item.topic;
    get('scenario').textContent = item.situation;
    get('question').textContent = item.question;
    const choices = shuffled(item.choices);
    get('options').replaceChildren(...choices.map(choice => {
      const button = create('button', choice[0]);
      button.addEventListener('click', () => {
        if (current.safe !== undefined || current.item !== item) return;
        pause();
        current.safe = choice === item.choices[0];
        Array.from(get('options').children).forEach((option, i) => {
          option.disabled = true;
          if (choices[i] === item.choices[0]) {
            option.classList.add('safe');
            option.prepend('✓ Güvenli adım · ');
          } else if (option === button) {
            option.classList.add('review');
            option.prepend('Seçiminiz · ');
          }
        });
        get('status').textContent = current.safe ? '✓ Güvenli bir karar verdiniz.' : 'Bu adımı birlikte gözden geçirelim.';
        get('reason').textContent = choice[1];
        get('guide').textContent = item.turkish ? 'UNICEF Türkiye rehberi ↗' : 'FTC rehberi (İngilizce) ↗';
        get('guide').href = item.guide;
        get('next').textContent = index === trials.length - 1 ? 'Seslerin kaynaklarını ve sonuçları gör →' : 'Sonraki kayıtlar →';
        get('feedback').hidden = false;
        get('status').focus({ preventScroll: true });
        get('feedback').scrollIntoView({block:'start', behavior:'instant'});
      });
      return button;
    }));
    get('action').hidden = false;
    get('question').focus({ preventScroll: true });
    get('action').scrollIntoView({block:'start', behavior:'instant'});
  }
  const hit = trial => trial.vote === String(trial.side);
  function resultCard(trial, i) {
    const { item, side, ids, vote } = trial;
    const card = create('article');
    const verdict = vote === 'skip' ? 'Metinle devam ettiniz.' : vote === 'unsure' ? 'Emin değildiniz.' :
      hit(trial) ? '✓ Doğru tahmin.' : `Tahmininiz ${letter(Number(vote))} idi.`;
    card.append(create('p', `${i + 1}. ${item.topic} · ${trial.safe ? '✓ Güvenli karar' : 'Tekrar edin'}`, 'listen-label'),
      create('h3', `“${item.text}”`),
      create('p', `${verdict} ${letter(side)} yapay zekâ, ${letter(1 - side)} insan kaydı.`));
    const replay = create('div', '', 'listen-replay');
    ids.forEach((id, j) => replay.append(player(id, letter(j) + (side === j ? ' · Yapay zekâ' : ' · İnsan'))));
    card.append(replay, create('p', item.listen), create('strong', item.takeaway));
    const links = create('div', '', 'listen-sources');
    links.append(external('İnsan kaydı · languagelerner', 'https://tatoeba.org/audio/download/' + item.recording),
      external('Cümle · ' + item.writer, 'https://tatoeba.org/tr/sentences/show/' + item.sentence));
    card.append(links);
    return card;
  }
  function finish() {
    get('round').hidden = true;
    get('end').hidden = false;
    window.TOD_DEVICE?.record('sound','sound',level,trials.filter(t=>t.safe).length,trials.length);
    levels.rate(get('rating'),'sound',level,'atölye');
    get('step').textContent = 'Tur tamamlandı';
    get('title').textContent = 'Dinleme sonuçlarınız';
    const guesses = trials.filter(t => ['0', '1'].includes(t.vote));
    const skipped = trials.filter(t => t.vote === 'skip').length;
    const unsure = trials.length - guesses.length - skipped;
    const scores = [
      [guesses.length ? `${guesses.filter(hit).length} / ${guesses.length}` : 'Tahmin yok', 'Doğru ses tahmini', `Emin olmadığınız: ${unsure} · Metinle geçilen: ${skipped}`],
      [`${trials.filter(t => t.safe).length} / ${trials.length}`, 'Güvenli karar', 'Ses tahmininiz bu puanı değiştirmez.']
    ];
    get('scores').replaceChildren(...scores.map(([value, label, note]) => {
      const box = create('div');
      box.append(create('strong', value), create('h2', label), create('p', note));
      return box;
    }));
    get('review').replaceChildren(...trials.map(resultCard));
  }
  function top() {
    get('title').focus({ preventScroll: true });
    window.scrollTo({ top:0, behavior:'instant' });
  }
  votes.forEach(button => button.addEventListener('click', () => choose(button.dataset.vote)));
  get('skip').addEventListener('click', () => choose('skip'));
  get('next').addEventListener('click', () => {
    if (current.safe === undefined || index >= trials.length) return;
    pause();
    if (++index === trials.length) finish();
    else renderRound();
    top();
  });
  get('retry').addEventListener('click', () => { pause(); start(); top(); });
  function enter() {
    pause();
    if (location.hash !== '#ses-atolyesi') return;
    if (!trials) start();
    prepareAudio();
  }
  window.addEventListener('hashchange', enter);
  window.addEventListener('pagehide', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  enter();
})();
