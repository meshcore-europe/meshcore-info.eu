---
title: Web flasherrak ez du funtzionatzen
lead: Nabigatzaileak ez du zure plaka ikusten, edo flasheatzea erdian gelditzen da. Egiaztatu nabigatzailea, kablea eta plakaren modua.
description: MeshCore-ren web flasherrak ez du funtzionatzen? Erabili Chrome, Edge edo Opera, datu-kable bat, ataka egokia, DFU modua nRF52 plaketan, eta Linuxen serieko atakarako sarbidea. 1.19.0 firmwarearekin egiaztatua.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Orri hau MeshCore 1.19.0 firmwarean eta webgune honetako flasherrean oinarritzen da.

## 1. Erabili Chrome, Edge edo Opera {#browser}

[Flasherra](/firmware/flasher/) nabigatzailearen serieko ataken euskarriaren bidez
komunikatzen da plakarekin. Ireki Chrome, Edge edo Operan, ordenagailu batean.

## 2. Erabili datu-kable bat {#cable}

USB kable batzuek kargatu besterik ez dute egiten. Horietako batekin, plakak
korrontea jasotzen du, baina nabigatzaileak ez du inoiz ikusten. Probatu beste
kable bat, eta konektatu zuzenean ordenagailura, hubik gabe.

## 3. Aukeratu ataka egokia {#port}

Nabigatzaileak ataka bat aukeratzeko eskatzen dizunean, deskonektatu plaka eta begiratu
zein sarrera desagertzen den. Hori da zure plaka.

## 4. Jarri nRF52 plaka DFU moduan {#dfu}

nRF52 txipa duten plakek, hala nola RAK eta Seeed T1000-E, DFU moduan
hartzen dute firmware berria. [flasher.meshcore.io](https://flasher.meshcore.io)
webgunean, sakatu lehenik `Enter DFU mode`, eta gero flasheatu. [Flasherreko](/firmware/flasher/)
UF2 fitxategia ere kopia dezakezu plakak DFU moduan erakusten
duen unitatera.

## 5. Linuxen, eman zeure buruari atakarako sarbidea {#linux}

Linuxen, flasherrak `Failed to open serial port` errorea eman dezake. Zure
erabiltzaileak atakarako sarbidea behar du:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Txiparen beraren USB bidez konektatzen diren plakak, Heltec V4 esaterako,
`/dev/ttyACM0` gisa agertzen dira, aldiz. Erabili izen hori komandoan. Zurea aurkitzeko,
exekutatu `ls /dev/ttyACM* /dev/ttyUSB*` plaka konektatuta dagoela, eta berriro deskonektatuta.
Desagertzen den izena zure plaka da.

Bestela, gehitu zeure burua `dialout` taldera eta hasi saioa berriro.

## 6. Flasheatu da, baina plaka ez da abiatzen {#erase}

[flasher.meshcore.io](https://flasher.meshcore.io) webgunean, sakatu
`Erase Flash`, eta flasheatu berriro. Horrek nodoaren gakoa eta kontaktuak ere
ezabatzen ditu.

**Oraindik trabatuta?** Galdetu zure [tokiko taldeari](/community/), edo ikusi
beste [arazo batzuk](/support/).
