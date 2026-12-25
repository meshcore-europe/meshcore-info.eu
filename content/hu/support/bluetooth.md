---
title: Az alkalmazás nem találja meg vagy nem tartja meg a csomópontodat
lead: 'A MeshCore alkalmazás nem látja a csomópontodat Bluetooth-on, a párosítás nem sikerül, vagy a kapcsolat folyton megszakad. Először a firmware-t ellenőrizd: ez a leggyakoribb ok.'
description: A MeshCore alkalmazás nem találja a csomópontodat Bluetooth-on? Ellenőrizd a feltöltött firmware-t, a párosítási kódot, a telefonodon maradt régi párosítást és a mentési módot. A 1.19.0-s firmware alapján ellenőrizve.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Ez az oldal a MeshCore 1.19.0-s firmware-én alapul.

## 1. Ellenőrizd, hogy a Bluetooth companiont flashelted-e {#firmware}

Csak a Bluetooth-os companion firmware kommunikál Bluetooth-on az alkalmazással.

- A **Companion USB** csak kábelen keresztül működik.
- Az **átjátszón és a room serveren** egyáltalán nincs Bluetooth. Ezeket a
  companionödről éred el a mesh-en keresztül, vagy USB-n a
  [soros konzolban](/firmware/console/).

Töltsd fel újra a firmware-t a [flasherrel](/firmware/flasher/), és válaszd a
Bluetooth-os companiont.

## 2. A párosítási kód {#pin}

Az alkalmazás PIN-kódot kér. A kijelzős panel megjeleníti. Kijelző nélkül az
alapértelmezett kód `123456`.

## 3. A párosítás folyton sikertelen {#pairing}

Lehet, hogy a telefonod még tárol egy régi párosítást, például ha újra
feltöltötted a panelt. Töröld a csomópontot a telefonod Bluetooth-beállításaiból.
Kapcsold ki és be a Bluetooth-t, majd párosítsd újra.

## 4. A kapcsolat folyton megszakad {#drops}

Tartsd a telefont a csomópont közelében. A Heltec V3 beépített Bluetooth-antennája
kicsi, és csak néhány méterre ér el.

## 5. Semmi sem segít {#rescue}

**Egyes paneleken van felhasználói gomb**, például néhány RAK panelen és a Heltec T114-en.
Tartsd lenyomva a panel indulása utáni első 8 másodpercben. Ekkor a companion
mentési konzolt nyit USB-n. A [flasher.meshcore.io](https://flasher.meshcore.io)
konzoljában a `set pin <pin>` új Bluetooth PIN-kódot állít be, az `erase` pedig
törli az eszközt.

**Kezdd elölről.** A flasherben töröld a flash-memóriát, és töltsd fel újra a
Bluetooth-os companiont. Ez a kulcsodat és a kapcsolataidat is törli. Ha az
alkalmazás még csatlakozik, előbb exportáld a beállításaidat, utána pedig
importáld őket.

**Még mindig elakadtál?** Kérdezd meg a [helyi csoportodat](/community/), vagy nézd
meg a többi [problémát](/support/).
