---
title: Flashen en firmware
lead: Veelgestelde vragen over MeshCore op een board zetten en het bijhouden. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.
description: 'Antwoorden op veelgestelde MeshCore-vragen over firmware: hoe je flasht, welk bestand, draadloos updaten, DFU-modus, wifi-builds, wat een flash wist en welke firmwares er bestaan. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'ee26beb7'
  seeded: '2026-12-29'
  fields: {title: 'a38c999e', lead: '5f040e4e', description: '87e8a250'}
  sections: ['bf132b25', '44dedbb4', 'f7402943', '46d2f3f2', '90533cfa', 'dd5affc0', '4f75ccb7', 'c78b8c95', '17ca5c30', 'c5748d7b', '8e56a6b6', '4cae540b', '9be1cdf6', '581193fb']
  blocks: ['bf132b25', 'f7de719c', '2d4e955c', '977c106a', 'c89d3ec3', '1012efc0', '7311b27e', 'ee76df20', 'e284fb28', '9aef0a2b', '5835a483', '6c48c4da', 'a29245d5', '81292238', 'b994db7a', 'b84034a5', 'dadc38c3', 'bb19a188', '658ebbc6', '89ecc8e6', 'c1136e86', 'f3dadd46', '0f72f8da', '2ca60e60', 'c1136e86', '678bb7ba', 'd787feed', 'cdc8cc4e', '16e4542d', '897e07db', '756725ab', 'a65c7061', '16e4542d', 'b30f9ed2', '0b9480bd', '6ab5f5f6', 'db403dbc', '9e9b264e', '0bf893f1', '7d799906', '131387d5', '41ae0bb4', 'd43534f5', 'f5c73859', '6e7045c8', 'd9bff652', 'a456bbdc', 'fc8a2f01', '49967199', '75cbcf48', 'd804157e', '95ec6c75', '00e44c6e', '8302b759']
---

Deze pagina volgt MeshCore-firmware 1.19.0 en de flasher op deze site.

## Hoe flash ik, en is er een handleiding? {#how-to-flash}

Flashen is de firmware op het board zetten. Sluit het board met een USB-datakabel aan op je computer en open de [flasher](/firmware/flasher/) op meshcore-info.eu in Chrome, Edge of Opera. Kies je board en de rol, kies bij een nieuw board Nieuwe installatie en druk op Verbind en flash. Bij sommige boards kopieer je in plaats daarvan een bestand naar het board. De pagina laat dan zien hoe dat gaat.

[Aan de slag](/get-started/) neemt je hier stap voor stap doorheen. Flashen is daar stap 2 van 6, op weg van de doos naar je eerste bericht.

