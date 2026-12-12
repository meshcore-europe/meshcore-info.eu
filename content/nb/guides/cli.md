---
title: CLI-kommandoer
layout: cli
lead: Alle kommandoer for din repeater, room server, sensor eller companion, sortert etter hva du vil gjøre. Les hva kommandoen gjør og hvilken verdi den starter med, fyll inn din egen og kopier den.
description: 'Alle kommandoene i MeshCore firmware 1.19.0 for repeatere, room servere, sensorer og companions, sortert etter oppgave: hva de gjør, hvilken verdi firmwaren starter med, og hvilke noder som har dem.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Disse kommandoene gjelder MeshCore-firmware 1.19.0 og er hentet fra kildekoden til firmwaren.
En kommando som er lagt til i en nyere versjon, oppgir hvilken versjon den krever.
En repeater sender meldinger videre, en room server lagrer innlegg for en gruppe,
en sensor rapporterer målinger. Room servere, sensorer og companions har mange
kommandoer felles. Hver kommando oppgir hvilke noder som har den. «Hvilken node?» viser
bare kommandoene for noden din.

På en repeater, romserver eller sensor skriver du dem inn over USB fra datamaskinen,
for eksempel i [seriekonsollen](/firmware/console/) her på nettstedet. Med MeshCore-appen sender du dem over meshen.
[Repeater-guiden](/repeater-guide/#config) viser begge måtene.

Siden 1.18 har også en companion en kommandolinje. En companion er noden du sender meldinger fra, paret med telefonen din eller den bærbare PC-en, eller
med egen skjerm. Åpne Command Line i innstillingene i MeshCore-appen, versjon 1.50 eller
nyere. En kontakt med tillatelsen Remote CLI kan sende de samme kommandoene til companionen din
over meshen. Det gjelder også Wi-Fi- og PIN-kommandoene.

Startverdien som står ved en kommando, er repeaterens. En romserver, sensor eller
companion-enhet kan starte med en annen verdi. En kommando som bare finnes på en companion-enhet, viser sin egen startverdi.
