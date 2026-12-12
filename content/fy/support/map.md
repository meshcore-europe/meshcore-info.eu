---
title: Dyn node stiet net op de kaart
lead: Dyn node wurket, mar in kaart lit him net sjen. Elke kaart heart op syn eigen wize fan nodes, dus sjoch earst nei hokker kaart do sjochst.
description: Stiet dyn MeshCore-node net op de kaart? Op de MeshCore-kaart moatst do dyn node sels tafoegje, by de MeshCore Analyzer moat in observer syn advert hearre, en beide hawwe in lokaasje nedich. Kontrolearre mei firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Dizze side folget MeshCore-firmware 1.19.0. Op de [side mei kaarten](/map/)
steane de kaarten foar Europa en foar elk lân.

## De MeshCore-kaart {#meshcore-map}

De [MeshCore-kaart](https://map.meshcore.io) lit allinne nodes sjen dy't harren eigner tafoege hat.
Neat komt der fan sels op.

- **Dyn companion:** iepenje yn de app it menu rjochtsboppe, dan
  `Internet Map`, en kies `Add me to the Map`.
- **Dyn repeater of room server:** iepenje yn de kontaktlist it menu dêrneist,
  dan `Share`, en kies `Upload to Internet Map`.

Mei deselde companion hellest do se der wer ôf.

## De MeshCore Analyzer en oare live-kaarten {#live}

In live-kaart lit in node sjen sadree't in observer syn advert heard hat. In observer is
in repeater dy't oer MQTT trochjout wat er heart.

- **Stjoer in advert.** In repeater stjoert standert mar elke 47 oeren in flood-advert.
  Nei't do der ien delset hast, stjoerst do ien kear `advert`, fia in remote login of
  oer USB. Sa heart de kaart der no fan.
- **In observer moat him hearre.** Stiet der gjin observer by dy yn de buert, dan berikke dyn adverts
  de kaart nea. Op [it netwurk](/network/) sjochst do wêr't observers steane, en
  [MQTT op dyn observer](/guides/mqtt/) lit sjen hoe't do fan dyn eigen repeater
  ien makkest.

## Elke kaart hat in lokaasje nedich {#location}

In node sûnder lokaasje hat op gjin inkelde kaart in plak. Op in companion stelst do de lokaasje
yn de app yn. Op in repeater of room server stelst do dy yn mei:

```
set lat 52.0907
set lon 5.1214
```

Brûk de breedte- en lingtegraad fan it plak fan de repeater, net dy fan dyn hûs.

**Komst der noch net út?** Freegje it dyn [pleatslike groep](/community/), of sjoch by de oare
[problemen](/support/).
