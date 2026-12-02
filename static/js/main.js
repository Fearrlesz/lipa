(() => {
  const nav = document.querySelector('[data-nav]');
  const navToggle = document.querySelector('[data-nav-toggle]');

  if (nav && navToggle) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      const label = navToggle.querySelector('.sr-only');
      if (label) label.textContent = open ? 'Закрыть меню' : 'Открыть меню';
    };

    navToggle.addEventListener('click', () => {
      setOpen(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) setOpen(false);
    });
  }

  const archive = document.querySelector('[data-archive]');
  if (!archive) return;

  const grid = document.querySelector('[data-archive-grid]');
  const cards = grid ? Array.from(grid.querySelectorAll('[data-article]')) : [];
  const search = archive.querySelector('[data-archive-search]');
  const chips = Array.from(archive.querySelectorAll('[data-filter]'));
  const empty = document.querySelector('[data-archive-empty]');
  let activeTag = 'all';

  const apply = () => {
    const query = (search ? search.value : '').trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const tag = card.dataset.tag || '';
      const haystack = (card.dataset.search || '').toLowerCase();
      const matchesTag = activeTag === 'all' || tag === activeTag;
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesTag && matchesQuery;

      card.hidden = !show;
      if (show) visible += 1;
    });

    if (empty) empty.hidden = visible !== 0;
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeTag = chip.dataset.filter || 'all';
      chips.forEach((item) => item.classList.toggle('is-active', item === chip));
      apply();
    });
  });

  if (search) search.addEventListener('input', apply);
  apply();
})();
