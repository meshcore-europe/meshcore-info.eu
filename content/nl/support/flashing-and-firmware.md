---
title: Flashen en firmware
lead: Veelgestelde vragen over MeshCore op een board zetten en het bijhouden. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.
description: 'Antwoorden op veelgestelde MeshCore-vragen over firmware: hoe je flasht, welk bestand, draadloos updaten, DFU-modus, wifi-builds, wat een flash wist en welke firmwares er bestaan. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f7d3ebea'
  seeded: '2026-12-30'
  fields: {title: 'a38c999e', lead: '5f040e4e', description: '87e8a250'}
  sections: ['bf132b25', '44dedbb4', 'f7402943', '16d04888', '90533cfa', 'dd5affc0', '4f75ccb7', '61f43be7', '17ca5c30', 'c5748d7b', '8e56a6b6', '4cae540b', '9be1cdf6', '581193fb']
  blocks: ['bf132b25', 'f7de719c', '2d4e955c', '977c106a', 'c89d3ec3', '1012efc0', '7311b27e', 'ee76df20', 'e284fb28', '9aef0a2b', '5835a483', '6591950f', 'a29245d5', '81292238', 'b994db7a', 'b84034a5', 'dadc38c3', 'bb19a188', '658ebbc6', '89ecc8e6', 'c1136e86', 'f3dadd46', '0f72f8da', '2ca60e60', 'c1136e86', '678bb7ba', 'd787feed', 'cdc8cc4e', '99078a1d', '16e4542d', '897e07db', '756725ab', 'a65c7061', '16e4542d', 'b30f9ed2', '0b9480bd', '6ab5f5f6', 'db403dbc', '9e9b264e', '0bf893f1', '7d799906', '131387d5', '41ae0bb4', 'd43534f5', 'f5c73859', '6e7045c8', 'd9bff652', 'a456bbdc', 'fc8a2f01', '49967199', '75cbcf48', 'd804157e', '95ec6c75', '00e44c6e', '8302b759']
---

Deze pagina volgt MeshCore-firmware 1.19.0 en de flasher op deze site.

## Hoe flash ik, en is er een handleiding? {#how-to-flash}

Flashen is MeshCore op je board zetten, en dat doe je vanuit je browser. Sluit het board met een USB-kabel aan op je computer en open de [flasher](/firmware/flasher/) op meshcore-info.eu in Chrome, Edge of Opera. Kies je board en wat het moet worden, bijvoorbeeld een companion. Bij een nieuw board kies je voor Nieuwe installatie en druk je op Verbind en flash. Bij sommige boards kopieer je zelf een bestand naar het board. De flasher laat dan zien hoe dat gaat.

Is het je eerste board, volg dan liever [Aan de slag](/get-started/). Flashen is daar stap 2 van 6, en daarna ga je meteen verder met de app en je eerste bericht.

