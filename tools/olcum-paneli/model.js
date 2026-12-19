// Shared by the local reader and the private Sheets dialog. Never return a raw form row.
function panelModel_(tables, book) {
  const groups = ['SAHA', 'PILOT', 'TEST'];
  const trim = (x) =>
    String(x == null ? '' : x)
      .trim()
      .normalize('NFC');
  const tags = Object.keys(tables);
  const legacy = tags.includes('on-test');
  const version = legacy ? 'v42' : 'v43';
  const responseNames = legacy
    ? ['on-test', 'son-test', 'geri-bildirim']
    : tags.filter((x) => /^(Form Yanıtları|Form Responses) \d+$/.test(x));
  if (responseNames.length !== (legacy ? 3 : 5)) throw Error('Eksik form sekmesi');
  const skills = legacy
    ? ['Burs mesajı', 'Giriş kodu', 'Kurum ödemesi', 'QR kod', 'Sesli arama']
    : [...SCALE];
  const feedback = legacy ? sahaGeriBildirim : FEEDBACK;
  const items = legacy
    ? sahaSorular.map(([title, choices, n], i) => ({
        id: 'S' + (i + 1),
        title,
        choices,
        correct: n,
        skill: i,
      }))
    : ['A', 'B'].flatMap((letter) =>
        bank43(letter).map((q, i) => ({
          id: q.id,
          title: q.title,
          choices: q.choices,
          correct: 'abc'.indexOf(q.answerId),
          skill: Math.floor(i / 2),
        })),
      );
  const count = legacy ? 5 : 10;
  const ages = ['15–25', '26–59', '60 ve üzeri', 'Paylaşmak istemiyorum'];
  const devices = ['Telefon', 'Tablet', 'Bilgisayar', 'Paylaşmak istemiyorum'];
  const pick = (v, opts) => (opts.includes(v) ? v : 'Belirtilmedi');
  const seen = new Set(),
    rows = [];
  const data = Object.fromEntries(
    groups.map((k) => [
      k,
      {
        sessions: [],
        raw: { pre: 0, post: 0, feedback: 0 },
        issues: { version: 0, route: 0, early: 0, duplicate: 0, incomplete: 0 },
      },
    ]),
  );
  let invalid = 0;
  for (const tabName of responseNames) {
    const [header, ...contents] = tables[tabName] || [];
    if (!header) throw Error('Form sekmesinde başlık yok');
    const heads = header.map((h) => trim(h).replace(/^\d+ \/ 10 · /, ''));
    const ix = (title) => heads.indexOf(title);
    const free = ix(feedback[0][0]) !== -1;
    const phase = free
      ? 'feedback'
      : legacy
        ? tabName === 'on-test'
          ? 'pre'
          : 'post'
        : ix('Yaş grubu') >= 0
          ? 'pre'
          : 'post';
    const form = legacy || free ? '' : heads.includes(items[0].title) ? 'A' : 'B';
    const role = phase + form;
    const qs = free
      ? feedback.map(([title, choices]) => ({ title, choices }))
      : items.filter((q) => !form || q.id.startsWith(form));
    if (
      (legacy && free !== (tabName === 'geri-bildirim')) ||
      seen.has(role) ||
      !['Oturum kodu', 'Gönüllü katılım', 'Ölçüm sürümü', ...qs.map((q) => q.title)].every(
        (h) => ix(h) >= 0,
      )
    )
      throw Error('Form başlıkları ölçüm sürümüne uymuyor');
    seen.add(role);
    const columns = qs.map((q) => ix(q.title));
    for (const raw of contents) {
      const get = (key) => raw[ix(key)];
      const code = get('Oturum kodu');
      const cohort = typeof code === 'string' ? group43(code) : null;
      if (!cohort) {
        invalid++;
        continue;
      }
      data[cohort].raw[phase]++;
      // Files are exported in the workbook's local time, without a UTC offset.
      const iso = String(raw[0]);
      const time = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?$/.test(iso) ? Date.parse(iso + 'Z') : NaN;
      rows.push({
        code,
        role,
        phase,
        cohort,
        version: get('Ölçüm sürümü'),
        consent: get('Gönüllü katılım'),
        time,
        iso,
        age: pick(get('Yaş grubu'), ages),
        device: pick(get('Cihaz türü'), devices),
        values: columns.map((c) => raw[c]),
      });
    }
  }
  if (!legacy && !ROLES43.every((r) => seen.has(r))) throw Error('Form eşleşmesi eksik');
  const agreed = (r) =>
    r.consent === AGREEMENT ||
    (legacy && r.consent === 'Açıklamayı okudum ve gönüllü olarak katılmayı kabul ediyorum.');
  const ordered = rows.filter((r) => Number.isFinite(r.time)).sort((a, b) => a.time - b.time);
  const before = new Map();
  ordered
    .filter((r) => r.phase === 'pre')
    .forEach((r) => {
      const k = JSON.stringify([r.code, r.time]);
      if (!before.has(k) && agreed(r) && r.version === version) before.set(k, r);
    });
  let matched;
  if (!legacy) {
    matched = analyze43(rows);
    for (const g of groups) data[g].issues = matched[g].reject;
  } else {
    // v42 uses the earliest pre, then first later post, then first later feedback.
    matched = Object.fromEntries(groups.map((g) => [g, { sessions: new Map() }]));
    for (const phase of ['pre', 'post', 'feedback'])
      for (const r of rows.filter((x) => x.phase === phase).sort((a, b) => a.time - b.time)) {
        const sessions = matched[r.cohort].sessions;
        const reject = data[r.cohort].issues;
        const free = phase === 'feedback',
          choices = free ? feedback.map((t) => t[1]) : items.map((q) => q.choices);
        const answers = choices.map((opts, i) => opts.indexOf(r.values[i]));
        if (r.version !== version) {
          reject.version++;
          continue;
        }
        if (!Number.isFinite(r.time) || !agreed(r) || answers.includes(-1)) {
          reject.incomplete++;
          continue;
        }
        const session = sessions.get(r.code) || { order: 'SS' };
        if (session[phase]) {
          reject.duplicate++;
          continue;
        }
        const prior = phase === 'feedback' ? session.post : session.pre;
        if (phase !== 'pre' && (!prior || r.time < prior.time)) {
          reject.early++;
          continue;
        }
        const points = free ? [] : answers.map((v, i) => Number(items[i].correct === v));
        session[phase] = {
          answers,
          points,
          time: r.time,
          score: (100 * points.filter(Boolean).length) / count,
        };
        sessions.set(r.code, session);
      }
  }
  const stamp = (t) => new Date(t).toISOString().slice(0, 16);
  for (const g of groups) {
    // Only aggregate complete, consenting feedback that arrived before a valid post.
    // Keep these answers out of paired scores and feedback indicators.
    const unpaired = ordered.filter((r) => {
      if (r.phase !== 'feedback' || r.cohort !== g || r.version !== version || !agreed(r)) return false;
      const post = matched[g].sessions.get(r.code)?.post;
      return (
        (!post || (legacy ? r.time < post.time : r.time <= post.time)) &&
        feedback.every((q, i) => q[1].includes(r.values[i]))
      );
    });
    data[g].unpaired = {
      count: unpaired.length,
      counts: feedback.map((q, i) =>
        q[1].map((opt) => unpaired.filter((r) => r.values[i] === opt).length),
      ),
    };
    let serial = 0;
    for (const [code, s] of matched[g].sessions) {
      const pre = before.get(JSON.stringify([code, s.pre.time]));
      const result = (x) => (x ? { at: stamp(x.time), score: x.score, answers: x.answers } : null);
      data[g].sessions.push({
        id: String(++serial).padStart(3, '0') + ' · ' + code.slice(-4),
        age: pre?.age || 'Belirtilmedi',
        device: pre?.device || 'Belirtilmedi',
        order: s.order,
        pre: result(s.pre),
        post: result(s.post),
        feedback: result(s.feedback),
      });
    }
    data[g].sessions.reverse();
    const valid = data[g].sessions.reduce((n, s) => n + 1 + Number(!!s.post) + Number(!!s.feedback), 0);
    if (
      valid + Object.values(data[g].issues).reduce((a, b) => a + b, 0) !==
      Object.values(data[g].raw).reduce((a, b) => a + b, 0)
    )
      throw Error('Form sayıları uyuşmuyor');
  }
  return { version, book, count, items, skills, feedback, data, invalid };
}
