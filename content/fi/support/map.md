---
title: Solmusi ei näy kartalla
lead: Solmusi toimii, mutta kartta ei näytä sitä. Jokainen kartta saa tiedon solmuista omalla tavallaan, joten selvitä ensin, mitä karttaa katsot.
description: Eikö MeshCore-solmusi näy kartalla? MeshCore-karttaan sinun täytyy lisätä solmusi itse. MeshCore Analyzer näyttää sen, kun tarkkailija kuulee sen ilmoituksen. Kumpikin kartta tarvitsee sijainnin. Tarkistettu laiteohjelmiston 1.19.0 mukaan.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-13'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Tämä sivu perustuu MeshCore-laiteohjelmistoon 1.19.0. [Karttasivulla](/map/) on
luettelo Euroopan ja eri maiden kartoista.

## MeshCore-kartta {#meshcore-map}

[MeshCore-kartta](https://map.meshcore.io) näyttää vain solmut, jotka niiden omistaja on lisännyt.
Mikään ei ilmesty sinne itsestään.

- **Companion-laitteesi:** avaa sovelluksessa valikko oikeasta yläkulmasta, valitse
  `Internet Map` ja sitten `Add me to the Map`.
- **Toistimesi tai room serverisi:** avaa yhteystietoluettelossa sen vieressä oleva
  valikko, valitse `Share` ja sitten `Upload to Internet Map`.

Poistat ne kartalta samalla companion-laitteella.

## MeshCore Analyzer ja muut live-kartat {#live}

Live-kartta näyttää solmun, kun tarkkailija on kuullut sen ilmoituksen. Tarkkailija
on toistin, joka raportoi kuulemansa MQTT:n kautta.

- **Lähetä ilmoitus.** Toistin lähettää oletuksena flood-ilmoituksen vain 47 tunnin
  välein. Kun olet pystyttänyt toistimen, lähetä `advert` kerran etäkirjautumisen
  tai USB:n kautta, jotta kartta saa tiedon siitä heti.
- **Tarkkailijan täytyy kuulla se.** Jos lähelläsi ei ole tarkkailijaa, ilmoituksesi
  eivät koskaan päädy kartalle. [Verkko](/network/)-sivulta näet, missä tarkkailijoita
  on. Sivu [MQTT tarkkailijassasi](/guides/mqtt/) kertoo, miten teet omasta toistimestasi
  tarkkailijan.

## Jokainen kartta tarvitsee sijainnin {#location}

Ilman sijaintia solmulla ei ole paikkaa millään kartalla. Companion-laitteessa asetat
sijainnin sovelluksessa. Toistimessa tai room serverissä asetat sen näin:

```
set lat 52.0907
set lon 5.1214
```

Anna toistimen paikan leveys- ja pituusaste, älä kotisi.

**Etkö vieläkään pääse eteenpäin?** Kysy [paikalliselta ryhmältäsi](/community/) tai katso
muut [ongelmat](/support/).
