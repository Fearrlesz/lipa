# ЛИПА — Hugo-проект

Журнальный сайт рецензий: один общий шаблон, статьи — файлы-данные в `content/posts/`.

## Что здесь

- `hugo.toml` — настройки сайта (название, выпуск, URL)
- `layouts/` — шаблоны и шорткоды (`chapter`, `score`, `verdict`) — **трогать не нужно**, дизайн меняется здесь один раз для всех статей
- `static/css/style.css` — весь CSS сайта в одном файле
- `content/posts/` — **статьи**. Каждая статья = один .md-файл: шапка с полями + текст
- `archetypes/posts.md` — заготовка новой статьи

## Как написать статью

```bash
hugo new posts/moy-novyj-film.md
```

Откроется заготовка: заполняешь поля в шапке (режиссёр, город, №, цвета плашки), пишешь текст внутри `{{< chapter >}}`-блоков. Главы автоматически получают уникальные слова-оглавления по циклу из 5 стилей; стиль можно задать вручную: `style="grad|outline|script|broken|caps"` (для `broken` слово пишется через дефис: `word="не-до-жа-то"`).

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

- **GitHub Pages**: workflow уже лежит в `.github/workflows/deploy.yml` — положи репозиторий на GitHub, включи Pages → «GitHub Actions», всё собирается само при каждом push.
- **SourceCraft Sites (Яндекс, из РФ)**: подключи репозиторий как статический сайт, папка сборки — `public` (sourcecraft соберёт hugo сам либо укажи команду `hugo`).
- Перед выкладкой поменяй `baseURL` в `hugo.toml` на реальный адрес сайта.

## Установка Hugo

- Windows: `winget install Hugo.Hugo.Extended` (или скачайте с gohugo.io)
- macOS: `brew install hugo`
- Linux: `snap install hugo` или бинарник с GitHub releases
