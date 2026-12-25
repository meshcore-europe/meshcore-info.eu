---
title: Lefedettségi térképek
layout: map
lead: Nézd meg, meddig ér el a mesh, hol vannak a csomópontok, és merre haladnak az üzenetek. Ezeket a térképeket közösségek működtetik szerte Európában.
description: 'Élő MeshCore-térképek, lefedettségi térképek és csomagelemzők Európára és országonként: nézd meg a közeli csomópontokat, és hogy meddig ér el a mesh.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e0c67ce5'
  seeded: '2026-12-25'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['e0c67ce5']
  blocks: ['e867bc5e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Egy csomópont akkor jelenik meg ezeken a térképeken, ha a tulajdonosa közzéteszi, vagy ha egy *megfigyelő* hallja: olyan csomópont, amely az interneten keresztül jelenti, amit hall. Ezért egyik térkép sem teljes. Az elemzők azt a forgalmat mutatják, amelyet a megfigyelőik fogadnak: csomagokat, útvonalakat és csatornaaktivitást. A közvetlen üzenetek titkosítva maradnak, ezért egyik elemző sem mutatja, mi áll bennük.

A csomópont ott látszik a térképen, ahová a tulajdonosa tette. Ez a hely lehet téves
vagy elavult. Egy flood üzenet egyszerre több útvonalon halad. A térképen látható
útvonal annak a példánynak az útja, amelyik elsőként érkezett meg. A többit senki
nem rögzíti.

Valószínűtlennek tűnik egy útvonal a térképen? Ellenőrizd 2 csomópontját a MeshCore
alkalmazás Line of Sight funkciójával. Az [átjátszó-útmutató](/repeater-guide/#check-site)
megmutatja, hogyan.

Ezekhez a térképekhez internet kell, a mesh-hez nem. Hogy miért, azt [A hálózat](/network/) oldal magyarázza el.

Átjátszót üzemeltetsz, vagyis olyan csomópontot, amely továbbadja az üzeneteket? Állítsd be a helyzetét a `set lat` és a `set lon` paranccsal, így a térképek el tudják helyezni. Hogy hogyan, azt az [átjátszó-útmutató](/repeater-guide/#config) mutatja meg.
