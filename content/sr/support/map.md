---
title: Tvoj čvor nije na mapi
lead: Tvoj čvor radi, ali ga mapa ne prikazuje. Svaka mapa na svoj način saznaje za čvorove, zato prvo proveri koju mapu gledaš.
description: MeshCore čvor nije na mapi? Na MeshCore mapu moraš sam da dodaš čvor, MeshCore Analyzer mora da čuje njegov advert preko observera, a za obe je potrebna lokacija. Provereno na firmveru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Ova stranica prati MeshCore firmver 1.19.0. Na [stranici sa mapama](/map/)
naći ćeš mape za Evropu i za svaku zemlju.

## MeshCore mapa {#meshcore-map}

[MeshCore mapa](https://map.meshcore.io) prikazuje samo čvorove koje je vlasnik
dodao. Ništa se ne pojavljuje samo od sebe.

- **Tvoj companion:** u aplikaciji otvori meni gore desno, zatim
  `Internet Map`, pa izaberi `Add me to the Map`.
- **Tvoj repetitor ili room server:** u listi kontakata otvori meni pored
  njega, zatim `Share`, pa izaberi `Upload to Internet Map`.

Istim companionom ih kasnije i uklanjaš.

## MeshCore Analyzer i druge mape uživo {#live}

Mapa uživo prikazuje čvor čim observer čuje njegov advert. Observer je
repetitor koji preko MQTT javlja šta čuje.

- **Pošalji advert.** Repetitor podrazumevano šalje flood advert samo na
  svakih 47 sati. Kada ga postaviš, pošalji `advert` jednom, preko udaljene
  prijave ili preko USB-a, da bi mapa odmah saznala za njega.
- **Observer mora da ga čuje.** Ako u tvojoj blizini nema observera, tvoji
  adverti nikad ne stižu do mape. Na stranici [Mreža](/network/) vidiš gde su
  observeri. U vodiču [MQTT na tvom observeru](/guides/mqtt/) piše kako svoj
  repetitor pretvaraš u observer.

## Svakoj mapi treba lokacija {#location}

Čvor bez lokacije nema mesto ni na jednoj mapi. Na companionu je podešavaš u
aplikaciji. Na repetitoru ili room serveru podešavaš je ovako:

```
set lat 52.0907
set lon 5.1214
```

Unesi geografsku širinu i dužinu mesta gde stoji repetitor, a ne svoje kuće.

**I dalje ne ide?** Pitaj svoju [lokalnu grupu](/community/) ili pogledaj
ostale [probleme](/support/).
