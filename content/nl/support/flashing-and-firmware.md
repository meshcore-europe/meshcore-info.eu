---
title: Flashen en firmware
lead: Veelgestelde vragen over MeshCore op een board zetten en het bijhouden. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.
description: 'Antwoorden op veelgestelde MeshCore-vragen over firmware: hoe je flasht, welk bestand, draadloos updaten, DFU-modus, wifi-builds, wat een flash wist en welke firmwares er bestaan. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '3496ee95'
  seeded: '2026-12-28'
  fields: {title: 'a38c999e', lead: '5f040e4e', description: '87e8a250'}
  sections: ['bf132b25', '6b104677', 'f7402943', '46d2f3f2', '18f1e783', 'dd5affc0', '4f75ccb7', 'c78b8c95', 'b1c2f539', 'c5748d7b', '8e56a6b6', '4cae540b', 'aeb62332', '0723ae7d']
  blocks: ['bf132b25', 'f7de719c', '23bd128e', 'e44168d9', 'c89d3ec3', '1012efc0', '7311b27e', 'ee76df20', 'e284fb28', '9aef0a2b', '5835a483', '6c48c4da', 'a29245d5', '81292238', 'b994db7a', '14c26101', 'dadc38c3', 'bb19a188', '658ebbc6', '89ecc8e6', 'c1136e86', 'f3dadd46', '0f72f8da', '2ca60e60', 'c1136e86', '678bb7ba', 'd787feed', 'cdc8cc4e', '16e4542d', '897e07db', 'b19f4d81', 'a65c7061', '16e4542d', 'b30f9ed2', '0b9480bd', '6ab5f5f6', 'db403dbc', '9e9b264e', '0bf893f1', '7d799906', '131387d5', '41ae0bb4', 'd43534f5', 'f5c73859', '6e7045c8', 'd9bff652', 'b07df57e', 'fc8a2f01', '77189e15', '75cbcf48', 'd804157e', 'e84dd1a8', '143703b9', '8302b759']
---

Deze pagina volgt MeshCore-firmware 1.19.0 en de flasher op deze site.

## Hoe flash ik, en is er een handleiding? {#how-to-flash}

Flashen is de firmware op het board zetten. Sluit het board met een USB-datakabel aan op je computer en open de flasher op deze site in Chrome, Edge of Opera. Kies je board en de rol, kies Nieuwe installatie voor een nieuw board en druk op Verbind en flash. Bij sommige boards kopieer je in plaats daarvan een bestand naar het board, en de pagina laat zien hoe.

Aan de slag loopt er met je doorheen als stap 2 van 6, van de doos naar je eerste bericht.

