---
title: Aan de slag
lead: Van een nieuwe radio tot je eerste bericht op de mesh. Je hebt een kleine LoRa-radio nodig, een computer om MeshCore erop te zetten, en een telefoon of laptop voor de app.
description: Zet MeshCore vanuit je browser op je radio, koppel de app, stel de preset en de regio van je omgeving in en stuur je eerste bericht.
eyebrow: 6 stappen · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Deze stappen zijn geschreven voor MeshCore-firmware 1.19.0. In jouw versie van de app kunnen de menu's net iets anders heten.

Deze woorden kom je bij elke stap tegen:

- Een **board** is het kleine LoRa-apparaat dat je koopt. LoRa is een radiotechniek die korte berichten over grote afstand verstuurt en weinig stroom gebruikt.
- **Firmware** is de software die op het board draait. Die erop zetten heet **flashen**.
- Een **node** is een board met MeshCore erop. De node waarmee je zelf berichten stuurt, heet een **companion**.
- Een **repeater** is een node die berichten van anderen doorgeeft.

## 1. Kies een board {#device}

Op de [apparatenpagina](/devices/) staat per board waar het geschikt voor is. Kies er een waar companion bij staat. Je koppelt het via Bluetooth of USB aan je telefoon of laptop. Er zijn ook boards met een eigen scherm en toetsenbord, en daar heb je geen telefoon bij nodig.

Neem de versie voor 868 MHz. Met de antenne die erbij zit kun je gewoon beginnen.

Staat er nu Meshtastic op je board? Dan vervang je dat door MeshCore. Met Meshtastic-nodes kun je daarna niet meer praten.

{{< callout type="warning" >}}
Sluit altijd eerst de antenne aan en zet het board dan pas aan. Als een LoRa-radio zonder antenne zendt, kan de chip stukgaan.
{{< /callout >}}

## 2. Zet MeshCore erop {#flash}

1. Sluit het board met een USB-kabel aan op je computer. Ziet je computer het board niet, probeer dan een andere kabel. Met sommige kabels kun je alleen opladen.
2. Open de [flasher](/firmware/flasher/) in Chrome, Edge of Opera.
3. Kies je board en daarna de rol **Companion, Bluetooth**. Gebruik je het straks alleen met een kabel, kies dan **Companion, USB**.
4. Kies bij een nieuw board voor **Nieuwe installatie** en klik op **Verbind en flash**. Bij sommige boards kopieer je zelf een bestand naar het board. De flasher laat dan zien hoe dat gaat.

Wil je later een nieuwere versie, kies dan **Update**. Je houdt dan je contacten, en ook de sleutel waaraan anderen je node herkennen. Bij een nieuwe installatie ben je die allebei kwijt.

Lukt het niet, kijk dan bij [de webflasher werkt niet](/support/flasher/).

## 3. Installeer de app {#app}

De officiële MeshCore-app is er voor Android, iOS, Windows, macOS en Linux. Bij [MeshCore-apps](/apps/) staan alle versies, en wat ze kosten. Op een computer hoef je niets te installeren: open [app.meshcore.nz](https://app.meshcore.nz) in Chrome of Edge en sluit je node aan met een USB-kabel.

Wij zijn ook fan van [KiekR](https://kiekr.app/). Met die app stuur je berichten en zie je op een kaart waar je bereik hebt. KiekR is nog in bèta en alleen voor je telefoon. De stappen hierna gaan uit van de officiële app.

## 4. Koppel je node {#pair}

Zet je node aan, open de app en maak verbinding via Bluetooth. Vraagt de app om een pincode, dan staat die op het scherm van je node. Heeft je node geen scherm, dan is het `123456`.

Geef je node daarna een naam. Iedereen op de mesh ziet die naam, dus gebruik liever niet je volledige naam of je adres.

## 5. Stel je preset en regio in {#preset}

Je radio moet op dezelfde waarden staan als de nodes om je heen, anders hoor je niets. Daar zijn **presets** voor: 1 keuze zet alle waarden goed. Kies in de radio-instellingen van de app de preset die ze bij jou in de buurt gebruiken.

{{< presets >}}

Staat je land er niet bij, kies dan **EU/UK (Narrow)**. Mist je preset in de app, dan kun je de waarden ook zelf invullen.

In sommige gebieden heb je ook een **regio** nodig. Dat is een korte code voor het gebied waar je bericht naartoe moet, zoals `nl` voor Nederland. Op een nieuwe companion staat er nog geen. Je kunt dan wel lezen wat anderen schrijven, maar repeaters die op de regio letten geven jouw berichten niet door.

1. Zoek je gebied op bij de [aanbevolen instellingen](/guides/settings/), of vraag je [lokale groep](/community/) welke code je nodig hebt.
2. Vul die code in de app in als standaardregio. Dat veld staat bij de experimentele instellingen.

Gebruiken ze bij jou geen regio's, laat het veld dan leeg.

## 6. Zeg hallo {#hello}

1. **Laat weten dat je er bent.** Druk in de app op de advertknop en kies *flood*. Een *advert* is een kort bericht met de naam van je node. Repeaters geven het door, zodat ook mensen verder weg je kunnen toevoegen.
2. **Schrijf iets in Public.** Dat kanaal staat al in je app. Je hebt er geen contacten voor nodig, en iedereen die je bericht ontvangt kan het lezen.
3. **Wacht even op je contactenlijst.** Je ziet iemand pas als je een advert van die node hebt ontvangen. Repeaters sturen er standaard elke 47 uur een, dus de eerste dag kan je lijst nog leeg zijn.
4. **Voeg zelf iemand toe.** Dat kan ook zonder advert: scan met de app de QR-code van de node. Op [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) staat die op de pagina van elke node die daar gehoord is.
5. **Stuur een privébericht.** Open een contact en typ je bericht. De ander moet jou ook als contact hebben.
6. **Voeg een kanaal toe.** Tik rechtsboven op de 3 puntjes, kies *Kanaal toevoegen* en dan *Deelnemen aan een hashtag-kanaal*, en typ de naam. Voor een test gebruik je `#test`. Je [lokale groep](/community/) weet welke kanalen er bij jou in de buurt zijn, zoals `#nl`.

Wil je de anderen ook eens in het echt ontmoeten? Kijk dan of er een [bijeenkomst](/meetings/) bij jou in de buurt is.

## Als iets niet werkt {#troubleshooting}

- **De app vindt je node niet, of koppelen lukt niet.** Misschien heb je de USB-versie op je board gezet. Lees verder bij [Bluetooth en koppelen](/support/bluetooth/).
- **Je contactenlijst is na 2 dagen nog leeg.** Lees verder bij [geen nodes of contacten](/support/no-nodes/).
- **Je leest anderen, maar niemand antwoordt.** Kijk eerst of je regio klopt. Lees verder bij [berichten komen niet aan](/support/messages/#reach).
- **Iets anders.** Bij [Hulp](/support/) vind je per probleem een pagina, en je [lokale groep](/community/) kent de mesh bij jou in de buurt.
