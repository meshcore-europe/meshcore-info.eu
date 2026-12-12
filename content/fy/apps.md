---
title: MeshCore-apps
lead: Fyn de MeshCore-app foar dyn telefoan of kompjûter. De offisjele app draait op Android, iOS, Windows, macOS en Linux, en yn de browser.
description: Hokker MeshCore-app op dyn telefoan of kompjûter draait. De offisjele app foar Android, iOS, Windows, macOS, Linux en it web, wat er kostet, en oare apps lykas KiekR. Kontrolearre mei app 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Dizze side giet út fan de offisjele MeshCore-app 1.52.0, kontrolearre op 2 desimber
2026, en MeshCore-firmware 1.19.0.

De app praat mei dyn eigen radio, de *companion*: de node dêr't do fan berjochten stjoerst.
Sûnder companion kin de app neat ferstjoere. Kies op de
[apparatenside](/devices/) in board dêr't companion by stiet.

## De offisjele app {#official}

Liam Cottle makket de offisjele MeshCore-app. Op elk platfoarm draait deselde app.
Op [meshcore.io](https://meshcore.io) fynst do keppelings nei alle ferzjes.

| Platfoarm | Wêr't do him krigest |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), of de APK fan [de downloadside](https://files.liamcottle.net/MeshCore/) |
| iPhone en iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 of letter |
| Windows, macOS, Linux | [De downloadside](https://files.liamcottle.net/MeshCore/) |
| Browser | [app.meshcore.nz](https://app.meshcore.nz) yn Chrome of Edge, do hoechst neat te ynstallearjen |

Mei in telefoan meitsjest do oer Bluetooth ferbining mei dyn companion. De webapp ferbynt
oer in USB-kabel. Flash de companion-firmware dy't dêrby past: de
[flasher](/firmware/flasher/) hat ien foar Bluetooth en ien foar USB.
Mei [Begjinne](/get-started/) komst do fan in nij board ta dyn earste berjocht.

## Wat it kostet {#cost}

De app is fergees, en foar berjochten hoechst do neat te keapjen. Op Android en iOS
hellet ien oankeap yn de app de wachttiid fuort as do in repeater of room
server oer de radio beherst. Yn de ferzjes foar Windows en macOS is dat fergees
ûntskoattele.

De offisjele app is gjin iepen boarne. De firmware is dat wol, ûnder de MIT-lisinsje.

## Oare apps {#others}

Oare makkers bouwe dizze apps. Elk hat in eigen side mei de downloads en
de stipe. Se prate allegear mei in MeshCore-companion.

### Om berjochten te stjoeren {#messaging}

- [KiekR](https://kiekr.app/) is in telefoanapp foar berjochten. Hy bringt ek
  de dekking yn kaart en kin wat er heart nei analysearders uploade. De app is yn beta: Android
  op Google Play, iPhone fia TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) is in iepenboarne-app
  foar Android, iOS, Windows, macOS en Linux. De webferzje wurket allinnich oer
  USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) is in native app foar
  iPhone, iPad en Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) is in desktopapp
  foar macOS, Linux en Windows. Hy praat ek mei Meshtastic- en
  Reticulum-radio's.
- [mc-webui](https://github.com/MarekWo/mc-webui) set in webynterface boppe op
  meshcore-cli, sadat do berjochten fan in browser út stjoerst.

### Foar ien taak {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) hâldt elk pakket dat dyn companion
  heart by, mei dyn GPS-posysje. Do rinst of rydst dan nei de boarne fan
  net-winske ferkear.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  bringt op Android de dekking yn kaart wylst do rinst of rydst.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) is in offline app foar
  syk- en rêdingsteams, mei berjochten, stim, ôfbyldings, kaarten en dielde
  lokaasjes.
- Mei [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) stjoerst en lêst
  do berjochten fan de kommandorigel, oer Bluetooth, USB of TCP.
- De [Home Assistant-yntegraasje](https://github.com/meshcore-dev/meshcore-ha)
  ferbynt dyn companion mei Home Assistant, oer USB, Bluetooth of TCP.

Ûnder [Projekten](/projects/) stiet mear ark dat op MeshCore fuortbout.

## Wurket der wat net? {#help}

As de app dyn node net fynt of it keppeljen mislearret, sjoch dan
[de app fynt dyn node net of hâldt him net fêst](/support/bluetooth/).
