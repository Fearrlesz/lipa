# ЛИПА — Hugo-проект

Журнальный сайт о кино, технологиях и внутреннем шторме. Статьи — Markdown-файлы, дизайн и структура — Hugo-шаблоны.

- Сайт: <https://fearrlesz.github.io/lipa/>
- Репозиторий: <https://github.com/Fearrlesz/lipa>
- Локальный просмотр: <http://localhost:1313/lipa/>

## Что здесь

- `hugo.toml` — настройки сайта (`baseURL`, выпуск, текущий сезонный выпуск)
- `layouts/` — шаблоны, партиалы и shortcode-блоки
- `static/css/style.css` — весь CSS сайта
- `static/js/main.js` — мобильное меню, поиск и фильтры архива
- `static/images/` — постеры и картинки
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
- `num`, `tag` — номер материала и тема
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

Открывай <http://localhost:1313/lipa/>. `-D` показывает черновики.

Сборка в `public/`:

```bash
hugo --gc --minify
```

## Публикация

Любой push в `main` запускает GitHub Actions и публикует сайт на <https://fearrlesz.github.io/lipa/>. Папку `public/` коммитить не нужно.

`baseURL` в `hugo.toml` уже указывает на GitHub Pages. Если сайт переедет, поменяй его.

## Установка Hugo

- Windows: `winget install Hugo.Hugo.Extended`
- macOS: `brew install hugo`
- Linux: `snap install hugo` или бинарник с GitHub releases
