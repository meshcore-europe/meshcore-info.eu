---
title: Sett opp en room server
lead: En room server er en oppslagstavle for området ditt. De som var utenfor rekkevidde, logger inn senere og får innleggene de gikk glipp av.
description: 'Sett opp en MeshCore room server: flash den, velg forhåndsinnstilling, navn og passord, plasser den der meshen når den, og logg inn fra appen. Kontrollert mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e6b089dc'
  seeded: '2026-12-12'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', 'd5a2ba81', 'a2cac539', 'd9f101ec', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '7e664843', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'ab1e7d03', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Denne siden følger MeshCore firmware 1.19.0.

En kanalmelding når bare de som er innenfor rekkevidde akkurat da.
En room server tar vare på innleggene. Når du logger inn, sender den deg
de du gikk glipp av, opptil de siste 32. En lokal gruppe bruker en til
kunngjøringer og møtereferater.

## Dette bør du vite først {#limits}

- **Den lagrer innlegg bare i minnet.** En omstart eller et strømbrudd sletter
  dem. Gi den en stabil strømforsyning.
- **Den videresender ikke meldinger.** Til det setter du en
  [repeater](/repeater-guide/) på et eget kort.
- **Et innlegg rommer opptil 151 byte**, litt mindre enn en tekstmelding.

## 1. Flash den {#flash}

Alle kort på [enhetssiden](/devices/) som oppgir room server, fungerer.
Åpne [flasheren](/firmware/flasher/), velg kortet ditt og deretter
**Room server**.

MeshCore-firmwaren kjører på LoRa-kort, ikke på en Raspberry Pi-datamaskin.
Kildekoden har en room server-versjon for Raspberry Pi Pico W, et lite
mikrokontrollerkort.

## 2. Sett den opp via USB {#setup}

La kortet være koblet til USB-kabelen. Åpne [seriekonsollen](/firmware/console/)
i Chrome eller Edge, og skriv inn disse kommandoene:

| Hva | Kommando |
| --- | --- |
| Forhåndsinnstillingen for området ditt | `set radio <freq>,<bw>,<sf>,<cr>` |
| Navnet | `set name <name>` |
| Administratorpassord | `password <new password>` |
| Passord for å bli med | `set guest.password <password>` |
| Posisjonen, valgfritt | `set lat <lat>` og `set lon <lon>` |
| Omstart | `reboot` |

[Anbefalte innstillinger](/guides/settings/) viser verdiene i forhåndsinnstillingen for hvert område.
Uten riktig forhåndsinnstilling hører ikke room serveren meshet.

**Endre administratorpassordet.** Det er `password` som standard, og alle som logger inn
med det, blir administrator. Fra og med 1.19 må det være ulikt passordet for
å bli med.

**Velg passordet for å bli med.** De fleste bygg har `hello` fra start. `get
guest.password` viser hvilket du har. Alle som kjenner det, kan lese og skrive innlegg. Del det
med dem du vil ha i rommet.

**La andre lese uten passord**, hvis du vil: `set allow.read.only on`
slipper alle inn for å lese, men ikke for å skrive innlegg. Det er slått av som standard,
så feil passord gir ikke noe svar.

## 3. Plasser den {#place}

Sett den der en repeater i meshen hører den. Den sender en flood-advert hver
47. time, slik at andre kan legge den til. Skriv `advert` én gang etter at du
har plassert den, så slipper alle å vente så lenge.

## 4. Logg inn fra appen {#login}

1. Finn room serveren blant kontaktene dine. Den dukker opp når adverten
   dens har nådd deg.
2. Åpne den og logg inn med passordet for å bli med.
3. Innleggene du gikk glipp av, kommer inn ett etter ett. Skriv et
   innlegg som en melding i en chat.

Med administratorpassordet får du også tilgang til innstillingene. Da styrer
du den over radioen, med de samme kommandoene som over USB. Noen kommandoer
virker bare over USB, for eksempel `set freq` og `erase`.

Med `room.post <text>` legger du ut en melding som room serveren selv, for
eksempel en kunngjøring.

Alle kommandoene, med hva de gjør og hvilken verdi de starter med, finner du
under [CLI-kommandoer](/guides/cli/).
