---
title: Sériová konzola
layout: console
lead: Zadávaj príkazy svojmu repeateru cez USB priamo z prehliadača.
description: Nastav MeshCore repeater, room server alebo senzor cez USB v prehliadači Chrome, Edge alebo Opera. Sériová konzola beží v prehliadači a nič neinštaluješ.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Repeater preposiela správy, room server ukladá príspevky skupiny a senzor hlási merania. Nemajú aplikáciu, preto ich nastavuješ písaním príkazov cez USB. Pripoj uzol k počítaču, otvor túto stránku v prehliadači Chrome, Edge alebo Opera na počítači a vyber port svojho uzla. Konzola najprv pošle `get role` a `ver`, aby vedela, čo je tvoj uzol zač. Oba príkazy iba čítajú. Potom ukazuje, čo tvoj uzol hovorí; napíš príkaz, napríklad `get name`, a stlač Enter. Pri písaní navrhuje príkazy, ktorým tvoj uzol rozumie, a Tab doplní prvý.

Companion, teda uzol, z ktorého posielaš správy, namiesto toho komunikuje cez USB s aplikáciou. Jeho príkazový riadok nájdeš v aplikácii MeshCore verzie 1.50 alebo novšej.
