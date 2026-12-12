---
title: Een room server opzetten
lead: Een room server is een prikbord voor je omgeving. Wie buiten bereik was, logt later in en krijgt de berichten die hij miste.
description: 'Zet een MeshCore room server op: flash hem, stel preset, naam en wachtwoorden in, plaats hem waar de mesh hem bereikt en log in vanuit de app. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e6b089dc'
  seeded: '2026-12-12'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', 'd5a2ba81', 'a2cac539', 'd9f101ec', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '7e664843', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'ab1e7d03', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0.

Een bericht in een kanaal bereikt alleen wie op dat moment binnen bereik is.
Een room server bewaart de berichten. Log je in, dan stuurt hij je de berichten
die je miste, tot de laatste 32. Een lokale groep gebruikt er een voor
aankondigingen en verslagen van bijeenkomsten.

## Wat je eerst moet weten {#limits}

- **Hij bewaart berichten alleen in zijn geheugen.** Na een herstart of
  stroomuitval zijn ze weg. Geef hem een stabiele voeding.
- **Hij geeft niets door.** Zet daarvoor een [repeater](/repeater-guide/) op
  een apart board.
- **Een bericht bevat maximaal 151 bytes**, iets minder dan een sms.

## 1. Flash hem {#flash}

Elk board op de [apparatenpagina](/devices/) waarbij room server staat, werkt.
Open de [flasher](/firmware/flasher/), kies je board en kies **Room server**.

De MeshCore-firmware draait op LoRa-boards, niet op een Raspberry Pi-computer.
In de broncode zit wel een room server-build voor de Raspberry Pi Pico W, een
klein microcontrollerboard.

## 2. Stel hem in via USB {#setup}

Laat het board aan de USB-kabel. Open de [seriële console](/firmware/console/)
in Chrome of Edge en typ deze commando's:

| Wat | Commando |
| --- | --- |
| De preset van je omgeving | `set radio <freq>,<bw>,<sf>,<cr>` |
| Zijn naam | `set name <name>` |
| Beheerderswachtwoord | `password <new password>` |
| Wachtwoord om mee te doen | `set guest.password <password>` |
| Zijn positie, optioneel | `set lat <lat>` en `set lon <lon>` |
| Herstarten | `reboot` |

In [Aanbevolen instellingen](/guides/settings/) staan de waarden van de preset per gebied.
Zonder de juiste preset hoort de room server de mesh niet.

**Wijzig het beheerderswachtwoord.** Het is eerst `password`, en iedereen die daarmee
inlogt, wordt beheerder. Sinds 1.19 moet het anders zijn dan het wachtwoord om
mee te doen.

**Kies het wachtwoord om mee te doen.** De meeste builds beginnen met `hello`; `get
guest.password` laat het jouwe zien. Iedereen die het kent, kan lezen en schrijven. Geef het
aan de mensen die je in de room wilt hebben.

**Laat anderen meelezen zonder wachtwoord**, als je dat wilt: met `set allow.read.only on`
kan iedereen binnenkomen om te lezen, maar niet om te schrijven. Standaard staat het uit, en dan krijgt
een verkeerd wachtwoord geen antwoord.

## 3. Plaats hem {#place}

Zet hem op een plek waar een repeater van de mesh hem hoort. Hij stuurt elke
47 uur een flood-advert, zodat anderen hem kunnen toevoegen. Typ eenmalig
`advert` nadat je hem hebt geplaatst. Dan hoeft niemand zo lang te wachten.

## 4. Log in vanuit de app {#login}

1. Zoek de room server in je contacten. Hij verschijnt zodra zijn advert je
   heeft bereikt.
2. Open hem en log in met het wachtwoord om mee te doen.
3. De berichten die je miste, komen een voor een binnen. Schrijf een bericht
   zoals in een chat.

Met het beheerderswachtwoord krijg je ook toegang tot de instellingen. Je beheert
hem dan via de radio, met dezelfde commando's als via USB. Sommige commando's
werken alleen via USB, zoals `set freq` en `erase`.

Met `room.post <text>` plaats je een bericht namens de room server zelf,
bijvoorbeeld een aankondiging.

Alle commando's, met wat ze doen en hun beginwaarde, vind je in
[CLI-commando's](/guides/cli/).
