---
title: Kontakt en repeater
lead: 'Du kontakter en repeater over mesh-netværket fra din companion: du logger ind med dens adgangskode og læser dens status. Bluetooth forbinder ikke til en repeater.'
description: 'Forbind til en MeshCore-repeater: log ind over mesh-netværket fra appen som gæst eller admin, tjek at den svarer, og følg ruten til den. Kontrolleret mod firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Denne side følger MeshCore-firmware 1.19.0. Menuernes navne kan variere en
smule mellem app-versioner.

En repeater har ikke Bluetooth. Du når den over mesh-netværket eller med et
kabel:

- **Over mesh-netværket**, fra appen på din companion. Det virker overalt, hvor
  mesh-netværket når ud.
- **Over USB**, med et kabel, i [den serielle konsol](/firmware/console/).

## Log ind over mesh-netværket {#login}

1. Find repeateren blandt dine kontakter. Den dukker op, når dens advert har
   nået dig. Repeatere sender en advert hver 47. time.
2. Åbn den, og log ind.
   - Som **gæst**, med gæsteadgangskoden, eller uden adgangskode, hvis den ikke
     har en. Du kan se dens status og dens naboer.
   - Med **skrivebeskyttet adgangskode**, hvis ejeren har sat en. Så kan du
     også læse dens sensorer. Repeatere har haft denne adgangskode siden 1.19.
   - Som **admin**, med admin-adgangskoden. Så kan du også ændre dens
     indstillinger. Se [administrer en repeater](/support/manage-repeater/).
3. Når du er logget ind, beder du om dens status: batteri, hvor længe den har
   kørt, og hvor mange pakker den har sendt og hørt.

Hver forespørgsel giver trafik på mesh-netværket. Log ind, når du har brug for
det, ikke med faste mellemrum.

## Tjek at den svarer {#ping}

Et svar på dit login er selve tjekket: repeateren hørte dig, og du hørte dens
svar. Intet svar betyder, at en af de to beskeder ikke kom igennem. Prøv igen
fra et højere sted, eller tjek ruten nedenfor.

**Spor ruten.** I appen kan du sende en sporing langs ruten til en kontakt.
Hver repeater på vejen tilføjer, hvor godt den hørte den forrige. Så kan du se,
hvilket hop der er svagt.

## Den svarer ikke {#fails}

- **Adgangskoden er forkert.** En repeater svarer slet ikke på en forkert
  adgangskode, så den ser ud til at være uden for rækkevidde.
- **Den er uden for rækkevidde.** Se
  [ingen noder eller kontakter](/support/no-nodes/#reach) om, hvordan du finder
  en repeater inden for rækkevidde.
- **Ruten til den er brudt.** Nulstil stien til repeateren i appen. Så bliver
  næste login sendt som flood.

Næste: [administrer en repeater](/support/manage-repeater/).
