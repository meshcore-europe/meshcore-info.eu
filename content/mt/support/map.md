---
title: In-node tiegħek mhuwiex fuq il-mappa
lead: In-node tiegħek jaħdem, iżda mappa ma turihx. Kull mappa ssir taf bin-nodes b'mod differenti, għalhekk l-ewwel ara liema mappa qed tħares lejha.
description: In-node MeshCore tiegħek mhuwiex fuq il-mappa? Fil-mappa MeshCore trid iżżid in-node int stess. Fil-MeshCore Analyzer, observer irid jisma' l-advert tiegħu. It-tnejn għandhom bżonn post. Iċċekkjat mal-firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-13'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Din il-paġna ssegwi l-firmware MeshCore 1.19.0. Fil-[paġna tal-mapep](/map/) issib
il-mapep għall-Ewropa u għal kull pajjiż.

## Il-mappa MeshCore {#meshcore-map}

Il-[mappa MeshCore](https://map.meshcore.io) turi biss nodes li żiedhom is-sid tagħhom.
Xejn ma jidher waħdu.

- **Il-companion tiegħek:** fl-app, iftaħ il-menu fuq nett fil-lemin, imbagħad
  `Internet Map`, u agħżel `Add me to the Map`.
- **Ir-repeater jew ir-room server tiegħek:** fil-lista tal-kuntatti, iftaħ il-menu
  ħdejh, imbagħad `Share`, u agħżel `Upload to Internet Map`.

Uża l-istess companion biex terġa' tneħħihom.

## Il-MeshCore Analyzer u mapep live oħra {#live}

Mappa live turi node ladarba observer ikun sema' l-advert tiegħu. Observer huwa
repeater li jirrapporta dak li jisma' fuq MQTT.

- **Ibgħat advert.** Awtomatikament, repeater jibgħat advert flood darba biss kull 47
  siegħa. Wara li twaqqaf wieħed, ibgħat `advert` darba, minn login remot jew
  fuq USB. Hekk il-mappa ssir taf bih minnufih.
- **Observer irid jismgħu.** Jekk m'hemmx observer qrib tiegħek, l-adverts tiegħek
  qatt ma jaslu fuq il-mappa. [In-netwerk](/network/) juri fejn hemm observers.
  [MQTT fuq l-observer tiegħek](/guides/mqtt/) juri kif tagħmel ir-repeater tiegħek
  wieħed minnhom.

## Kull mappa għandha bżonn lokazzjoni {#location}

Node mingħajr lokazzjoni m'għandu l-ebda post fuq l-ebda mappa. Fuq companion, daħħalha
fl-app. Fuq repeater jew room server, daħħalha b'dawn il-kmandi:

```
set lat 52.0907
set lon 5.1214
```

Uża l-latitudni u l-lonġitudni tal-post tar-repeater, mhux tad-dar tiegħek.

**Għadek imwaħħal?** Staqsi lill-[grupp lokali tiegħek](/community/), jew ara l-[problemi](/support/) l-oħra.
