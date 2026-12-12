---
title: Send meldinger i en gruppe uten repeater
lead: På tur i fjellet, i en båt eller på et festivalområde når kanskje ingen repeater deg. Nodene dine hører fortsatt hverandre innenfor direkte rekkevidde, og en repeater du tar med, gir deg lengre rekkevidde.
description: 'Bruk MeshCore i en gruppe der ingen repeater når deg: send meldinger innenfor direkte rekkevidde, ta med din egen repeater, eller bruk Repeat Mode på 869.495 MHz. Kontrollert mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Denne siden følger MeshCore-firmware 1.19.0.

## Innenfor direkte rekkevidde {#direct}

Companions er nodene du sender meldinger fra. De hører hverandre uten repeater
når de er innenfor direkte rekkevidde. Du trenger ikke noe ekstra.

- Sett alle på samme forhåndsinnstilling.
- For direktemeldinger må både du og den andre ha hverandre som kontakt. Send en
  advert. Innenfor rekkevidde holder det med en advert med null hopp.
- For hele gruppen bruker du en privat kanal med felles nøkkel, eller en
  hashtag-kanal.

Vegger, åser og menneskekropper gir kortere rekkevidde.

## Ta med en repeater {#repeater}

En repeater er en node som sender meldinger videre. Den beste måten å nå lenger
på er en repeater du tar med selv. Flash et kort som repeater i
[flasheren](/firmware/flasher/). Gi den så forhåndsinnstillingen din, et navn og
et nytt admin-passord. Du finner trinnene i [repeater-guiden](/repeater-guide/#config).

Sett den så høyt du kan: på en teltstang, en mast eller en ås. En powerbank
eller et batteri gir den strøm.

Dine egne noder beholder de vanlige innstillingene. Du er på meshen igjen
straks en av repeaterne i meshen er i nærheten.

- **Region.** En ny repeater sender meldinger videre uten region. Sender appen
  til noen med en region, som standardregion eller på kanalen? Legg da til den
  regionen på repeateren, eller fjern den i appen.
- **Sendetid.** Skriv `set dutycycle 10`. En repeater starter på 50%, og
  grensen i Europa i dette båndet er 10%.

En repeater som flytter på seg, ødelegger rutene nodene dine har lært.
Nullstill stien til en kontakt i appen, eller bruk en kanal.

En [room server](/guides/room-server/) tar vare på de siste 32 innleggene for
dem som var utenfor rekkevidde. Den sender ikke meldinger videre som standard.

## Repeat Mode {#repeat-mode}

Når Repeat Mode er på, sender også en companion meldinger videre. Funksjonen
har eksistert siden firmware 1.13 og virker bare på 3 frekvenser: 433.000, 869.495
og 918.000 MHz. I Europa passer bare 869.495 MHz. 433.000 ligger like under det
lisensfrie båndet, og 918 har en svært streng grense i store deler av Europa.

Bruk den som siste utvei, på grunn av begrensningene:

- **Du forlater meshen.** Ingen europeisk forhåndsinnstilling bruker 869.495 MHz.
  Alle i gruppen bytter til de samme 4 radioverdiene, og tilbake etterpå.
- **Bruk 62.5 eller 125 kHz båndbredde.** 250 kHz går over kanten av båndet,
  som går fra 869.4 til 869.65 MHz.
- **Minst én node har Repeat Mode på.**
- **Hold gruppen liten.** Firmwaren begrenser ikke hvor langt en melding sendes
  videre.
- **Send lite.** Den lovlige grensen er 10% av tiden, og en companion stopper
  deg ikke før 50%.

## Test hjemme {#test}

Sett opp alt før du drar. Gå fra hverandre og se hvor meldingene stopper. Lad
alle nodene og pakk et ekstra batteri.

## Nødsituasjoner {#emergencies}

Ikke regn med MeshCore når du skal tilkalle hjelp: kanskje er ingen innenfor
rekkevidde, og ingen er nødt til å lytte. I fjellet bør du ha med en personlig
nødpeiler (PLB). På sjøen bør du ha med en PLB og en VHF-radio.
