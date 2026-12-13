---
title: Tvoj čvor nije na karti
lead: Tvoj čvor radi, ali ga karta ne prikazuje. Svaka karta na svoj način saznaje za čvorove. Zato prvo provjeri koju kartu gledaš.
description: MeshCore čvor nije na karti? Na MeshCore kartu moraš sam dodati svoj čvor. MeshCore Analyzer ga prikaže tek kad observer čuje njegov advert. Obje karte trebaju lokaciju. Provjereno na firmwareu 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Ova stranica vrijedi za MeshCore firmware 1.19.0. Na [stranici s kartama](/map/)
naći ćeš karte za Europu i za svaku zemlju.

## MeshCore karta {#meshcore-map}

[MeshCore karta](https://map.meshcore.io) prikazuje samo čvorove koje je dodao
njihov vlasnik. Ništa se ne pojavljuje samo od sebe.

- **Tvoj companion:** u aplikaciji otvori izbornik gore desno, zatim
  `Internet Map`, pa odaberi `Add me to the Map`.
- **Tvoj repetitor ili room server:** u popisu kontakata otvori izbornik pokraj
  njega, zatim `Share`, pa odaberi `Upload to Internet Map`.

Istim companionom ih kasnije i uklanjaš s karte.

## MeshCore Analyzer i druge karte uživo {#live}

Karta uživo prikaže čvor čim observer čuje njegov advert. Observer je
repetitor koji preko MQTT-a javlja što čuje.

- **Pošalji advert.** Repetitor prema zadanim postavkama šalje flood advert
  samo svakih 47 sati. Kad postaviš novi repetitor, jednom pošalji `advert`,
  preko udaljene prijave ili USB-a. Tako karta odmah sazna za njega.
- **Observer ga mora čuti.** Ako u tvojoj blizini nema observera, tvoji
  adverti nikad ne stignu do karte. Na stranici [Mreža](/network/) vidiš gdje
  su observeri. Stranica [MQTT na tvom observeru](/guides/mqtt/) objašnjava
  kako svoj repetitor pretvoriti u observer.

## Svakoj karti treba lokacija {#location}

Čvor bez lokacije nema mjesto ni na jednoj karti. Na companionu je postaviš u
aplikaciji. Na repetitoru ili room serveru postaviš je ovako:

```
set lat 52.0907
set lon 5.1214
```

Upiši geografsku širinu i dužinu mjesta gdje stoji repetitor, a ne svoje kuće.

**I dalje zapinješ?** Pitaj svoju [lokalnu grupu](/community/) ili pogledaj
ostale [probleme](/support/).
