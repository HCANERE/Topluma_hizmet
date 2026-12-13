// Yerel prova için örnek betik. Sorular dist/data.js içindeki açık oyunlardan alındı.
// Bu dosyayı mevcut saha formlarına bağlamayın. Ölçüm için ayrı bir soru bankası kullanın.
// Install only in the project team's Google Apps Script account. Keep the response file restricted.
const sahaSorular = [
  ["[Prova] Bugüne özel yüzde 90 indirim! Ürün yalnızca firsat.example.com adresinde. Son on dakika; kart bilgilerinizi girip siparişi tamamlayın. Ne yaparsınız?", ["Site içindeki yorumlara göre alırım", "Kilit simgesi varsa alışveriş yaparım", "Satıcıyı başka kaynaktan araştırırım"], 2],
  ["[Prova] Kulaklığı alıyorum. Ödemeyi almak için uygulamadan çıkıp alici.example.com sayfasında kartını doğrula. İşlemi oradan bitirelim. Ne yaparsınız?", ["Uygulamadaki ödemeye bakarım", "Alıcıdan ikinci bir adres isterim", "Sayfa aynı logoyu taşıyorsa girerim"], 0],
  ["[Prova] Büyük ödül kazandınız! Hediyeyi göndermemiz için önce küçük bir işlem ücreti yatırın. Bugün ödemezseniz hakkınız yanacak. Ne yaparsınız?", ["Fotoğraf gelirse ücreti öderim", "Çekilişin asıl düzenleyicisine ulaşırım", "Kargo bedelini pazarlık ederim"], 1],
  ["[Prova] Sağlık randevunuz iptal edilmemesi için 39 TL onay ücreti gerekiyor. Ödemeyi bugün randevu.example.com adresinden yapın. Ne yaparsınız?", ["Mesaja randevu saatimi yazarım", "Ücret düşük olduğu için öderim", "Randevu kaydıma kendim bakarım"], 2],
  ["[Prova] Hafta sonu etkinlik ekibine kabul edildiniz. Forma bedelini bugün yatırınca ilk vardiyanız kesinleşecek. İlan artık başvuru sitesinde görünmeyecek. Ne yaparsınız?", ["Önce formanın resmini isterim", "Yazılı söz alıp ücreti öderim", "Şirketin kendi hattını ararım"], 2]
];
const sahaGeriBildirim = [
  ['Bu eğitim ne kadar açıklayıcıydı?', ['Çok açıklayıcı', 'Açıklayıcı', 'Kısmen açıklayıcı', 'Açıklayıcı değildi']],
  ['Hangi örnek sizi en çok şaşırttı?', ['Şüpheli mesaj', 'Bağlantı veya QR', 'Telefon araması', 'Haber veya profil', 'Hiçbiri']],
  ['Bu eğitimi bir yakınınıza göndermek ister misiniz?', ['Evet', 'Kararsızım', 'Hayır']]
];
const sahaBasliklar = {
  pre: 'Eğitimden önce',
  post: 'Eğitimden sonra',
  feedback: 'Geri bildirim'
};
const sahaSekmeler = { pre: 'on-test', post: 'son-test', feedback: 'geri-bildirim' };
const sahaKodDeseni = '^(?:(TEST|PILOT)-)?[A-Z2-7]{12}$';
const sahaKodAlani = 'Oturum kodu';
const sahaSurumAlani = 'Ölçüm sürümü';
const sahaYas = ['Yaş grubu', ['15–25', '26–59', '60 ve üzeri', 'Paylaşmak istemiyorum']];
const sahaCihaz = ['Cihaz türü', ['Telefon', 'Tablet', 'Bilgisayar', 'Paylaşmak istemiyorum']];
const sahaGonullu = ['Gönüllü katılım', ['Bu çalışmaya kendi isteğimle katılmayı kabul ediyorum.']];
const sahaAmac = {
  pre: 'Bu form, eğitime başlamadan önce dijital güvenlik konularındaki bilginizi ölçer. Yaş grubu ve cihaz türü soruları isteğe bağlıdır.',
  post: 'Bu form, eğitim sonrasındaki yanıtlarınızı oturum koduyla ön test yanıtlarınıza bağlar ve öğrenme farkını ölçer.',
  feedback: 'Bu form, eğitimin anlaşılırlığını ve hangi örneklerin ilginizi çektiğini değerlendirmemize yardımcı olur.'
};
const sahaAciklama = 'Katılım gönüllüdür. Formu açtığınızda oturum kodu ve ölçüm sürümü Google Forms’a iletilir. Gönderdiğiniz yanıtlar, oturum kodu ve gönderim zamanı eğitimi değerlendirmek için sınırlı erişimli Google Sheets tablosunda saklanır. Formda ad, e-posta ve telefon istenmez.\n\nPilot gözlemlerinin nasıl kaydedildiğini, çekilme ve yanıtlarınızla ilgili taleplerinizi nasıl ileteceğinizi veri kullanımı sayfasında okuyabilirsiniz.\nhttps://sibertoplum.omeratici.com/gizlilik.html#olcum';
const sahaOnay = {
  pre: 'Yanıtınız kaydedildi. Şimdi siteye dönüp eğitime geçin. Son test için aynı oturum kodunu kullanın.',
  post: 'Yanıtınız kaydedildi. Şimdi sitedeki Geri bildirim adımına geçin. Günlük hayatta şüpheli bir isteği, kendi bulduğunuz resmî kanaldan doğrulayın.',
  feedback: 'Geri bildiriminiz kaydedildi. Katıldığınız için teşekkür ederiz.'
};

