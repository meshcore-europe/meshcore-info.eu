---
title: Zure nodoa ez da mapan agertzen
lead: Zure nodoak ondo dabil, baina mapa batek ez du erakusten. Mapa bakoitzak bere erara ezagutzen ditu nodoak. Beraz, lehenik jakin zein mapari begira zauden.
description: Zure MeshCore nodoa ez da mapan agertzen? MeshCore mapan zuk gehitu behar duzu nodoa. MeshCore Analyzer-ean behatzaile batek entzun behar du haren iragarkia. Bietan kokapen bat behar da. Firmware 1.19.0 bertsioarekin egiaztatua.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-13'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Orri honek MeshCore firmware 1.19.0 bertsioa hartzen du oinarri. [Mapen orrian](/map/)
Europako eta herrialde bakoitzeko mapak dituzu.

## MeshCore mapa {#meshcore-map}

[MeshCore mapak](https://map.meshcore.io) jabeek gehitutako nodoak baino ez ditu erakusten.
Ezer ez da bere kabuz agertzen.

- **Zure companion:** aplikazioan, ireki goiko eskuineko menua, gero
  `Internet Map`, eta aukeratu `Add me to the Map`.
- **Zure errepikagailu edo room server:** kontaktuen zerrendan, ireki ondoko
  menua, gero `Share`, eta aukeratu `Upload to Internet Map`.

Berriz kentzeko, erabili companion bera.

## MeshCore Analyzer eta beste zuzeneko mapa batzuk {#live}

Zuzeneko mapa batek nodo bat erakusten du, behatzaile batek haren iragarkia entzun duenean.
Behatzailea entzuten duena MQTT bidez jakinarazten duen errepikagailu bat da.

- **Bidali iragarki bat.** Lehenetsita, errepikagailu batek 47 orduan behin bakarrik
  bidaltzen du flood iragarki bat. Errepikagailu bat jarri ondoren, bidali
  `advert` behin, urruneko saio batetik edo USB bidez, mapak berehala ezagut
  dezan.
- **Behatzaile batek entzun behar du.** Inguruan behatzailerik ez badago, zure
  iragarkiak ez dira inoiz mapara iristen. [Sarea](/network/) orrian ikusiko duzu
  non dauden behatzaileak. [MQTT zure behatzailean](/guides/mqtt/) orrian ikasiko
  duzu nola bihurtu zure errepikagailua behatzaile.

## Mapa guztiek kokapen bat behar dute {#location}

Kokapenik gabeko nodo batek ez du lekurik ezein mapatan. Companion batean,
aplikazioan ezartzen duzu. Errepikagailu edo room server batean, honela ezartzen duzu:

```
set lat 52.0907
set lon 5.1214
```

Erabili errepikagailua dagoen lekuaren latitudea eta longitudea, ez zure etxearena.

**Oraindik trabatuta zaude?** Galdetu zure [tokiko taldeari](/community/), edo begiratu beste
[arazo batzuk](/support/).
