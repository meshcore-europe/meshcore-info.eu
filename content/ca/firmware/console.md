---
title: Consola sèrie
layout: console
lead: Escriu ordres al teu repetidor des del navegador, per USB.
description: Configura un repetidor, un room server o un sensor MeshCore per USB des de Chrome, Edge o Opera, amb una consola sèrie al navegador i sense instal·lar res.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Un repetidor reenvia missatges, un servidor de sala desa les publicacions d'un grup i un sensor informa de lectures. No tenen app, de manera que els configures escrivint ordres per USB. Connecta el node a l'ordinador, obre aquesta pàgina a Chrome, Edge o Opera en un ordinador i tria el port del teu node. La consola envia primer `get role` i `ver` per saber què és el teu node. Totes dues només llegeixen. Després mostra què diu el teu node; escriu una ordre com `get name` i prem Enter. Mentre escrius, suggereix les ordres que el teu node entén, i Tab completa la primera.

Un companion, el node des del qual envies missatges, es comunica en canvi amb l'aplicació per USB. La línia d'ordres és a
l'aplicació MeshCore, versió 1.50 o posterior.
