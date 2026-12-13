---
title: Hărți de acoperire
layout: map
lead: Vezi până unde ajunge mesh-ul, unde sunt nodurile și pe ce drum circulă mesajele. Comunități din toată Europa întrețin aceste hărți.
description: 'Hărți MeshCore live, hărți de acoperire și analizoare de pachete pentru Europa și pe țări: vezi nodurile din apropierea ta și unde ajunge mesh-ul.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6063c41f'
  seeded: '2026-12-13'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['6063c41f']
  blocks: ['dd5f039e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Un nod apare pe aceste hărți când proprietarul lui îl publică sau când îl aude un
*observer*: un nod care trimite mai departe prin MQTT ce aude. De aceea, nicio hartă
nu e completă. Analizoarele arată traficul primit de observerii lor: pachete,
rute și activitatea pe canale. Mesajele directe rămân criptate, deci niciun analizor
nu le arată conținutul.

Pe hartă, un nod stă unde l-a pus proprietarul. Poziția poate fi greșită sau
depășită. Un mesaj flood circulă pe mai multe rute în același timp. Ruta de pe hartă e cea
a copiei care a ajuns prima. Celelalte nu se înregistrează.

Ți se pare neverosimilă o rută de pe hartă? Verifică 2 dintre nodurile ei cu Line of Sight
în aplicația MeshCore. [Ghidul pentru repetoare](/repeater-guide/#check-site) îți arată cum.

Aceste hărți au nevoie de internet, mesh-ul nu. [Rețeaua](/network/) explică de ce.

Ai un repetor, adică un nod care dă mesajele mai departe? Setează-i poziția cu `set lat` și `set lon`, iar hărțile
îl pot plasa. [Ghidul pentru repetor](/repeater-guide/#config) îți arată cum.
