---
title: Mapy pokrytí
layout: map
lead: Podívej se, kam mesh dosáhne, kde jsou uzly a jak putují zprávy. Tyto mapy provozují komunity po celé Evropě.
description: 'Živé mapy MeshCore, mapy pokrytí a analyzátory paketů pro Evropu i jednotlivé země: podívej se na uzly ve svém okolí a kam mesh dosáhne.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e0c67ce5'
  seeded: '2026-12-25'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['e0c67ce5']
  blocks: ['e867bc5e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Uzel se na těchto mapách objeví, když ho majitel zveřejní nebo když ho slyší *observer*: uzel, který přes internet hlásí, co slyší. Žádná mapa proto není úplná. Analyzátory ukazují provoz, který jejich observery přijímají: pakety, trasy a aktivitu kanálů. Přímé zprávy zůstávají šifrované, takže žádný analyzátor neukazuje, co se v nich píše.

Uzel je na mapě tam, kam ho umístil majitel. Tato poloha může být chybná nebo
zastaralá. Zpráva typu flood putuje několika cestami najednou. Trasa na mapě je cesta
kopie, která dorazila první. Ostatní kopie se nezaznamenávají.

Vypadá trasa na mapě nepravděpodobně? Prověř 2 její uzly funkcí Line of Sight
v aplikaci MeshCore. Postup ukazuje [návod k repeateru](/repeater-guide/#check-site).

Tyto mapy potřebují internet, mesh ho nepotřebuje. Proč, vysvětluje stránka [Síť](/network/).

Provozuješ repeater, tedy uzel, který zprávy předává dál? Nastav mu polohu
pomocí `set lat` a `set lon` a mapy ho dokážou umístit. Jak na to, ukazuje
[návod k repeateru](/repeater-guide/#config).