function sahaKodTuru(code) {
  const match = typeof code === 'string' && new RegExp(sahaKodDeseni).exec(code);
  return match ? (match[1] || 'SAHA').toLowerCase() : null;
}

function configureSahaForm(form, phase) {
  form.setDescription(`${sahaAmac[phase]}\n\n${sahaAciklama}`)
    .setCollectEmail(false).setLimitOneResponsePerUser(false).setAllowResponseEdits(false)
    .setPublishingSummary(false).setShowLinkToRespondAgain(false).setIsQuiz(false)
    .setConfirmationMessage(sahaOnay[phase]);

  const items = new Map(form.getItems().map((item) => [item.getTitle(), item]));
  function textItem(title) {
    const item = items.get(title);
    return item ? item.asTextItem() : form.addTextItem().setTitle(title);
  }
  function choiceItem([title, choices], required) {
    const item = items.get(title);
    return (item ? item.asMultipleChoiceItem() : form.addMultipleChoiceItem().setTitle(title))
      .setChoiceValues(choices).setRequired(required);
  }

  const code = textItem(sahaKodAlani).setRequired(true).setValidation(FormApp.createTextValidation()
    .requireTextMatchesPattern(sahaKodDeseni)
    .setHelpText('Sitede verilen oturum kodunu olduğu gibi kullanın.').build());
  const consent = choiceItem(sahaGonullu, true);
  if (consent.getIndex() !== 0) form.moveItem(consent.getIndex(), 0);

  for (const question of phase === 'feedback' ? sahaGeriBildirim : sahaSorular) {
    choiceItem(question, true);
  }
  if (phase === 'pre') {
    choiceItem(sahaYas, false);
    choiceItem(sahaCihaz, false);
  }
  const version = textItem(sahaSurumAlani).setRequired(false)
    .setHelpText('Site bu alanı doldurur. Boş bırakabilirsiniz.')
    .setValidation(FormApp.createTextValidation().requireTextMatchesPattern('^v[0-9]{1,4}$').build());
  return { code, version };
}

function setupSahaForms() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const properties = PropertiesService.getScriptProperties();
    const oldSheet = properties.getProperty('SHEET');
    const spreadsheet = oldSheet ? SpreadsheetApp.openById(oldSheet) : SpreadsheetApp.create('Tıklamadan Önce Düşün · Saha ölçümü');
    properties.setProperty('SHEET', spreadsheet.getId());
    const links = {};
    Object.keys(sahaBasliklar).forEach((phase) => {
      const formKey = 'FORM_' + phase;
      const found = properties.getProperty(formKey);
      const form = found ? FormApp.openById(found) : FormApp.create(sahaBasliklar[phase] + ' · Tıklamadan Önce Düşün', false);
      properties.setProperty(formKey, form.getId());
      const fields = configureSahaForm(form, phase);
      let destination;
      try { destination = form.getDestinationId(); } catch (_) { /* A new form has no destination. */ }
      if (destination && destination !== spreadsheet.getId()) throw new Error('Formun yanıt dosyası beklenen dosyayla eşleşmiyor.');
      if (!destination) {
        const existing = new Set(spreadsheet.getSheets().map((sheet) => sheet.getSheetId()));
        form.setDestination(FormApp.DestinationType.SPREADSHEET, spreadsheet.getId());
        SpreadsheetApp.flush();
        const responseSheet = spreadsheet.getSheets().find((sheet) => !existing.has(sheet.getSheetId()));
        if (responseSheet) responseSheet.setName(sahaSekmeler[phase]);
      }
      SpreadsheetApp.flush();
      links[phase] = form.createResponse()
        .withItemResponse(fields.code.createResponse('TODCODEPLACE'))
        .withItemResponse(fields.version.createResponse('v9999')).toPrefilledUrl()
        .replace(/(entry\.\d+=)v9999(?=&|$)/, '$1TODVERSIONPLACE');
    });
    writeSahaSummary();
    if (!ScriptApp.getProjectTriggers().some((trigger) => trigger.getHandlerFunction() === 'updateSahaSummary')) {
      ScriptApp.newTrigger('updateSahaSummary').forSpreadsheet(spreadsheet).onFormSubmit().create();
    }
    // Respondent links can be placed in saha-formlari.json after a signed-out responder test.
    console.log(JSON.stringify(links, null, 2));
  } finally {
    lock.releaseLock();
  }
}

