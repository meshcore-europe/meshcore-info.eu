---
title: De app fynt dyn node net of hâldt him net fêst
lead: 'De MeshCore-app sjocht dyn node net oer Bluetooth, it keppeljen mislearret of de ferbining falt hieltyd wer fuort. Kontrolearje earst de firmware: dat is de meast foarkommende oarsaak.'
description: Fynt de MeshCore-app dyn node net oer Bluetooth? Kontrolearje de firmware dy'tst flasht hast, de keppelkoade, de âlde keppeling op dyn telefoan en de rêdingsmodus. Kontrolearre mei firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Dizze side giet út fan MeshCore-firmware 1.19.0.

## 1. Sjoch nei oftsto de Bluetooth-companion flasht hast {#firmware}

Allinnich de companion-firmware foar Bluetooth praat oer Bluetooth mei de app.

- **Companion USB** wurket allinnich oer in kabel.
- **Repeater en room server** hawwe hielendal gjin Bluetooth. Do berikst se
  oer de mesh fanút dyn companion, of oer USB yn de
  [seriële konsole](/firmware/console/).

Flash opnij mei de [flasher](/firmware/flasher/) en kies de companion foar
Bluetooth.

## 2. De keppelkoade {#pin}

De app freget om in PIN. In board mei skerm lit dy him sjen. Sûnder skerm is
de standertkoade `123456`.

## 3. It keppeljen mislearret hieltyd {#pairing}

Dyn telefoan hat miskien noch in âlde keppeling, bygelyks neidatst it board
opnij flasht hast. Ferwiderje de node út de Bluetooth-ynstellingen fan dyn
telefoan, set Bluetooth út en wer oan, en keppelje opnij.

## 4. De ferbining falt hieltyd fuort {#drops}

Hâld de telefoan ticht by de node. De ynboude Bluetooth-antenne fan de Heltec V3
is lyts en hat in berik fan mar in pear meter.

## 5. Neat helpt {#rescue}

**Guon boards hawwe in brûkersknop**, lykas guon RAK-boards en de Heltec T114.
Hâld him yn binnen de earste 8 sekonden nei it opstarten fan it board. Dan
iepenet de companion in rêdingskonsole oer USB. Yn de konsole op
[flasher.meshcore.io](https://flasher.meshcore.io) stelst mei `set pin <pin>`
in nije Bluetooth-PIN yn. Mei `erase` wiskest it apparaat.

**Begjin opnij.** Wiskje op de flasher it flashûnthâld en flash de
Bluetooth-companion opnij. Dêrmei wiskest ek dyn kaai en dyn kontakten. Makket
de app noch ferbining, eksportearje dan earst dyn ynstellingen en ymportearje
se dêrnei wer.

**Komst der noch net út?** Freegje it dyn [pleatslike groep](/community/), of
besjoch de oare [problemen](/support/).
