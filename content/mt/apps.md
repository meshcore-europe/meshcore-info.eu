---
title: App ta' MeshCore
lead: Sib l-app ta' MeshCore għat-telefon jew għall-kompjuter tiegħek. L-app uffiċjali taħdem fuq Android, iOS, Windows, macOS u Linux, u fil-browser.
description: Liema app ta' MeshCore taħdem fuq it-telefon jew il-kompjuter tiegħek. L-app uffiċjali għal Android, iOS, Windows, macOS, Linux u l-web, kemm tiswa, u apps oħra bħal KiekR. Ivverifikata mal-app 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-13'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Din il-paġna ssegwi l-app uffiċjali ta' MeshCore 1.52.0, ivverifikata fit-2 ta' Diċembru
2026, u l-firmware ta' MeshCore 1.19.0.

L-app tikkomunika mar-radju tiegħek stess, il-*companion*: in-node li minnu tibgħat il-messaġġi.
Mingħajr companion, l-app ma għandha minn fejn tibgħat xejn. Agħżel board mill-[paġna
tal-apparati](/devices/) li fiha jidher companion.

## L-app uffiċjali {#official}

Liam Cottle jagħmel l-app uffiċjali ta' MeshCore. L-istess app taħdem fuq kull
pjattaforma. Fuq [meshcore.io](https://meshcore.io) issib links għal kull verżjoni.

| Pjattaforma | Minn fejn iġġibha |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), jew l-APK minn [il-paġna tad-downloads](https://files.liamcottle.net/MeshCore/) |
| iPhone u iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 jew aktar ġdid |
| Windows, macOS, Linux | [Il-paġna tad-downloads](https://files.liamcottle.net/MeshCore/) |
| Browser | [app.meshcore.nz](https://app.meshcore.nz) f'Chrome jew Edge, m'hemmx bżonn tinstalla xejn |

It-telefon jgħaqqad mal-companion tiegħek bil-Bluetooth. L-app tal-web tgħaqqad b'kejbil
USB. Agħmel flash tal-firmware tal-companion li jaqbel: il-[flasher](/firmware/flasher/)
joffri verżjoni għal Bluetooth u oħra għal USB.
Il-paġna [Ibda](/get-started/) teħdok minn board ġdid sal-ewwel messaġġ tiegħek.

## Kemm tiswa {#cost}

L-app hija b'xejn, u biex tibgħat messaġġi m'għandek tixtri xejn. Fuq Android u iOS,
xirja waħda ġewwa l-app tneħħi l-ħin tal-istennija meta tamministra repeater jew room
server minn fuq ir-radju. Fil-verżjonijiet għal Windows u macOS, din hija miftuħa
b'xejn.

L-app uffiċjali mhix open source. Il-firmware huwa open source, taħt il-liċenzja MIT.

## Apps oħra {#others}

Dawn l-apps jagħmluhom żviluppaturi oħra. Kull waħda għandha l-paġna tagħha bid-downloads
u bl-appoġġ. Kollha jikkomunikaw ma' companion ta' MeshCore.

### Biex tibgħat messaġġi {#messaging}

- [KiekR](https://kiekr.app/) hija app għat-telefon għall-messaġġi li tagħmel ukoll mapep
  tal-kopertura u tista' ttella' dak li tisma' lil analizzaturi. Għadha f'beta: Android
  fuq Google Play, iPhone permezz ta' TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) hija app open-source
  għal Android, iOS, Windows, macOS u Linux. Il-verżjoni tal-web tagħha taħdem bl-USB biss.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) hija app nattiva għal
  iPhone, iPad u Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) hija app tad-desktop
  għal macOS, Linux u Windows. Taħdem ukoll ma' radjijiet ta' Meshtastic u
  Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) iżżid interface tal-web fuq
  meshcore-cli, biex tibgħat messaġġi minn browser.

### Għal xogħol wieħed {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) jirreġistra kull pakkett li jisma' l-companion
  tiegħek flimkien mal-pożizzjoni GPS tiegħek. Int timxi jew issuq lejn is-sors
  tat-traffiku mhux mixtieq.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  jagħmel mapep tal-kopertura fuq Android waqt li timxi jew issuq.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) hija app offline għal timijiet
  ta' tfittxija u salvataġġ, b'messaġġi, vuċi, stampi, mapep u postijiet kondiviżi.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) jibgħat u jaqra
  messaġġi mil-linja tal-kmand, bil-Bluetooth, bl-USB jew bit-TCP.
- L-[integrazzjoni ma' Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  tgħaqqad il-companion tiegħek ma' Home Assistant, bl-USB, bil-Bluetooth jew bit-TCP.

Fil-paġna [Proġetti](/projects/) issib aktar għodod mibnija fuq MeshCore.

## Xi ħaġa ma taħdimx? {#help}

L-app ma ssibx in-node tiegħek, jew it-tqabbil ma jirnexxix: ara
[l-app ma ssibx jew ma żżommx in-node tiegħek](/support/bluetooth/).
