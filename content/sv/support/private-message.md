---
title: Skicka ett privat meddelande
lead: 'Öppna en kontakt och skriv. Bara den personen kan läsa meddelandet: det är krypterat hela vägen, och appen visar när det har kommit fram.'
description: 'Skicka ett privat MeshCore-meddelande (direktmeddelande): öppna en kontakt och skriv, se när det har kommit fram och vad du gör när det inte gör det. Kontrollerat mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Den här sidan utgår från MeshCore firmware 1.19.0. Menyernas namn kan skilja
sig något mellan olika versioner av appen.

Ett privat meddelande, eller direktmeddelande, går till en kontakt. Ett
meddelande i en kanal går till alla som har kanalen.

## Skicka det {#send}

1. Du och mottagaren måste ha varandra som kontakt. Se
   [lägg till en kontakt](/support/add-contact/).
2. Öppna kontakten i appen och skriv ditt meddelande.
3. Skicka det. Appen markerar meddelandet när mottagaren bekräftar att det kom fram.

Bara den kontakten kan läsa det: det är krypterat från avsändare till mottagare. Repeatrarna
längs vägen skickar det vidare utan att läsa det.

## Så hittar meddelandet vägen {#route}

Ditt första meddelande till en kontakt skickas som flood: varje repeater som
hör det skickar det vidare. Bekräftelsen för med sig vägen som meddelandet tog. Dina
följande meddelanden går den vägen, och bara repeatrarna på den sänder.

När vägen bryts skickar appen meddelandet igen. Som standard skickar den sitt sista
försök som flood. En ny väg ersätter sedan den gamla. Du kan också själv
nollställa vägen till kontakten i appen.

## Meddelandet kommer inte fram {#fails}

Får du ingen bekräftelse har meddelandet inte nått mottagaren, eller så
försvann bekräftelsen på vägen tillbaka. I
[meddelanden kommer inte fram](/support/messages/#direct) hittar du orsakerna, de
mest sannolika först.

Nästa steg: [nå en repeater](/support/reach-repeater/).
