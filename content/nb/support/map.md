---
title: Noden din vises ikke på kartet
lead: Noden din fungerer, men et kart viser den ikke. Hvert kart finner noder på sin egen måte. Finn derfor først ut hvilket kart du ser på.
description: Vises ikke MeshCore-noden din på kartet? På MeshCore-kartet må du legge til noden selv. MeshCore Analyzer trenger en observatør som hører adverten. Begge trenger en posisjon. Kontrollert mot firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Denne siden gjelder MeshCore-firmware 1.19.0. På [kartsiden](/map/) finner du
kartene for Europa og for hvert land.

## MeshCore-kartet {#meshcore-map}

[MeshCore-kartet](https://map.meshcore.io) viser bare noder som eieren har lagt til.
Ingenting dukker opp av seg selv.

- **Companion-en din:** Åpne menyen øverst til høyre i appen, velg
  `Internet Map` og deretter `Add me to the Map`.
- **Repeateren eller room serveren din:** Åpne menyen ved siden av den i
  kontaktlisten, velg `Share` og deretter `Upload to Internet Map`.

Du fjerner dem igjen med den samme companion-en.

## MeshCore Analyzer og andre live-kart {#live}

Et live-kart viser en node når en observatør har hørt adverten fra den. En
observatør er en repeater som rapporterer det den hører, over MQTT.

- **Send en advert.** Som standard sender en repeater en flood-advert bare
  hver 47. time. Når du har satt opp en, sender du `advert` én gang, via
  fjerninnlogging eller over USB. Da får kartet vite om den med en gang.
- **En observatør må høre den.** Er det ingen observatør i nærheten, når
  advertene dine aldri fram til kartet. På siden om [nettverket](/network/)
  ser du hvor observatørene er. [MQTT på observatøren din](/guides/mqtt/)
  viser hvordan du gjør din egen repeater til observatør.

## Alle kart trenger en posisjon {#location}

En node uten posisjon har ingen plass på noe kart. På en companion stiller du
den inn i appen. På en repeater eller room server stiller du den inn med:

```
set lat 52.0907
set lon 5.1214
```

Bruk breddegraden og lengdegraden der repeateren står, ikke der du bor.

**Kommer du ikke videre?** Spør [den lokale gruppen din](/community/), eller se
de andre [problemene](/support/).
