---
title: Däin Node ass net op der Kaart
lead: Däin Node funktionéiert, mee eng Kaart weist en net. All Kaart léiert Noden op hir eege Manéier kennen. Fann dofir als éischt eraus, wéi eng Kaart du dir ukucks.
description: Däi MeshCore-Node ass net op der Kaart? Op der MeshCore-Kaart muss du däin Node selwer derbäisetzen, beim MeshCore Analyzer muss en Observer säin Advert héieren, a béid brauchen e Standuert. Gepréift mat der Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-13'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Dës Säit baséiert op der MeshCore-Firmware 1.19.0. Op der [Kaartesäit](/map/)
fënns du d'Kaarte fir Europa a fir all Land.

## D'MeshCore-Kaart {#meshcore-map}

D'[MeshCore-Kaart](https://map.meshcore.io) weist nëmmen Noden, déi hire Besëtzer
derbäigesat huet. Näischt kënnt vu selwer drop.

- **Däin Companion:** Maach an der App de Menü uewe riets op, dann
  `Internet Map`, a wiel `Add me to the Map`.
- **Däin Repeater oder Room Server:** Maach an der Kontaktlëscht de Menü
  dernieft op, dann `Share`, a wiel `Upload to Internet Map`.

Mat deemselwechte Companion hëls du se och erëm erof.

## De MeshCore Analyzer an aner Live-Kaarten {#live}

Eng Live-Kaart weist en Node, soubal en Observer säin Advert héieren huet. En
Observer ass e Repeater, deen iwwer MQTT mellt, wat en héiert.

- **Schéck en Advert.** E Repeater schéckt standardméisseg nëmmen all 47 Stonnen
  e Flood-Advert. Wann s du ee nei opgeriicht hues, schéck eemol `advert`, iwwer
  e Remote-Login oder iwwer USB. Da kennt d'Kaart en direkt.
- **En Observer muss en héieren.** Ass keen Observer an denger Géigend, erreechen
  deng Adverten d'Kaart ni. Op der Säit [Netzwierk](/network/) gesäis du, wou et
  Observere gëtt. Op [MQTT op dengem Observer](/guides/mqtt/) liess du, wéi s du
  däin eegene Repeater zu engem mëss.

## All Kaart brauch e Standuert {#location}

En Node ouni Standuert huet op kenger Kaart eng Plaz. Op engem Companion setz du
en an der App. Op engem Repeater oder Room Server setz du en mat:

```
set lat 52.0907
set lon 5.1214
```

Huel d'Breet an d'Längt vun der Plaz, wou de Repeater steet, net vun dengem Haus.

**Kënns du ëmmer nach net weider?** Fro deng [lokal Grupp](/community/), oder
kuck déi aner [Problemer](/support/).
