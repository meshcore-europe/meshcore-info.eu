---
title: Lag en privat kanal
lead: En privat kanal er en gruppechat for folkene du velger. Du lager den i appen og deler nøkkelen med dem. Da er det bare de som kan lese den.
description: 'Lag en privat MeshCore-kanal: opprett den i appen, del nøkkelen som QR-kode, legg til en kanal noen har delt med deg, og se hva andre fortsatt ser av den. Kontrollert mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Denne siden følger MeshCore firmware 1.19.0. Menynavnene kan variere litt
mellom appversjoner.

En kanal består av et navn og en nøkkel. Public og hashtag-kanalene, som
`#utrecht`, har en nøkkel som hvem som helst kan få vite. En privat kanal får en
tilfeldig nøkkel. Bare dem du gir den til, kan lese med.

## Lag kanalen {#make}

1. Åpne kanalene i appen, og trykk på knappen for å legge til en.
2. Velg å opprette en privat kanal, og gi den et navn.
3. Appen lager en tilfeldig nøkkel til kanalen. Du kan sende i den med en gang.

Navnet er bare en merkelapp på din egen node. Nøkkelen avgjør hvem som leser
kanalen. To private kanaler med samme navn er derfor fortsatt to kanaler.

## Del nøkkelen {#share}

Åpne kanalen og del den. Appen viser en QR-kode med navnet og nøkkelen.

- **Vis QR-koden** til dem du vil ha med, for eksempel på et
  [treff](/meetings/).
- **Send nøkkelen** bare gjennom en chat du stoler på, eller som en
  direktemelding over meshen. Legg den aldri ut i en kanal, en gruppechat
  eller et forum.

Alle som har nøkkelen, kan lese og skrive i kanalen og gi nøkkelen videre. Du
kan ikke trekke den tilbake. Vil du stenge noen ute, lager du en ny kanal og
deler nøkkelen bare med de andre.

## Legg til en kanal noen har delt {#add}

1. Åpne kanalene i appen, og trykk på knappen for å legge til en.
2. Skann QR-koden, eller velg å bli med i en privat kanal og skriv inn navnet
   og nøkkelen.
3. Meldinger i kanalen dukker opp fra nå av. Du får ikke meldingene som ble sendt før.

En node har et fast antall kanalplasser, fra 8 til 40 på de fleste kort. Når
de er fulle, fjerner du en kanal du ikke lenger bruker.

## Hvem kan lese den {#who}

Bare noder med nøkkelen kan lese en melding. Repeaterne sender den videre uten
å lese den, akkurat som med en [direktemelding](/support/private-message/).

Dette ser andre fortsatt, og dette rapporterer [observatører](/network/) til
kartene:

- at en kanalmelding ble sendt, når og gjennom hvilke repeatere;
- et hint på 1 byte om nøkkelen, altfor kort til å finne ut nøkkelen.

De ser ikke navnet på kanalen, teksten eller hvem som skrev den.

Inne i kanalen er et navn ikke noe bevis. Alle med nøkkelen kan skrive under
hvilket som helst navn. Gjelder det noe bare én person kan si, bruker du en
[direktemelding](/support/private-message/).

En kanalmelding går alltid som flood. Den tar derfor sendetid i hele området.
Hold meldingene korte.

Neste: [nå en repeater](/support/reach-repeater/).
