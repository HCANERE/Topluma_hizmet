// Shared calculations for the charts, drill-down tables and aggregate export.
// A and B questions with the same position measure the same skill in the two forms.
function summariseGroup(list) {
  const matched = list.filter((r) => r.post);
  const reviews = matched.filter((r) => r.feedback);
  const deltas = matched.map(scoreDelta).sort((a, b) => a - b);
  const n = matched.length;
  const mid = Math.floor(n / 2);
  const positive = reviews.filter((r) => r.feedback.answers[0] < 2).length;
  return {
    total: list.length,
    n,
    reviews: reviews.length,
    positive,
    pre: avg(matched, 'pre'),
    post: avg(matched, 'post'),
    mean: n ? sum(deltas) / n : null,
    median: n ? (deltas[mid] + deltas[Math.floor((n - 1) / 2)]) / 2 : null,
    movement: [1, 0, -1].map((sign) => deltas.filter((d) => Math.sign(d) === sign).length),
  };
}
function periodKey(day, unit) {
  if (unit === 'month') return day.slice(0, 7);
  if (unit !== 'week') return day;
  const d = new Date(day + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}
function partition(list, key) {
  const groups = new Map();
  for (const r of list) {
    const k = key(r);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(r);
  }
  return Array.from(groups, ([label, subset]) => ({ label, subset, ...summariseGroup(subset) })).sort(
    (a, b) => a.label.localeCompare(b.label, 'tr'),
  );
}
function scoreBins(list, matchedOnly) {
  const selected = matchedOnly ? list.filter((r) => r.post) : list;
  return ['0–19', '20–39', '40–59', '60–79', '80–100'].map((label, index) => {
    const at = (p) => selected.filter((r) => r[p] && Math.min(4, Math.floor(r[p].score / 20)) === index);
    return { label, pre: at('pre'), post: matchedOnly ? at('post') : [] };
  });
}
function transitionMatrix(matched, items, skill) {
  const count = items[0].choices.length === 4 ? 3 : 2;
  const grid = Array.from({ length: count }, () =>
    Array.from({ length: count }, () => ({ n: 0, topics: new Map() })),
  );
  const byID = new Map(items.map((q) => [q.id, q]));
  const kind = (a, q) => (a === q.correct ? 0 : a === 3 ? 2 : 1);
  for (const r of matched) {
    if (!r.post) continue;
    r.pre.answers.forEach((a, i) => {
      const q = byID.get(r.order[0] + (i + 1));
      if (skill !== 'all' && q.skill !== Number(skill)) return;
      const other = byID.get(r.order[1] + (i + 1));
      const cell = grid[kind(a, q)][kind(r.post.answers[i], other)];
      cell.n++;
      cell.topics.set(q.skill, (cell.topics.get(q.skill) || 0) + 1);
    });
  }
  return grid;
}
function rankItems(list, items, p, sortBy) {
  const result = items.map((q) => {
    const answers = answersFor(q, p, list);
    const n = answers.length;
    const correct = answers.filter((v) => v === q.correct).length;
    const unsure = answers.filter((v) => v === 3).length;
    const wrong = n - correct - unsure;
    const value = sortBy === 'wrong' ? wrong : sortBy === 'unsure' ? unsure : n - correct;
    return { q, n, correct, unsure, wrong, value, rate: n ? value / n : 0 };
  });
  return result
    .filter((x) => x.n)
    .sort((a, b) => b.rate - a.rate || b.n - a.n || a.q.id.localeCompare(b.q.id, 'tr', { numeric: true }));
}

const analyticTabs = { learn: 'Öğrenme', time: 'Katılım', groups: 'Karşılaştırma' };
const dimensions = { age: 'Yaş grubu', device: 'Cihaz türü', order: 'Test sırası' };
const measures = { mean: 'Puan değişimi', completion: 'Test tamamlama', feedback: 'Olumlu görüş' };
const units = { day: 'Gün', week: 'Hafta', month: 'Ay' };
const kinds = ['Doğru', 'Yanlış', 'Emin değilim'];
const movementLabels = ['Puanı yükseldi', 'Değişmedi', 'Puanı düştü'];
const rankLabels = { miss: 'Düşük başarı', wrong: 'Yanlış oranı', unsure: 'Kararsızlık' };
let analyticsTab = 'learn',
  topic = 'all',
  dimension = 'order',
  measure = 'mean',
  unit = 'day',
  timeMetric = 'total',
  rankMetric = 'miss',
  rankPhase = 'post',
  histMode = 'paired';
const actualDimension = () => (book.count === 5 && dimension === 'order' ? 'age' : dimension);
const actualRank = () => (book.count === 5 && rankMetric === 'unsure' ? 'miss' : rankMetric);
const actualPhase = () => (pairs.length ? rankPhase : 'pre');
const pairedHist = () => pairs.length > 0 && histMode === 'paired';
const choose = (id, title, values, current) =>
  `<label class="select"><select id="${id}" aria-label="${title}">${options(Object.entries(values), current)}</select>${icon('down')}</label>`;
const legendKey = (text, tone) => `<span><i class="${tone}"></i>${text}</span>`;
const chartLegend = (both = true) =>
  `<div class="keys">${legendKey('Ön test', 'first')}${both ? legendKey('Son test', 'last') : ''}</div>`;
const percent = (a, b) => (b ? (100 * a) / b : 0);
function learningSummary(s) {
  if (!s.n)
    return section(
      'Puan değişimi',
      'Eşleşen oturum yok',
      blank('İlk son test bekleniyor.', 'Ön testleri puan dağılımından inceleyebilirsiniz.'),
    );
  const lines = s.movement
    .map((v, i) =>
      btn(
        'move:' + i,
        `<i></i><span>${movementLabels[i]}</span><b>${num(v)}</b><em>${pct(v, s.n)}</em>${icon('next')}`,
        'move-item',
        v ? '' : 'disabled',
      ),
    )
    .join('');
  return section(
    'Puan değişimi',
    s.n + ' eşleşmiş oturum',
    `<div class="gain"><div><strong>${change(s.mean)}</strong><small>ortalama fark</small></div><div><strong>${change(s.median)}</strong><small>ortanca fark</small></div></div>
    <div class="strip" aria-hidden="true">${s.movement.map((n) => `<i style="width:${percent(n, s.n)}%"></i>`).join('')}</div>${lines}`,
    '',
    'movement',
  );
}
function histogram() {
  const paired = pairedHist();
  const bins = scoreBins(rows, paired);
  const max = Math.max(1, ...bins.flatMap((b) => [b.pre.length, b.post.length]));
  const label = paired ? 'eşleşmiş oturum' : 'ön test';
  const cap = paired ? pairs.length : rows.length;
  const bars = bins
    .map(({ label, pre, post }, i) => {
      const text = label + ' puan · Ön test ' + pre.length + (paired ? ' · Son test ' + post.length : '');
      return btn(
        'bin:' + i,
        [pre, ...(paired ? [post] : [])]
          .map(
            (list) =>
              `<i style="height:${percent(list.length, max)}%">${list.length ? `<b>${list.length}</b>` : ''}</i>`,
          )
          .join('') + `<span>${label}</span>`,
        'bucket',
        `title="${text}" aria-label="${text}" ${pre.length + post.length ? '' : 'disabled'}`,
      );
    })
    .join('');
  const ticks = Array.from(new Set([0, Math.round(max / 2), max]));
  return section(
    'Puan dağılımı',
    num(cap) + ' ' + label + ' · Puan aralığına göre oturum sayısı',
    chartLegend(paired) +
      `<div class="histogram">${ticks.map((n) => `<div class="h-tick" style="bottom:${percent(n, max)}%"><span>${n}</span></div>`).join('')}${bars}</div>` +
      `<div class="histnote">${paired ? 'Ortalama puan <b>' + num(avg(pairs, 'pre')) + '</b> ' + icon('arrow') + ' <b>' + num(avg(pairs, 'post')) + '</b>' : 'Ön test ortalaması <b>' + num(avg(rows, 'pre')) + '</b>'}</div>`,
    pairs.length
      ? choose(
          'histMode',
          'Puan dağılımı kapsamı',
          { paired: 'Test çiftleri', pre: 'Tüm ön testler' },
          histMode,
        )
      : '',
    'histbox',
  );
}
function matrix() {
  const actions = choose(
    'topic',
    'Yanıt geçişlerinde konu',
    Object.fromEntries([['all', 'Tüm konular'], ...book.skills.map((s, i) => ['s' + i, s])]),
    topic === 'all' ? 'all' : 's' + topic,
  );
  if (!pairs.length)
    return section('Yanıt geçişleri', '', blank('Henüz karşılaştırılacak yanıt çifti yok.'));
  const grid = transitionMatrix(pairs, book.items, topic);
  const all = sum(grid.flatMap((row) => row.map((c) => c.n)));
  const labels = kinds.slice(0, grid.length);
  const gridHTML = `<div class="matrix" style="--cols:${grid.length}"><small>Ön ↓ &nbsp; Son →</small>${labels.map((l) => `<b>${l}</b>`).join('')}${grid
    .map((r, i) => {
      const total = sum(r.map((c) => c.n));
      return (
        `<b>${labels[i]}</b>` +
        r
          .map((c, j) => {
            const text = labels[i] + ' → ' + labels[j] + ' · ' + c.n + ' / ' + total + ' yanıt';
            const shade = total ? Math.ceil((c.n * 4) / total) : 0;
            return btn(
              'cell:' + i + ':' + j,
              `<strong>${num(c.n)}</strong><small>${pct(c.n, total)}</small>`,
              'tile shade' + shade,
              `aria-label="${text}" title="${text}" ${c.n ? '' : 'disabled'}`,
            );
          })
          .join('')
      );
    })
    .join('')}</div>`;
  const note =
    book.count === 10
      ? 'İki formdaki eşdeğer sorular karşılaştırılır.'
      : 'Aynı sorudaki yanıtlar karşılaştırılır.';
  return section(
    'Yanıt geçişleri',
    num(all) + ' yanıt çifti · ' + pairs.length + ' oturum',
    gridHTML + `<p>Yüzdeler her satırdaki ön test yanıtları üzerinden hesaplanır. ${note}</p>`,
    actions,
    'matrixbox',
  );
}
function ranking() {
  const p = actualPhase(),
    metric = actualRank();
  const ranks = rankItems(rows, book.items, p, metric);
  const controls = choose(
    'ranking',
    'Sıralama ölçütü',
    book.count === 10 ? rankLabels : { miss: rankLabels.miss, wrong: rankLabels.wrong },
    metric,
  );
  const top = ranks
    .slice(0, 5)
    .map(({ q, n, wrong, unsure, correct }) =>
      btn(
        'q:' + q.id,
        `<b>${q.id}</b><span>${esc(book.skills[q.skill])}<span class="strip"><i style="width:${percent(correct, n)}%"></i><i style="width:${percent(wrong, n)}%"></i><i style="width:${percent(unsure, n)}%"></i></span></span>
    <strong>${pct(metric === 'wrong' ? wrong : metric === 'unsure' ? unsure : correct, n)}<small>${n} yanıt</small></strong>${icon('next')}`,
        'rank-row',
        `title="${esc(q.title)}" aria-label="${q.id} · ${esc(q.title)} · ${correct} doğru, ${wrong} yanlış, ${unsure} kararsız"`,
      ),
    )
    .join('');
  const description = {
    miss: 'En düşük doğru oranı',
    wrong: 'En yüksek yanlış oranı',
    unsure: 'En yüksek kararsızlık oranı',
  }[metric];
  return section(
    'Soru sıralaması',
    description + ' · İlk ' + Math.min(5, ranks.length),
    `<div class="ranktools">${pairs.length ? switcher('rankPhase', { pre: 'Ön test', post: 'Son test' }, p) : tag('Ön test', 'blue')}${btn('allRanks', 'Tümü (' + ranks.length + ') ' + icon('arrow'), 'link')}</div>` +
      top +
      `<div class="keys">${legendKey('Doğru', 'last')}${legendKey('Yanlış', 'incorrect')}${book.count === 10 ? legendKey('Emin değilim', 'uncertain') : ''}</div>`,
    controls,
    'ranking',
  );
}
function learningAnalysis() {
  return `<div class="analysis-grid upper">${histogram()}${learningSummary(summariseGroup(rows))}</div>
  <div class="analysis-grid">${matrix()}${ranking()}</div>`;
}

function formatPeriod(key) {
  return new Date((key.length === 7 ? key + '-01' : key) + 'T00:00:00Z').toLocaleDateString('tr-TR', {
    day: key.length === 7 ? undefined : 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
const trendGroups = () => partition(rows, (r) => periodKey(rowDay(r), unit));
const comparisonGroups = () => partition(rows, (r) => r[actualDimension()]);
const namedGroup = (v) => ({ AB: 'A → B', BA: 'B → A' })[v] || v;
const statsHead = [
  'Ön test',
  'Son test',
  'Tamamlama',
  'Ön ort.',
  'Son ort.',
  'Puan farkı',
  'Ortanca fark',
  'Geri bildirim',
  'Olumlu',
];
const groupStats = (s) => [
  s.total,
  s.n,
  pct(s.n, s.total),
  num(s.pre),
  num(s.post),
  change(s.mean),
  change(s.median),
  s.reviews,
  pct(s.positive, s.reviews),
];
function statsTable(list, field, label, action) {
  return section(
    'Ayrıntılı sonuçlar',
    'Ortalamalar ve farklar yalnızca eşleşmiş oturumlardan hesaplanır.',
    table(
      [field, ...statsHead],
      list
        .map(
          (s, i) =>
            `<tr><td>${btn(action + ':' + i, esc(label(s.label)), 'link')}</td>${groupStats(s)
              .map((v) => `<td>${v}</td>`)
              .join('')}</tr>`,
        )
        .join(''),
    ),
    '',
    'tablebox',
  );
}
function flowChart(s) {
  const counts = [s.total, s.n, s.reviews];
  const body = counts
    .map((count, i) => {
      const prev = i ? counts[i - 1] : count;
      return `<div class="flowstep"><span>${Object.values(phases)[i]}<b>${count} / ${s.total}</b></span>
      <div class="flow-track"><i style="width:${percent(count, s.total)}%"></i></div>
      <small>${i ? (prev === count ? (prev ? 'Kayıp yok' : 'Önceki adımda kayıt yok') : num(prev - count) + ' oturum bu adıma geçmedi') : 'Geçerli başlangıçlar'}<b>${pct(count, s.total)}</b></small></div>`;
    })
    .join('');
  return section(
    'Katılım akışı',
    'Başlangıçtan geri bildirime',
    body +
      btn(
        'pending',
        'Eksik adımları gör ' + icon('arrow'),
        'link',
        s.total === s.reviews ? 'disabled' : '',
      ),
    '',
    'flowbox',
  );
}
function timeAnalysis() {
  const list = trendGroups(),
    s = summariseGroup(rows);
  const paired = timeMetric === 'points';
  const ceiling = paired ? 100 : list.reduce((n, r) => Math.max(n, r.total), 1);
  const labels = paired ? ['Ön ortalama', 'Son ortalama'] : ['Ön test', 'Son test', 'Geri bildirim'];
  const note = unit === 'week' ? 'Haftanın ilk günü pazartesidir.' : '';
  const columns = list
    .map((r, i) => {
      const vals = paired ? [r.pre, r.post] : [r.total, r.n, r.reviews];
      const title =
        formatPeriod(r.label) + ' · ' + labels.map((l, j) => l + ' ' + num(vals[j])).join(' · ');
      const html =
        vals[0] === null
          ? '<em>Çift yok</em>'
          : vals.map((v) => `<i style="height:${percent(v, ceiling)}%"><b>${num(v)}</b></i>`).join('');
      return btn(
        'timeGroup:' + i,
        html + `<span>${formatPeriod(r.label)}</span>`,
        'bucket',
        `title="${title}" aria-label="${title}"`,
      );
    })
    .join('');
  const content = `<div class="keys">${labels.map((l, i) => legendKey(l, ['first', 'last', 'uncertain'][i])).join('')}</div>
    <div class="timeline-window" tabindex="0" aria-label="Dönemler"><div class="timeline" style="min-width:${list.length * 135}px">${columns}</div></div>
    <p>Oturumlar ön test tarihine göre gruplanır. Yalnızca kayıt bulunan dönemler gösterilir. ${note}</p>`;
  return (
    `<div class="analysis-grid upper">${section(
      'Dönemlere göre sonuçlar',
      list.length + ' dönem · ' + (paired ? 'Eşleşmiş çiftlerin ortalama puanı' : 'Oturum sayısı'),
      content,
      choose('timeMetric', 'Zaman grafiği ölçütü', { total: 'Katılım', points: 'Puanlar' }, timeMetric),
      list.length <= 4 ? 'timebox brief' : 'timebox',
    )}${flowChart(s)}</div>` +
    statsTable(list, unit === 'week' ? 'Hafta başı' : 'Dönem', formatPeriod, 'timeGroup')
  );
}
function comparisonAnalysis() {
  const list = comparisonGroups(),
    d = actualDimension();
  const paired = measure === 'mean';
  const legend = paired ? chartLegend() : '';
  const desc = {
    mean: 'Her grupta aynı oturumların ön ve son test ortalamaları.',
    completion: 'Son testi tamamlayanların geçerli ön testlere oranı.',
    feedback: 'Eğitimi açıklayıcı veya çok açıklayıcı bulanların geçerli görüşlere oranı.',
  }[measure];
  const lines = list
    .map((s, i) => {
      const counts = measure === 'completion' ? [s.n, s.total] : [s.positive, s.reviews];
      const complete = paired ? s.n : counts[1];
      const data = paired ? [s.pre, s.post] : [percent(...counts)];
      const sub = paired ? s.n + ' / ' + s.total + ' test çifti' : counts.join(' / ') + ' yanıt';
      return btn(
        'compare:' + i,
        `<span class="gname">${esc(namedGroup(s.label))}<small>${sub}</small></span><span class="tracks">${complete ? data.map((v, j) => `<span><span class="flow-track"><i class="${paired && j === 0 ? 'first' : 'last'}" style="width:${v}%"></i></span><b>${paired ? num(v) : ''}</b></span>`).join('') : '<small>Yeterli kayıt yok</small>'}</span>
    <strong>${paired ? change(s.mean) : pct(...counts)}<small>${paired ? 'puan farkı' : 'oran'}</small></strong>${icon('next')}`,
        'comp-row',
      );
    })
    .join('');
  return (
    section(
      dimensions[d] + ' karşılaştırması',
      desc,
      legend +
        lines +
        (list.some((g) => g.total < 5)
          ? '<p>En az bir grupta beşten az oturum var. Oranları grup büyüklükleriyle birlikte değerlendirin.</p>'
          : '') +
        (list.length < 2 ? '<p>Tek grup var. Gruplar arası fark için en az iki grup gerekir.</p>' : ''),
      choose('measure', 'Karşılaştırma ölçütü', measures, measure),
      'comparebox',
    ) +
    (pairs.length ? heatmap(list) : '') +
    statsTable(list, dimensions[d], namedGroup, 'compare')
  );
}
function analytics() {
  const top = `<div class="anav">${switcher('analyticsTab', analyticTabs, analyticsTab)}
    ${analyticsTab === 'time' ? switcher('unit', units, unit) : analyticsTab === 'groups' ? choose('dimension', 'Karşılaştırma grubu', book.count === 10 ? dimensions : { age: dimensions.age, device: dimensions.device }, actualDimension()) : `<span>${rows.length} oturum <b>·</b> ${pairs.length} eşleşmiş çift</span>`}</div>`;
  const content = rows.length
    ? { learn: learningAnalysis, time: timeAnalysis, groups: comparisonAnalysis }[analyticsTab]()
    : section(
        'Analiz için kayıt yok',
        '',
        blank(
          'Bu seçimde geçerli ön test bulunamadı.',
          'Filtreleri veya ölçüm sürümünü değiştirebilirsiniz.',
        ),
      );
  return `<div class="analysis">${top}${content}</div>`;
}
function inspectSubset(title, list) {
  const s = summariseGroup(list);
  show(
    title,
    `<p>${s.total} oturum · ${s.n} eşleşmiş çift · ${s.reviews} geri bildirim</p>` +
      (s.n
        ? `<p>Eşleşen oturumlarda ortalama puan ${num(s.pre)} → ${num(s.post)} · Fark ${change(s.mean)}</p>`
        : '') +
      (list.length > 50 ? '<p>En yeni 50 oturum gösteriliyor.</p>' : '') +
      sessionTable(list.slice(0, 50)),
  );
}
function inspectCell(i, j) {
  const cell = transitionMatrix(pairs, book.items, topic)[i][j];
  const entries = Array.from(cell.topics);
  show(
    kinds[i] + ' → ' + kinds[j],
    `<p>Bu geçişin görüldüğü ${cell.n} yanıt çiftinin konulara göre dağılımı</p>` +
      meters(
        entries.map(([k]) => book.skills[k]),
        entries.map(([, v]) => v),
      ),
  );
}
function inspectRanks() {
  const p = actualPhase();
  const items = rankItems(rows, book.items, p, actualRank());
  show(
    phases[p] + ' · ' + rankLabels[actualRank()],
    `<p>Seçenekleri görmek için soru koduna basın.</p>` +
      table(
        ['Kod', 'Yanıt', 'Doğru', 'Yanlış', ...(book.count === 10 ? ['Emin değil'] : [])],
        items
          .map(
            (v) =>
              `<tr><td>${btn('q:' + v.q.id, v.q.id, 'link')}</td><td>${v.n}</td><td>${pct(v.correct, v.n)}</td><td>${pct(v.wrong, v.n)}</td>${book.count === 10 ? `<td>${pct(v.unsure, v.n)}</td>` : ''}</tr>`,
          )
          .join(''),
      ),
  );
}
function inspectBin(i) {
  const bin = scoreBins(rows, pairedHist())[i];
  show(
    bin.label + ' puan',
    `<h3>Ön test · ${bin.pre.length} oturum</h3>${bin.pre.length ? sessionTable(bin.pre.slice(0, 50)) : ''}` +
      (pairedHist()
        ? `<h3>Son test · ${bin.post.length} oturum</h3>${bin.post.length ? sessionTable(bin.post.slice(0, 50)) : ''}`
        : '') +
      (Math.max(bin.pre.length, bin.post.length) > 50
        ? '<p>Her aşama için en yeni 50 oturum gösteriliyor.</p>'
        : ''),
  );
}
const analyticsSelect = {
  histMode: (v) => (histMode = v),
  topic: (v) => (topic = v === 'all' ? v : v.slice(1)),
  ranking: (v) => (rankMetric = v),
  timeMetric: (v) => (timeMetric = v),
  dimension: (v) => (dimension = v),
  measure: (v) => (measure = v),
};
function exportAnalysis() {
  const time = analyticsTab === 'time';
  const dim = actualDimension();
  const names = { start: 'Başlangıç', end: 'Bitiş', age: 'Yaş', device: 'Cihaz', order: 'Sıra' };
  const filters =
    Object.entries(period)
      .filter(([, v]) => v)
      .map(([k, v]) => names[k] + ' ' + v)
      .join(' · ') || 'Tümü';
  let title, fields, data;
  if (analyticsTab === 'learn') {
    title = 'Sorular';
    fields = ['Aşama', 'Soru', 'Konu', 'Soru metni', 'Yanıt', 'Doğru', 'Yanlış', 'Emin değilim', 'Başarı'];
    data = ['pre', 'post'].flatMap((p) =>
      rankItems(rows, book.items, p, actualRank()).map((v) => [
        phases[p],
        v.q.id,
        book.skills[v.q.skill],
        v.q.title,
        v.n,
        v.correct,
        v.wrong,
        book.count === 10 ? v.unsure : null,
        pct(v.correct, v.n),
      ]),
    );
  } else {
    title = time ? units[unit] : dimensions[dim];
    fields = [title, ...statsHead];
    const selected = time ? trendGroups() : comparisonGroups();
    if (!time)
      fields.push(
        ...book.skills.flatMap((skill) =>
          ['Ön doğru', 'Son doğru', 'Yanıt çifti', 'Fark (yüzde puan)'].map((t) => skill + ' · ' + t),
        ),
      );
    data = selected.map((s) => [
      time ? s.label : namedGroup(s.label),
      ...groupStats(s),
      ...(time
        ? []
        : topicScores(s.subset, book.items, book.skills).flatMap((t) => [
            t.pre,
            t.post,
            t.n,
            t.n ? num(percent(t.post - t.pre, t.n)) : null,
          ])),
    ]);
  }
  saveCSV(
    ['Sürüm', 'Tür', 'Filtreler', ...fields],
    data.map((v) => [book.version, cohorts[group], filters, ...v]),
    'Analiz-' + analyticsTab,
  );
}

let heatMetric = 'diff';
function topicScores(list, items, skills) {
  const byID = new Map(items.map((q) => [q.id, q]));
  const stats = skills.map(() => ({ n: 0, pre: 0, post: 0 }));
  for (const r of list) {
    if (!r.post) continue;
    r.pre.answers.forEach((v, i) => {
      const q = byID.get(r.order[0] + (i + 1));
      const q2 = byID.get(r.order[1] + (i + 1));
      const target = stats[q.skill];
      target.n++;
      target.pre += Number(v === q.correct);
      target.post += Number(r.post.answers[i] === q2.correct);
    });
  }
  return stats;
}
function heatmap(groups) {
  const diff = heatMetric === 'diff';
  const axes = { pre: 'Ön test', post: 'Son test', diff: 'Fark' };
  const caption = diff
    ? 'Doğru yanıt oranındaki değişim, yüzde puan olarak gösterilir.'
    : 'Renk koyulaştıkça doğru yanıt oranı artar.';
  const labels =
    book.count === 5
      ? book.skills
      : ['Mesaj ve belge', 'Bağımsız doğrulama', 'Hesap erişimi', 'Para hareketleri', 'Ses ve görüntü'];
  const body = groups
    .map((g, i) => {
      const stats = topicScores(g.subset, book.items, book.skills);
      return `<tr><th scope="row">${esc(namedGroup(g.label))}<small>${g.n} çift</small></th>${stats
        .map((s, k) => {
          if (!s.n) return `<td data-skill="${esc(labels[k])}">—</td>`;
          const v = diff ? percent(s.post - s.pre, s.n) : percent(s[heatMetric], s.n);
          const scale = diff ? (v > 0 ? 'increase' : v < 0 ? 'decrease' : 'even') : 'intensity';
          const title = book.skills[k] + ' · Ön ' + s.pre + '/' + s.n + ' · Son ' + s.post + '/' + s.n;
          return `<td data-skill="${esc(labels[k])}">${btn('heat:' + i + ':' + k, `<b>${diff ? change(v) : '%' + num(v)}</b><small>${s.n} yanıt çifti</small>`, 'heat ' + scale, `style="--shade:${0.05 + (0.32 * Math.abs(v)) / 100}" title="${esc(title)}" aria-label="${esc(title)}"`)}</td>`;
        })
        .join('')}</tr>`;
    })
    .join('');
  return section(
    'Konu haritası',
    caption + ' Yalnızca eşleşen oturumlar.',
    table([dimensions[actualDimension()], ...labels], body, 'hotgrid') +
      `<p>Bir hücreyi seçerek o grubun soru ve seçenek dağılımını inceleyin.</p>`,
    switcher('heatMetric', axes, heatMetric),
    'mapbox',
  );
}
function inspectHeat(index, k) {
  const selected = comparisonGroups()[index];
  const subset = selected.subset.filter((r) => r.post);
  const item = topicScores(subset, book.items, book.skills)[k];
  show(
    namedGroup(selected.label) + ' · ' + book.skills[k],
    `<p>${subset.length} eşleşmiş oturum · Ön testte ${item.pre}/${item.n}, son testte ${item.post}/${item.n} doğru yanıt.</p>` +
      book.items
        .filter((q) => q.skill === k)
        .map((q) => questionBreakdown(q, subset))
        .join(''),
  );
}
