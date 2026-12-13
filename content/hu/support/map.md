---
title: A csomópontod nem látszik a térképen
lead: A csomópontod működik, de egy térkép nem mutatja. Minden térkép a saját módján szerez tudomást a csomópontokról. Ezért először derítsd ki, melyik térképet nézed.
description: Nem látszik a MeshCore-csomópontod a térképen? A MeshCore-térképre neked kell felvenned a csomópontodat. A MeshCore Analyzerhez egy megfigyelőnek kell hallania az advertjét. Mindkettőhöz kell egy hely is. A 1.19.0-s firmware alapján ellenőrizve.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-13'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Ez az oldal a MeshCore 1.19.0-s firmware-ére épül. A [térképek oldalán](/map/)
megtalálod az európai és az egyes országok térképeit.

## A MeshCore-térkép {#meshcore-map}

A [MeshCore-térkép](https://map.meshcore.io) csak azokat a csomópontokat mutatja, amelyeket a tulajdonosuk felvett.
Magától semmi sem jelenik meg rajta.

- **A companionöd:** az appban nyisd meg a jobb felső menüt, majd az
  `Internet Map` pontot, és válaszd az `Add me to the Map` lehetőséget.
- **Az átjátszód vagy a room servered:** a kapcsolatlistában nyisd meg a mellette
  lévő menüt, majd a `Share` pontot, és válaszd az `Upload to Internet Map` lehetőséget.

Ugyanezzel a companionnel tudod újra eltávolítani őket.

## A MeshCore Analyzer és más élő térképek {#live}

Az élő térkép akkor jelenít meg egy csomópontot, ha egy megfigyelő már hallotta az advertjét. A megfigyelő
olyan átjátszó, amely MQTT-n keresztül jelenti, amit hall.

- **Küldj egy advertet.** Az átjátszó alapértelmezés szerint csak 47 óránként küld flood advertet.
  Miután telepítettél egyet, küldd el egyszer az `advert` parancsot távoli bejelentkezéssel
  vagy USB-n, hogy a térkép már most tudjon róla.
- **Egy megfigyelőnek hallania kell.** Ha nincs megfigyelő a közeledben, az advertjeid soha
  nem jutnak el a térképig. [A hálózat](/network/) oldalán látod, hol vannak megfigyelők, az
  [MQTT a megfigyelődön](/guides/mqtt/) leírás pedig megmutatja, hogyan teheted a saját átjátszódat megfigyelővé.

## Minden térképhez kell helyadat {#location}

Helyadat nélkül egy csomópont egyetlen térképre sem kerülhet fel. Companionön az appban adod meg.
Átjátszón vagy room serveren ezekkel a parancsokkal adod meg:

```
set lat 52.0907
set lon 5.1214
```

Az átjátszó telepítési helyének szélességi és hosszúsági fokát add meg, ne a házadét.

**Még mindig elakadtál?** Kérdezd meg a [helyi csoportodat](/community/), vagy nézd át a többi
[problémát](/support/).
