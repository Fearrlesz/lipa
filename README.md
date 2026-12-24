# ЛИПА — Hugo-проект

Журнальный сайт о кино, технологиях и внутреннем шторме. Статьи — Markdown-файлы, дизайн и структура — Hugo-шаблоны.

- Сайт: <https://fearrlesz.github.io/lipa/>
- Репозиторий: <https://github.com/Fearrlesz/lipa>
- Локальный просмотр: <http://localhost:1313/lipa/>

## Что здесь

- `hugo.toml` — настройки сайта (`baseURL`, выпуск, текущий сезонный выпуск, темы, Telegram)
- `layouts/` — шаблоны, партиалы и shortcode-блоки
- `layouts/partials/og-image.html` — генерация OpenGraph-картинок 1200×630
- `static/css/style.css` — весь CSS сайта
- `static/js/main.js` — мобильное меню, поиск, фильтры архива, полка, прогресс чтения, шеринг
- `static/images/` — постеры и картинки
- `assets/images/og-base.jpg` — подложка для OpenGraph-картинок
- `assets/fonts/` — шрифты PT Serif для генерации OpenGraph
- `content/posts/` — статьи
- `content/issues/` — сезонные выпуски
- `content/about.md` — страница «О журнале»
- `data/name.yaml` — расшифровка названия ЛИПА
- `data/upcoming.yaml` — анонсы для блока «Скоро» на главной
- `archetypes/posts.md` — заготовка рецензии
- `archetypes/essay.md` — заготовка эссе
- `.github/workflows/deploy.yml` — автодеплой на GitHub Pages
- `public/` — генерируется Hugo, в git не хранится

## Новая рецензия

```bash
hugo new content posts/moy-novyj-film.md
```

Основные поля шапки:

- `title`, `date`, `draft`, `slug`, `description` — служебные
- `kicker`, `kicker_tail` — надзаголовок и подпись рубрики
- `director`, `place`, `format`, `byline` — мета-строка
- `meta_1`, `meta_2` — дополнительные поля мета-строки (если нужны)
- `num` — номер материала
- `tags` — темы материала, например `tags: ["кино"]`; из них строятся страницы `/tags/` и блок «По теме»
- `poster` — путь к постеру: `images/foo.jpg` для `static/images/` или `cover.jpg` для page bundle
- `c1`, `c2`, `glow` — цвета визуальной плашки
- `band_note` — подпись на плашке, можно использовать `<br>`
- `excerpt` — текст карточки на главной и в архиве
- `next_title`, `next_meta`, `next_link`, `next_label` — тизер следующего материала
- `issue`, `issue_order` — привязка к сезонному выпуску

Текст пишется внутри `{{< chapter >}}`-блоков. Главы автоматически получают слова-оглавления по циклу из 5 стилей; стиль можно задать вручную: `style="grad|outline|script|broken|caps"` (для `broken` слово пишется через дефис: `word="не-до-жа-то"`).

Внутри главы работают обычные Markdown-заголовки `##`, `###`, списки, таблицы, ссылки и цитаты `> `. Оценка: `{{< score num="10" label="..." >}}`. Финальный вердикт: `{{< verdict num="8" label="вайб" text="..." >}}`.

## Новая статья-эссе

```bash
hugo new content posts/ai-kak-zerkalo.md --kind essay
```

Заготовка `archetypes/essay.md` уже содержит `type: "essay"`, рубрику «эссе» и примеры врезок. Для эссе используй `{{< note title="..." >}}...{{< /note >}}`, `{{< figure src="..." alt="..." caption="..." >}}` и `{{< divider >}}`.

## Картинки

- `static/images/foo.jpg` → в шапке `poster: "images/foo.jpg"`
- page bundle: `content/posts/foo/index.md` + `cover.jpg` рядом → `poster: "cover.jpg"`
- в теле статьи: `{{< figure src="images/foo.jpg" alt="..." caption="..." >}}`

Для page bundle Hugo может делать ресайз и WebP. Для `static/` картинка отдаётся как есть.

## Поиск, темы и связанные материалы

