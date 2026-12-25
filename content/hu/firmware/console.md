---
title: Soros konzol
layout: console
lead: Parancsokat írhatsz az átjátszódnak a böngészőből, USB-n keresztül.
description: MeshCore átjátszót, room servert vagy szenzort USB-n keresztül állíthatsz be Chrome-ból, Edge-ből vagy Operából, egy böngészős soros konzollal, telepítés nélkül.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Az átjátszó továbbadja az üzeneteket, a room server egy csoport bejegyzéseit tárolja, a szenzor pedig mérési értékeket jelent. Nincs alkalmazásuk, ezért USB-n keresztül, parancsok beírásával állítod be őket. Csatlakoztasd a csomópontot a számítógéphez, nyisd meg ezt az oldalt számítógépen Chrome, Edge vagy Opera böngészőben, és válaszd ki a csomópontod portját. A konzol először a `get role` és a `ver` parancsot küldi el, hogy tudja, mi a csomópontod. Mindkettő csak olvas. Ezután megmutatja, amit a csomópontod mond; írj be egy parancsot, például `get name`, és nyomd meg az Entert. Gépelés közben felajánlja azokat a parancsokat, amelyeket a csomópontod ért, a Tab pedig beírja az elsőt.

A companion az a csomópont, amelyről üzenetet küldesz. Ez viszont USB-n keresztül
az alkalmazással kommunikál. A parancssora a MeshCore alkalmazásban érhető el, az 1.50-es
vagy újabb verzióban.
