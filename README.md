# ЛИПА — Hugo-проект

Журнальный сайт рецензий: один общий шаблон, статьи — Markdown-файлы в `content/posts/`.

- Сайт: <https://fearrlesz.github.io/lipa/>
- Репозиторий: <https://github.com/Fearrlesz/lipa>

## Что здесь

- `hugo.toml` — настройки сайта (название, выпуск, `baseURL`)
- `layouts/` — шаблоны и шорткоды (`chapter`, `score`, `verdict`) — **трогать не нужно**, дизайн меняется здесь один раз для всех статей
- `static/css/style.css` — весь CSS сайта в одном файле
- `static/images/` — постеры и картинки
- `content/posts/` — **статьи**. Каждая статья = один `.md`-файл: шапка с полями + текст
- `archetypes/posts.md` — заготовка новой статьи
- `.github/workflows/deploy.yml` — автодеплой на GitHub Pages
- `public/` — **генерируется Hugo**, в git не хранится

## Как написать статью

```bash
hugo new posts/moy-novyj-film.md
```

Откроется заготовка. Заполняешь поля в шапке:

- `title`, `date`, `draft`, `slug`, `description` — служебные поля
- `director`, `place`, `format`, `num`, `tag` — мета-строка под заголовком
- `poster` — путь к картинке внутри `static/` (например `images/poster.jpg`); можно оставить пустым
- `c1`, `c2`, `glow` — цвета визуальной плашки
- `band_note` — подпись на плашке (можно использовать `<br>`)
- `excerpt` — текст карточки на главной и в архиве
- `next_title`, `next_meta`, `next_link` — тизер «следующий фильм»

Текст пишется внутри `{{< chapter >}}`-блоков. Главы автоматически получают уникальные слова-оглавления по циклу из 5 стилей; стиль можно задать вручную: `style="grad|outline|script|broken|caps"` (для `broken` слово пишется через дефис: `word="не-до-жа-то"`).

- Врезка-цитата в тексте: строка, начинающаяся с `> `
- Оценка: `{{< score num="10" label="..." >}}`
- Финальный вердикт: `{{< verdict num="8" label="вайб" text="..." >}}`
- Не публикуется, пока в шапке `draft: true`

## Локальный просмотр

```bash
hugo server -D     # -D показывает черновики; сайт на http://localhost:1313
```

Сборка в папку `public/`: `hugo`

## Публикация

- **GitHub Pages**: workflow лежит в `.github/workflows/deploy.yml`. Любой push в `main` собирает сайт и публикует его на <https://fearrlesz.github.io/lipa/>. Папку `public/` коммитить не нужно — её собирает GitHub Actions.
- **SourceCraft Sites (Яндекс, из РФ)**: подключи репозиторий как статический сайт, папка сборки — `public` (sourcecraft соберёт Hugo сам либо укажи команду `hugo`).
- `baseURL` в `hugo.toml` уже указывает на `https://fearrlesz.github.io/lipa/`. Если сайт переедет на другой адрес, поменяй его.

## Установка Hugo

- Windows: `winget install Hugo.Hugo.Extended` (или скачайте с gohugo.io)
- macOS: `brew install hugo`
- Linux: `snap install hugo` или бинарник с GitHub releases