- Полнотекстовый поиск — [Pagefind](https://pagefind.app/). Индексируются только обычные страницы статей (маркер `data-pagefind-body`), поэтому выпуски, архивы и списки не дублируются в выдаче.
- Поиск собирается после Hugo отдельной командой и работает только на собранном сайте (в `hugo server` его нет).
- Темы задаются полем `tags` в шапке статьи. Страница всех тем — `/tags/`, страница темы — `/tags/<тема>/`.
- Блок «По теме» внизу статьи собирается через `related` в `hugo.toml`: сначала совпадение по тегам, затем свежие материалы. Если совпадений нет, блок не выводится.

## Полка и прогресс чтения

- Кнопка «На полке» сохраняет статью в `localStorage` браузера (ключ `lipa:shelf:v1`). Полка открывается из шапки и не требует аккаунта.
- На странице статьи сверху показывается полоса прогресса чтения.
- Кнопка «Поделиться» использует системный `navigator.share`, а если он недоступен — копирует ссылку в буфер обмена.

## OpenGraph-картинки

Картинки для соцсетей генерируются автоматически из `assets/images/og-base.jpg`: на подложку наносятся рубрика и заголовок страницы. Отдельные файлы для каждой статьи не нужны.

Для генерации нужен **Hugo Extended** — `images.Text` работает только в extended-сборке. Если собрать обычным Hugo, сборка упадёт на партиале `og-image.html`.

## Telegram

Ссылка на канал задаётся в `hugo.toml`:

```toml
[params]
telegram = "https://t.me/your_channel"
```

Пока параметр пустой, в подвале показывается «Telegram · скоро». Кнопка «Telegram» на странице статьи ведёт на ту же ссылку.

## Сезонный выпуск

Выпуск — это папка с `_index.md`:

```text
content/issues/2026-osen/_index.md
```

В шапке выпуска:

```yaml
layout: "season"
season: "2026-osen"
assembled: false
cover: "images/oblozhka.jpg"
```

`assembled: false` — выпуск ещё собирается, его статьи остаются обычными постами и видны на главной и в архиве. Поставь `assembled: true`, когда сборник готов: после этого статьи читаются только внутри выпуска.

У статей:

```yaml
issue: "2026-osen"
issue_order: 1
```

Страница выпуска собирает обложку, содержание и полные тексты статей: `/lipa/issues/2026-osen/`. Для печати в PDF открой выпуск в браузере и используй «Печать → Сохранить как PDF»; в CSS уже есть `@media print`.

Статья с заполненным `issue` остаётся в «Архиве» и в «Свежих текстах» на главной, пока у выпуска стоит `assembled: false`. Когда выпуск собран (`assembled: true`), все его статьи читаются только внутри выпуска. Выпуски собираются 1 и 15 числа каждого месяца.

## Локальный просмотр

```bash
hugo server -D
```

Открывай <http://localhost:1313/lipa/>. `-D` показывает черновики. Поиск в `hugo server` не работает: для него нужна отдельная сборка Pagefind.

Сборка в `public/` вместе с поисковым индексом:

```bash
hugo --gc --minify --cleanDestinationDir
npx --yes pagefind@1.6.0 --site public --force-language ru
```

Готовый сайт можно открыть любым статическим сервером, например `npx serve public`.

## Публикация

Любой push в `main` запускает GitHub Actions и публикует сайт на <https://fearrlesz.github.io/lipa/>. Workflow сам собирает Hugo Extended и Pagefind, поэтому `public/` коммитить не нужно.

`baseURL` в `hugo.toml` уже указывает на GitHub Pages. Если сайт переедет, поменяй его.

## Установка Hugo

Нужен **Hugo Extended**: обычная сборка не умеет `images.Text`, без которого не работают OpenGraph-картинки.

- Windows: `winget install Hugo.Hugo.Extended`
- macOS: `brew install hugo`
- Linux: `snap install hugo` или бинарник с GitHub releases (выбери extended-архив)

## Лаборатория

Исследовательский журнал: `/lab/` (на GitHub Pages — `/lipa/lab/`).
Записи хранятся в `content/lab/`, каталог автоматически выводит их по `weight`.
Для заметок выбирайте `layout: lab-article`; для отчётов — `layout: lab-report`
и имя отчёта в поле `benchmark`.

- `data/lab/pilot_v01.json` — числовые результаты пилота, группы сравнений и метаданные иллюстраций. Для каждой метрики указываются исходные значения, максимум шкалы, единица и число знаков; изменение указывается в своей единице (п.п. для точности, %, относительно базы, для loss). Эти значения не следует смешивать между бенчмарками.
- `layouts/partials/lab/` — переиспользуемые шапка, сравнительная таблица и навигация; `layouts/shortcodes/lab-lora.html` — схема адаптера для заметки.
- `static/css/lab.css` — дополнение к общей теме, без новых JS-зависимостей. Все новые результаты доступны без JavaScript. Графики публикации лежат в `static/images/lab/pilot-v01/`, таблицы содержат те же значения в доступном текстовом виде.
- `/benchmarks/` — сохранённая страница первого эксперимента от 20.12.2026. Её данные (`data/benchmarks.yaml`), интерактив (`static/js/lab.js`) и исходные изображения не заменяются результатами расширенного пилота. Поля values содержат длины полос в процентах от общего максимума; сортировка tasks основана на разности лексического сходства.
- При новом эксперименте добавляйте новую запись и отдельный файл данных, не изменяйте исторические числа. Указывайте отрицательные результаты, протокол, выборку и ограничения.

Локальная проверка: Hugo Extended 0.170.1, `hugo --minify` и `python3 scripts/check_lab.py public` (Python 3.11+); для просмотра — `hugo server`. Smoke-check также выполняется в CI. В существующем workflow Pagefind индексирует тексты (`npx --yes pagefind@1.6.0 --site public --force-language ru`). Сайт сохраняет префикс `/lipa/` при публикации.
