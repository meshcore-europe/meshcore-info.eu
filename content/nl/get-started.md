---
title: Aan de slag
lead: Van een nieuwe radio tot je eerste bericht op de mesh. Je hebt een kleine LoRa-radio nodig, een computer om MeshCore erop te zetten, en een telefoon of laptop voor de app.
description: Zet MeshCore vanuit je browser op je radio, koppel de app, stel de preset en de regio van je omgeving in en stuur je eerste bericht.
eyebrow: 6 stappen · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Deze stappen gaan uit van MeshCore-firmware 1.19.0. Menunamen in de app kunnen per versie iets verschillen.

Deze woorden kom je bij elke stap tegen:

- Een **board** is de kleine LoRa-radio die je koopt. LoRa brengt korte berichten ver, met weinig stroom.
- **Firmware** is de software op het board. **Flashen** is die software erop zetten.
- Een **node** is een board waarop MeshCore draait. Die van jou wordt een **companion**: de node waarmee je berichten stuurt.
- Een **repeater** is een node die berichten van anderen doorgeeft.

## 1. Kies een board {#device}

Kies op de [apparatenpagina](/devices/) een board waar companion bij staat. Je koppelt het via Bluetooth of USB aan je telefoon of laptop. Sommige boards hebben een eigen scherm en toetsenbord, en werken zonder telefoon.

Neem de 868 MHz-versie. De antenne die erbij zit, is goed genoeg.

Draait je board nu Meshtastic? MeshCore komt daarvoor in de plaats, en de 2 kunnen niet met elkaar praten.

{{< callout type="warning" >}}
Sluit de antenne aan voordat je de radio aanzet. Een LoRa-radio die zonder
antenne zendt, kan zijn eigen chip beschadigen.
{{< /callout >}}

## 2. Zet MeshCore erop {#flash}

1. Sluit het board met een USB-datakabel aan op je computer. Met sommige kabels kun je alleen opladen, en dan ziet de computer het board niet.
2. Open de [flasher](/firmware/flasher/) in Chrome, Edge of Opera.
3. Kies je board, en als rol **Companion, Bluetooth**. Gebruik je hem alleen met een kabel, kies dan **Companion, USB**.
4. Kies bij een nieuw board **Nieuwe installatie** en klik op **Verbind en flash**. Bij sommige boards kopieer je een bestand naar het board. De flasher legt uit hoe.

Zet je er later een nieuwere versie op? Kies dan **Update**. Daarmee houd je je contacten en je sleutel, waaraan anderen je node herkennen. Een nieuwe installatie wist die allebei.

Stopt het halverwege? Kijk bij [de webflasher werkt niet](/support/flasher/).

## 3. Installeer de app {#app}

De officiële MeshCore-app is er voor Android, iOS, Windows, macOS en Linux. Op [MeshCore-apps](/apps/) vind je elke versie en wat die kost. Op een computer kun je ook [app.meshcore.nz](https://app.meshcore.nz) gebruiken, in Chrome of Edge en met een USB-kabel.

Wij zijn ook fan van [KiekR](https://kiekr.app/), een app voor je telefoon waarmee je berichten stuurt en ook dekking in kaart brengt. KiekR is nog in bèta. De volgende stappen volgen de officiële app.

## 4. Koppel je node {#pair}

Zet je node aan, open de app en maak via Bluetooth verbinding. Vraagt de app
om een pincode:

- een node **met** scherm toont een pincode; typ die in;
- een node **zonder** scherm gebruikt `123456`.

Geef je node daarna een naam. Iedereen op de mesh kan die zien. Laat je volledige naam en adres dus weg, tenzij je ze wilt delen.

## 5. Stel de preset en regio van je omgeving in {#preset}

**De preset is verplicht.** Die bepaalt de frequentie en 3 andere radiowaarden. Heb je andere waarden dan de nodes om je heen, dan hoor je niets. Kies in de radio-instellingen van de app de preset die je omgeving gebruikt:

{{< presets >}}

Staat je land er niet bij? Kies dan **EU/UK (Narrow)**. Staat je preset niet in de app? Typ de waarden dan zelf in.

**Stel de regio in als je omgeving er een gebruikt.** Een regio is een korte code voor het gebied waarvoor een bericht bedoeld is, zoals `nl` voor Nederland. Een nieuwe companion heeft er geen, en in sommige gebieden geven repeaters een bericht zonder regio niet door. Je leest dan wel wat anderen schrijven, maar jouw berichten komen niet aan.

1. Zoek je omgeving op bij de [aanbevolen instellingen](/guides/settings/), of vraag je [lokale groep](/community/) welke code je nodig hebt.
2. Vul die in als standaardregio, bij de experimentele instellingen van de app.

Gebruikt je omgeving geen regio's? Laat het veld dan leeg.

## 6. Zeg hallo {#hello}

1. **Laat weten dat je er bent.** Druk in de app op de advertknop en kies *flood*. Een *advert* is een kort bericht met de naam van je node. Repeaters geven een flood-advert door, zodat ook mensen verder weg je kunnen toevoegen.
2. **Schrijf in Public.** Dit kanaal staat al in de app, en je hebt er geen contacten voor nodig. Iedereen die je bericht ontvangt, kan het lezen.
3. **Geef je contactenlijst de tijd.** Iemand verschijnt erin zodra je een advert van diegene ontvangt. Repeaters sturen standaard elke 47 uur een flood-advert. Een lege lijst op de eerste dag is dus normaal.
4. **Voeg iemand met de hand toe.** Je hoeft niet op een advert te wachten: scan de QR-code van de node met de app. Op [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) staat er een op de pagina van elke node die daar gehoord is.
5. **Stuur een privébericht.** Open een contact en schrijf. De ander moet jou ook als contact hebben.
6. **Voeg een kanaal toe.** Tik rechtsboven in de app op de 3 puntjes, kies *Add Channel* en daarna *Join a Hashtag Channel*, en typ de naam. Wil je iets uitproberen, gebruik dan `#test`. Je [lokale groep](/community/) weet welke kanalen bij jou in de buurt actief zijn, zoals `#nl`.

Wil je de anderen in het echt ontmoeten? Bekijk de [bijeenkomsten](/meetings/) bij jou in de buurt.

## Als iets niet werkt {#troubleshooting}

- **De app vindt je node niet, of koppelen lukt niet.** Misschien staat de USB-versie op je board. Kijk bij [Bluetooth en koppelen](/support/bluetooth/).
- **Je contactenlijst is na 2 dagen nog leeg.** Kijk bij [geen nodes of contacten](/support/no-nodes/).
- **Je leest anderen, maar niemand antwoordt.** Controleer eerst je regio. Kijk bij [berichten komen niet aan](/support/messages/#reach).
- **Iets anders.** Bij [Hulp](/support/) staat een pagina per probleem, en je [lokale groep](/community/) kent de mesh bij jou in de buurt.
