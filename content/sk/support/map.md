---
title: Tvoj uzol nie je na mape
lead: Tvoj uzol funguje, ale mapa ho neukazuje. Každá mapa sa o uzloch dozvedá po svojom, preto najprv zisti, na ktorú mapu sa pozeráš.
description: Uzol MeshCore nie je na mape? Na mapu MeshCore ho musíš pridať sám, MeshCore Analyzer potrebuje observer, ktorý počuje jeho advert, a obe potrebujú polohu. Overené na firmvéri 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0. Na [stránke s mapami](/map/)
nájdeš mapy pre Európu aj pre jednotlivé krajiny.

## Mapa MeshCore {#meshcore-map}

Na [mape MeshCore](https://map.meshcore.io) sú len uzly, ktoré pridal ich majiteľ.
Sám od seba sa tam neobjaví nič.

- **Tvoj companion:** v aplikácii otvor menu vpravo hore, potom
  `Internet Map` a zvoľ `Add me to the Map`.
- **Tvoj repeater alebo room server:** v zozname kontaktov otvor menu vedľa
  neho, potom `Share` a zvoľ `Upload to Internet Map`.

Z mapy ich zase odstrániš cez ten istý companion.

## MeshCore Analyzer a ďalšie živé mapy {#live}

Živá mapa ukáže uzol, keď observer zachytí jeho advert. Observer je
repeater, ktorý cez MQTT hlási, čo počuje.

- **Pošli advert.** Repeater predvolene posiela flood advert len raz za 47
  hodín. Keď nový repeater postavíš, pošli raz `advert` cez vzdialené
  prihlásenie alebo cez USB. Mapa sa o ňom tak dozvie hneď.
- **Musí ho počuť observer.** Ak pri tebe nie je žiadny observer, tvoje adverty
  sa na mapu nikdy nedostanú. Na stránke [Sieť](/network/) vidíš, kde sú observery.
  Návod [MQTT na tvojom observeri](/guides/mqtt/) ukazuje, ako z vlastného
  repeatera urobiť observer.

## Každá mapa potrebuje polohu {#location}

Uzol bez polohy nemá miesto na žiadnej mape. Na companione ju nastavíš
v aplikácii. Na repeateri alebo room serveri ju nastavíš takto:

```
set lat 52.0907
set lon 5.1214
```

Zadaj zemepisnú šírku a dĺžku miesta, kde stojí repeater, nie tvojho domu.

**Stále si nevieš rady?** Opýtaj sa svojej [miestnej skupiny](/community/) alebo
si pozri ďalšie [problémy](/support/).