Lees meer: [zet MeshCore erop](/get-started/#flash).

## Welk firmwarebestand neem ik voor mijn apparaat? {#which-firmware-file}

In de flasher kies je 2 dingen: je board en de rol. Een companion is de node waarmee je berichten stuurt, via Bluetooth of USB. Een repeater geeft berichten door, en een room server bewaart berichten voor een groep. De pagina haalt daarna zelf het juiste bestand uit de nieuwste MeshCore-release.

Alleen bij een draadloze update kies je zelf een bestand. Voor een nRF52-board is dat de ZIP van de firmware. Voor een ESP32-board is het de `.bin` zonder "merged" in de naam.

Lees meer: [de flasher](/firmware/flasher/).

## De webflasher ziet mijn board niet of stopt halverwege: wat nu? {#flasher-fails}

Open de flasher op een computer, in Chrome, Edge of Opera. Hij praat met het board via de seriële poort van de browser. Probeer daarna een andere USB-kabel, want sommige kabels kunnen alleen laden. Sluit het board ook rechtstreeks op de computer aan, zonder hub ertussen.

Vraagt de browser welke poort je wilt, trek het board dan even los en kijk welke regel verdwijnt. Dat is je board. Een board met een nRF52-chip moet in DFU-modus staan om nieuwe firmware te krijgen. Is het flashen gelukt maar start het board niet, wis dan de flash en flash opnieuw.

Lees meer: [de webflasher werkt niet](/support/flasher/).

## Hoe kom ik in DFU-modus of bootloadermodus? {#dfu-mode}

Boards met een nRF52-chip, zoals RAK en de Seeed T1000-E, krijgen nieuwe firmware in DFU-modus. Druk op flasher.meshcore.io eerst op Enter DFU mode en flash daarna.

In DFU-modus ziet je computer het board als een schijf. Je kunt het UF2-bestand uit de [flasher](/firmware/flasher/) op meshcore-info.eu ook zelf naar die schijf kopiëren.

Lees meer: [zet een nRF52-board in DFU-modus](/support/flasher/#dfu).

## Blijven mijn instellingen en sleutel bewaard bij een flash, en wis ik eerst? {#flash-keeps-settings}

Installeer je een nieuwere versie, kies dan Update in de flasher. Je contacten blijven dan bewaard, en ook je sleutel, waaraan anderen je node herkennen. Bij een nieuwe installatie ben je allebei kwijt.

Wissen doe je alleen als er iets mis is: het flashen is gelukt maar het board start niet, of je wilt het board leeg hebben. Met wissen verdwijnen ook de sleutel en de contacten van de node. Kan de app nog verbinden, exporteer dan eerst je instellingen en importeer ze na het wissen weer.

Lees meer: [het flashen is gelukt, maar het board start niet](/support/flasher/#erase).

## Hoe zet ik mijn apparaat terug naar de fabrieksinstellingen? {#factory-reset}

Wis de flash op flasher.meshcore.io en flash de firmware opnieuw. Je hebt dan een lege node met een nieuwe sleutel, dus je contacten moeten je opnieuw toevoegen.

Op een repeater of een room server doet het commando `erase` hetzelfde via USB. Het wist de opslag van de node, met de instellingen en de identiteit, en dat kun je niet terugdraaien. Een companion met een gebruikersknop heeft een reddingsconsole. Houd de knop ingedrukt binnen de eerste 8 seconden nadat het board start, en typ dan `erase` in de console op flasher.meshcore.io.

Lees meer: [het flashen is gelukt, maar het board start niet](/support/flasher/#erase).

## Hoe update ik een repeater draadloos? {#ota-update}

Log in de MeshCore-app in op de repeater met het admin-wachtwoord, open de command line en typ `start ota`. Een nRF52-board is daarna via Bluetooth te vinden, en je uploadt de ZIP van de nieuwe firmware met de app nRF Device Firmware Update op je telefoon. Een ESP32-board zet een wifi-netwerk op met de naam `MeshCore-OTA`, met daarop een pagina waar je het `.bin`-bestand uploadt.

Je moet wel in de buurt van de repeater zijn, binnen bereik van Bluetooth of wifi. Elk ander board antwoordt met `Error`, en dat board update je via USB. `start ota` is een commando voor repeaters, room servers en sensoren. Een companion update je met de flasher.

Lees meer: [draadloos updaten](/repeater-guide/#update).

## Kan ik flashen zonder computer, vanaf mijn telefoon? {#flash-from-phone}

Voor de [flasher](/firmware/flasher/) op meshcore-info.eu heb je een computer nodig met Chrome, Edge of Opera. De eerste installatie van een board doe je daar, via een USB-kabel.

Een update kan wel vanaf je telefoon. Een repeater op een nRF52-board krijgt zijn update via Bluetooth, met de app nRF Device Firmware Update op je telefoon, nadat je `start ota` hebt gegeven. Een repeater op een ESP32-board update je vanuit de browser van je telefoon, via het wifi-netwerk van de repeater zelf.

Lees meer: [draadloos updaten](/repeater-guide/#update).

## Hoe stel ik wifi in op een companion met wifi-firmware? {#companion-wifi}

Bij een companion met een wifi-build stel je het netwerk in met commando's. Typ `set wifi.ssid <name>` en `set wifi.pwd <password>` en herstart de node. Daarna zie je met `get wifi.status` of hij verbonden is en welk adres hij in je netwerk heeft. De app verbindt met dat adres op poort 5000.

De commando's typ je in Command Line, bij de instellingen van de MeshCore-app, vanaf versie 1.50. Een companion heeft een command line sinds firmware 1.18.

Lees meer: [CLI-commando's](/guides/cli/).

## Kan een repeater of een observer wifi gebruiken? {#repeater-wifi}

Een repeater met standaard-MeshCore meldt zich niet aan op je wifi-netwerk. Op een ESP32-board zet `start ota` wel een eigen wifi-netwerk op, maar dat is alleen om nieuwe firmware te uploaden. MQTT zit niet in standaard-MeshCore.

Een observer is een node die ook via MQTT doorstuurt wat hij hoort, over wifi. Daar is firmware voor nodig die dat toevoegt, zoals de observer-firmware van DMC, op een ESP32-board met wifi. nRF52-boards zoals de RAK4631 hebben geen wifi.

Lees meer: [MQTT op je observer](/guides/mqtt/) en [draadloos updaten](/repeater-guide/#update).

## Kan één apparaat tegelijk companion en repeater zijn? {#companion-and-repeater}

Nee. Wat voor node een board is, kies je op het moment dat je MeshCore erop zet, en een companion geeft geen berichten door voor anderen. Wil je allebei, dan heb je 2 boards nodig.

Er is één uitzondering, en dat is Repeat Mode. Staat die aan, dan geeft een companion ook berichten door. Repeat Mode bestaat sinds firmware 1.13 en werkt op maar 3 frequenties, waarvan alleen 869.495 MHz in Europa past. Geen enkele Europese preset gebruikt die frequentie. Het is dus iets voor een groep op zichzelf, los van de mesh.

Lees meer: [de soorten nodes](/about/#roles).

## Welke firmwares bestaan er, en wat is het verschil? {#firmware-kinds}

Standaard-MeshCore is de firmware die de ontwikkelaars van MeshCore openbaar bouwen, op meshcore-dev/MeshCore. De flasher, de commando's en de release notes op meshcore-info.eu gaan over die firmware.

Andere projecten bouwen daarop verder. De Dutch-MeshCore-firmware voegt een pakketfilter voor repeaters toe en een observer-build die via MQTT doorstuurt wat hij hoort. ZephCore is een port van MeshCore naar het besturingssysteem Zephyr. MeshOS, van meshcore.co.uk, is een apart project met een eigen website.

De Dutch-MeshCore-firmware is gebaseerd op MeshCore 1.19.0. Nodes met die firmware praten dus met nodes met standaard-MeshCore, en het verschil zit in wat de node zelf kan. Heb je voor een handleiding op meshcore-info.eu die firmware nodig, dan staat dat bovenaan.

Lees meer: [waar de firmware vandaan komt](/firmware/#source).

## Wanneer komt de volgende versie, en wat is er veranderd? {#next-version}

In de [changelog](/firmware/changelog/) op meshcore-info.eu staat elke MeshCore-release, met de nieuwste bovenaan. Bij elke release lees je in gewone woorden wat er verandert voor een companion, een repeater of een room server, en of jouw node hem nodig heeft.

Wanneer de volgende release komt, is bij meshcore-info.eu niet bekend. Een nieuwe release staat in de changelog en in de flasher zodra de ontwikkelaars van MeshCore hem publiceren.

Lees meer: [de changelog](/firmware/changelog/).
