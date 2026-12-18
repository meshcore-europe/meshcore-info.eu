---
title: Nem működik a webes flasher
lead: A böngésző nem látja a lapkát, vagy a flashelés félúton leáll. Ellenőrizd a böngészőt, a kábelt és a lapka üzemmódját.
description: Nem működik a MeshCore webes flasher? Használj Chrome, Edge vagy Opera böngészőt és adatkábelt, válaszd ki a jó portot, nRF52 lapkán kapcsolj DFU módba, Linuxon pedig adj magadnak hozzáférést a soros porthoz. Ellenőrizve a firmware 1.19.0 ellen.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Ez az oldal a MeshCore firmware 1.19.0-s verziójára és az itt található flasherre épül.

## 1. Használj Chrome, Edge vagy Opera böngészőt {#browser}

A [flasher](/firmware/flasher/) a böngésződ soros port támogatásán keresztül
kommunikál a panellel. Nyisd meg Chrome, Edge vagy Opera böngészőben, számítógépen.

## 2. Használj adatkábelt {#cable}

Egyes USB-kábelek csak töltésre jók. Ilyen kábellel a panel kap áramot, de
a böngésző sosem látja. Próbálj ki egy másik kábelt, és csatlakoztasd a panelt
közvetlenül a számítógéphez, hub nélkül.

## 3. Válaszd ki a jó portot {#port}

Amikor a böngésző portot kér, húzd ki a panelt, és figyeld, melyik bejegyzés
tűnik el. Az a te paneled.

## 4. Kapcsold az nRF52 panelt DFU módba {#dfu}

Az nRF52 chipes panelek, például a RAK és a Seeed T1000-E, DFU módban fogadnak
új firmware-t. A [flasher.meshcore.io](https://flasher.meshcore.io) oldalon
először nyomd meg az `Enter DFU mode` gombot, aztán flashelj. Azt is megteheted,
hogy a [flasherből](/firmware/flasher/) letöltött UF2 fájlt rámásolod arra a
meghajtóra, amelyet a panel DFU módban megjelenít.

## 5. Linuxon adj magadnak hozzáférést a porthoz {#linux}

Linuxon a flasher a `Failed to open serial port` hibával leállhat. A
felhasználódnak hozzáférést kell kapnia a porthoz:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Azok a panelek, amelyek a chip saját USB-jén csatlakoznak, például a Heltec V4,
ehelyett `/dev/ttyACM0` néven jelennek meg. A parancsban ezt a nevet használd. A sajátodat
úgy találod meg, hogy lefuttatod az `ls /dev/ttyACM* /dev/ttyUSB*` parancsot
csatlakoztatott panellel, aztán újra nélküle. Amelyik név eltűnik, az a te paneled.

Vagy add hozzá magad a `dialout` csoporthoz, és jelentkezz be újra.

## 6. A flashelés sikerült, de a panel nem indul el {#erase}

A [flasher.meshcore.io](https://flasher.meshcore.io) oldalon nyomd meg az
`Erase Flash` gombot, aztán flashelj újra. Ez a csomópont kulcsát és kapcsolatait
is törli.

**Még mindig elakadtál?** Kérdezd a [helyi csoportodat](/community/), vagy nézd
meg a többi [problémát](/support/).
