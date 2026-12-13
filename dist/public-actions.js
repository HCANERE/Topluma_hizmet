(function () {
  'use strict';

  const message = 'Tıklamadan Önce Düşün: Sahte mesajları ve dolandırıcılık girişimlerini tanımak için ücretsiz Türkçe eğitim. https://sibertoplum.omeratici.com/';
  document.querySelectorAll('[data-family-share]').forEach((link) => {
    link.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
  });
  document.querySelector('[data-print-summary]')?.addEventListener('click', () => window.print());
  const helpChoices = document.querySelector('.help-choices');
  if (helpChoices) {
    const openLinkedChoice = () => {
      const fragment = window.location.hash.slice(1);
      const choice = document.getElementById(fragment === 'kart' ? 'baglanti' : fragment);
      if (!helpChoices.contains(choice)) return;
      choice.open = true;
      choice.scrollIntoView({ block: 'start' });
    };
    window.addEventListener('hashchange', openLinkedChoice);
    openLinkedChoice();
  }
  const textSize = document.querySelector('[data-public-text-size]');
  if (textSize) {
    const key = 'tod-large-text';
    const apply = (enabled) => {
      document.documentElement.classList.toggle('large-text', enabled);
      textSize.setAttribute('aria-pressed', String(enabled));
      textSize.setAttribute('aria-label', enabled ? 'Normal metne dön' : 'Büyük metni aç');
    };
    try { apply(localStorage.getItem(key) === 'true'); } catch (_) {}
    textSize.addEventListener('click', () => {
      const enabled = textSize.getAttribute('aria-pressed') !== 'true';
      apply(enabled);
      try { localStorage.setItem(key, String(enabled)); } catch (_) {}
    });
  }
})();
