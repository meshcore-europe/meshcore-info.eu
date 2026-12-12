---
title: CLI-kommandoer
layout: cli
lead: Alle kommandoer til din repeater, room server, sensor eller companion, sorteret efter hvad du vil gøre. Læs, hvad den gør, og hvilken værdi den starter med, udfyld din egen og kopiér den.
description: 'Alle kommandoer i MeshCore firmware 1.19.0 til repeaters, room servers, sensorer og companions, grupperet efter opgave: hvad de gør, hvilken værdi firmwaren starter med, og hvilke noder der har dem.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Disse kommandoer følger MeshCore firmware 1.19.0 og er hentet fra firmwarens
kildekode. En kommando, der er tilføjet i en nyere version, oplyser, hvilken version den kræver. En
repeater sender beskeder videre, en room server gemmer indlæg for en gruppe, en sensor
melder målinger. Room servers, sensorer og companions har mange kommandoer til fælles.
Ved hver kommando står der, hvilke nodes der har den. "Hvilken node?" viser kun kommandoerne
til din.

På en repeater, room server eller sensor skriver du kommandoerne over USB fra
din computer, for eksempel i [den serielle konsol](/firmware/console/) her på siden. MeshCore-appen sender dem over mesh'et. I
[repeater-guiden](/repeater-guide/#config) kan du se begge måder.

Siden version 1.18 har en companion også en kommandolinje. En companion er den node, du sender beskeder fra, parret med din telefon eller bærbare, eller med sin egen skærm. Åbn Command Line i indstillingerne i MeshCore-appen, version 1.50 eller nyere. En kontakt med tilladelsen Remote CLI kan sende de samme kommandoer til din companion over mesh'et. Det gælder også Wi-Fi- og PIN-kommandoerne.

Startværdien ved en kommando er repeaterens. En room server, sensor eller
companion kan starte med en anden værdi. Har kun en companion kommandoen, står
companionens egen værdi der.
