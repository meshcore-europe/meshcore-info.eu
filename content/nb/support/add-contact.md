---
title: Legg til en kontakt
lead: Noen dukker opp blant kontaktene dine når adverten deres når deg, eller når du skanner QR-koden deres. Send din egen advert, så kan de legge deg til også.
description: 'Legg til en MeshCore-kontakt: fra en advert, med en QR-kode eller ved å dele din egen. Hvorfor en kontakt ikke dukker opp, og hva du bør sjekke. Kontrollert mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Denne siden gjelder MeshCore-firmware 1.19.0. Menynavnene kan variere litt
fra én appversjon til en annen.

En kontakt er en node som companion-enheten din kjenner: en person, en repeater
eller en room server. Du og den andre må ha hverandre som kontakter for å sende direktemeldinger.

## Fra en advert {#advert}

En *advert* er den korte pakken der en node kunngjør navnet og nøkkelen sin.

1. Be den andre personen sende en flood-advert fra appen sin.
2. Navnet til den andre dukker opp blant kontaktene dine når adverten når deg.
3. Send en flood-advert selv, så den andre får deg inn også.

En flood-advert går videre gjennom repeaterne. En advert med null hopp når bare
radioene som hører deg direkte.

**Companion-enheten din legger til nye noder automatisk**, med mindre du har slått det av.
I innstillingene i appen ser du hvilke typer den legger til: personer, repeatere, room servere,
sensorer. Er funksjonen slått av, legger du selv til en node fra listen over mottatte adverter.

## Med en QR-kode {#qr}

Åpne din egen kontakt i appen og vis QR-koden. Den andre personen skanner
den, og da står du blant kontaktene til den andre. Dette fungerer uten radioen, for eksempel
på et [treff](/meetings/).

## Kontakten dukker ikke opp {#missing}

- **Adverten fra den andre nådde ikke fram til deg.** Uten en repeater innen rekkevidde hører du bare
  radioer i nærheten. Se [ingen noder eller kontakter](/support/no-nodes/).
- **Kontaktlisten din er full.** Appen kan erstatte den eldste kontakten som
  ikke er en favoritt. Fjern kontakter du ikke lenger bruker.

Neste: [send en privat melding](/support/private-message/).
