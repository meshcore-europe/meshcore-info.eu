---
title: Send en privat besked
lead: 'Åbn en kontakt, og skriv. Kun den person kan læse beskeden: den er krypteret fra ende til ende, og appen viser, hvornår den er kommet frem.'
description: 'Send en privat (direkte) besked i MeshCore: åbn en kontakt og skriv, se hvornår den kom frem, og hvad du gør, når den ikke gør. Kontrolleret med firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Denne side gælder MeshCore-firmware 1.19.0. Menunavnene kan variere lidt
fra appversion til appversion.

En privat besked, også kaldet en direkte besked, går til én kontakt. En
kanalbesked går til alle, der har kanalen.

## Send beskeden {#send}

1. I skal begge have hinanden som kontakt. Se
   [tilføj en kontakt](/support/add-contact/).
2. Åbn kontakten i appen, og skriv din besked.
3. Send den. Appen markerer beskeden, når modtageren bekræfter, at den er kommet frem.

Kun den kontakt kan læse beskeden: den er krypteret fra ende til ende. De
repeatere, den passerer, sender den videre uden at læse den.

## Sådan finder beskeden vej {#route}

Din første besked til en kontakt sendes som flood: hver repeater, der hører
den, sender den videre. Bekræftelsen bringer stien med tilbage, som beskeden
tog. Dine næste beskeder følger den sti, og kun repeaterne på stien sender.

Når stien bryder sammen, sender appen beskeden igen. Som standard sender den
sit sidste forsøg som flood. Derefter erstatter en ny sti den gamle. Du kan
også selv nulstille stien til kontakten i appen.

## Beskeden kommer ikke frem {#fails}

Får du ingen bekræftelse, nåede beskeden ikke frem til modtageren. Eller også
gik bekræftelsen tabt på vej tilbage. Se
[beskeder kommer ikke frem](/support/messages/#direct) for årsagerne, med de
mest sandsynlige først.

Næste side: [nå en repeater](/support/reach-repeater/).
