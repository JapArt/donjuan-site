import { initNavigation } from './modules/navigation.js';
import { initMenuTabs } from './modules/menu-tabs.js';
import { initMenuFilters } from './modules/menu-filter.js';
import { initCategorySpy } from './modules/category-spy.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initMenuTabs();
  initMenuFilters();
  initCategorySpy();
});
