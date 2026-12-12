---
title: Genera una clau
layout: keygen
lead: Dona al teu repetidor un prefix que no faci servir cap repetidor proper. Busca un prefix lliure, crea una clau que comenci així i configura-la.
description: Crea al navegador una clau de MeshCore amb el prefix que triïs, perquè cap repetidor proper comparteixi el prefix del teu en un camí.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6377a717'
  seeded: '2026-12-12'
  fields: {title: 'e798fa1b', lead: 'a855fdb1', description: 'e2c1d5de'}
  sections: ['6377a717']
  blocks: ['843e44ff', '3fd0fb04']
---

Un repetidor retransmet els missatges per a tothom que té al voltant. En un camí,
MeshCore identifica cada repetidor pels primers bytes de la seva clau pública:
el prefix. Si un repetidor a prop teu té el mateix prefix, el camí no mostra
quin dels dos ha retransmès el missatge. MeshCore tria la clau a l'atzar. Aquí
en crees una amb el prefix que vols.

Tria un prefix de 2 bytes. El 13 d'octubre de 2026, el [MeshCore Analyzer](https://meshcore-analyzer.eu/)
va trobar tots els prefixos d'1 byte compartits a Europa. La mida del hash de la ruta, un paràmetre de
l'emissor, decideix quants bytes de cada prefix entren en una ruta; consulta [Ordres CLI](/guides/cli/).
