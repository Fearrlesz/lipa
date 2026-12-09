---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
draft: true
description: ""
type: "essay"

# ── мета-строка под заголовком ──
kicker: "эссе"
kicker_tail: "дневник читателя"
byline: "ЛИПА"
meta_1: ""
meta_2: ""
num: ""
tags: ["ИИ"]

# ── постер и цвета визуальной плашки ──
poster: ""
c1: "#1f2a33"
c2: "#10161d"
glow: "rgba(143,160,179,0.35)"
band_note: ""

# ── карточка на главной ──
excerpt: ""

# ── тизер следующего материала ──
next_title: ""
next_meta: ""
next_link: ""
next_label: "следующий материал"

# ── сезонный выпуск ──
issue: ""
issue_order: 0
---

{{< chapter word="вопрос" caption="точка входа" lead="true" >}}
Лид-абзац: вопрос, с которого начинается текст.
{{< /chapter >}}

{{< chapter word="оптика" caption="как смотреть" >}}
## Подзаголовок внутри главы

Текст. Можно использовать **выделение**, списки и цитаты.

> Цитата или мысль, которая держит главу.

{{< note title="К сведению" >}}
Врезка с Markdown внутри.
{{< /note >}}
{{< /chapter >}}

{{< chapter word="итог" caption="чем это оставить" >}}
Финальная мысль.
{{< /chapter >}}
