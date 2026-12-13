---
title: Nå en repeater
lead: 'Du når en repeater over mesh-nettet, fra din companion: logg inn med passordet og les statusen. Bluetooth kobler ikke til en repeater.'
description: 'Koble til en MeshCore-repeater: logg inn over mesh-nettet fra appen som gjest eller admin, sjekk at den svarer, og spor ruten dit. Kontrollert mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Denne siden gjelder MeshCore-firmware 1.19.0. Menynavnene kan variere litt
mellom appversjoner.

En repeater har ikke Bluetooth. Du når den over mesh-nettet eller med kabel:

- **Over mesh-nettet**, fra appen på companionen din. Det fungerer overalt
  der mesh-nettet rekker.
- **Over USB**, med kabel, i [seriekonsollen](/firmware/console/).

## Logg inn over mesh-nettet {#login}

1. Finn repeateren blant kontaktene dine. Den dukker opp når adverten
   dens har nådd deg. Repeatere sender én hver 47. time.
2. Åpne den og logg inn.
   - Som **gjest**, med gjestepassordet, eller uten passord hvis den ikke har et.
     Du leser statusen og naboene dens.
   - Med **skrivebeskyttet passord**, hvis eieren har satt et. Da leser du
     også sensorene. Repeatere har hatt dette passordet siden 1.19.
   - Som **admin**, med adminpassordet. Da endrer du også innstillingene.
     Se [administrer en repeater](/support/manage-repeater/).
3. Når du er logget inn, ber du om statusen: batteriet, hvor lenge den har
   vært oppe, og hvor mange pakker den har sendt og hørt.

Hver forespørsel gir trafikk på mesh-nettet. Logg inn når du trenger det, ikke med fast intervall.

## Sjekk at den svarer {#ping}

Svaret på innloggingen er selve sjekken: repeateren hørte deg, og du hørte den
tilbake. Kommer det ikke noe svar, kom en av de to ikke fram. Prøv igjen fra et
høyere sted, eller sjekk ruten nedenfor.

**Spor ruten.** Fra appen kan du sende en sporing langs ruten til en kontakt.
Hver repeater underveis legger til hvor godt den hørte den forrige. Da ser du
hvilket hopp som er svakt.

## Den svarer ikke {#fails}

- **Passordet er feil.** En repeater svarer ikke i det hele tatt på feil
  passord. Derfor ser det ut som om den er utenfor rekkevidde.
- **Den er utenfor rekkevidde.** Se
  [ingen noder eller kontakter](/support/no-nodes/#reach) for hvordan du finner
  en repeater innen rekkevidde.
- **Ruten dit er brutt.** Nullstill stien til repeateren i appen, så bruker
  neste innlogging flood.

Neste: [administrer en repeater](/support/manage-repeater/).
