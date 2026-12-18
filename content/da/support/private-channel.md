---
title: Lav en privat kanal
lead: En privat kanal er en gruppechat for de folk, du selv vælger. Du laver den i appen og deler dens nøgle med dem. Så er det kun dem, der kan læse med.
description: 'Lav en privat MeshCore-kanal: opret den i appen, del nøglen som QR-kode, tilføj en kanal, som andre har delt med dig, og se, hvad andre stadig kan se af den. Gennemgået med firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Denne side følger MeshCore-firmware 1.19.0. Menuerne kan hedde lidt
forskelligt fra appversion til appversion.

En kanal består af et navn og en nøgle. Public og hashtag-kanalerne, som
`#utrecht`, har en nøgle, som alle kan kende. En privat kanal får en tilfældig
nøgle, og kun dem, du giver den til, kan læse med.

## Lav kanalen {#make}

1. Åbn kanalerne i appen, og tryk på knappen for at tilføje en.
2. Vælg at oprette en privat kanal, og giv den et navn.
3. Appen laver en tilfældig nøgle til kanalen. Du kan skrive i den med det samme.

Navnet er kun en etiket på din egen node. Nøglen afgør, hvem der kan læse
kanalen. To private kanaler med samme navn er altså stadig to kanaler.

## Del nøglen {#share}

Åbn kanalen, og del den. Appen viser en QR-kode med navnet og nøglen.

- **Vis QR-koden** til dem, du vil have med, for eksempel til et
  [møde](/meetings/).
- **Send kun nøglen** gennem en chat, du stoler på, eller som en direkte besked
  over meshet. Læg den aldrig ud i en kanal, en gruppechat eller et forum.

Alle med nøglen kan læse og skrive i kanalen, og de kan give nøglen videre.
Du kan ikke trække den tilbage. Vil du lukke nogen ude, laver du en ny kanal.
Dens nøgle deler du kun med de andre.

## Tilføj en kanal, som andre har delt {#add}

1. Åbn kanalerne i appen, og tryk på knappen for at tilføje en.
2. Scan QR-koden, eller vælg at deltage i en privat kanal, og skriv navnet og
   nøglen.
3. Fra nu af dukker beskederne i kanalen op. Dem, der blev sendt før, får du
   ikke.

En node har et fast antal pladser til kanaler, fra 8 til 40 på de fleste
boards. Er de fulde, så fjern en kanal, du ikke bruger mere.

## Hvem kan læse den {#who}

Kun noder med nøglen kan læse en besked. Repeaterne sender den videre uden at
læse den, ligesom en [direkte besked](/support/private-message/).

Det her kan andre stadig se, og det her melder [observere](/network/) videre
til kortene:

- at der er sendt en kanalbesked, hvornår, og gennem hvilke repeatere;
- et hint på 1 byte om nøglen, alt for kort til at regne nøglen ud.

De kan ikke se kanalens navn, teksten eller hvem der skrev den.

Inde i kanalen beviser et navn ingenting. Alle med nøglen kan skrive under et
hvilket som helst navn. Er det noget, kun én person må sige, så brug en
[direkte besked](/support/private-message/).

En kanalbesked sendes altid som flood, så den optager sendetid i hele området.
Hold beskederne korte.

Næste: [nå en repeater](/support/reach-repeater/).