Lees meer: [zet MeshCore erop](/get-started/#flash).

## Welk firmwarebestand neem ik voor mijn apparaat? {#which-firmware-file}

Meestal hoef je geen bestand te kiezen, want dat doet de flasher voor je. Jij kiest 2 dingen: welk board je hebt en wat het moet worden. Neem companion als je er zelf berichten mee wilt sturen, via Bluetooth of USB. Neem repeater als het berichten van anderen moet doorgeven. Een room server bewaart berichten voor een groep.

Alleen als je draadloos bijwerkt, kies je het bestand zelf. Voor een nRF52-board neem je de ZIP. Voor een ESP32-board neem je de `.bin` waar geen "merged" in de naam staat.

Lees meer: [de flasher](/firmware/flasher/).

## De webflasher ziet mijn board niet of stopt halverwege: wat nu? {#flasher-fails}

Vaak ligt het aan de kabel, want met sommige USB-kabels kun je alleen opladen. Probeer dus eerst een andere, en steek hem rechtstreeks in je computer en niet in een hub. Kijk ook of je de flasher op een computer hebt geopend, in Chrome, Edge of Opera. Via die browsers kan de flasher bij de poort van je board.

Vraagt de browser welke poort je wilt en weet je het niet? Trek het board er dan even uit. De regel die verdwijnt, is jouw board. Heeft je board een nRF52-chip, zet het dan eerst in DFU-modus, anders neemt het geen nieuwe firmware aan. Is het flashen gelukt maar start het board niet, wis het dan en flash opnieuw. Gebruik je Linux en zie je `Failed to open serial port`, dan mag je gebruiker niet bij de poort. Voeg hem toe aan de groep `dialout` en log opnieuw in.

Lees meer: [de webflasher werkt niet](/support/flasher/).

## Hoe kom ik in DFU-modus of bootloadermodus? {#dfu-mode}

Boards met een nRF52-chip, zoals die van RAK en de Seeed T1000-E, nemen alleen nieuwe firmware aan in DFU-modus. Je zet ze zo: open flasher.meshcore.io, druk op Enter DFU mode en flash daarna.

Je kunt het bestand er ook zelf op zetten. Staat het board in DFU-modus, dan ziet je computer het als een schijf, net als een USB-stick. Haal het UF2-bestand uit de [flasher](/firmware/flasher/) op meshcore-info.eu en kopieer het naar die schijf.

Lees meer: [zet een nRF52-board in DFU-modus](/support/flasher/#dfu).

## Blijven mijn instellingen en sleutel bewaard bij een flash, en wis ik eerst? {#flash-keeps-settings}

Als je een nieuwere versie installeert, blijft alles staan, zolang je in de flasher Update kiest. Je houdt je contacten en je sleutel, waaraan anderen je node herkennen. Kies je Nieuwe installatie, dan ben je die allebei kwijt.

Je hoeft dus niet eerst te wissen. Dat doe je alleen als het board na het flashen niet meer start, of als je het echt leeg wilt hebben. Kan de app nog verbinding maken, exporteer dan eerst je instellingen. Na het wissen importeer je ze weer, want anders zijn je sleutel en je contacten weg.

Lees meer: [het flashen is gelukt, maar het board start niet](/support/flasher/#erase).

## Hoe zet ik mijn apparaat terug naar de fabrieksinstellingen? {#factory-reset}

Bij een companion wis je het board op flasher.meshcore.io en flash je daarna de firmware opnieuw. Je begint dan met een lege node en een nieuwe sleutel. Voor anderen ben je dus een nieuwe node, en ze moeten je opnieuw toevoegen.

Bij een repeater of room server sluit je een USB-kabel aan en typ je `erase`. Alles op de node is dan weg, ook de sleutel, en dat krijg je niet terug. Heeft je companion een knop, dan kan het daar ook mee. Houd de knop ingedrukt binnen de eerste 8 seconden nadat het board start, en typ dan `erase` in de console op flasher.meshcore.io.

Lees meer: [het flashen is gelukt, maar het board start niet](/support/flasher/#erase).

## Hoe update ik een repeater draadloos? {#ota-update}

Je hoeft de repeater niet van het dak te halen, maar je moet wel in de buurt staan. Log in de MeshCore-app met het admin-wachtwoord in op de repeater, open de command line en typ `start ota`. Heeft hij een nRF52-board, dan vind je hem daarna via Bluetooth. Je stuurt de ZIP met de nieuwe firmware erheen met de app nRF Device Firmware Update. Een ESP32-board maakt een wifi-netwerk dat `MeshCore-OTA` heet. Verbind daarmee en upload op de pagina die je dan krijgt het `.bin`-bestand.

Krijg je `Error` terug, dan kan dit board het niet en heb je een USB-kabel nodig. Ook een room server en een sensor werk je bij met `start ota`. Voor een companion gebruik je de flasher.

Hang je een nRF52-board op, zet er dan eerst de OTAFIX-bootloader op. Mislukt een update met de standaard-bootloader, dan krijg je het board alleen met een USB-kabel weer goed. Met OTAFIX probeer je het gewoon nog eens via Bluetooth. Met `get bootloader.ver` zie je welke erop staat. Na de update kijk je met `ver` of de nieuwe versie draait.

Lees meer: [draadloos updaten](/repeater-guide/#update).

## Kan ik flashen zonder computer, vanaf mijn telefoon? {#flash-from-phone}

De eerste keer lukt dat niet. Dan heb je een computer nodig met Chrome, Edge of Opera, en een USB-kabel naar je board. De [flasher](/firmware/flasher/) op meshcore-info.eu doet de rest.

Een repeater die al draait, kun je wel met je telefoon bijwerken. Je logt in en typt `start ota`. Bij een nRF52-board stuur je de nieuwe firmware via Bluetooth, met de app nRF Device Firmware Update. Bij een ESP32-board verbind je met het wifi-netwerk van de repeater en doe je het in de browser van je telefoon.

Lees meer: [draadloos updaten](/repeater-guide/#update).

## Hoe stel ik wifi in op een companion met wifi-firmware? {#companion-wifi}

Je geeft je companion de naam en het wachtwoord van je wifi met twee commando's: `set wifi.ssid <name>` en `set wifi.pwd <password>`. Herstart hem daarna. Met `get wifi.status` zie je of hij verbonden is en welk adres hij heeft gekregen. Dat adres vul je in de app in, met poort 5000.

De commando's typ je in Command Line, bij de instellingen van de MeshCore-app. Zie je dat niet staan, werk dan bij: de app moet versie 1.50 of nieuwer zijn, en de firmware 1.18 of nieuwer. Er moet ook een versie van de firmware met wifi op je companion staan.

Lees meer: [CLI-commando's](/guides/cli/).

## Kan een repeater of een observer wifi gebruiken? {#repeater-wifi}

Een gewone repeater gebruikt geen wifi, want hij doet alles via de radio. Alleen als je `start ota` typt, maakt een repeater met een ESP32-board zelf een wifi-netwerk. Dat is bedoeld om nieuwe firmware te uploaden. MQTT zit niet in standaard-MeshCore.

Een observer gebruikt wel wifi, want hij stuurt alles wat hij hoort via MQTT door naar internet. Daar heb je andere firmware voor nodig, zoals die van DMC, en een ESP32-board met wifi. Met een nRF52-board zoals de RAK4631 lukt het niet, want daar zit geen wifi op.

Lees meer: [MQTT op je observer](/guides/mqtt/) en [draadloos updaten](/repeater-guide/#update).

## Kan één apparaat tegelijk companion en repeater zijn? {#companion-and-repeater}

Nee, je kiest bij het flashen wat het board wordt. Een companion geeft geen berichten van anderen door, dus wil je ze allebei, dan heb je 2 boards nodig.

Je komt misschien Repeat Mode tegen, sinds firmware 1.13. Daarmee geeft een companion wel berichten door, maar alleen op 3 frequenties. Daarvan mag je in Europa alleen 869.495 MHz gebruiken, en geen enkele Europese preset zit daarop. Je hebt er dus alleen iets aan met een eigen groep, los van de mesh.

Lees meer: [de soorten nodes](/about/#roles).

## Welke firmwares bestaan er, en wat is het verschil? {#firmware-kinds}

Meestal heb je standaard-MeshCore nodig. Dat is de firmware van de makers van MeshCore zelf, die openbaar staat op meshcore-dev/MeshCore. Alles op meshcore-info.eu gaat daarover: de flasher, de commando's en de release notes.

Andere projecten voegen er iets aan toe. De firmware van Dutch-MeshCore heeft een pakketfilter voor repeaters, en een versie voor observers die via MQTT doorstuurt wat hij hoort. ZephCore is MeshCore op een ander besturingssysteem, Zephyr. MeshOS, van meshcore.co.uk, is een apart project met een eigen website.

Je kunt ze op dezelfde mesh gebruiken. De firmware van Dutch-MeshCore is gebaseerd op MeshCore 1.19.0, dus die nodes praten gewoon met de rest. Heb je hem voor een handleiding op meshcore-info.eu nodig, dan staat dat er bovenaan bij.

Lees meer: [waar de firmware vandaan komt](/firmware/#source).

## Wanneer komt de volgende versie, en wat is er veranderd? {#next-version}

Dat weten we zelf ook niet van tevoren. Zodra de makers van MeshCore een nieuwe versie uitbrengen, staat hij in de [changelog](/firmware/changelog/) op meshcore-info.eu en in de flasher.

In de changelog lees je per versie wat er verandert, met de nieuwste bovenaan. Er staat bij of je node hem nodig heeft, want wat voor een repeater belangrijk is, maakt voor je companion soms niets uit.

Lees meer: [de changelog](/firmware/changelog/).
