// Only the site-based assessments record completed lessons before the post-test.
const courseLabels = {
  full: 'Dört dersi tamamlayanlar',
  direct: 'Doğrudan son teste geçenler',
  partial: '1–3 ders tamamlayanlar',
};
let courseFilter = '';

function courseGroup(r) {
  if (!r.pre || !r.post || !Number.isInteger(r.progress) || r.progress < 0 || r.progress > 4) return '';
  return r.progress === 4 ? 'full' : r.progress === 0 ? 'direct' : 'partial';
}

function courseReport(list) {
  const groups = Object.entries(courseLabels).map(([key,label]) => {
    const subset = list.filter(r => courseGroup(r) === key);
    return {key,label,subset,...summariseGroup(subset)};
  });
  const [full,direct] = groups;
  const count = sum(groups.map(g => g.n));
  return {
    groups, count,
    pending: list.filter(r => !r.post).length,
    unknown: list.filter(r => r.post && !courseGroup(r)).length,
    gap: full.n && direct.n ? full.mean - direct.mean : null,
  };
}

function courseCard(g) {
  const bar = (title,score) => `<div class="course-score"><span>${title}</span>
    <span aria-hidden="true"><i style="width:${score}%"></i></span><strong>${num(score)}</strong></div>`;
  return `<article class="box course-card ${g.key}">
    <div class="course-caption"><span>${g.key==='full'?'4 / 4 ders':'0 / 4 ders'}</span> ${g.n} oturum</div>
    <h2>${g.label}</h2>
    ${g.n ? `<div class="course-delta"><strong>${change(g.mean)}</strong> puan değişimi</div>
      ${bar('Ön test',g.pre)}${bar('Son test',g.post)}
      <div class="course-trend"><span>Yükseldi <b>${g.movement[0]}</b></span>
      <span>Aynı kaldı <b>${g.movement[1]}</b></span><span>Düştü <b>${g.movement[2]}</b></span></div>
      ${btn('courseList:'+g.key,'Oturumları incele '+icon('arrow'),'link')}` :
      '<p>Bu grupta henüz iki testi de tamamlayan oturum yok.</p>'}
  </article>`;
}

function coursePage() {
  const {groups,count,pending,unknown,gap}=courseReport(rows);
  const [full,direct,partial]=groups;
  const message = gap===null ? 'Fark için iki ana grupta da en az bir tamamlanmış test çifti gerekir.' :
    Math.abs(gap)<1e-9 ? 'İki grubun ortalama puan değişimi aynı.' :
    `Dört dersi tamamlayanların ortalama puan değişimi, doğrudan geçenlere göre <strong>${num(Math.abs(gap))} puan ${gap>0?'daha yüksek':'daha düşük'}.</strong>`;
  const cards = `<div class="course-cards">${courseCard(full)}${courseCard(direct)}</div>`;
  const scope = `<div class="box course-gap"><h2>Ortalama değişim farkı</h2><p>${message}</p>
    <small>Değişim, son test puanından ön test puanı çıkarılarak hesaplanır. Gruplar kendi seçimleriyle oluştuğu için fark tek başına eğitimin etkisini göstermez.</small></div>`;
  const groupTable = table(['Ders katılımı','Oturum','Ön test','Son test','Değişim','Ortanca değişim','Puanı yükselen'],
    groups.map(g=>`<tr><td>${g.n?btn('courseList:'+g.key,g.label,'link'):g.label}</td><td>${g.n}</td>
      <td>${num(g.pre)}</td><td>${num(g.post)}</td><td>${change(g.mean)}</td><td>${change(g.median)}</td>
      <td>${pct(g.movement[0],g.n)}</td></tr>`).join(''));
  const note = `${count} eşleşmiş oturum · “Doğrudan” grubunda son test öncesi tamamlanmış ders kaydı yoktur. 1–3 ders tamamlanan ${partial.n} oturum ayrı gösterilir. Son testi eksik ${pending} oturum${unknown?' ve ders sayısı bilinmeyen '+unknown+' oturum':''} karşılaştırmaya alınmadı.`;
  const overview=section('Katılıma göre sonuçlar',note,groupTable,'','tablebox');
  if(!count)return '<div class="course-report">'+cards+scope+overview+'</div>';
  const topics=groups.map(g=>topicScores(g.subset,book.items,book.skills));
  const topicTable=table(['Konu','4 ders','0 ders','1–3 ders'],book.skills.map((name,i)=>
    '<tr><td class="question">'+esc(name)+'</td>'+topics.map(stats=>{
      const s=stats[i];
      return s.n ? `<td>${pct(s.pre,s.n)} → ${pct(s.post,s.n)} <b>(${change(100*(s.post-s.pre)/s.n)})</b></td>` : '<td>—</td>';
    }).join('')+'</tr>').join(''));
  return `<div class="course-report">${cards}${scope}${overview}
    ${section('Konu bazında doğru yanıt oranı','Ön test → son test. Parantez içindeki fark yüzde puan cinsindendir.',topicTable,'','tablebox')}</div>`;
}

function courseExport() {
  const {groups,gap}=courseReport(rows);
  const fields=['Sürüm','Grup','Sınıf','Ders katılımı','Eşleşen oturum','Ön test ortalaması','Son test ortalaması',
    'Ortalama değişim','Ortanca değişim','Yükseldi','Aynı kaldı','Düştü','Değişim farkı (4 ders eksi 0 ders)'];
  const decimal=n=>n==null?'':Number(n.toFixed(2));
  const roomLabel=classCode==='none'?'Sınıfsız':classCode?classNameFor(classCode):'Tüm sınıflar';
  const data=groups.map(g=>[book.version,cohorts[group],roomLabel,
    g.label,g.n,decimal(g.pre),decimal(g.post),decimal(g.mean),decimal(g.median),...g.movement,g.key==='full'?decimal(gap):'']);
  saveCSV(fields,data,'Ders-katilimi');
}
