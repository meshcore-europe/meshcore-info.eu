---
title: MeshCore-appok
lead: Keresd meg a telefonodra vagy a számítógépedre való MeshCore-appot. A hivatalos app Androidon, iOS-en, Windowson, macOS-en és Linuxon fut, és a böngészőben is.
description: Melyik MeshCore-app fut a telefonodon vagy a számítógépeden. A hivatalos app Androidra, iOS-re, Windowsra, macOS-re, Linuxra és a webre, mennyibe kerül, és további appok, például a KiekR. Az 1.52.0-s app alapján ellenőrizve.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-13'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Ez az oldal a hivatalos MeshCore app 1.52.0-s verzióját követi, 2026. december
2-i ellenőrzéssel, valamint a MeshCore firmware 1.19.0-s verzióját.

Az app a saját rádióddal kommunikál, ez a *companion*: az a csomópont, amelyről
üzenetet küldesz. Companion nélkül az appnak nincs min keresztül küldenie.
Válassz egy olyan panelt az [eszközök oldalán](/devices/), amelynél szerepel a
companion.

## A hivatalos app {#official}

A hivatalos MeshCore appot Liam Cottle készíti. Ugyanaz az app fut minden
platformon. A [meshcore.io](https://meshcore.io) oldalon minden verzió linkjét
megtalálod.

| Platform | Honnan töltheted le |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), vagy az APK [a letöltési oldalról](https://files.liamcottle.net/MeshCore/) |
| iPhone és iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 vagy újabb |
| Windows, macOS, Linux | [A letöltési oldal](https://files.liamcottle.net/MeshCore/) |
| Böngésző | [app.meshcore.nz](https://app.meshcore.nz) Chrome-ban vagy Edge-ben, nem kell telepíteni semmit |

A telefon Bluetooth-on kapcsolódik a companionödhöz. A webes app USB-kábelen
kapcsolódik. Az ehhez illő companion firmware-t égesd fel: a
[flasher](/firmware/flasher/) kínál egyet Bluetooth-hoz és egyet USB-hez.
Az [Első lépések](/get-started/) oldal végigvezet az új paneltől az első
üzenetedig.

## Mennyibe kerül {#cost}

Az app ingyenes, és az üzenetküldéshez semmit sem kell megvenned. Androidon és
iOS-en egy alkalmazáson belüli vásárlással megszünteted a várakozási időt,
amikor rádión át kezelsz egy átjátszót vagy room servert. A windowsos és a
macOS-es verzióban ez ingyen fel van oldva.

A hivatalos app nem nyílt forráskódú. A firmware az, MIT licenc alatt.

## Más appok {#others}

Ezeket az appokat más fejlesztők készítik. Mindegyiknek saját oldala van a
letöltésekkel és a támogatással. Mindegyik MeshCore companionnel kommunikál.

### Üzenetküldéshez {#messaging}

- A [KiekR](https://kiekr.app/) üzenetküldő telefonos app, amely a lefedettséget
  is térképre viszi, és amit hall, azt elemzőkbe is fel tudja tölteni. Béta
  állapotban van: Androidra a Google Playen, iPhone-ra TestFlighton át.
- A [MeshCore Open](https://github.com/zjs81/meshcore-open) nyílt forráskódú
  app Androidra, iOS-re, Windowsra, macOS-re és Linuxra. A webes verziója csak
  USB-n működik.
- A [MeshCore One](https://github.com/Avi0n/MeshCoreOne) natív app iPhone-ra,
  iPadre és Macre.
- A [mesh-client](https://github.com/Colorado-Mesh/mesh-client) asztali app
  macOS-re, Linuxra és Windowsra. Meshtastic és Reticulum rádiókkal is
  kommunikál.
- Az [mc-webui](https://github.com/MarekWo/mc-webui) webes felületet ad a
  meshcore-cli-hez, így böngészőből küldhetsz üzenetet.

### Egy-egy feladatra {#tasks}

- A [Mesh-Hunter](https://mesh-hunter.eu/) a GPS-pozícióddal együtt naplóz
  minden csomagot, amelyet a companionöd hall. Gyalog vagy autóval haladsz
  a nem kívánt forgalom forrása felé.
- A [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  Androidon térképezi fel a lefedettséget, miközben gyalogolsz vagy vezetsz.
- A [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) offline app
  kutató-mentő csapatoknak, üzenetekkel, hanggal, képekkel, térképekkel és
  megosztott helyzetekkel.
- A [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) parancssorból
  küld és olvas üzeneteket, Bluetooth-on, USB-n vagy TCP-n át.
- A [Home Assistant-integráció](https://github.com/meshcore-dev/meshcore-ha)
  a Home Assistanthez kapcsolja a companionödet, USB-n, Bluetooth-on vagy
  TCP-n át.

A [Projektek](/projects/) oldalon további, MeshCore-ra épülő eszközöket
találsz.

## Valami nem működik? {#help}

Az app nem találja a csomópontodat, vagy nem sikerül a párosítás: nézd meg
[az app nem találja vagy nem tartja meg a csomópontodat](/support/bluetooth/)
oldalt.
