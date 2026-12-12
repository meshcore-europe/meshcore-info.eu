---
title: Din node er ikke på kortet
lead: Din node virker, men et kort viser den ikke. Hvert kort finder nodes på sin egen måde, så find først ud af, hvilket kort du kigger på.
description: Er din MeshCore-node ikke på kortet? På MeshCore-kortet skal du selv tilføje din node. MeshCore Analyzer kræver, at en observer hører dens advert. Begge kræver en position. Tjekket mod firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Denne side bygger på MeshCore-firmware 1.19.0. På [siden om kort](/map/) finder du
kortene for Europa og for hvert land.

## MeshCore-kortet {#meshcore-map}

[MeshCore-kortet](https://map.meshcore.io) viser kun noder, som ejeren selv har
tilføjet. Intet dukker op af sig selv.

- **Din companion:** Åbn menuen øverst til højre i appen, gå til
  `Internet Map`, og vælg `Add me to the Map`.
- **Din repeater eller room server:** Åbn menuen ved siden af den i
  kontaktlisten, gå til `Share`, og vælg `Upload to Internet Map`.

Du fjerner dem igen med den samme companion.

## MeshCore Analyzer og andre live-kort {#live}

Et live-kort viser en node, når en observer har hørt dens advert. En observer
er en repeater, der rapporterer det, den hører, via MQTT.

- **Send en advert.** Som standard sender en repeater kun en flood-advert hver
  47. time. Når du har sat en op, sender du `advert` én gang, via fjernlogin
  eller USB. Så kender kortet den med det samme.
- **En observer skal høre den.** Er der ingen observer i nærheden, når dine
  adverts aldrig frem til kortet. [Netværket](/network/) viser, hvor der er
  observers, og [MQTT på din observer](/guides/mqtt/) viser, hvordan du gør din
  egen repeater til en.

## Alle kort kræver en position {#location}

En node uden position har ingen plads på noget kort. På en companion angiver
du den i appen. På en repeater eller room server angiver du den med:

```
set lat 52.0907
set lon 5.1214
```

Brug bredde- og længdegraden for stedet, hvor repeateren står, ikke for dit hus.

**Sidder du stadig fast?** Spørg din [lokale gruppe](/community/), eller se de
andre [problemer](/support/).
