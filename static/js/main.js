(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const plural = (n, forms) => {
    const abs = Math.abs(n) % 100;
    const last = abs % 10;
    if (abs > 10 && abs < 20) return forms[2];
    if (last > 1 && last < 5) return forms[1];
    if (last === 1) return forms[0];
    return forms[2];
  };

  let statusTimer = 0;
  const showStatus = (text) => {
    const el = $('[data-action-status]');
    if (!el) return;
    el.textContent = text;
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => {
      el.textContent = '';
    }, 2800);
  };

  /* ── мобильное меню ─────────────────────────── */
  const initNav = () => {
    const nav = $('[data-nav]');
    const toggle = $('[data-nav-toggle]');
    if (!nav || !toggle) return;

    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      const label = toggle.querySelector('.sr-only');
      if (label) label.textContent = open ? 'Закрыть меню' : 'Открыть меню';
    };

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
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
  };

  /* ── фильтры архива ─────────────────────────── */
  const initArchive = () => {
    const archive = $('[data-archive]');
    if (!archive) return;

    const grid = $('[data-archive-grid]');
    const cards = grid ? $$('[data-article]', grid) : [];
    const search = $('[data-archive-search]', archive);
    const chips = $$('[data-filter]', archive);
    const empty = $('[data-archive-empty]');
    let activeTag = 'all';

    const apply = () => {
      const query = (search ? search.value : '').trim().toLowerCase();
      let visible = 0;

      cards.forEach((card) => {
        const tags = (card.dataset.tags || card.dataset.tag || '')
          .split('|')
          .filter(Boolean);
        const haystack = (card.dataset.search || '').toLowerCase();
        const matchesTag = activeTag === 'all' || tags.includes(activeTag);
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
  };

  /* ── обратный отсчёт до 1 / 15 ──────────────── */
  const initCountdowns = () => {
    const nodes = $$('[data-countdown]');
    if (!nodes.length) return;

    const mskOffset = 3 * 60 * 60 * 1000;
    const update = () => {
      const now = new Date();
      const msk = new Date(now.getTime() + mskOffset);
      const year = msk.getUTCFullYear();
      const month = msk.getUTCMonth();
      const candidates = [];

      for (let i = 0; i < 3; i += 1) {
        [1, 15].forEach((day) => {
          candidates.push(Date.UTC(year, month + i, day) - mskOffset);
        });
      }

      const target = candidates.find((time) => time > now.getTime());
      if (!target) return;

      const targetDate = new Date(target);
      const days = Math.ceil((target - now.getTime()) / 86400000);
      let label = `${days} ${plural(days, ['день', 'дня', 'дней'])}`;
      if (days <= 0) label = 'сегодня';
      else if (days === 1) label = 'завтра';

      const dateLabel = targetDate.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        timeZone: 'Europe/Moscow',
      });

      nodes.forEach((node) => {
        node.title = `${dateLabel} · 00:00 МСК`;
        const value = $('[data-countdown-value]', node);
        if (value) value.textContent = label;
      });
    };

    update();
    window.setInterval(update, 60000);
  };

  /* ── прогресс чтения ────────────────────────── */
  const initReadingProgress = () => {
    const bar = $('[data-reading-progress]');
    if (!bar) return;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  };

  /* ── поделиться ─────────────────────────────── */
  const initShare = () => {
    $$('[data-share]').forEach((button) => {
      button.addEventListener('click', async () => {
        const url = button.dataset.url || window.location.href;
        const title = button.dataset.title || document.title;

        if (navigator.share) {
          try {
            await navigator.share({ title, url });
            return;
          } catch (error) {
            if (error && error.name === 'AbortError') return;
          }
        }

        try {
          await navigator.clipboard.writeText(url);
          showStatus('Ссылка скопирована');
        } catch (error) {
          const field = document.createElement('textarea');
          field.value = url;
          field.setAttribute('readonly', '');
          field.style.position = 'fixed';
          field.style.opacity = '0';
          document.body.appendChild(field);
          field.select();
          try {
            document.execCommand('copy');
            showStatus('Ссылка скопирована');
          } catch (fallbackError) {
            showStatus('Не удалось скопировать');
          }
          field.remove();
        }
      });
    });
  };

  /* ── полка ──────────────────────────────────── */
  const initShelf = () => {
    const key = 'lipa:shelf:v1';
    const dialog = $('[data-shelf-dialog]');
    const list = $('[data-shelf-list]');
    const empty = $('[data-shelf-empty]');
    const count = $('[data-shelf-count]');

    const read = () => {
      try {
        const raw = window.localStorage.getItem(key);
        const parsed = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(parsed)) return [];
        return parsed
          .filter((item) => item && typeof item.url === 'string' && typeof item.title === 'string')
          .slice(0, 100);
      } catch (error) {
        return [];
      }
    };

    const render = (items) => {
      if (!list) return;
      list.replaceChildren();

      items.forEach((item) => {
        const row = document.createElement('li');
        row.className = 'shelf-item';

        const body = document.createElement('div');

        const link = document.createElement('a');
        link.href = item.url;
        link.textContent = item.title;
        body.appendChild(link);

        const meta = document.createElement('div');
        meta.className = 'shelf-item-meta';

        if (item.tag) {
          const tag = document.createElement('span');
          tag.className = 'tag';
          tag.textContent = item.tag;
          meta.appendChild(tag);
        }

        if (item.added) {
          const date = document.createElement('span');
          date.className = 'shelf-date';
          date.textContent = new Date(item.added).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'short',
          });
          meta.appendChild(date);
        }

        if (meta.childNodes.length) body.appendChild(meta);

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'shelf-remove';
        remove.textContent = 'убрать';
        remove.addEventListener('click', () => {
          const next = read().filter((entry) => entry.url !== item.url);
          write(next);
        });

        row.append(body, remove);
        list.appendChild(row);
      });

      if (empty) empty.hidden = items.length !== 0;
    };

    const sync = () => {
      const items = read();
      const saved = new Set(items.map((item) => item.url));

      $$('[data-shelf-toggle]').forEach((button) => {
        const isSaved = saved.has(button.dataset.url);
        button.classList.toggle('is-saved', isSaved);
        button.setAttribute('aria-pressed', String(isSaved));
        const label = $('[data-shelf-label]', button);
        if (label) label.textContent = isSaved ? 'На полке' : 'На полку';
        if (button.classList.contains('card-save')) {
          button.title = isSaved ? 'Убрать с полки' : 'На полку';
        }
      });

      if (count) {
        count.textContent = String(items.length);
        count.hidden = items.length === 0;
      }

      render(items);
    };

    const write = (items) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(items));
      } catch (error) {
        showStatus('Браузер не разрешил сохранить');
      }
      sync();
    };

    $$('[data-shelf-toggle]').forEach((button) => {
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();

        const url = button.dataset.url;
        if (!url) return;

        const current = read();
        const index = current.findIndex((item) => item.url === url);

        if (index >= 0) {
          current.splice(index, 1);
          write(current);
          showStatus('Убрано с полки');
          return;
        }

        current.unshift({
          url,
          title: button.dataset.title || document.title,
          tag: button.dataset.tag || '',
          added: Date.now(),
        });
        write(current);
        showStatus('Добавлено на полку');
      });
    });

    const open = () => {
      if (!dialog || typeof dialog.showModal !== 'function') {
        showStatus('Полка не открылась');
        return;
      }
      sync();
      dialog.showModal();
    };

    $$('[data-shelf-open]').forEach((button) => {
      button.addEventListener('click', open);
    });

    const close = $('[data-shelf-close]');
    if (close && dialog) close.addEventListener('click', () => dialog.close());

    if (dialog) {
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
      });
    }

    window.addEventListener('storage', (event) => {
      if (event.key === key) sync();
    });

    sync();
  };

  /* ── полнотекстовый поиск ───────────────────── */
  const initSearch = () => {
    const dialog = $('[data-search-dialog]');
    const input = $('[data-search-input]');
    const status = $('[data-search-status]');
    const list = $('[data-search-results]');
    if (!dialog || !input || !status || !list) return;

    const basePath = document.body.dataset.basePath || '/';
    const pagefindUrl = document.body.dataset.pagefindUrl || '';
    let pagefind = null;
    let loading = null;
    let sequence = 0;
    let timer = 0;

    const normalizeUrl = (url) => {
      if (!url) return basePath;
      if (/^https?:\/\//i.test(url)) return url;
      if (url.startsWith(basePath)) return url;
      if (url.startsWith('/')) return basePath.replace(/\/$/, '') + url;
      return basePath + url;
    };

    const load = async () => {
      if (pagefind) return pagefind;
      if (!loading) {
        loading = (async () => {
          if (!pagefindUrl) throw new Error('Pagefind bundle path is missing');
          const module = await import(pagefindUrl);
          await module.init();
          if (typeof module.options === 'function') {
            await module.options({ baseUrl: basePath });
          }
          pagefind = module;
          return module;
        })();
      }
      return loading;
    };

    const setStatus = (text) => {
      status.textContent = text;
    };

    const render = (results) => {
      list.replaceChildren();

      results.forEach((result) => {
        const row = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'search-result';
        link.href = normalizeUrl(result.url);

        const kicker = document.createElement('span');
        kicker.className = 'search-result-kicker';
        kicker.textContent = (result.meta && result.meta.tag) || 'текст';

        const title = document.createElement('h3');
        title.textContent =
          (result.meta && result.meta.title) || result.url || 'Без названия';

        const excerpt = document.createElement('p');
        excerpt.innerHTML = result.excerpt || '';

        link.append(kicker, title, excerpt);
        row.appendChild(link);
        list.appendChild(row);
      });
    };

    const run = async () => {
      const query = input.value.trim();
      const current = ++sequence;

      if (query.length < 2) {
        list.replaceChildren();
        setStatus('Введите хотя бы два символа.');
        return;
      }

      setStatus('Ищу…');

      try {
        const engine = await load();
        const search = await engine.search(query);
        const results = await Promise.all(
          search.results.slice(0, 8).map((result) => result.data())
        );

        if (current !== sequence) return;

        render(results);
        setStatus(
          results.length
            ? `${results.length} ${plural(results.length, ['текст', 'текста', 'текстов'])}`
            : 'Ничего не нашлось. Попробуй другое слово.'
        );
      } catch (error) {
        if (current !== sequence) return;
        list.replaceChildren();
        setStatus('Поиск доступен в собранной версии сайта.');
      }
    };

    input.addEventListener('input', () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(run, 220);
    });

    const open = () => {
      if (typeof dialog.showModal !== 'function') return;
      dialog.showModal();
      window.setTimeout(() => input.focus(), 30);
      if (input.value.trim().length >= 2) run();
    };

    $$('[data-search-open]').forEach((button) => {
      button.addEventListener('click', open);
    });

    const close = $('[data-search-close]');
    if (close) close.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    document.addEventListener('keydown', (event) => {
      const target = event.target;
      const tag = target && target.tagName ? target.tagName.toLowerCase() : '';
      const typing =
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        (target && target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && (event.key === 'k' || event.key === 'K')) {
        event.preventDefault();
        open();
        return;
      }

      if (event.key === '/' && !typing) {
        event.preventDefault();
        open();
      }
    });
  };

  initNav();
  initArchive();
  initCountdowns();
  initReadingProgress();
  initShare();
  initShelf();
  initSearch();
})();
