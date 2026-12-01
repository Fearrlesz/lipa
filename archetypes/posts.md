---
title: "{{ replace .Name "-" " " | title }}"
date: {{ .Date }}
draft: true
description: ""

director: ""
place: ""
format: ""
num: ""
tag: "кино"

c1: "#2f3d4d"
c2: "#1b232e"
glow: "rgba(240,163,184,0.35)"
band_note: ""

excerpt: ""

next_title: ""
next_meta: ""
next_link: ""
---

{{< chapter word="" caption="" lead="true" >}}
(лид-абзац — цепляющий вопрос или тезис)
{{< /chapter >}}

{{< chapter word="" caption="" >}}
(текст главы; врезка — строка, начинающаяся с «> »; оценка — {{< score num="" label="" >}})
{{< /chapter >}}

{{< chapter word="" caption="" >}}
{{< verdict num="" label="" text="" >}}
{{< /chapter >}}
