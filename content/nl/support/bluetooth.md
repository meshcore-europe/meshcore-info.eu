---
title: De app vindt je node niet of verliest de verbinding
lead: 'De MeshCore-app ziet je node niet via Bluetooth, de koppeling mislukt of de verbinding valt steeds weg. Controleer eerst de firmware: dat is de meest voorkomende oorzaak.'
description: Vindt de MeshCore-app je node niet via Bluetooth? Controleer de geflashte firmware, de koppelcode, de oude koppeling op je telefoon en de reddingsmodus. Gecontroleerd met firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0.

## 1. Controleer of je de Bluetooth-companion hebt geflasht {#firmware}

Alleen de companion-firmware voor Bluetooth praat via Bluetooth met de app.

- **Companion USB** werkt alleen via een kabel.
- **Repeater en room server** hebben helemaal geen Bluetooth. Je bereikt ze
  vanaf je companion via de mesh, of via USB in de
  [seriële console](/firmware/console/).

Flash opnieuw met de [flasher](/firmware/flasher/) en kies de companion voor
Bluetooth.

## 2. De koppelcode {#pin}

De app vraagt om een pincode. Heeft je board een scherm, dan staat de code
daarop. Zonder scherm is de standaardcode `123456`.

## 3. De koppeling mislukt steeds {#pairing}

Misschien bewaart je telefoon nog een oude koppeling, bijvoorbeeld nadat je het
board opnieuw hebt geflasht. Verwijder de node uit de Bluetooth-instellingen van
je telefoon. Zet Bluetooth uit en weer aan, en koppel opnieuw.

## 4. De verbinding valt steeds weg {#drops}

Houd je telefoon dicht bij de node. De ingebouwde Bluetooth-antenne van de
Heltec V3 is klein en reikt maar een paar meter.

## 5. Niets helpt {#rescue}

**Sommige boards hebben een gebruikersknop**, zoals sommige RAK-boards en de
Heltec T114. Houd die knop binnen de eerste 8 seconden na het opstarten ingedrukt.
De companion opent dan een herstelconsole via USB. In de console op
[flasher.meshcore.io](https://flasher.meshcore.io) stel je met `set pin <pin>`
een nieuwe Bluetooth-pincode in. Met `erase` wis je het apparaat.

**Begin opnieuw.** Wis in de flasher het flashgeheugen en flash de
Bluetooth-companion opnieuw. Daarmee wis je ook je sleutel en je contacten.
Maakt de app nog verbinding? Exporteer dan eerst je instellingen en importeer ze
daarna weer.

**Kom je er nog niet uit?** Vraag het je [lokale groep](/community/),
of bekijk de andere [problemen](/support/).
