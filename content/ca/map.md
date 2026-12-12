---
title: Mapes de cobertura
layout: map
lead: Mira fins on arriba la xarxa mesh, on són els nodes i com viatgen els missatges. Comunitats de tot Europa mantenen aquests mapes.
description: 'Mapes de MeshCore en directe, mapes de cobertura i analitzadors de paquets per a Europa i per país: mira els nodes a prop teu i fins on arriba la malla.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6063c41f'
  seeded: '2026-12-12'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['6063c41f']
  blocks: ['dd5f039e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Un node apareix en aquests mapes quan el propietari el publica o quan
l'escolta un *observador*: un node que reenvia per MQTT tot el que escolta. Per
això cap mapa és complet. Els analitzadors mostren el trànsit que reben els seus
observadors: paquets, rutes i activitat dels canals. Els missatges directes
continuen xifrats, i per això cap analitzador en mostra el contingut.

Cada node surt al mapa on l'ha posat el propietari, i aquesta posició pot
ser errònia o estar desactualitzada. Un missatge per inundació (flood) viatja per
diversos camins alhora. Una ruta al mapa és el camí de la còpia que ha arribat
primer; els altres camins no queden registrats.

Una ruta d'un mapa et sembla poc probable? Comprova'n 2 nodes amb Line of Sight
a l'app de MeshCore. La [guia del repetidor](/repeater-guide/#check-site) t'explica com fer-ho.

Aquests mapes necessiten internet; la malla, no. [La xarxa](/network/) t'explica per què.

Tens un repetidor, un node que retransmet missatges? Indica'n la posició amb `set lat` i `set lon`, i els mapes el podran situar. La [guia del repetidor](/repeater-guide/#config) t'explica com fer-ho.
