---
title: Apiau MeshCore
lead: Dewch o hyd i'r ap MeshCore ar gyfer dy ffôn neu dy gyfrifiadur. Mae'r ap swyddogol yn rhedeg ar Android, iOS, Windows, macOS a Linux, ac yn y porwr.
description: Pa ap MeshCore sy'n rhedeg ar dy ffôn neu dy gyfrifiadur. Yr ap swyddogol ar gyfer Android, iOS, Windows, macOS, Linux a'r we, beth mae'n ei gostio, ac apiau eraill fel KiekR. Wedi'i wirio yn erbyn ap 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-13'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Mae'r dudalen hon yn dilyn ap swyddogol MeshCore 1.52.0, a wiriwyd ar 2 Rhagfyr
2026, a chadarnwedd MeshCore 1.19.0.

Mae'r ap yn cyfathrebu â dy radio dy hun, y *cydymaith*: y nod rwyt ti'n anfon negeseuon ohono.
Heb gydymaith, does gan yr ap ddim byd i anfon drwyddo. Dewisa fwrdd ar y
[dudalen dyfeisiau](/devices/) sy'n rhestru cydymaith.

## Yr ap swyddogol {#official}

Liam Cottle sy'n gwneud yr ap MeshCore swyddogol. Mae'r un ap yn rhedeg ar bob
platfform. Mae [meshcore.io](https://meshcore.io) yn cynnig dolen i bob fersiwn.

| Platfform | Ble i'w gael |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), neu'r APK o'r [dudalen lawrlwytho](https://files.liamcottle.net/MeshCore/) |
| iPhone ac iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 neu'n ddiweddarach |
| Windows, macOS, Linux | [Y dudalen lawrlwytho](https://files.liamcottle.net/MeshCore/) |
| Porwr | [app.meshcore.nz](https://app.meshcore.nz) yn Chrome neu Edge, dim byd i'w osod |

Mae ffôn yn cysylltu â dy gydymaith dros Bluetooth. Mae'r ap gwe yn cysylltu dros
gebl USB. Fflachia'r gadarnwedd cydymaith sy'n cyfateb: mae'r
[fflachiwr](/firmware/flasher/) yn cynnig un ar gyfer Bluetooth ac un ar gyfer USB.
Mae [Dechrau arni](/get-started/) yn dy dywys o fwrdd newydd i dy neges gyntaf.

## Beth mae'n ei gostio {#cost}

Mae'r ap am ddim, a does dim angen prynu dim i anfon negeseuon. Ar Android ac iOS, mae un
pryniant mewn-ap yn dileu'r amser aros pan fyddi di'n rheoli ailadroddydd neu weinydd
ystafell dros y radio. Yn y fersiynau Windows a macOS, mae hyn wedi'i ddatgloi am
ddim.

Dydy'r ap swyddogol ddim yn ffynhonnell agored. Mae'r gadarnwedd yn ffynhonnell agored, dan drwydded MIT.

## Apiau eraill {#others}

Gwneuthurwyr eraill sy'n adeiladu'r apiau hyn. Mae gan bob un ei dudalen ei hun gyda'r lawrlwythiadau
a'r cymorth. Maen nhw i gyd yn cyfathrebu â chydymaith MeshCore.

### I anfon negeseuon {#messaging}

- Ap ffôn ar gyfer negeseuon yw [KiekR](https://kiekr.app/). Mae hefyd yn mapio
  darpariaeth a gall uwchlwytho'r hyn mae'n ei glywed i ddadansoddwyr. Mae mewn beta: Android
  ar Google Play, iPhone drwy TestFlight.
- Ap ffynhonnell agored ar gyfer Android, iOS, Windows, macOS a Linux yw
  [MeshCore Open](https://github.com/zjs81/meshcore-open). Dros USB yn unig mae ei fersiwn we yn gweithio.
- Ap brodorol ar gyfer iPhone, iPad a Mac yw [MeshCore One](https://github.com/Avi0n/MeshCoreOne).
- Ap bwrdd gwaith ar gyfer macOS, Linux a Windows yw
  [mesh-client](https://github.com/Colorado-Mesh/mesh-client). Mae hefyd yn cyfathrebu â radios
  Meshtastic a Reticulum.
- Mae [mc-webui](https://github.com/MarekWo/mc-webui) yn rhoi rhyngwyneb gwe ar ben
  meshcore-cli, felly rwyt ti'n anfon negeseuon o borwr.

### Ar gyfer un dasg {#tasks}

- Mae [Mesh-Hunter](https://mesh-hunter.eu/) yn cofnodi pob pecyn mae dy gydymaith yn ei
  glywed, gyda dy leoliad GPS. Rwyt ti'n cerdded neu'n gyrru tuag at ffynhonnell
  traffig diangen.
- Mae [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  yn mapio darpariaeth ar Android tra byddi di'n cerdded neu'n gyrru.
- Ap all-lein ar gyfer timau chwilio ac achub yw [MeshCore SAR](https://github.com/dz0ny/meshcore-sar),
  gyda negeseuon, llais, delweddau, mapiau a lleoliadau a rennir.
- Gyda [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) rwyt ti'n anfon ac yn darllen
  negeseuon o'r llinell orchymyn, dros Bluetooth, USB neu TCP.
- Mae'r [integreiddiad Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  yn cysylltu dy gydymaith â Home Assistant, dros USB, Bluetooth neu TCP.

Mae [Prosiectau](/projects/) yn rhestru rhagor o offer sy'n adeiladu ar MeshCore.

## Rhywbeth ddim yn gweithio? {#help}

Dydy'r ap ddim yn dod o hyd i dy nod, neu mae'r paru'n methu: edrych ar
[dydy'r ap ddim yn dod o hyd i dy nod nac yn ei gadw](/support/bluetooth/).
