// Açılır bağlantı listeleri. Enter, boşluk ve Tab için yerleşik details davranışı korunur.
(() => {
  'use strict';
  const nav = document.querySelector('.tn-nav');
  if (!nav) return;
  const groups = [...nav.querySelectorAll('.tn-group')];
  const titles = groups.map(group => group.querySelector('summary'));
  const entries = [...nav.querySelectorAll('[data-section-link]')];

  function close(except = null) {
    for (const group of groups) if (group !== except && group.open) group.open = false;
  }
  function dismiss(group) {
    group.open = false;
    group.querySelector('summary').focus({preventScroll:true});
  }

  function markPage() {
    close();
    const section = document.body.dataset.section;
    let current = null;
    if (location.hash === '#pratik') {
      current = entries.find(link => link.dataset.sectionLink === 'games');
    } else if (section) {
      current = entries.find(link => link.dataset.sectionLink === section);
    } else if (location.pathname.includes('/ogrenme/')) {
      current = entries.find(link => link.dataset.sectionLink === 'lessons');
    } else {
      current = entries.find(link => link.pathname === location.pathname && (!link.hash || link.hash === location.hash));
    }
    const active = current?.closest('details');
    for (const a of entries) {
      if (a === current) a.setAttribute('aria-current', a.href === location.href ? 'page' : 'location');
      else a.removeAttribute('aria-current');
    }
    titles.forEach((title,i) => {
      if (groups[i] === active) title.setAttribute('aria-current','location');
      else title.removeAttribute('aria-current');
    });
  }

  for (const group of groups) {
    const trigger = group.querySelector('summary');
    const panel = group.querySelector('.tn-panel');
    group.addEventListener('toggle', () => {
      if (!group.open) return;
      close(group);
      if (!panel.contains(document.activeElement)) panel.scrollTop = 0;
    });
    group.querySelector('button').addEventListener('click', () => dismiss(group));
    group.addEventListener('keydown', event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const key = event.key;
      const links = [...group.querySelectorAll('a')];
      const onTrigger = event.target === trigger;
      const i = links.indexOf(event.target);
      if (onTrigger && ['ArrowLeft','ArrowRight'].includes(key)) {
        event.preventDefault();
        const next = (titles.indexOf(trigger)+(key === 'ArrowRight'?1:-1)+titles.length)%titles.length;
        close();
        titles[next].focus();
      } else if ((onTrigger || i >= 0) && ['ArrowDown','ArrowUp','Home','End'].includes(key)) {
        event.preventDefault();
        close(group);
        group.open = true;
        const first = key === 'Home' || (onTrigger && key === 'ArrowDown');
        const last = key === 'End' || (onTrigger && key === 'ArrowUp');
        const next = first ? 0 : last ? links.length-1 : (i+(key === 'ArrowDown'?1:-1)+links.length)%links.length;
        links[next].focus();
      }
    });
  }
  document.addEventListener('keydown',event => {
    const opened = groups.find(group => group.open);
    if (event.key === 'Escape' && opened) {
      event.preventDefault();
      dismiss(opened);
    }
  });
  document.addEventListener('focusin',event => close(event.target.closest('.tn-group')));
  document.addEventListener('click',event => {
    const link = event.target.closest('a');
    if (link && nav.contains(link)) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      close();
      // Aynı sayfaya tekrar tıklandığında hashchange tetiklenmez.
      if (link.href === location.href) {
        event.preventDefault();
        const target = document.getElementById(location.hash.slice(1)) ||
          [...document.querySelectorAll('main')].find(main => main.getClientRects().length)?.querySelector('h1');
        if (target) {
          if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
          target.focus({preventScroll:true});
          target.scrollIntoView({block:'start'});
        }
      }
    } else if (!nav.contains(event.target)) close();
  });
  window.addEventListener('hashchange',markPage);
  window.addEventListener('pageshow',markPage);
  window.matchMedia('(max-width: 900px)').addEventListener('change',() => close());
  markPage();
})();
