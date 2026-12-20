/**
 * Client-side search and dietary tag filters for each menu panel.
 * Accent-insensitive matching so "camaron" matches "camarón".
 */
function normalize(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function initMenuFilters() {
  const searchInputs = document.querySelectorAll('[data-menu-search]');
  const tagButtons = document.querySelectorAll('[data-tag-filter]');

  if (!searchInputs.length && !tagButtons.length) return;

  const state = {
    noche: { query: '', tag: '' },
    desayunos: { query: '', tag: '' },
    bebidas: { query: '', tag: '' },
    alcohol: { query: '', tag: '' },
  };

  function applyFilter(menuId) {
    const panel = document.querySelector(`[data-menu-panel="${menuId}"]`);
    if (!panel) return;

    const { query, tag } = state[menuId];
    const sections = panel.querySelectorAll(`[data-menu-section="${menuId}"]`);
    let totalVisible = 0;

    sections.forEach((section) => {
      const items = section.querySelectorAll('[data-menu-item]');
      let sectionVisible = 0;

      items.forEach((item) => {
        const haystack = normalize(item.dataset.search || item.textContent);
        const tags = (item.dataset.tags || '').split(/\s+/).filter(Boolean);
        const matchesQuery = !query || haystack.includes(query);
        const matchesTag = !tag || tags.includes(tag);
        const show = matchesQuery && matchesTag;

        item.hidden = !show;
        if (show) sectionVisible += 1;
      });

      section.hidden = sectionVisible === 0;
      totalVisible += sectionVisible;
    });

    const emptyEl = panel.querySelector(`[data-empty-state="${menuId}"]`);
    if (emptyEl) emptyEl.hidden = totalVisible > 0;
  }

  searchInputs.forEach((input) => {
    const menuId = input.dataset.menuSearch;
    if (!state[menuId]) return;
    input.addEventListener('input', () => {
      state[menuId].query = normalize(input.value.trim());
      applyFilter(menuId);
    });
  });

  tagButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const menuId = btn.dataset.targetMenu;
      const tag = btn.dataset.tagFilter;
      if (!state[menuId]) return;
      const isActive = state[menuId].tag === tag;

      state[menuId].tag = isActive ? '' : tag;

      document
        .querySelectorAll(`[data-tag-filter][data-target-menu="${menuId}"]`)
        .forEach((other) => {
          const active = other.dataset.tagFilter === state[menuId].tag;
          other.setAttribute('aria-pressed', String(active));
        });

      applyFilter(menuId);
    });
  });
}
