---
title: Ingen noder eller kontakter dukker opp
lead: Companion-en din er på, appen er tilkoblet, og kontaktlisten forblir tom. Sjekk disse 4 tingene, det mest sannsynlige først.
description: Viser MeshCore ingen noder eller kontakter? Sjekk radioens forhåndsinnstilling, send en flood-advert, finn en repeater innen rekkevidde og sjekk klokken. Kontrollert mot firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-12'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Denne siden gjelder MeshCore-firmware 1.19.0.

## 1. Forhåndsinnstillingen din passer til området ditt {#preset}

To noder hører hverandre bare når de bruker samme frekvens, båndbredde,
spredningsfaktor og kodingsrate. Sammen utgjør disse radioens forhåndsinnstilling.
Hvis én av dem er forskjellig, hører noden din ingenting, uansett hvor nær de andre er.

Slå opp hvilken forhåndsinnstilling området ditt bruker i
[innstillingene for området ditt](/guides/settings/), og velg den samme i appen.
Navnet på forhåndsinnstillingen er ikke nok: sjekk de 4 verdiene.

## 2. Du har sendt en advert {#advert}

Med en advert forteller en node meshet navnet og nøkkelen sin. En companion er
noden du sender meldinger fra. Den sender bare en advert når du trykker på
advert-knappen i appen. Velg flood-advert: repeatere sender den videre. Da får
noder lenger unna vite om deg, og svarene deres kommer tilbake til deg.

Repeatere sender en flood-advert av seg selv, men som standard bare hver 47. time.
Et stille mesh kan se tomt ut i et døgn etter at du har koblet deg på. Vil du se en
repeater raskere, kan du be eieren, eller den [lokale gruppen din](/community/),
om å sende en advert.

## 3. En repeater er innen rekkevidde {#reach}

Companion-en din sender ikke meldinger videre. Uten en repeater innen rekkevidde
hører du bare radioene i nærheten. Innendørs gir veggene kortere rekkevidde.

- Ta med noden ut eller til et høyt vindu, og send en flood-advert på nytt.
- Se på [kartene](/map/) etter repeatere i nærheten, eller spør den
  [lokale gruppen din](/community/) hvor nærmeste repeater står.
- Sjekk at antennen er skrudd på. En radio som sender uten antenne, kan
  bli ødelagt.

## 4. Appen legger til nye kontakter {#auto-add}

Appen har en innstilling for å legge til nye kontakter automatisk. Er den slått av,
havner ikke nodene du hører i listen din. Appen legger også bare til noder innenfor
hoppgrensen sin. Sjekk begge deler i innstillingene i appen.

## Sjekk også {#also}

**En kontakt viser «sist sett» for flere dager siden, selv om den er aktiv.** En av
de 2 nodene har feil tid. En companion henter tiden fra telefonen din. En
repeater eller room server får tiden fra eieren sin: `clock sync` via en
ekstern innlogging, eller `time` via USB.

**Fortsatt ingenting?** Spør den [lokale gruppen din](/community/), eller se de andre
[problemene](/support/).
