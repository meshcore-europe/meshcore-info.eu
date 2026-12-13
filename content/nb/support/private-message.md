---
title: Send en privat melding
lead: 'Åpne en kontakt og skriv. Bare den personen kan lese meldingen: den er ende-til-ende-kryptert, og appen viser når den kom fram.'
description: 'Send en privat MeshCore-melding (direktemelding): åpne en kontakt og skriv, se når den kom fram, og hva du gjør når den ikke gjør det. Kontrollert mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Denne siden følger MeshCore-firmware 1.19.0. Menynavnene kan variere litt
mellom appversjoner.

En privat melding, eller direktemelding, går til én kontakt. En kanalmelding
går til alle som har kanalen.

## Send meldingen {#send}

1. Du og mottakeren må ha hverandre som kontakt. Se
   [legg til en kontakt](/support/add-contact/).
2. Åpne kontakten i appen og skriv meldingen din.
3. Send den. Appen merker meldingen når mottakeren bekrefter at den kom fram.

Bare den kontakten kan lese den: den er ende-til-ende-kryptert. Repeaterne
underveis sender den videre uten å lese den.

## Slik finner den veien {#route}

Den første meldingen din til en kontakt går som flood: hver repeater som hører
den, sender den videre. Bekreftelsen sender tilbake ruten meldingen tok.
De neste meldingene dine følger den ruten, og bare repeaterne på den sender.

Når ruten brytes, sender appen meldingen på nytt. Som standard sender den det
siste forsøket som flood. En ny rute erstatter da den gamle. Du kan også selv
nullstille ruten til den kontakten i appen.

## Meldingen kommer ikke fram {#fails}

En melding uten bekreftelse nådde ikke mottakeren, eller bekreftelsen ble
borte på veien tilbake. Se
[meldinger kommer ikke fram](/support/messages/#direct) for årsakene, med den
mest sannsynlige først.

Neste: [nå en repeater](/support/reach-repeater/).
