/**
 * Highlight active category pill while scrolling.
 */
export function initCategorySpy() {
  if (!('IntersectionObserver' in window)) return;

  const sections = document.querySelectorAll('.menu-section[id^="cat-"]');
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const catId = entry.target.id.replace('cat-', '');
        const menuId = entry.target.dataset.menuSection;
        const nav = document.querySelector(`[data-category-nav="${menuId}"]`);
        if (!nav) return;

        nav.querySelectorAll('[data-cat-link]').forEach((pill) => {
          const isActive = pill.dataset.catLink === catId;
          pill.classList.toggle('is-active', isActive);
        });
      });
    },
    {
      rootMargin: '-18% 0px -65% 0px',
      threshold: 0,
    }
  );

  sections.forEach((sec) => observer.observe(sec));
}
