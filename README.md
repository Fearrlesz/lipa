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

## Бенчмарки «Лепестка»

Страница доступна по пути `/benchmarks/` относительно корня журнала. Для GitHub Pages учитывается префикс `/lipa/`. Сборка и индексация выполняются существующим workflow. Для локальной проверки используйте Hugo Extended 0.170.1 и команду `hugo server`. Поиск требует отдельной индексации Pagefind, как в workflow.

- Данные сверяйте с парным сравнением в журнале разработки. В `data/benchmarks.yaml` поля base и model содержат подписи, values — длины двух полос в процентах от общего максимума. Максимумы по порядку равны 1, 100 %, 2, 640 символам и 20 ответам. Для длины target также задан в процентах от 640.
- Строки tasks содержат название, число примеров и два средних значения лексического сходства с десятичной запятой. Сортировка использует разность этих значений.
- При новом прогоне обновите дату, методику и пояснения в `layouts/_default/benchmarks.html`, описание в `content/benchmarks.md`, анонс в `layouts/_default/home.html` и оба PNG в `static/images/`.
- Оформление раздела и интерактив находятся в `static/css/lab.css` и `static/js/lab.js`. Без JavaScript все метрики остаются на странице. Для ссылки на конкретный показатель выберите его и скопируйте адрес из браузера.
