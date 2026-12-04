(function () {
  'use strict';
  const lessons = window.TOD_LESSONS;
  const list = document.getElementById('lesson-list');
  const count = document.getElementById('lesson-count');
  const filters = [...document.querySelectorAll('[data-lesson-filter]')];
  const groupNames = { common: 'Herkes için', youth: 'Gençler', parents: 'Ebeveynler', seniors: 'İleri yaş' };

  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  }

  function render(filter) {
    const visible = lessons.filter((lesson) => filter === 'all' || lesson.group === filter);
    const fragment = document.createDocumentFragment();
    visible.forEach((lesson, index) => {
      const card = element('article', 'lesson-card' + (lesson.group === 'seniors' ? ' lesson-senior' : ''));
      const heading = element('div', 'lesson-card-heading');
      heading.append(element('span', 'lesson-index', String(index + 1).padStart(2, '0')));
      const title = element('div');
      title.append(element('p', 'lesson-audience', groupNames[lesson.group]));
      title.append(element('h2', '', lesson.title));
      heading.append(title);
      card.append(heading);
      card.append(element('p', 'lesson-intro', lesson.intro));

      const example = element('div', 'lesson-example');
      example.append(element('strong', '', 'Kurgusal örnek'));
      example.append(element('p', '', lesson.example));
      card.append(example);

      const details = element('details', 'lesson-details');
      details.append(element('summary', '', 'İşaretleri ve güvenli adımları oku'));
      const body = element('div', 'lesson-details-body');
      body.append(element('h3', '', 'Neden dikkat gerektiriyor?'));
      body.append(element('p', '', lesson.signals));
      body.append(element('h3', '', 'Ne yapabilirim?'));
      const steps = element('ol');
      lesson.actions.forEach((action) => steps.append(element('li', '', action)));
      body.append(steps);
      const takeaway = element('p', 'lesson-takeaway');
      takeaway.append(element('strong', '', 'Hatırla: '), document.createTextNode(lesson.takeaway));
      body.append(takeaway);
      const links = element('div', 'lesson-links');
      const practice = element('a', '', lesson.practiceLabel + ' →');
      practice.href = lesson.practice;
      links.append(practice);
      const source = element('a', '', 'Kaynak: ' + lesson.source);
      source.href = lesson.sourceUrl;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      links.append(source);
      body.append(links);
      details.append(body);
      card.append(details);
      fragment.append(card);
    });
    list.replaceChildren(fragment);
    count.textContent = `${visible.length} kısa ders gösteriliyor.`;
    filters.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lessonFilter === filter)));
  }

  filters.forEach((button) => button.addEventListener('click', () => render(button.dataset.lessonFilter)));
  render('all');
})();
