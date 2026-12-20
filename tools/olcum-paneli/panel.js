const $ = (s) => document.querySelector(s);
const esc = (x) =>
  String(x ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const icons = {
  shield: 'M12 2 3 5v6c0 5 4 9 9 11 5-2 9-6 9-11V5L12 2ZM8 11l3 3 5-6',
  home: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  users:
    'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M8.5 3a4 4 0 1 1 0 8 4 4 0 1 1 0-8M16 4a4 4 0 0 1 0 7m1 3a5 5 0 0 1 5 5v2',
  list: 'M9 5h12M9 12h12M9 19h12M3 5h1m-1 7h1m-1 7h1',
  analytics: 'M3 3v18h18M6 15l5-7 4 4 6-8M17 4h4v4',
  graph: 'M3 3v18h18M8 16v-4m5 4V5m5 11V9',
  chat: 'M20 15a3 3 0 0 1-3 3H9l-6 4V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3zM7 8h9m-9 5h6',
  db: 'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 1 0 16 0V6M4 12a8 3 0 1 0 16 0',
  check: 'M21 12a9 9 0 1 1-9-9q2 0 4 1M8 11l4 4 9-10',
  up: 'M3 18l7-7 4 4 7-9M15 6h6v6',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 8v.1',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  upload: 'M12 15V3M7 8l5-5 5 5M4 15v5h16v-5',
  filters: 'M2 7h4m4 0h12M6 5h4v4H6zM2 17h12m4 0h4M14 15h4v4h-4z',
  ext: 'M6 18 18 6M6 6h12v12',
  next: 'M9 6l6 6-6 6',
  down: 'M6 9l6 6 6-6',
  close: 'M5 5l14 14M19 5 5 19',
  arrow: 'M3 12h18m-6-6 6 6-6 6',
  sheet: 'M4 3h16v18H4zM4 9h16M4 15h16M10 9v12',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',
  print: 'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z',
};
const icon = (k) => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`;
const pages = {
  home: 'Genel bakış',
  analytics: 'Detaylı analiz',
  ...(MODE==='native'?{courses:'Ders katılımı'}:{}),
  list: 'Oturumlar',
  graph: 'Soru analizi',
  users: 'Katılımcılar',
  chat: 'Geri bildirim',
  db: 'Veri kontrolü',
};
const cohorts = { SAHA: 'Saha', PILOT: 'Pilot', TEST: 'Teknik deneme' };
const phases = { pre: 'Ön test', post: 'Son test', feedback: 'Geri bildirim' };
const issues = {
  early: 'Önceki adım eksik veya sırası hatalı',
  duplicate: 'Yinelenen yanıt',
  version: 'Farklı ölçüm sürümü',
  route: 'Yanlış form sırası',
  incomplete: 'Geçersiz tarih, onay veya yanıt',
};
const num = (n) => (n == null ? '—' : n.toLocaleString('tr-TR', { maximumFractionDigits: 1 }));
const pct = (a, b) => (b ? '%' + num((100 * a) / b) : '—');
const change = (n) => (n == null ? '—' : (n > 0 ? '+' : '') + num(n));
const sum = (list) => list.reduce((a, b) => a + b, 0);
const avg = (rows, p) => (rows.length ? sum(rows.map((r) => r[p].score)) / rows.length : null);
const date = (v, short = false) =>
  new Date(v.length === 16 ? v + ':00Z' : (MODE==='native' && v.length===19 ? v+'Z':v)).toLocaleString('tr-TR', {
    day: 'numeric',
    month: 'short',
    year: short ? undefined : 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Istanbul',
    ...(v.endsWith('Z') ? {} : { timeZone: 'UTC' }),
  });
const tag = (label, color = '') => `<span class="badge ${color}">${esc(label)}</span>`;
const btn = (action, label, cls = '', extra = '') =>
  `<button type="button" class="${cls}" data-act="${action}" ${extra}>${label}</button>`;
const srcLink = (b) =>
  `<a href="${esc(b.book)}" target="_blank" rel="noopener noreferrer">${icon('sheet')} ${b.count} soruluk tablo ${icon('ext')}</a>`;
const blank = (s, t = '') =>
  `<div class="blank">${icon('graph')}<strong>${esc(s)}</strong>${esc(t)}</div>`;
const options = (arr, selected) =>
  arr
    .map(([v, t]) => `<option value="${esc(v)}" ${selected === v ? 'selected' : ''}>${esc(t)}</option>`)
    .join('');
const switcher = (key, titles, current) =>
  `<div class="switch">${Object.entries(titles)
    .map(([k, t]) => btn(key + ':' + k, t, '', `aria-pressed="${k === current}"`))
    .join('')}</div>`;
const section = (title, sub, content, actions = '', cls = '') =>
  `<section class="box ${cls}"><header><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${actions}</header>${content}</section>`;
let dataset, book, group, rows, pairs, feedback, allRows, filtered;
let page = MODE === 'hosted' || location.hash === '#analiz' ? 'analytics' : 'home',
  phase = 'post',
  set = 'A',
  period = {},
  search = '',
  stage = '',
  offset = 0;
const rowDay = (r) => r.pre.at.slice(0, 10);
const questionList = (r, p) => book.items.filter((q) => q.id[0] === r.order[p === 'pre' ? 0 : 1]);
const statusOf = (r) => (r.feedback ? 'complete' : r.post ? 'feedback' : 'post');
const statuses = { post: 'Son test bekliyor', feedback: 'Geri bildirim bekliyor', complete: 'Tamamlandı' };
const scoreDelta = (r) => (r.post ? r.post.score - r.pre.score : null);
function init(snapshot, refresh = false) {
  dataset = snapshot;
  book = dataset.books.find((b) => b.version === (refresh ? book.version : 'v43')) || dataset.books[0];
  if (!refresh) group = Object.keys(cohorts).find((k) => book.data[k].sessions.length) || 'SAHA';
  render();
}
function render() {
  allRows = book.data[group].sessions.filter(r=>MODE!=='native'||!classCode||(r.room||'none')===classCode);
  filtered = Object.values(period).some(Boolean);
  rows = allRows.filter(
    (r) =>
      (!period.start || rowDay(r) >= period.start) &&
      (!period.end || rowDay(r) <= period.end) &&
      (!period.age || period.age === r.age) &&
      (!period.device || period.device === r.device) &&
      (!period.order || period.order === r.order),
  );
  pairs = rows.filter((r) => r.post);
  feedback = pairs.filter((r) => r.feedback);
  const nErrors = sum(Object.values(book.data[group].issues)) + book.invalid;
  $('#sidebar').innerHTML =
    `<div class="brand"><span>${icon('shield')}</span><div><span>Tıklamadan</span> <span>Önce Düşün</span></div></div>
    <small>ÖLÇÜM PANELİ</small>
    <nav aria-label="Raporlar">${Object.entries(pages)
      .map(([key, t]) =>
        btn(
          'page:' + key,
          icon(key) + t + (key === 'db' && nErrors ? `<b>${nErrors}</b>` : ''),
          '',
          page === key ? 'aria-current="page"' : '',
        ),
      )
      .join('')}</nav>
    <div class="source"><div>${icon('sheet')} ${MODE==='native'?'Site veritabanı':'Google Sheets'}</div><p>${MODE === 'native'?'Son okuma':MODE === 'sheets' ? 'Son okuma' : 'Tablo kopyası'}<br>${date(book.at || dataset.at)}</p>
    ${btn('sources', (MODE==='native'?'Yenile ':'Veri kaynakları ') + icon('next'))}</div>
    <div class="private">${icon('lock')} Yalnızca proje ekibi</div>`;
  const notes = {
    SAHA: 'Saha oturumları',
    PILOT: 'Pilot çalışması · Saha sonuçlarından ayrı tutulur.',
    TEST: 'Teknik deneme · Bu kayıtlar saha sonuçlarına dahil edilmez.',
  };
  const other = dataset.books.find((b) => b !== book);
  const archiveLink =
    group === 'TEST' && !book.data.SAHA.sessions.length && other?.data.SAHA.sessions.length
      ? btn(
          'book:' + other.version + ':SAHA',
          other.data.SAHA.sessions.length + ' saha oturumu arşivde ' + icon('arrow'),
          'link',
        )
      : '';
  const header = `<div class="heading"><div><h1>${pages[page]}</h1><div class="subtitle">${page === 'analytics' ? 'Öğrenme, katılım ve grup sonuçları' : 'Eğitim sonuçları ve katılım'}</div></div>
      <div class="actions">${page === 'db' ? btn('sources', icon('sheet') + 'Veri kaynakları') : btn('filters', icon('filters') + (filtered ? 'Filtreler açık' : 'Filtrele'), filtered ? 'active' : '')}
      ${btn('export', icon('download') + 'Raporu indir', 'primary')}</div></div>
    <div class="toolbar">${switcher('group', Object.fromEntries(Object.entries(cohorts).map(([k, l]) => [k, l + `<b>${MODE==='native'?book.data[k].runs.filter(r=>!classCode||(r.room||'none')===classCode).length:book.data[k].sessions.length}</b>`])), group)}
      <label class="select"><select aria-label="Ölçüm sürümü" id="version">${options(
        dataset.books.map((b) => [
          b.version,
          b.count + ' soru · ' + (b.version === 'v43' ? 'Güncel' : 'Arşiv'),
        ]),
        book.version,
      )}</select>${icon('down')}</label></div>
    <div class="scope ${group === 'TEST' ? 'trial' : ''}">${icon('info')}<span>${notes[group]}${page === 'db' ? ' Tüm tarihler ve gruplandırma seçenekleri dahil.' : ''}</span>
      ${!allRows.length && other?.data[group].sessions.length ? btn('version:' + other.version, other.count + ' soruluk ' + other.data[group].sessions.length + ' oturumu gör ' + icon('arrow'), 'link') : archiveLink}</div>
    ${filtered && page !== 'db' ? `<div class="chips">${esc([period.start && 'Başlangıç ' + period.start, period.end && 'Bitiş ' + period.end, period.age, period.device, period.order].filter(Boolean).join(' · '))} · ${rows.length} oturum ${btn('reset', 'Temizle ' + icon('close'), 'link')}</div>` : ''}`;
  $('#main').innerHTML =
    header +
    {
      home: overview,
      analytics,
      courses:()=>coursePage(),
      list: sessions,
      graph: questions,
      users: people,
      chat: opinions,
      db: control,
      activity:()=>activityPage(),live:()=>livePage(),bank:()=>bankPage(),
    }[page]() +
    `<footer>${icon('clock')} ${book.count} soru · ${cohorts[group]} · ${MODE==='native'?'Son okuma':MODE === 'sheets' ? 'Son okuma' : 'Veri kopyası'} ${date(book.at || dataset.at)} ${btn('sources', MODE==='native'?'Yenile':'Kaynakları aç', 'link')}</footer>`;
  if (MODE === 'local' && location.hash !== (page === 'analytics' ? '#analiz' : ''))
    history.replaceState(null, '', location.pathname + (page === 'analytics' ? '#analiz' : ''));
  if(MODE==='native')nativeToolbar();
  document.title = pages[page] + ' · Ölçüm paneli';
  const nav = $('nav'),
    item = $('nav [aria-current]');
  if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = item.offsetLeft - 12;
}
function kpi(ico, label, value, detail, color) {
  return `<article class="box kpi"><div><span>${label}</span><i class="${color}">${icon(ico)}</i></div><strong>${value}</strong><p>${detail}</p></article>`;
}
function overview() {
  const a = avg(pairs, 'pre'),
    b = avg(pairs, 'post'),
    positive = feedback.filter((r) => r.feedback.answers[0] < 2).length;
  return `<div class="kpis">
    ${kpi('users', MODE==='native'?'Ön testi bitiren':'Oturum sayısı', num(rows.length), num(rows.length + pairs.length + feedback.length) + (MODE==='native'?' tamamlanan bölüm':' geçerli form yanıtı'), 'blue')}
    ${kpi('check', 'Test tamamlama', pct(pairs.length, rows.length), pairs.length + ' / ' + rows.length + ' son test', 'green')}
    ${kpi('up', 'Puan değişimi', pairs.length ? change(b - a) + '<em> puan</em>' : '—', pairs.length ? num(a) + ' → ' + num(b) + ' ortalama puan' : 'Eşleşmiş test yok', 'purple')}
    ${kpi('chat', 'Olumlu görüş', pct(positive, feedback.length), feedback.length ? positive + ' / ' + feedback.length + ' açıklayıcı buldu' : 'Geri bildirim yok', 'gold')}
    </div><div class="split">${bars()}${donut()}</div>
    ${section('Son oturumlar', '', sessionTable(rows.slice(0, 5)), btn('page:list', 'Tümünü gör ' + icon('arrow'), 'link'), 'tablebox')}`;
}
function bars() {
  const series = book.skills.map((skill, index) => {
    const calc = (p) => {
      let n = 0,
        hits = 0;
      for (const r of pairs)
        questionList(r, p).forEach((q, i) => {
          if (q.skill === index) {
            n++;
            hits += Number(r[p].answers[i] === q.correct);
          }
        });
      return n ? (100 * hits) / n : 0;
    };
    return [skill, calc('pre'), calc('post')];
  });
  const content = pairs.length
    ? `<div class="legend"><span><i></i>Ön test</span><span><i></i>Son test</span></div>
    <div class="chart">${[100, 75, 50, 25, 0].map((n) => `<div class="tick" style="bottom:${n}%"><span>%${n}</span></div>`).join('')}
    ${series
      .map(([skill, a, b], i) => {
        const short =
          book.count === 10
            ? [
                'Mesaj ve belge',
                'Bağımsız doğrulama',
                'Hesap erişimi',
                'Para hareketleri',
                'Ses ve görüntü',
              ][i]
            : skill;
        return `<button class="column" type="button" data-act="skill:${i}" aria-label="${esc(skill)}. Ön test %${num(a)}, son test %${num(b)}. Soruları incele" title="${esc(skill)} · Ön test %${num(a)} / Son test %${num(b)}">${[a, b].map((v) => `<span style="height:${v}%"><b>${num(Math.round(v))}</b></span>`).join('')}<small>${short}</small></button>`;
      })
      .join('')}</div>`
    : blank(
        'Karşılaştırma için test çifti gerekiyor.',
        'Ön ve son testi tamamlanan oturumlar burada görünür.',
      );
  return section(
    'Konulara göre başarı',
    pairs.length + ' eşleşmiş oturum · Doğru yanıt oranı',
    content,
    '',
    'bars',
  );
}
function distribution(list, p) {
  const n = [0, 0, 0];
  for (const r of list)
    if (r[p])
      questionList(r, p).forEach((q, i) => {
        const a = r[p].answers[i];
        n[a === q.correct ? 0 : a === 3 ? 2 : 1]++;
      });
  return n;
}
function donut() {
  const counts = distribution(rows, phase),
    total = sum(counts);
  const ring = total
    ? `<div class="ring" aria-hidden="true" style="--a:${(100 * counts[0]) / total}%;--b:${(100 * (counts[0] + counts[1])) / total}%"><div><strong>${num(total)}</strong>yanıt</div></div>
    <dl>${['Doğru', 'Yanlış', 'Emin değilim']
      .slice(0, book.count === 5 ? 2 : 3)
      .map(
        (t, i) =>
          `<div><dt><i></i>${t}</dt><dd>${num(counts[i])} <span>${pct(counts[i], total)}</span></dd></div>`,
      )
      .join('')}</dl>`
    : blank('Bu aşamada yanıt yok.');
  return section(
    'Yanıt dağılımı',
    '',
    ring,
    switcher('phase', { pre: 'Ön', post: 'Son' }, phase),
    'donut',
  );
}

function table(headers, content, cls = '') {
  return `<div class="scroll ${cls}" tabindex="0"><table><thead><tr>${headers.map((t) => `<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${content}</tbody></table></div>`;
}
function sessionTable(list) {
  if (!list.length)
    return blank('Gösterilecek oturum yok.', 'Seçtiğiniz grubu ve filtreleri kontrol edin.');
  return table(
    ['Oturum', 'Başlangıç', ...(MODE==='native'?['Dersler','Ders süresi']:[]), 'Ön test', 'Son test', 'Fark', 'Durum', ''],
    list
      .map(
        (r) =>
          `<tr><td>${btn('detail:' + r.id, esc(r.id), 'link')}</td><td>${date(r.pre.at)}</td>${MODE==='native'?'<td>'+num(r.progress)+' / 4</td><td>'+studyDuration(courseTotal(r))+'</td>':''}<td>${r.pre.score}</td><td>${num(r.post?.score)}</td><td class="${scoreDelta(r) > 0 ? 'positive' : ''}">${change(scoreDelta(r))}</td><td>${tag(statuses[statusOf(r)], r.feedback ? 'green' : 'gold')}</td><td>${btn('detail:' + r.id, icon('next'), 'tiny', `aria-label="${esc(r.id)} ayrıntısı"`)}</td></tr>`,
      )
      .join(''),
    'sessionRows',
  );
}
function narrowed() {
  return rows.filter(
    (r) => (MODE!=='native'||!courseFilter||courseGroup(r)===courseFilter) &&
      (!stage || statusOf(r) === stage) && r.id.includes(search.trim().toUpperCase()),
  );
}
function sliceTable() {
  const list = narrowed();
  return (
    sessionTable(list.slice(offset, offset + 20)) +
    `<div class="pager">${num(list.length)} oturum ${list.length > 20 ? btn('prev', 'Önceki', '', offset ? '' : 'disabled') + ' ' + (1 + offset / 20) + ' / ' + Math.ceil(list.length / 20) + ' ' + btn('next', 'Sonraki', '', offset + 20 >= list.length ? 'disabled' : '') : ''}</div>`
  );
}
function sessions() {
  const participation = MODE==='native'? `<select id="participation" aria-label="Ders katılımı">${options([['','Tüm oturumlar'],...Object.entries(courseLabels)],courseFilter)}</select>` : '';
  return section(
    'Oturum kayıtları',
    MODE==='native'?'Ön testi bitiren oturumlar listelenir. Ders katılımına göre filtrelediğinizde yalnızca iki testi de tamamlayanları görürsünüz.':'Sıra numarası ve kodun yalnızca son dört karakteri gösterilir.',
    `<div class="queries"><input type="search" id="search" placeholder="Oturum ara" aria-label="Oturum ara" value="${esc(search)}">${participation}<select id="stage" aria-label="Aşama">${options([['', 'Tüm aşamalar'], ...Object.entries(statuses)], stage)}</select></div><div id="records">${sliceTable()}</div>`,
    '',
    'tablebox',
  );
}
function meters(labels, counts, correct = -1) {
  const total = sum(counts);
  return `<div class="meters">${labels.map((t, i) => `<div><div class="meterheading"><span>${esc(t)} ${i === correct ? tag('Doğru', 'green') : ''}</span><b>${num(counts[i])} · ${pct(counts[i], total)}</b></div><div class="meter"><div style="width:${total ? (counts[i] * 100) / total : 0}%"></div></div></div>`).join('')}</div>`;
}
function answersFor(q, p = phase, list = rows) {
  return list
    .filter((r) => r[p] && r.order[p === 'pre' ? 0 : 1] === q.id[0])
    .map((r) => r[p].answers[Number(q.id.slice(1)) - 1]);
}
function questionBreakdown(q, list = rows) {
  return (
    `<h3>${esc(q.id)} · ${esc(q.title)}</h3>` +
    ['pre', 'post']
      .map((p) => {
        const a = answersFor(q, p, list);
        return (
          `<h4>${phases[p]} · ${a.length} yanıt</h4>` +
          (a.length
            ? meters(
                q.choices,
                q.choices.map((_, i) => a.filter((v) => v === i).length),
                q.correct,
              )
            : '<p>Bu formda yanıt yok.</p>')
        );
      })
      .join('')
  );
}
function questions() {
  const items = book.items.filter((q) => q.id[0] === (book.count === 5 ? 'S' : set));
  const details = items.map((q) => {
    const a = answersFor(q),
      right = a.filter((x) => x === q.correct).length,
      unsure = a.filter((x) => x === 3).length;
    return { q, n: a.length, right, unsure, wrong: a.length - right - unsure };
  });
  const body = details
    .map(
      ({ q, n, right, unsure, wrong }) =>
        `<tr><td>${q.id}</td><td class="question">${btn('q:' + q.id, esc(q.title), 'link')}</td><td>${n}</td><td>${right}</td><td>${wrong}</td>${book.count === 10 ? `<td>${unsure}</td>` : ''}<td><strong>${pct(right, n)}</strong></td></tr>`,
    )
    .join('');
  return section(
    'Soru bazında başarı',
    'Her soru için seçenek dağılımını görmek üzere metne tıklayın.',
    `<div class="queries">${switcher('phase', { pre: 'Ön test', post: 'Son test' }, phase)}${book.count === 10 ? switcher('set', { A: 'A formu', B: 'B formu' }, set) : ''}</div>` +
      table(
        [
          'Kod',
          'Soru',
          'Yanıt',
          'Doğru',
          'Yanlış',
          ...(book.count === 10 ? ['Emin değil'] : []),
          'Başarı',
        ],
        body,
      ),
    '',
    'tablebox',
  );
}
function people() {
  function by(field, title) {
    const labels = [...new Set(rows.map((r) => r[field]))].sort();
    return section(
      title,
      '',
      rows.length
        ? meters(
            labels,
            labels.map((t) => rows.filter((r) => r[field] === t).length),
          )
        : blank('Henüz veri yok.'),
    );
  }
  const days = [...new Set(rows.map(rowDay))].sort().reverse();
  const dayTable = days
    .map((day) => {
      const list = rows.filter((r) => rowDay(r) === day),
        couples = list.filter((r) => r.post);
      return `<tr><td>${day.split('-').reverse().join('.')}</td><td>${list.length}</td><td>${couples.length}</td><td>${pct(couples.length, list.length)}</td><td>${list.filter((r) => r.feedback).length}</td><td>${couples.length ? change(avg(couples, 'post') - avg(couples, 'pre')) : '—'}</td></tr>`;
    })
    .join('');
  return (
    `<p class="explain">Her geçerli ön test bir oturumu başlatır. Aynı kişi farklı kodlarla katılabilir. Yaş ve cihaz bilgileri isteğe bağlıdır. Site ziyaretleri ölçülmez.</p>
    <div class="halves">${by('age', 'Yaş grubu')}${by('device', 'Cihaz türü')}</div>` +
    section(
      'Günlük katılım',
      'Ön testin gönderildiği güne göre gruplanır.',
      days.length
        ? table(['Tarih', 'Ön test', 'Son test', 'Tamamlama', 'Geri bildirim', 'Puan farkı'], dayTable)
        : blank('Katılım kaydı yok.'),
      '',
      'tablebox',
    )
  );
}
function opinions() {
  if (!feedback.length)
    return section(
      'Eğitim değerlendirmesi',
      '',
      blank(
        'Eşleşmiş geri bildirim yok.',
        book.data[group].unpaired?.count
          ? 'Veri kontrolünde ' + book.data[group].unpaired.count + ' eşleşmeyen form var.'
          : 'Son testten sonra gönderilen geçerli formlar burada görünür.',
      ),
      btn('page:db', 'Kayıtları kontrol et', 'link'),
    );
  return `<div class="halves">${book.feedback
    .map(([title, choices], i) =>
      section(
        esc(title),
        feedback.length + ' yanıt',
        meters(
          choices,
          choices.map((_, j) => feedback.filter((r) => r.feedback.answers[i] === j).length),
        ),
      ),
    )
    .join('')}</div>`;
}
function control() {
  if(MODE==='native')return nativeQuality();
  const { raw, issues: excluded, sessions: s, unpaired } = book.data[group];
  const unpairedBlock = unpaired?.count
    ? section(
        'Eşleşmeyen geri bildirimler',
        unpaired.count +
          ' form için öncesinde geçerli bir son test yok. Bu yanıtlar ana göstergelere dahil edilmedi.',
        book.feedback
          .map(
            ([title, choices], i) =>
              `<details><summary>${esc(title)}</summary>${meters(choices, unpaired.counts[i])}</details>`,
          )
          .join(''),
        '',
        'unpaired',
      )
    : '';
  const valid = [s.length, s.filter((r) => r.post).length, s.filter((r) => r.feedback).length];
  const formCounts = Object.entries(phases)
    .map(
      ([k, t], i) =>
        `<tr><td>${t}</td><td>${raw[k]}</td><td>${valid[i]}</td><td>${raw[k] - valid[i]}</td></tr>`,
    )
    .join('');
  return (
    section(
      'Form kontrolü',
      'Seçili sürüm ve oturum türündeki tüm yanıtlar. Tarih ve katılımcı filtreleri uygulanmaz.',
      table(['Aşama', 'Gelen', 'Kabul edilen', 'Dışlanan'], formCounts),
      '',
      'tablebox',
    ) +
    `<div class="halves">${section(
      'Dışlanma nedenleri',
      sum(Object.values(excluded)) + ' kayıt',
      `<dl>${Object.entries(issues)
        .map(([k, t]) => `<div><dt>${t}</dt><dd>${excluded[k]}</dd></div>`)
        .join(
          '',
        )}</dl><p>Sürüm genelinde geçersiz kod bulunan ${book.invalid} yanıt bir gruba atanamadı.</p>`,
    )}
    ${section('Eksik adımlar', 'Geçerli oturumlar', `<dl><div><dt>Son test bekleyen</dt><dd>${valid[0] - valid[1]}</dd></div><div><dt>Geri bildirim bekleyen</dt><dd>${valid[1] - valid[2]}</dd></div><div><dt>Tüm adımları bitiren</dt><dd>${valid[2]}</dd></div></dl><p>Her kod için doğru sıradaki ilk geçerli yanıt alınır. Puan değişimi, iki testin de tamamlandığı oturumların ortalama farkıdır.</p>`)}
    </div>` +
    unpairedBlock +
    section(
      'Google Sheets',
      'Tablolar yalnızca erişim izni olan hesaplarda açılır.',
      sources(),
      btn('sources', 'Kaynakları yönet', 'link'),
    )
  );
}
function sources() {
  return dataset.books
    .map(
      (b) =>
        `<div class="book">${srcLink(b)}<p>${date(b.at || dataset.at)}</p><div>${Object.keys(cohorts)
          .map((k) => btn('book:' + b.version + ':' + k, cohorts[k] + ' · ' + b.data[k].sessions.length))
          .join('')}</div></div>`,
    )
    .join('');
}
function detail(r) {
  return (
    `<p>${esc(r.age)} · ${esc(r.device)} · ${book.count === 10 ? r.order.split('').join(' → ') : '5 soru'}</p>
    <dl>${Object.entries(phases)
      .map(
        ([p, t]) =>
          `<div><dt>${t}</dt><dd>${r[p] ? date(r[p].at) + (p === 'feedback' ? '' : ' · ' + r[p].score + ' puan') : 'Bekliyor'}</dd></div>`,
      )
      .join('')}</dl>` +
    (MODE==='native'?courseTimeDetail(r):'') +
    ['pre', 'post']
      .filter((p) => r[p])
      .map(
        (p) =>
          `<details><summary>${phases[p]} · ${r[p].score} puan</summary>${questionList(r, p)
            .map((q, i) => {
              const a = r[p].answers[i];
              return `<h4>${q.id} · ${esc(q.title)}</h4><p>${tag(a === q.correct ? 'Doğru' : a === 3 ? 'Kararsız' : 'Yanlış', a === q.correct ? 'green' : 'gold')} ${esc(q.choices[a])}</p>${a !== q.correct ? `<p>Doğru yanıt · ${esc(q.choices[q.correct])}</p>` : ''}`;
            })
            .join('')}</details>`,
      )
      .join('') +
    (r.feedback
      ? `<details><summary>Geri bildirim</summary>${book.feedback.map(([t, c], i) => `<h4>${esc(t)}</h4><p>${esc(c[r.feedback.answers[i]])}</p>`).join('')}</details>`
      : '')
  );
}

const dialog = $('#popup');
function show(title, body) {
  dialog.innerHTML = `<header><h2 id="dialog-title">${esc(title)}</h2>${btn('close', icon('close'), 'tiny', 'aria-label="Kapat"')}</header><div class="inside">${body}</div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function filters() {
  const menu = (field, title) =>
    `<label>${title}<select name="${field}">${options([['', 'Tümü'], ...[...new Set(allRows.map((r) => r[field]))].sort().map((v) => [v, v])], period[field])}</select></label>`;
  show(
    'Filtreler',
    `<p>Ön testin gönderildiği tarihe göre filtreleyin. İki tarih de dahildir.</p><form id="filters">
    <label>Başlangıç<input name="start" type="date" value="${period.start || ''}"></label>
    <label>Bitiş<input name="end" type="date" value="${period.end || ''}"></label>
    ${menu('age', 'Yaş grubu')}${menu('device', 'Cihaz türü')}${book.count === 10 ? menu('order', 'Test sırası') : ''}
    <div class="actions">${btn('reset', 'Temizle')}<button class="primary">Uygula</button></div></form>`,
  );
  $('#filters').onsubmit = (e) => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    if (values.start && values.end && values.start > values.end) {
      const input = $('[name="end"]');
      input.setCustomValidity('Bitiş, başlangıçtan önce olamaz.');
      input.reportValidity();
      input.oninput = $('[name="start"]').oninput = () => input.setCustomValidity('');
      return;
    }
    period = values;
    dialog.close();
    offset = 0;
    render();
  };
}
function manage() {
  const action =
    MODE === 'local'
      ? `<p>Google Sheets’te Dosya → İndir → Microsoft Excel (.xlsx) ile güncel tabloyu indirin. İçe aktarma yalnızca bu bilgisayardaki ilgili sürümü değiştirir.</p>
    <label class="upload">Güncel Excel dosyası<input id="xlsx" type="file" accept=".xlsx"></label>${btn('upload', icon('upload') + 'Kopyayı güncelle', 'primary')}`
      : MODE === 'sheets'
        ? btn('reload', 'Tabloları yeniden oku', 'primary')
        : MODE === 'hosted' ? '<p>Panel, son yayınlanan tablo kopyasını gösterir. Yeni yanıtları kontrol etmek için tablonun bağlantısını açın.</p>' : '<p>Bu dosya çevrimdışı bir kopyadır. Yeni yanıtları almak için yerel panelden güncel Excel dosyasını içe aktarın.</p>';
  show('Veri kaynakları', sources() + action + '<p id="message" role="status"></p>');
}
function notify(s) {
  $('#status').textContent = s;
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => ($('#status').textContent = ''), 4500);
}
async function upload() {
  const file = $('#xlsx').files[0];
  if (!file || !file.name.toLowerCase().endsWith('.xlsx') || file.size > 12 * 1024 ** 2) {
    $('#message').textContent = 'En fazla 12 MB boyutunda bir .xlsx tablosu seçin.';
    return;
  }
  const button = $('[data-act=upload]');
  button.disabled = true;
  const msg = $('#message');
  msg.textContent = 'Tablo doğrulanıyor…';
  try {
    const res = await fetch('./load', { method: 'POST', headers: { 'X-Panel': 'xlsx' }, body: file });
    if (!res.ok) throw Error();
    const data = await res.json();
    if (msg.isConnected) dialog.close();
    offset = 0;
    period = {};
    search = stage = '';
    init(data, true);
    notify('Tablo okundu. Yerel ve çevrimdışı kopyalar güncellendi.');
  } catch {
    msg.textContent = 'Dosya okunamadı. Tam bir proje tablosu seçin. Yerel veriler korunuyor.';
  } finally {
    button.disabled = false;
  }
}
function sheetRead() {
  dialog.close();
  const fail = () => {
    $('#main').innerHTML =
      '<h2>Tablolar okunamadı</h2><p>İki Google Sheets tablosu için okuma izninizi kontrol edin.</p>' +
      btn('reload', 'Tekrar dene');
  };
  $('#main').innerHTML = '<p role="status">Tablolar okunuyor…</p>';
  google.script.run
    .withFailureHandler(fail)
    .withSuccessHandler((s) => {
      offset = 0;
      init(s, !!dataset);
    })
    .panelRead();
}
function exportRows() {
  return page === 'list' ? narrowed() : page === 'db' ? allRows : rows;
}
function csv() {
  const fields = [
    'Sürüm',
    'Tür',
    MODE==='native'?'Oturum':'Oturum (maskeli)',
    ...(MODE==='native'?['Sınıf kodu','Sınıf','Tamamlanan ders','Ders katılımı','Toplam ders sn',...timedLessons.map(([,title])=>title+' sn'),...book.items.map(q=>q.id+' sn')]:[]),
    'Yaş',
    'Cihaz',
    'Sıra',
    'Ön test zamanı',
    'Ön test',
    'Son test zamanı',
    'Son test',
    'Puan farkı',
    'Durum',
    'Geri bildirim zamanı',
    ...book.feedback.map((q) => q[0]),
    ...book.items.map((q) => q.id + ' · ' + q.title),
  ];
  const data = exportRows().map((r) => [
    book.version,
    cohorts[group],
    r.id,
    ...(MODE==='native'?[r.room,classNameFor(r.room),r.progress,courseLabels[courseGroup(r)]||'',courseTotal(r),...timedLessons.map(([id])=>lessonSeconds(r,id)),...book.items.map(q=>r.timings[q.id])]:[]),
    r.age,
    r.device,
    r.order,
    r.pre.at,
    r.pre.score,
    r.post?.at,
    r.post?.score,
    scoreDelta(r),
    statuses[statusOf(r)],
    r.feedback?.at,
    ...book.feedback.map((q, i) => (r.feedback ? q[1][r.feedback.answers[i]] : '')),
    ...book.items.map((q) => {
      const i = Number(q.id.slice(1)) - 1;
      if (book.count === 5)
        return [r.pre, r.post]
          .filter(Boolean)
          .map((t) => q.choices[t.answers[i]])
          .join(' → ');
      const part = r.order[0] === q.id[0] ? r.pre : r.post;
      return part ? q.choices[part.answers[i]] : '';
    }),
  ]);
  saveCSV(fields, data, 'Olcum');
}
function saveCSV(fields, data, prefix) {
  const quoted = (v) => {
    let s = String(v ?? '');
    if (typeof v === 'string' && /^\s*[=+\-@]/.test(s)) s = "'" + s;
    return '"' + s.replaceAll('"', '""') + '"';
  };
  const text = [fields, ...data].map((line) => line.map(quoted).join(';')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\uFEFF', text], { type: 'text/csv;charset=utf-8' }));
  a.download = prefix + '-' + book.version + '-' + group + '.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function changeScope(version, key) {
  book = dataset.books.find((b) => b.version === version);
  group = key;
  search = stage = '';
  period = {};
  offset = 0;
  set = 'A';
}
document.addEventListener('input', (e) => {
  if (e.target.id === 'search') {
    search = e.target.value;
    offset = 0;
    $('#records').innerHTML = sliceTable();
  }
});
document.addEventListener('change', (e) => {
  if (Object.hasOwn(analyticsSelect, e.target.id)) {
    const id = e.target.id;
    analyticsSelect[id](e.target.value);
    render();
    $('#' + id)?.focus({ preventScroll: true });
    return;
  }
  if (e.target.id === 'version') {
    if(MODE==='native'){classCode='';return getNative({action:'read',rev:Number(e.target.value)})}
    changeScope(e.target.value, group);
    render();
    $('#version').focus();
  }
  if (MODE==='native' && e.target.id === 'participation') {
    courseFilter=e.target.value;
    stage=$('#stage').value='';
    offset=0;
    $('#records').innerHTML=sliceTable();
  }
  if (e.target.id === 'stage') {
    stage = e.target.value;
    offset = 0;
    $('#records').innerHTML = sliceTable();
  }
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]');
  if (!b) return;
  const [action, x, y] = b.dataset.act.split(':');
  switch (action) {
    case 'courseList':
      if(MODE!=='native'||!Object.hasOwn(courseLabels,x))return;
      courseFilter=x;
      page='list';
      offset=0;
      search=stage='';
      render();
      window.scrollTo(0,0);
      return $('#participation').focus({preventScroll:true});
    case 'courseCSV':
      dialog.close();
      return courseExport();
    case 'page':
      if(MODE==='native')courseFilter='';
      page = x;
      offset = 0;
      search = stage = '';
      window.scrollTo(0, 0);
      break;
    case 'heatMetric':
      heatMetric = x;
      break;
    case 'heat':
      return inspectHeat(Number(x), Number(y));
    case 'analyticsTab':
      analyticsTab = x;
      break;
    case 'rankPhase':
      rankPhase = x;
      break;
    case 'unit':
      unit = x;
      break;
    case 'bin':
      return inspectBin(Number(x));
    case 'move':
      return inspectSubset(
        movementLabels[x],
        pairs.filter((r) => Math.sign(scoreDelta(r)) === [1, 0, -1][x]),
      );
    case 'cell':
      return inspectCell(Number(x), Number(y));
    case 'allRanks':
      return inspectRanks();
    case 'timeGroup': {
      const g = trendGroups()[Number(x)];
      return inspectSubset(formatPeriod(g.label), g.subset);
    }
    case 'compare': {
      const g = comparisonGroups()[Number(x)];
      return inspectSubset(namedGroup(g.label), g.subset);
    }
    case 'pending':
      return inspectSubset(
        'Eksik adımlar',
        rows.filter((r) => !r.feedback),
      );
    case 'exportAnalysis':
      dialog.close();
      return exportAnalysis();
    case 'phase':
      phase = x;
      break;
    case 'set':
      set = x;
      break;
    case 'group':
      changeScope(book.version, x);
      break;
    case 'version':
      changeScope(x, group);
      break;
    case 'book':
      dialog.close();
      changeScope(x, y);
      if (page !== 'analytics') page = 'home';
      window.scrollTo(0, 0);
      break;
    case 'next':
      offset += 20;
      break;
    case 'prev':
      offset = Math.max(0, offset - 20);
      break;
    case 'close':
      return dialog.close();
    case 'detail':
      return show('Oturum ' + x, detail(rows.find((r) => r.id === x)));
    case 'skill':
      return show(
        book.skills[x],
        '<p>Yalnızca eşleşmiş oturumlar</p>' +
          book.items
            .filter((q) => q.skill === Number(x))
            .map((q) => questionBreakdown(q, pairs))
            .join(''),
      );
    case 'q':
      return show('Seçenek dağılımı', questionBreakdown(book.items.find((q) => q.id === x)));
    case 'filters':
      return filters();
    case 'reset':
      dialog.close();
      period = {};
      offset = 0;
      break;
    case 'export':
      if(page==='activity'){
        const tables=[...document.querySelectorAll('#main table')];
        if(!tables.length)return window.print();
        const data=tables.flatMap((table,i)=>[...(i?[[]]:[]),...[...table.rows].map(row=>[...row.cells].map(c=>c.innerText))]);
        return saveCSV(['Etkinlik analizi',book.version,group],data,'Etkinlik');
      }
      if(page==='courses')return show('Ders katılımı raporu',
        `<p>Seçili filtrelere göre üç grubun özetini oturum kodları olmadan indirebilirsiniz.</p><div class="actions">
          ${btn('courseCSV',icon('download')+' Karşılaştırma CSV','primary',courseReport(rows).count?'':'disabled')}
          ${btn('print',icon('print')+' Yazdır / PDF')}</div>`);
      if (page === 'analytics' && rows.length)
        return show(
          'Analiz raporu',
          `<p>${cohorts[group]} · ${book.count} soru · ${rows.length} oturum</p><p>${{ learn: 'Ön ve son test için soru bazında sonuçları', time: 'Seçili dönemlere göre katılım ve puan değişimini', groups: 'Seçili gruplara göre katılım ve puan değişimini' }[analyticsTab]} CSV olarak indirebilirsiniz. Toplu rapor oturum kodu içermez.</p><div class="actions">${btn('exportAnalysis', icon('download') + 'Analiz CSV', 'primary')}${btn('print', icon('print') + 'Grafikleri yazdır / PDF')}${btn('csv', 'Maskeli oturumları indir')}</div>`,
        );

      return show(
        'Raporu indir',
        `<p>${cohorts[group]} · ${book.count} soru · ${exportRows().length} oturum</p><p>CSV dosyası seçili oturumların maskeli sonuçlarını ve yanıtlarını içerir. Dosyayı yalnızca proje ekibiyle paylaşın.</p><div class="actions">${btn('csv', icon('download') + 'CSV indir', 'primary', exportRows().length ? '' : 'disabled')}${btn('print', icon('print') + 'Ekranı yazdır / PDF')}</div>`,
      );
    case 'csv':
      dialog.close();
      return csv();
    case 'print':
      dialog.close();
      return window.print();
    case 'sources':
      if(MODE==='native')return getNative({action:'read',rev:currentRev()});
      return manage();
    case 'upload':
      return upload();
    case 'reload':
      return sheetRead();
  }
  render();
  if (action === 'page') $('#main').focus({ preventScroll: true });
  else document.querySelector('[data-act="' + b.dataset.act + '"]')?.focus({ preventScroll: true });
});
window.addEventListener('hashchange', () => {
  if (MODE !== 'sheets') {
    page = location.hash === '#analiz' ? 'analytics' : 'home';
    render();
  }
});
if (MODE === 'sheets') sheetRead();
else if(MODE!=='native')init(INITIAL);
