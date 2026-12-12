---
title: Din nod syns inte på kartan
lead: Din nod fungerar, men en karta visar den inte. Varje karta får veta om noder på sitt eget sätt, så ta först reda på vilken karta du tittar på.
description: Syns din MeshCore-nod inte på kartan? På MeshCore-kartan måste du lägga till noden själv, MeshCore Analyzer behöver en observer som hör dess advert, och båda behöver en position. Kontrollerat mot firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Den här sidan utgår från MeshCore firmware 1.19.0. På [kartsidan](/map/) hittar du
kartorna för Europa och för varje land.

## MeshCore-kartan {#meshcore-map}

[MeshCore-kartan](https://map.meshcore.io) visar bara noder som ägaren har lagt till.
Inget dyker upp av sig självt.

- **Din companion:** öppna menyn uppe till höger i appen, sedan
  `Internet Map` och välj `Add me to the Map`.
- **Din repeater eller room server:** öppna menyn bredvid den i kontaktlistan,
  sedan `Share` och välj `Upload to Internet Map`.

Du tar bort dem igen med samma companion.

## MeshCore Analyzer och andra livekartor {#live}

En livekarta visar en nod när en observer har hört dess advert. En observer är
en repeater som rapporterar det den hör via MQTT.

- **Skicka en advert.** Som standard skickar en repeater en flood-advert bara var 47:e
  timme. När du har satt upp en repeater skickar du `advert` en gång, via fjärrinloggning eller
  USB. Då får kartan veta om den direkt.
- **En observer måste höra den.** Finns det ingen observer nära dig, når dina adverts
  aldrig kartan. Under [Nätverket](/network/) ser du var det finns observers. I
  [MQTT på din observer](/guides/mqtt/) läser du hur du gör din egen repeater
  till en.

## Varje karta behöver en position {#location}

En nod utan position får ingen plats på någon karta. På en companion ställer du in
den i appen. På en repeater eller room server ställer du in den med:

```
set lat 52.0907
set lon 5.1214
```

Ange latitud och longitud för platsen där repeatern står, inte för ditt hus.

**Kommer du fortfarande inte vidare?** Fråga din [lokala grupp](/community/) eller titta bland
de andra [problemen](/support/).
