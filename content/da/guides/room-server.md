---
title: Sæt en room server op
lead: En room server er en opslagstavle for dit område. Folk, der var uden for rækkevidde, logger ind senere og får de opslag, de gik glip af.
description: 'Sæt en MeshCore room server op: flash den, indstil forudindstilling, navn og adgangskoder, placer den, hvor mesh-netværket når den, og log ind fra appen. Kontrolleret mod firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Denne side følger MeshCore-firmware 1.19.0.

En besked i en kanal når kun de folk, der er inden for rækkevidde i det øjeblik.
En room server gemmer opslagene. Når du logger ind, sender den dig dem, du gik
glip af, op til de seneste 32. En lokal gruppe bruger en til meddelelser og
mødereferater.

## Det skal du vide først {#limits}

- **Den gemmer kun indlæg i hukommelsen.** En genstart eller en strømafbrydelse sletter dem. Giv den stabil strøm.
- **Den repeterer ikke som standard.** Til det skal du sætte en [repeater](/repeater-guide/) på et separat board.
- **Et indlæg rummer op til 151 bytes**, lidt mindre end en tekstbesked.

## 1. Flash den {#flash}

Alle boards på [enhedssiden](/devices/), der nævner room server, kan bruges.
Åbn [flasheren](/firmware/flasher/), vælg dit board, og vælg **Room server**.

MeshCore-firmwaren kører på LoRa-boards, ikke på en Raspberry Pi-computer.
Kildekoden har et room server-build til Raspberry Pi Pico W, et lille
microcontroller-board.

## 2. Sæt den op via USB {#setup}

Lad boardet sidde på USB-kablet. Åbn [seriekonsollen](/firmware/console/) i Chrome, Edge eller Opera, og skriv disse kommandoer:

| Hvad | Kommando |
| --- | --- |
| Forudindstillingen for dit område | `set radio <freq>,<bw>,<sf>,<cr>` |
| Dens navn | `set name <name>` |
| Admin-adgangskode | `password <new password>` |
| Adgangskode til at deltage | `set guest.password <password>` |
| Dens position, valgfri | `set lat <lat>` og `set lon <lon>` |
| Genstart | `reboot` |

[Anbefalede indstillinger](/guides/settings/) viser værdierne for
forudindstillingen i hvert område. Uden den rigtige forudindstilling hører
room serveren ikke mesh'et.

**Skift admin-adgangskoden.** Den starter som `password`, og alle, der logger
ind med den, bliver admin. Fra 1.19 skal den være forskellig fra adgangskoden
til at deltage.

**Vælg adgangskoden til at deltage.** De fleste builds starter med `hello`; `get
guest.password` viser din. Alle, der kender den, kan læse og skrive opslag. Del
den med dem, du vil have med i rummet.

**Lad andre læse uden adgangskode**, hvis du vil: `set allow.read.only on`
lukker alle ind til at læse, men ikke til at skrive. Den er slået fra som
standard, så en forkert adgangskode får intet svar.

## 3. Placer den {#place}

Sæt den, hvor en repeater i mesh'et hører den. Den sender en flood-advert
hver 47. time, så andre kan tilføje den. Skriv `advert` én gang, når du har
placeret den, så ingen behøver at vente så længe.

## 4. Log ind fra appen {#login}

1. Find room serveren blandt dine kontakter. Den dukker op, når dens advert har
   nået dig.
2. Åbn den, og log ind med adgangskoden til at deltage.
3. De opslag, du gik glip af, kommer ind ét ad gangen. Skriv et opslag som en
   besked i en chat.

Med admin-adgangskoden får du også adgang til dens indstillinger. Så styrer du
den over radioen med de samme kommandoer som via USB. Nogle kommandoer virker
kun via USB, for eksempel `set freq` og `erase`.

Med `room.post <text>` skriver du et opslag som room serveren selv, for
eksempel en meddelelse.

Du finder alle kommandoer med det, de gør, og deres startværdi under
[CLI-kommandoer](/guides/cli/).
