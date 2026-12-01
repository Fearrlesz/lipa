---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
draft: true
description: ""

# ── мета-строка под заголовком ──
director: ""
place: ""
format: ""
num: ""
tag: "кино"

# ── постер и цвета визуальной плашки ──
poster: ""
c1: "#2f3d4d"
c2: "#1b232e"
glow: "rgba(240,163,184,0.35)"
band_note: ""

# ── карточка на главной ──
excerpt: ""

# ── тизер «следующий фильм» ──
next_title: ""
next_meta: ""
next_link: ""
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
