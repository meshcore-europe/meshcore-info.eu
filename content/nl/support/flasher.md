---
title: De webflasher werkt niet
lead: Je browser ziet je board niet, of het flashen stopt halverwege. Controleer de browser, de kabel en de modus van het board.
description: Werkt de MeshCore-webflasher niet? Gebruik Chrome, Edge of Opera, een datakabel en de juiste poort. Zet een nRF52-board in DFU-modus en geef jezelf op Linux toegang tot de seriële poort. Gecontroleerd met firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '3e7e867b'
  seeded: '2026-12-28'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '95a94eea']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '971a74a3', '9f6efd17']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0 en de flasher op deze site.

## 1. Gebruik Chrome, Edge of Opera {#browser}

De [flasher](/firmware/flasher/) praat met het board via de ondersteuning voor
seriële poorten in je browser. Open hem in Chrome, Edge of Opera, op een computer.

## 2. Gebruik een datakabel {#cable}

Sommige USB-kabels kunnen alleen opladen. Met zo'n kabel krijgt het board wel
stroom, maar ziet de browser het nooit. Probeer een andere kabel. Sluit het
board direct op de computer aan, zonder hub.

## 3. Kies de juiste poort {#port}

Vraagt de browser om een poort? Koppel dan het board los en kijk welke regel
verdwijnt. Dat is je board.

## 4. Zet een nRF52-board in DFU-modus {#dfu}

Boards met een nRF52-chip, zoals RAK en de Seeed T1000-E, krijgen nieuwe firmware
in DFU-modus. Druk op [flasher.meshcore.io](https://flasher.meshcore.io)
eerst op `Enter DFU mode` en flash daarna. Je kunt ook het UF2-bestand van de
[flasher](/firmware/flasher/) kopiëren naar de schijf die het board in DFU-modus
laat zien.

## 5. Geef jezelf op Linux toegang tot de poort {#linux}

Op Linux kan de flasher vastlopen op `Failed to open serial port`. Je
gebruikersaccount heeft dan toegang tot de poort nodig:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Boards die via de eigen USB van de chip verbinden, zoals de Heltec V4, verschijnen
in plaats daarvan als `/dev/ttyACM0`. Gebruik die naam in het commando. Om de jouwe te vinden,
voer je `ls /dev/ttyACM* /dev/ttyUSB*` uit met het board aangesloten en nog een keer
zonder. De naam die verdwijnt, is je board.

Of voeg jezelf toe aan de groep `dialout` en log opnieuw in.

## 6. Het flashen is gelukt, maar het board start niet {#erase}

Druk op [flasher.meshcore.io](https://flasher.meshcore.io) op `Erase Flash` en
flash daarna opnieuw. Daarmee wis je ook de sleutel en de contacten van de node.

Zo zet je een node ook terug naar de fabrieksinstellingen. Op een repeater of een room server doet het commando `erase` hetzelfde via USB: het wist de opslag van de node, met zijn instellingen en identiteit, en je kunt het niet ongedaan maken. Een companion met een gebruikersknop heeft een [reddingsconsole](/support/bluetooth/#rescue) waar `erase` ook werkt.

**Kom je er nog niet uit?** Vraag het je [lokale groep](/community/), of
bekijk de andere [problemen](/support/).
