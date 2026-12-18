---
title: Skapa en privat kanal
lead: En privat kanal är en gruppchatt för de personer du väljer. Du skapar den i appen och delar nyckeln med dem. Sedan kan bara de läsa den.
description: 'Skapa en privat MeshCore-kanal: gör den i appen, dela nyckeln som QR-kod, lägg till en kanal som någon delat med dig och se vad andra ändå ser av den. Kontrollerat mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Den här sidan utgår från MeshCore firmware 1.19.0. Menynamnen kan skilja sig
något mellan olika appversioner.

En kanal består av ett namn och en nyckel. Public och hashtag-kanalerna, till
exempel `#utrecht`, har en nyckel som vem som helst kan känna till. En privat
kanal får en slumpmässig nyckel. Bara de du ger den till kan läsa med.

## Skapa kanalen {#make}

1. Öppna kanalerna i appen och tryck på knappen för att lägga till en.
2. Välj att skapa en privat kanal och ge den ett namn.
3. Appen tar fram en slumpmässig nyckel åt den. Du kan skicka meddelanden i den direkt.

Namnet är bara en etikett på din egen nod. Nyckeln avgör vem som kan läsa
kanalen. Två privata kanaler med samma namn är alltså ändå två olika kanaler.

## Dela nyckeln {#share}

Öppna kanalen och dela den. Appen visar en QR-kod med namnet och nyckeln.

- **Visa QR-koden** för dem du vill ha med, till exempel på en
  [träff](/meetings/).
- **Skicka nyckeln** bara via en chatt du litar på, eller som ett
  direktmeddelande över meshen. Lägg aldrig upp den i en kanal, en gruppchatt
  eller ett forum.

Alla som har nyckeln kan läsa och skriva i kanalen. De kan också skicka
nyckeln vidare. Du kan inte ta tillbaka den. Vill du stänga ute någon skapar
du en ny kanal och delar nyckeln bara med de andra.

## Lägg till en kanal som någon delat {#add}

1. Öppna kanalerna i appen och tryck på knappen för att lägga till en.
2. Skanna QR-koden, eller välj att gå med i en privat kanal och skriv in
   namnet och nyckeln.
3. Från och med nu dyker meddelandena i kanalen upp. Du får inte dem som
   skickades tidigare.

En nod har ett fast antal kanalplatser, från 8 till 40 på de flesta kort. När
de är fulla tar du bort en kanal du inte längre använder.

## Vem kan läsa den {#who}

Bara noder som har nyckeln kan läsa ett meddelande. Repeatrarna skickar det
vidare utan att läsa det, som med ett
[direktmeddelande](/support/private-message/).

Det här ser andra ändå, och det här rapporterar [observers](/network/) till
kartorna:

- att ett kanalmeddelande skickades, när och via vilka repeatrar;
- en ledtråd på 1 byte om nyckeln, alldeles för kort för att någon ska kunna räkna ut nyckeln.

De ser inte kanalens namn, texten eller vem som skrev den.

Inne i kanalen bevisar ett namn ingenting. Alla med nyckeln kan skriva under
vilket namn som helst. Gäller det något som bara en person får säga, så använd
ett [direktmeddelande](/support/private-message/).

Ett kanalmeddelande skickas alltid som flood. Det tar alltså sändningstid i
hela området. Håll meddelandena korta.

Nästa steg: [nå en repeater](/support/reach-repeater/).
