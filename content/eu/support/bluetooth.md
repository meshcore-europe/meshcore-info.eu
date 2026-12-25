---
title: Aplikazioak ez du zure nodoa aurkitzen edo ez du konexioa mantentzen
lead: 'MeshCore aplikazioak ez du zure nodoa Bluetooth bidez ikusten, parekatzeak huts egiten du edo konexioa behin eta berriz eteten da. Begiratu lehenik firmwarea: hori da kausa ohikoena.'
description: MeshCore aplikazioak ez du zure nodoa Bluetooth bidez aurkitzen? Egiaztatu instalatu duzun firmwarea, parekatze-kodea, telefonoan geratutako parekatze zaharra eta erreskate modua. 1.19.0 firmwarearekin egiaztatua.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Orri honek MeshCore firmwarearen 1.19.0 bertsioa hartzen du oinarri.

## 1. Egiaztatu plakak Bluetooth companion bertsioa duela {#firmware}

Bluetooth-erako companion firmwarea da aplikazioarekin Bluetooth bidez komunikatzen den bakarra.

- **Companion USB** kable bidez bakarrik dabil.
- **Errepikagailuek eta room server-ek** ez dute Bluetooth-ik batere. Haietara
  zure companion-etik iristen zara mesh sarearen bidez, edo USB bidez
  [serie-kontsolan](/firmware/console/).

Instalatu berriro firmwarea [flasher-arekin](/firmware/flasher/) eta aukeratu
Bluetooth-erako companion-a.

## 2. Parekatze-kodea {#pin}

Aplikazioak PIN bat eskatzen dizu. Pantaila duen plakak erakusten du; pantailarik
ez badu, `123456` da lehenetsitakoa.

## 3. Parekatzeak huts egiten du behin eta berriz {#pairing}

Baliteke telefonoak oraindik parekatze zahar bat gordetzea, adibidez plaka
berriro instalatu ondoren. Kendu nodoa telefonoaren Bluetooth ezarpenetatik,
itzali eta piztu Bluetooth-a, eta parekatu berriro.

## 4. Konexioa behin eta berriz eteten da {#drops}

Eduki telefonoa nodotik gertu. Heltec V3-n, Bluetooth antena integratua txikia
da, eta metro gutxi batzuetara bakarrik iristen da.

## 5. Ezerk ez du laguntzen {#rescue}

**Plaka batzuek erabiltzaile-botoi bat dute**, adibidez RAK plaka batzuek eta
Heltec T114-k. Eduki sakatuta plaka abiatu eta lehen 8 segundoetan, eta
companion-ak erreskate-kontsola bat irekiko du USB bidez.
[flasher.meshcore.io](https://flasher.meshcore.io) guneko kontsolan,
`set pin <pin>` aginduak Bluetooth PIN berri bat ezartzen du, eta `erase`
aginduak gailua ezabatzen du.

**Hasi hutsetik.** Flasher-ean, ezabatu flash memoria eta instalatu berriro
Bluetooth companion-a. Horrek zure gakoa eta zure kontaktuak ere ezabatzen ditu:
aplikazioa oraindik konektatzen bada, esportatu lehenik zure ezarpenak, eta
inportatu gero.

**Oraindik trabatuta?** Galdetu zure [tokiko taldeari](/community/), edo begiratu
beste [arazoak](/support/).
