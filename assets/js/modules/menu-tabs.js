/**
 * Switch cleanly between the four all-day menu panels.
 * Keeps URL hash in sync and updates the Fiesta border accent.
 */
export function initMenuTabs() {
  const tabs = document.querySelectorAll('[data-menu-tab]');
  const panels = document.querySelectorAll('[data-menu-panel]');
  const catNavs = document.querySelectorAll('[data-category-nav]');
  const menuIds = new Set([...tabs].map((tab) => tab.dataset.menuTab));

  if (!tabs.length || !panels.length) return;

  function activate(menuId, updateHash = true) {
    if (!menuIds.has(menuId)) return;

    document.body.setAttribute('data-active-menu', menuId);

    tabs.forEach((tab) => {
      const isSelected = tab.dataset.menuTab === menuId;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    panels.forEach((panel) => {
      panel.hidden = panel.dataset.menuPanel !== menuId;
    });

    catNavs.forEach((nav) => {
      nav.hidden = nav.dataset.categoryNav !== menuId;
    });

    if (updateHash && window.location.hash !== `#${menuId}`) {
      history.replaceState(null, '', `#${menuId}`);
    }
  }

  // Click delegation on tabs
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      activate(tab.dataset.menuTab);
    });

    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = tabs[(index + dir + tabs.length) % tabs.length];
        next.focus();
        activate(next.dataset.menuTab);
      }
    });
  });

  // Footer / internal anchor links pointing to a menu panel.
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href*="#"]');
    if (!link) return;
    const targetId = link.getAttribute('href').split('#')[1];
    if (menuIds.has(targetId)) {
      e.preventDefault();
      activate(targetId);
      const panel = document.querySelector(`[data-menu-panel="${targetId}"]`);
      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // Initial state from hash or local time (helpful default: breakfast 7am–12pm if no hash)
  const hash = window.location.hash.replace('#', '');
  if (menuIds.has(hash)) {
    activate(hash, false);
  } else {
    const hour = new Date().getHours();
    const initial = hour >= 6 && hour < 12 && menuIds.has('desayunos') ? 'desayunos' : 'noche';
    activate(initial, false);
  }
}