function publishSahaForms() {
  const properties = PropertiesService.getScriptProperties();
  Object.keys(sahaBasliklar).forEach((phase) => {
    const form = FormApp.openById(properties.getProperty('FORM_' + phase));
    if (form.supportsAdvancedResponderPermissions()) form.setPublished(true);
    else form.setAcceptingResponses(true);
  });
}

function updateSahaSummary() {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    writeSahaSummary();
  } finally {
    lock.releaseLock();
  }
}

function readSahaResponse(phase, response) {
  const fields = new Map(response.getItemResponses().map((entry) => [entry.getItem().getTitle(), entry.getResponse()]));
  const questions = phase === 'feedback' ? sahaGeriBildirim : sahaSorular;
  const answers = questions.map(([title]) => fields.get(title));
  const code = fields.get(sahaKodAlani);
  const date = response.getTimestamp().getTime();
  if (!sahaKodTuru(code) || !Number.isFinite(date) || !questions.every(([, choices], index) => choices.includes(answers[index]))) return null;
  const version = fields.get(sahaSurumAlani);
  function optionalAnswer([title, choices]) {
    const value = fields.get(title);
    return choices.includes(value) ? value : 'Belirtilmedi';
  }
  return { code, date, answers, version: /^v[0-9]{1,4}$/.test(version) ? version : 'Belirtilmedi',
    age: optionalAnswer(sahaYas), device: optionalAnswer(sahaCihaz) };
}

function calculateSahaSummary(rows, cohort) {
  const groups = {};
  let duplicates = 0;
  for (const phase of Object.keys(sahaBasliklar)) {
    const byCode = new Map();
    for (const entry of rows[phase].filter((row) => row && sahaKodTuru(row.code) === cohort).sort((a, b) => a.date - b.date)) {
      if (!byCode.has(entry.code)) byCode.set(entry.code, []);
      const sameCode = byCode.get(entry.code);
      if (sameCode.length) duplicates++;
      sameCode.push(entry);
    }
    groups[phase] = byCode;
  }

  const pairs = [];
  const feedback = [];
  for (const [code, [before]] of groups.pre) {
    const after = groups.post.get(code)?.find((entry) => entry.date >= before.date);
    if (!after) continue;
    pairs.push([before, after]);
    const evaluation = groups.feedback.get(code)?.find((entry) => entry.date >= after.date);
    if (evaluation) feedback.push(evaluation);
  }

  const rightAnswers = sahaSorular.map(([, choices, correct]) => choices[correct]);
  const score = ({ answers }) => rightAnswers.reduce((sum, answer, index) => sum + Number(answer === answers[index]), 0);
  const changes = pairs.map(([before, after]) => 100 * (score(after) - score(before)) / rightAnswers.length).sort((a, b) => a - b);
  const midpoint = Math.floor(changes.length / 2);
  const median = changes.length % 2 ? changes[midpoint] : (changes[midpoint - 1] + changes[midpoint]) / 2;
  const matched = pairs.length;
  const change = matched ? Math.round(10 * changes.reduce((sum, value) => sum + value, 0) / matched) / 10 : null;
  const positive = feedback.filter(({ answers }) => ['Çok açıklayıcı', 'Açıklayıcı'].includes(answers[0])).length;
  const accuracy = rightAnswers.map((answer, index) => [0, 1].map((phaseIndex) =>
    matched ? Math.round(1000 * pairs.filter((pair) => pair[phaseIndex].answers[index] === answer).length / matched) / 10 : '—'));
  const versions = new Map();
  const breakdown = new Map();
  for (const [before, after] of pairs) {
    const label = before.version === after.version ? before.version : `${before.version} → ${after.version}`;
    versions.set(label, (versions.get(label) || 0) + 1);
    const gain = 100 * (score(after) - score(before)) / rightAnswers.length;
    for (const group of [`Yaş · ${before.age}`, `Cihaz · ${before.device}`]) {
      const total = breakdown.get(group) || { count: 0, gain: 0 };
      total.count++;
      total.gain += gain;
      breakdown.set(group, total);
    }
  }
  return { pre: groups.pre.size, post: groups.post.size, duplicates, matched, change,
    median: matched ? median : null, feedback: feedback.length, positive, accuracy, versions, breakdown };
}

