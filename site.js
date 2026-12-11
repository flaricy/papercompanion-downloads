'use strict';

(() => {
  const downloads = document.querySelector('.downloads');
  const platform = navigator.userAgentData?.platform || navigator.platform || '';
  const mobile = navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Mac/i.test(platform) && navigator.maxTouchPoints > 1);
  const system = mobile ? '' : /Win/i.test(platform) ? 'windows' : /Mac/i.test(platform) ? 'macos' : '';
  downloads.dataset.detected = system || 'unknown';
  if (system) {
    const preferred = downloads.querySelector('[data-platform="' + system + '"]');
    preferred.classList.add('primary');
    downloads.prepend(preferred);
  }

  const gallery = document.querySelector('.showcase');
  const list = gallery.querySelector('.view-options');
  const tabs = [...list.querySelectorAll('[data-view]')];
  const panels = tabs.map(tab => document.querySelector(tab.hash));
  function select(index) {
    tabs.forEach((tab, i) => {
      const chosen = index === i;
      tab.setAttribute('aria-selected', String(chosen));
      tab.tabIndex = chosen ? 0 : -1;
      panels[i].hidden = !chosen;
    });
  }
  list.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    const panel = panels[index];
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.tabIndex = 0;
    tab.addEventListener('click', event => {
      event.preventDefault();
      select(index);
    });
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else if (event.key === ' ') next = index;
      else return;
      event.preventDefault();
      select(next);
      tabs[next].focus();
    });
  });
  const linked = panels.findIndex(panel => '#' + panel.id === location.hash);
  select(linked < 0 ? 0 : linked);
  gallery.classList.add('enhanced');
})();
