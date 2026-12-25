---
title: Mapy pokrytia
layout: map
lead: Pozri si, kam sieť mesh siaha, kde sú uzly a ako putujú správy. Tieto mapy prevádzkujú komunity po celej Európe.
description: 'Živé mapy MeshCore, mapy pokrytia a analyzátory paketov pre Európu aj jednotlivé krajiny: pozri si uzly vo svojom okolí a kam mesh siaha.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e0c67ce5'
  seeded: '2026-12-25'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['e0c67ce5']
  blocks: ['e867bc5e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Uzol sa na týchto mapách objaví, keď ho majiteľ zverejní alebo keď ho počuje *observer*: uzol, ktorý cez internet hlási, čo počuje. Preto žiadna mapa nie je úplná. Analyzátory ukazujú prevádzku, ktorú prijímajú ich observery: pakety, trasy a aktivitu kanálov. Priame správy ostávajú šifrované, takže žiadny analyzátor neukazuje, čo v nich je.

Uzol je na mape tam, kam ho umiestnil jeho vlastník, a táto poloha môže byť
nesprávna alebo zastaraná. Správa typu flood putuje naraz viacerými cestami. Trasa
na mape je cesta kópie, ktorá dorazila ako prvá. Ostatné cesty sa nezaznamenávajú.

Zdá sa ti trasa na mape nepravdepodobná? Skontroluj 2 jej uzly pomocou funkcie Line of Sight
v aplikácii MeshCore. [Návod na repeater](/repeater-guide/#check-site) ukazuje, ako na to.

Tieto mapy potrebujú internet, mesh ho nepotrebuje. Prečo, to vysvetľuje stránka [Sieť](/network/).

Prevádzkuješ repeater, teda uzol, ktorý posúva správy ďalej? Nastav mu polohu príkazmi `set lat` a `set lon` a mapy ho budú vedieť umiestniť. Postup nájdeš v [návode na repeater](/repeater-guide/#config).