function writeSahaCohort(spreadsheet, name, result, includeGoals) {
  const summary = spreadsheet.getSheetByName(name) || spreadsheet.insertSheet(name);
  const positiveRate = result.feedback ? Math.round(1000 * result.positive / result.feedback) / 10 : '—';
  const metrics = [
    ['Ölçüt', 'Sonuç'],
    ['Ön test kodu sayısı', result.pre], ['Son test kodu sayısı', result.post],
    ['Tamamlanan çift', result.matched], ['Tamamlanmayan ön test', result.pre - result.matched],
    ['Yinelenen yanıt', result.duplicates], ['Ortalama artış (yüzde puan)', result.change ?? '—'],
    ['Olumlu geri bildirim (%)', positiveRate], ['Geri bildirim sayısı', result.feedback],
    ...(includeGoals ? [['Hedef katılımcı', 30], ['Hedef artış (yüzde puan)', 20], ['Hedef olumlu geri bildirim (%)', 80]] : []),
    ['Medyan artış (yüzde puan)', result.median ?? '—']
  ];
  const details = [
    ['Soru', 'Ön test doğru (%)', 'Son test doğru (%)'],
    ...sahaSorular.map(([question], index) => [question, ...result.accuracy[index]]),
    ['', '', ''], ['Tamamlanan çiftlerin sürümü', 'Çift sayısı', ''],
    ...[...result.versions].map(([version, count]) => [version, count, '']),
    ['', '', ''], ['İsteğe bağlı grup bilgisi', 'Çift sayısı', 'Ortalama fark (yüzde puan)'],
    ...[...result.breakdown].sort(([left], [right]) => left.localeCompare(right, 'tr')).map(([group, total]) =>
      [group, total.count, Math.round(10 * total.gain / total.count) / 10])
  ];
  const previousRows = summary.getLastRow();
  summary.getRange(1, 1, metrics.length, 2).setValues(metrics);
  if (includeGoals) {
    summary.getRange(10, 3, 3, 1).setValues([[result.matched], [result.change ?? '—'], [positiveRate]]);
    summary.getRange(1, 3).setValue('Gerçekleşen');
  }
  const firstDetail = metrics.length + 2;
  summary.getRange(firstDetail, 1, details.length, 3).setValues(details);
  const firstOldRow = firstDetail + details.length;
  if (previousRows >= firstOldRow) summary.getRange(firstOldRow, 1, previousRows - firstOldRow + 1, 3).clearContent();
  summary.setFrozenRows(1);
}

function writeSahaSummary() {
  const properties = PropertiesService.getScriptProperties();
  const spreadsheet = SpreadsheetApp.openById(properties.getProperty('SHEET'));
  const rows = {};
  for (const phase of Object.keys(sahaBasliklar)) {
    const source = FormApp.openById(properties.getProperty('FORM_' + phase));
    rows[phase] = source.getResponses().map((response) => readSahaResponse(phase, response));
  }
  const result = calculateSahaSummary(rows, 'saha');
  writeSahaCohort(spreadsheet, 'toplu-ozet', result, true);
  writeSahaCohort(spreadsheet, 'pilot-ozet', calculateSahaSummary(rows, 'pilot'), false);
  writeSahaCohort(spreadsheet, 'test-ozet', calculateSahaSummary(rows, 'test'), false);
  const { matched, change, feedback, positive } = result;
  return matched ? { matched, change, feedback, positive } : {};
}

function exportSahaSummary() {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    console.log(JSON.stringify(writeSahaSummary(), null, 2));
  } finally {
    lock.releaseLock();
  }
}
