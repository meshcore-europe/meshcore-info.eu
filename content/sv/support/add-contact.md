---
title: Lägg till en kontakt
lead: En person dyker upp bland dina kontakter när deras advert når dig, eller när du skannar deras QR-kod. Skicka din egen advert så att de också kan lägga till dig.
description: 'Lägg till en kontakt i MeshCore: från en advert, med en QR-kod eller genom att dela din egen. Varför en kontakt inte syns, och vad du ska kontrollera. Kontrollerad mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Den här sidan utgår från MeshCore firmware 1.19.0. Menynamnen kan skilja sig
något mellan olika versioner av appen.

En kontakt är en nod som din companion känner till: en person, en repeater
eller en room server. Du och den andra personen måste ha varandra som kontakter
för att skicka direktmeddelanden.

## Från en advert {#advert}

En *advert* är det korta paket där en nod annonserar sitt namn och sin nyckel.

1. Be den andra personen skicka en flood-advert från sin app.
2. Personens namn dyker upp bland dina kontakter när adverten når dig.
3. Skicka själv en flood-advert, så att du också hamnar hos dem.

En flood-advert färdas via repeatrarna. En advert med noll hopp når bara de
radioenheter som hör dig direkt.

**Din companion lägger till nya noder automatiskt**, om du inte har stängt av
det. I appens inställningar ser du vilka typer den lägger till: personer,
repeatrar, room servers och sensorer. Är funktionen avstängd lägger du själv
till en nod från listan över mottagna adverts.

## Med en QR-kod {#qr}

Öppna din egen kontakt i appen och visa QR-koden. Den andra personen
skannar koden, och då finns du bland deras kontakter. Det fungerar utan
radion, till exempel på en [träff](/meetings/).

## Kontakten syns inte {#missing}

- **Deras advert nådde inte fram till dig.** Utan en repeater inom räckvidd
  hör du bara radioenheter i närheten. Läs mer under
  [inga noder eller kontakter](/support/no-nodes/).
- **Din kontaktlista är full.** Appen kan ersätta den äldsta kontakten som
  inte är en favorit. Ta bort kontakter som du inte längre använder.

Nästa steg: [skicka ett privat meddelande](/support/private-message/).
