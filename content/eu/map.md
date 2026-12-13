---
title: Estaldura-mapak
layout: map
lead: Ikusi sarea non iristen den, nodoak non dauden eta mezuek nola egiten duten bidea. Europa osoko komunitateek kudeatzen dituzte mapa hauek.
description: 'MeshCore mapa zuzenak, estaldura-mapak eta pakete-analizatzaileak Europarako eta herrialde bakoitzeko: ikusi zure inguruko nodoak eta mesh sareak non duen irismena.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6063c41f'
  seeded: '2026-12-13'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['6063c41f']
  blocks: ['dd5f039e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Nodo bat mapa hauetan agertzen da jabeak argitaratzen duenean, edo *observer* batek entzuten duenean. Observer-a entzuten duena MQTT bidez birbidaltzen duen nodoa da. Beraz, ez dago mapa osorik. Analizatzaileek beren observer-ek jasotzen duten trafikoa erakusten dute: paketeak, ibilbideak eta kanalen jarduera. Mezu zuzenak zifratuta daude, beraz analizatzaile batek ere ez du erakusten zer dioten.

Nodo bat jabeak jarri duen tokian ageri da mapan, eta toki hori okerra edo zaharkitua izan daiteke. Flood mezu batek hainbat bide egiten ditu aldi berean. Mapako ibilbidea lehenengo iritsi den kopiaren bidea da; besteen bideak ez dira erregistratzen.

Mapako ibilbide batek sinesgaitza dirudi? Egiaztatu haren 2 nodo MeshCore aplikazioko
Line of Sight tresnarekin. [Errepikagailuen gidak](/repeater-guide/#check-site) nola egin erakusten du.

Mapa hauek interneta behar dute; mesh sareak ez. [Sareak](/network/) azaltzen du zergatik.

Errepikagailu bat (mezuak aurrera bidaltzen dituen nodoa) duzu martxan? Ezarri haren kokapena `set lat` eta `set lon` komandoekin, eta mapek kokatu ahal izango dute. [Errepikagailuen gidan](/repeater-guide/#config) ikusiko duzu nola egin.
