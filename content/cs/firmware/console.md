---
title: Sériová konzole
layout: console
lead: Zadávej příkazy svému repeateru z prohlížeče přes USB.
description: Nastav MeshCore repeater, room server nebo senzor přes USB z Chrome, Edge nebo Opery. Sériová konzole běží v prohlížeči a nic neinstaluješ.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Repeater předává zprávy dál, room server uchovává příspěvky skupiny a senzor hlásí naměřené hodnoty. Nemají aplikaci, takže je nastavuješ psaním příkazů přes USB. Připoj uzel k počítači, otevři tuto stránku v prohlížeči Chrome, Edge nebo Opera na počítači a vyber port svého uzlu. Konzole nejdřív pošle `get role` a `ver`, aby věděla, co je tvůj uzel zač. Oba příkazy jen čtou. Pak ukazuje, co tvůj uzel říká; napiš příkaz jako `get name` a stiskni Enter. Při psaní navrhuje příkazy, kterým tvůj uzel rozumí, a Tab doplní první z nich.

Companion je uzel, ze kterého posíláš zprávy. Ten místo toho komunikuje přes
USB s aplikací. Jeho příkazový řádek najdeš v aplikaci MeshCore od verze 1.50.
