// Interactive build switcher for multi-version project pages.
// Supports URL hash deep-links (e.g. #v1-majd or #v1.0-mars-only) so links from
// YouTube descriptions open the exact historical tutorial build immediately.
document.addEventListener('DOMContentLoaded', () => {
  const frame = document.getElementById('game-frame');
  const fullscreenBtn = document.getElementById('fullscreen-link');
  const reloadBtn = document.getElementById('reload-btn');
  const banner = document.getElementById('version-summary');
  const tabs = [...document.querySelectorAll('[data-version-id]')];

  if (!frame || tabs.length === 0) return;

  function selectVersion(tab, updateHash = true) {
    const id = tab.dataset.versionId;
    const url = tab.dataset.playUrl;
    const summary = tab.dataset.summary;

    tabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });

    if (frame.getAttribute('src') !== url) {
      frame.setAttribute('src', url);
    }
    if (fullscreenBtn) {
      fullscreenBtn.setAttribute('href', url);
    }
    if (banner && summary) {
      banner.innerHTML = summary;
    }
    if (updateHash && id) {
      history.replaceState(null, '', `#${id}`);
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => selectVersion(tab, true));
  });

  if (reloadBtn) {
    reloadBtn.addEventListener('click', () => {
      const current = frame.getAttribute('src');
      if (current) frame.setAttribute('src', current);
    });
  }

  // Activate build matching URL hash if present
  const hashId = location.hash.replace(/^#/, '');
  const initialTab = tabs.find(t => t.dataset.versionId === hashId) || tabs[0];
  selectVersion(initialTab, false);
});
