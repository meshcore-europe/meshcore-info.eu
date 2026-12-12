---
title: Створи ключ
layout: keygen
lead: Дай своєму repeater префікс, якого не використовує жоден repeater поблизу. Знайди вільний префікс, створи ключ, який із нього починається, і встанови цей ключ.
description: Створи ключ MeshCore із вибраним префіксом у браузері, щоб жоден repeater поблизу не мав такого самого префікса в шляху.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6377a717'
  seeded: '2026-12-12'
  fields: {title: 'e798fa1b', lead: 'a855fdb1', description: 'e2c1d5de'}
  sections: ['6377a717']
  blocks: ['843e44ff', '3fd0fb04']
---

Repeater передає повідомлення далі для всіх довкола. У шляху MeshCore
позначає кожен repeater першими байтами його публічного ключа:
це його префікс. Якщо в repeater поблизу такий самий префікс, зі шляху не видно,
який із двох передав повідомлення. MeshCore вибирає ключ випадково. Тут
ти створюєш ключ із потрібним тобі префіксом.

Вибери 2-байтовий префікс. 13 жовтня 2026 року [MeshCore Analyzer](https://meshcore-analyzer.eu/)
виявив, що в Європі кожен 1-байтовий префікс уже мають кілька вузлів. Path hash size (налаштування
відправника) визначає, скільки байтів кожного префікса потрапляє у шлях; див. [команди CLI](/guides/cli/).