Lees meer: [zet MeshCore erop](/get-started/#flash).

## Welk firmwarebestand neem ik voor mijn apparaat? {#which-firmware-file}

In de flasher kies je 2 dingen: je board en de rol. Een companion is de node waarmee je berichten stuurt, via Bluetooth of USB. Een repeater geeft berichten door. Een room server bewaart berichten voor een groep. De pagina pakt dan het juiste bestand uit de nieuwste MeshCore-release.

Alleen voor een draadloze update kies je zelf een bestand. Een nRF52-board krijgt de ZIP van zijn firmware. Een ESP32-board krijgt de `.bin` zonder "merged" in de naam.

Lees meer: [de flasher](/firmware/flasher/).

## De webflasher ziet mijn board niet of stopt halverwege: wat nu? {#flasher-fails}

Open de flasher in Chrome, Edge of Opera, op een computer: hij praat met het board via de seriële poort van de browser. Probeer daarna een andere USB-kabel, want sommige kabels laden alleen, en sluit rechtstreeks op de computer aan, zonder hub.

Vraagt de browser om een poort, trek dan het board los en kijk welke regel verdwijnt: dat is je board. Een board met een nRF52-chip krijgt nieuwe firmware in DFU-modus. Is het flashen gelukt en start het board niet, wis dan de flash en flash opnieuw.

Lees meer: [de webflasher werkt niet](/support/flasher/).

## Hoe kom ik in DFU-modus of bootloadermodus? {#dfu-mode}

Boards met een nRF52-chip, zoals RAK en de Seeed T1000-E, krijgen nieuwe firmware in DFU-modus. Druk op flasher.meshcore.io eerst op Enter DFU mode, en flash daarna.

In DFU-modus verschijnt het board op je computer als een schijf. Je kunt het UF2-bestand uit de flasher op deze site ook naar die schijf kopiëren.

Lees meer: [zet een nRF52-board in DFU-modus](/support/flasher/#dfu).

## Blijven mijn instellingen en sleutel bewaard bij een flash, en wis ik eerst? {#flash-keeps-settings}

Kies Update in de flasher als je een nieuwere versie installeert. Dan blijven je contacten bewaard, en ook je sleutel, waaraan anderen je node herkennen. Een nieuwe installatie wist beide.

Wis alleen als er iets mis is: het flashen is gelukt en het board start niet, of je wilt het leeg hebben. Wissen verwijdert ook de sleutel en de contacten van de node. Verbindt de app nog, exporteer dan eerst je instellingen en importeer ze daarna.

Lees meer: [het flashen is gelukt, maar het board start niet](/support/flasher/#erase).

## Hoe zet ik mijn apparaat terug naar de fabrieksinstellingen? {#factory-reset}

Wis de flash op flasher.meshcore.io en flash de firmware opnieuw. Dan heb je een lege node met een nieuwe sleutel, dus je contacten moeten je opnieuw toevoegen.

Op een repeater of een room server doet het commando `erase` hetzelfde via USB. Het wist de opslag van de node, met zijn instellingen en identiteit, en je kunt het niet ongedaan maken. Een companion met een gebruikersknop heeft een reddingsconsole: houd de knop ingedrukt binnen de eerste 8 seconden nadat het board start, en typ `erase` in de console op flasher.meshcore.io.

Lees meer: [het flashen is gelukt, maar het board start niet](/support/flasher/#erase).

## Hoe update ik een repeater draadloos? {#ota-update}

Log vanuit de MeshCore-app in op de repeater met het admin-wachtwoord, open de command line en typ `start ota`. Een nRF52-board verschijnt dan via Bluetooth, en je uploadt de ZIP van de nieuwe firmware met de app nRF Device Firmware Update op je telefoon. Een ESP32-board opent een wifi-netwerk met de naam `MeshCore-OTA`, met een uploadpagina voor het `.bin`-bestand.

Je moet bij de repeater in de buurt zijn: binnen bereik van Bluetooth of wifi. Elk ander board antwoordt `Error`, en dat update je via USB. `start ota` is een commando voor repeaters, room servers en sensoren. Een companion update je met de flasher.

Lees meer: [draadloos updaten](/repeater-guide/#update).

## Kan ik flashen zonder computer, vanaf mijn telefoon? {#flash-from-phone}

De flasher op deze site heeft een computer met Chrome, Edge of Opera nodig. De eerste installatie van een board gaat van daaruit via een USB-kabel.

Een update is anders. Een repeater op een nRF52-board krijgt zijn update via Bluetooth van de app nRF Device Firmware Update op je telefoon, na `start ota`. Een repeater op een ESP32-board krijgt hem vanuit de browser van je telefoon, via zijn eigen wifi-netwerk.

Lees meer: [draadloos updaten](/repeater-guide/#update).

## Hoe stel ik wifi in op een companion met wifi-firmware? {#companion-wifi}

Een companion met een wifi-build krijgt het netwerk via commando's. Typ `set wifi.ssid <name>` en `set wifi.pwd <password>`, en herstart de node. Met `get wifi.status` zie je daarna of hij verbonden is, en welk adres hij in je netwerk heeft. De app verbindt met dat adres op poort 5000.

Je typt de commando's in Command Line, in de instellingen van de MeshCore-app, versie 1.50 of later. Een companion heeft een command line sinds firmware 1.18.

Lees meer: [CLI-commando's](/guides/cli/).

## Kan een repeater of een observer wifi gebruiken? {#repeater-wifi}

Een repeater met standaard-MeshCore meldt zich niet aan op je wifi-netwerk. Op een ESP32-board opent `start ota` een eigen wifi-netwerk, en dat is alleen om nieuwe firmware te uploaden. Standaard-MeshCore heeft geen MQTT.

Een observer is een node die ook via MQTT meldt wat hij hoort, over wifi. Daarvoor is firmware nodig die dat toevoegt, zoals de observer-firmware van DMC, op een ESP32-board met wifi. nRF52-boards zoals de RAK4631 hebben geen wifi.

Lees meer: [MQTT op je observer](/guides/mqtt/) en [draadloos updaten](/repeater-guide/#update).

## Kan één apparaat tegelijk companion en repeater zijn? {#companion-and-repeater}

Nee. Je kiest wat voor node een board is op het moment dat je MeshCore erop zet, en een companion geeft geen berichten door voor anderen. Wil je beide, gebruik dan 2 boards.

Er is één uitzondering, Repeat Mode: staat die aan, dan geeft een companion ook berichten door. Die bestaat sinds firmware 1.13 en werkt op maar 3 frequenties, waarvan alleen 869.495 MHz in Europa past. Geen enkele Europese preset gebruikt die frequentie, dus het is voor een groep op zichzelf, los van de mesh.

Lees meer: [de soorten nodes](/about/#roles).

## Welke firmwares bestaan er, en wat is het verschil? {#firmware-kinds}

Standaard-MeshCore is de firmware die de ontwikkelaars van MeshCore openbaar bouwen, op meshcore-dev/MeshCore. De flasher, de commando's en de release notes op deze site zijn voor die firmware.

Andere projecten bouwen daarop voort. De Dutch-MeshCore-firmware voegt een pakketfilter voor repeaters toe en een observer-build die via MQTT rapporteert. ZephCore is een port van MeshCore naar het besturingssysteem Zephyr. MeshOS, van meshcore.co.uk, is een apart project met een eigen website.

De Dutch-MeshCore-firmware is gebaseerd op MeshCore 1.19.0, dus de nodes ervan praten met nodes met standaard-MeshCore: het verschil zit in wat de node zelf kan. Heeft een handleiding op deze site die firmware nodig, dan staat dat bovenaan.

Lees meer: [waar de firmware vandaan komt](/firmware/#source).

## Wanneer komt de volgende versie, en wat is er veranderd? {#next-version}

In de changelog op deze site staat elke MeshCore-release, de nieuwste eerst. Bij elke release staat in gewone woorden wat er verandert voor een companion, een repeater of een room server, en of je node hem nodig heeft.

Deze site weet niet wanneer de volgende release komt. Een nieuwe release staat in de changelog en in de flasher zodra de ontwikkelaars van MeshCore hem publiceren.

Lees meer: [de changelog](/firmware/changelog/).
