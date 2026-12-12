---
title: Il tuo nodo non compare sulla mappa
lead: Il tuo nodo funziona, ma una mappa non lo mostra. Ogni mappa scopre i nodi a modo suo, quindi prima capisci quale mappa stai guardando.
description: Il tuo nodo MeshCore non compare sulla mappa? Sulla mappa MeshCore devi aggiungerlo tu, sul MeshCore Analyzer un observer deve sentirne l'annuncio, ed entrambe richiedono una posizione. Verificato con il firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Questa pagina si riferisce al firmware MeshCore 1.19.0. Nella [pagina delle mappe](/map/)
trovi le mappe per l'Europa e per ogni paese.

## La mappa MeshCore {#meshcore-map}

La [mappa MeshCore](https://map.meshcore.io) mostra solo i nodi che il proprietario
ha aggiunto. Nessun nodo compare da solo.

- **Il tuo companion:** nell'app apri il menu in alto a destra, poi
  `Internet Map`, e scegli `Add me to the Map`.
- **Il tuo ripetitore o room server:** nella lista dei contatti apri il menu
  accanto, poi `Share`, e scegli `Upload to Internet Map`.

Per rimuoverli usa di nuovo lo stesso companion.

## Il MeshCore Analyzer e le altre mappe live {#live}

Una mappa live mostra un nodo quando un observer ne ha sentito l'annuncio. Un
observer è un ripetitore che riporta via MQTT ciò che sente.

- **Invia un annuncio.** Di default un ripetitore invia un annuncio flood solo
  ogni 47 ore. Dopo averne installato uno, invia `advert` una volta, da un
  login remoto o via USB. Così la mappa lo conosce subito.
- **Un observer deve sentirlo.** Se vicino a te non c'è nessun observer, i tuoi
  annunci non arrivano mai alla mappa. Nella pagina sulla [rete](/network/) vedi
  dove si trovano gli observer. La guida [MQTT sul tuo observer](/guides/mqtt/)
  spiega come trasformare il tuo ripetitore in un observer.

## Ogni mappa richiede una posizione {#location}

Un nodo senza posizione non può comparire su nessuna mappa. Su un companion la
imposti nell'app. Su un ripetitore o room server la imposti con:

```
set lat 52.0907
set lon 5.1214
```

Usa latitudine e longitudine del punto in cui si trova il ripetitore, non di
casa tua.

**Non ne vieni a capo?** Chiedi al tuo [gruppo locale](/community/), oppure guarda
gli altri [problemi](/support/).
