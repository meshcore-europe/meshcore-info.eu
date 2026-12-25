---
title: MQTT op je observer
lead: Laat je repeater via wifi aan de MeshCore Analyzer melden wat hij hoort. Hij blijft berichten doorgeven zoals voorheen.
description: Maak van een ESP32-repeater een MeshCore-observer met de DMC observer-firmware. Flash de firmware, stel wifi en je luchthavencode in, kies de brokers en controleer of hij meldt aan de MeshCore Analyzer.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '451324cf'
  seeded: '2026-12-25'
  fields: {title: '62626d0f', lead: 'fe9653d4', description: '739edb74'}
  sections: ['14989064', '178bccdd', '311cb4be', 'ef841ae5', '77d109c5', 'b3e4f8d2', '71c1c69d']
  blocks: ['75461763', '3d849af8', '231a92ad', 'df2ad48e', 'cb385f55', '01e79e69', '6f184c96', '75da543a', '07d1bd26', '11f22f4c', '5f85ac9b', 'f74cb809', '1a70c3f5', '9cadc611', '5261e7e9', 'c998ea2d', '393339d9', '803a2dc4', 'cedf8d28', '7c222cec', '6bc50a6a', '59f2a96c', 'a8bd6037', '0d3b84ff', 'e43d5a74', '3bd6439c', '2ddd9432', 'd9df877b', '3283886d', '3e9dbdce', '99dc83fb']
---

Een observer is een node die ook meldt wat hij hoort, via MQTT over wifi.
Elke observer laat iets meer van de mesh zien op de
[MeshCore Analyzer](https://meshcore-analyzer.eu/) en op de
[dekkingskaarten](/map/). Met deze handleiding maak je van een repeater (een
node die berichten doorgeeft) een observer. Hij blijft doorgeven, en de
melding gaat één kant op: er komt niets terug op de mesh.

{{< callout type="warning" >}}
Deze handleiding gaat over de **DMC observer-firmware**, de observer-build van
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore), gebaseerd op
MeshCore 1.19.0. Standaard MeshCore heeft geen MQTT. Alle commando's hieronder
komen uit de broncode van de firmware, build `32dd8ad` van 19 oktober 2026.
{{< /callout >}}

## Wat je nodig hebt {#need}

- Een ESP32-board met wifi, zoals een Heltec V3 of V4, een LilyGo T3S3 of een
  Xiao S3. In de [release](https://github.com/Dutch-MeshCore/MeshCore/releases/tag/observer-mqtt-dev)
  staan alle boards. nRF52-boards zoals de RAK4631 hebben geen wifi.
- Een wifinetwerk op 2.4 GHz waar het board staat.
- Een USB-datakabel en Chrome, Edge of Opera op je computer.
- De luchthavencode die het dichtst bij je node ligt, 3 letters zoals `AMS` of `BRU`.
  Daarmee weten de brokers (de servers die je meldingen ontvangen) in welk gebied
  je observer staat. De code bepaalt niet welke berichten je node
  doorgeeft. Dat doen [regio's](/guides/settings/#traffic).

Geen wifi waar je repeater staat, maar wel een computer ernaast?
[Bouw dan een bridge-configuratie](/guides/mctomqtt/).

## De firmware flashen {#flash}

De [flasher](/firmware/flasher/) op deze site heeft alleen standaard MeshCore.
De observer-firmware haal je uit de flasher in de
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/):

1. Kies je board en daarna **DutchMeshCore MQTT** (Repeater + Observer + MQTT).
2. Kies de eerste keer **Full flash**: die vervangt alles op het board, ook de
   partitietabel. De app-update laat staan wat er al is en gebruik je voor
   latere updates.
3. Stel je repeater in zoals gewoonlijk: naam, radiopreset en
   beheerderswachtwoord, zoals in de [repeatergids](/repeater-guide/#config).

Deze firmware is de **dev**-build en werkt zichzelf bij vanaf het dev-kanaal als je `ota update` typt. Op het stable-kanaal staat 1.19.0.1. Wil je daarnaar overstappen, typ dan `ota branch stable`.

## Instellingen {#settings}

Open de [seriële console](/firmware/console/) op deze site en verbind je board.
Vul je eigen wifinetwerk, wachtwoord en luchthavencode in. Plak deze regels
daarna één voor één:

```text
set wifi.ssid MyNetwork
set wifi.pwd MyPassword
set mqtt.iata AMS
reboot
```

Na de herstart maakt het board verbinding met je wifi en haalt het de tijd van
internet. Met die klok controleren de brokers wie je observer is. Zonder
luchthavencode wordt er niets gemeld.

Klik je liever dan dat je typt? Met `start webconfig` open je een
instellingenpagina op het board, op het adres dat de console toont. Log in met
je beheerderswachtwoord.

## Broker-slots {#brokers}

In een slot staat één broker. Bij de start zijn deze slots al ingevuld:

| Slot | Broker | Beheerd door |
| --- | --- | --- |
| 1 | `dutchmeshcore-1` | Dutch-MeshCore |
| 2 | `dutchmeshcore-2` | Dutch-MeshCore |
| 3 | `meshcore-analyzer-eu` | MeshCore Analyzer |

Een board zonder extra geheugen (PSRAM), zoals de Heltec V3, heeft 3 slots. Het
verbindt met 2 tegelijk, dus de Analyzer in slot 3 krijgt nooit verbinding.
Zet hem in slot 1:

```text
set mqtt3.preset none
set mqtt1.preset meshcore-analyzer-eu
```

Een board met PSRAM, zoals de Heltec V4, heeft 6 slots en verbindt met 5
tegelijk. Daar hoef je niets te veranderen.

Je node logt bij elke broker in met een eigen sleutel, dus je hebt geen
account nodig. Met `get mqtt.presets` zie je de andere communitybrokers die de
firmware kent.

### Je eigen broker {#own}

Zet je eigen broker in een vrij slot. Vul het adres, de poort, de
gebruikersnaam en het wachtwoord in. Op een board met PSRAM is slot 4 vrij:

```text
set mqtt4.preset custom
set mqtt4.server mqtt.example.org
set mqtt4.port 1883
set mqtt4.username my_username
set mqtt4.password my_password
```

Gebruik op een board zonder PSRAM slot 2: vervang `mqtt4` door `mqtt2`. Je
broker neemt dan de plaats in van `dutchmeshcore-2`.

Via poort `8883` verbind je versleuteld (TLS), via poort `443` versleuteld
over een webverbinding (websocket) en via elke andere poort onversleuteld. Je
kunt ook het volledige adres opgeven, zoals `wss://mqtt.example.org:9002/mqtt`.
De regel voor de poort geldt dan niet.

## Controleren of het werkt {#check}

Typ `get mqtt.status`. Je ziet dan de status van elk slot:

```text
> msgs: on, 1: meshcore-analyzer-eu (ok), 2: dutchmeshcore-2 (ok), q:0
```

- `ok`: verbonden.
- `wait`: het slot mist een instelling, zoals de luchthavencode.
- `disc`: nog niet verbonden. Controleer je wifi met `get wifi.status`.
- `fail`: het slot mislukte 7 keer achter elkaar, in ongeveer 20 minuten, en
  probeert het nu één keer per 30 minuten. Controleer het adres en de inloggegevens van de broker.
- `inactive`: het board heeft geen ruimte voor dit slot. Zie
  [Broker-slots](#brokers).

Zoek daarna de naam van je repeater op de
[observerpagina van de Analyzer](https://meshcore-analyzer.eu/#observers).
Binnen 5 minuten verschijnt hij daar, met wat hij heeft gehoord.
