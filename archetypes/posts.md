---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
draft: true
description: ""

# ── мета-строка под заголовком ──
kicker: "рецензия"
kicker_tail: "дневник зрителя"
director: ""
place: ""
format: ""
byline: ""
meta_1: ""
meta_2: ""
num: ""
tags: ["кино"]

# ── постер и цвета визуальной плашки ──
poster: ""
c1: "#2f3d4d"
c2: "#1b232e"
glow: "rgba(240,163,184,0.35)"
band_note: ""

# ── карточка на главной ──
excerpt: ""

# ── тизер следующего материала ──
next_title: ""
next_meta: ""
next_link: ""
next_label: "следующий фильм"

# ── сезонный выпуск ──
issue: ""
issue_order: 0
---

{{< chapter word="слово" caption="подпись" lead="true" >}}
Лид-абзац — цепляющий вопрос или тезис.
{{< /chapter >}}

{{< chapter word="тема" caption="подпись" >}}
Текст главы. Врезка — строка, начинающаяся с «> ».

{{< score num="10" label="технический балл" >}}
{{< /chapter >}}

{{< chapter word="итог" caption="подпись" >}}
{{< verdict num="8" label="вайб" text="финальная формулировка" >}}
{{< /chapter >}}
