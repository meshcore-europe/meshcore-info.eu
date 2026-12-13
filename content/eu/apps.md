---
title: MeshCore aplikazioak
lead: Aurkitu zure telefonorako edo ordenagailurako MeshCore aplikazioa. Aplikazio ofiziala Android, iOS, Windows, macOS eta Linuxen dabil, baita nabigatzailean ere.
description: Zein MeshCore aplikazio dabilen zure telefonoan edo ordenagailuan. Android, iOS, Windows, macOS, Linux eta webeko aplikazio ofiziala, zenbat kostatzen den, eta beste aplikazio batzuk, KiekR adibidez. 1.52.0 aplikazioarekin egiaztatua.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-13'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Orri honek MeshCore aplikazio ofizialaren 1.52.0 bertsioa (2026ko abenduaren 2an
egiaztatua) eta MeshCore firmwarearen 1.19.0 bertsioa hartzen ditu oinarri.

Aplikazioa zure irratiarekin komunikatzen da, *companion*-arekin: mezuak bidaltzeko
erabiltzen duzun nodoa. Companion-ik gabe, aplikazioak ezin du ezer bidali.
Aukeratu [gailuen orrian](/devices/) companion gisa ageri den plaka bat.

## Aplikazio ofiziala {#official}

Liam Cottlek egiten du MeshCore aplikazio ofiziala. Aplikazio bera dabil
plataforma guztietan. [meshcore.io](https://meshcore.io) webgunean bertsio guztien estekak dituzu.

| Plataforma | Non lortu |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), edo APKa [deskarga-orritik](https://files.liamcottle.net/MeshCore/) |
| iPhone eta iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 edo berriagoa |
| Windows, macOS, Linux | [Deskarga-orria](https://files.liamcottle.net/MeshCore/) |
| Nabigatzailea | [app.meshcore.nz](https://app.meshcore.nz) Chrome edo Edge nabigatzailean, ez duzu ezer instalatu behar |

Telefonoa zure companion-arekin Bluetooth bidez konektatzen da. Web aplikazioa USB
kable baten bidez konektatzen da. Instalatu horri dagokion companion firmwarea:
[flasherrak](/firmware/flasher/) bat eskaintzen du Bluetootherako eta beste bat USBrako.
[Hasi hemen](/get-started/) orriak plaka berritik lehen mezura eramaten zaitu.

## Zenbat kostatzen den {#cost}

Aplikazioa doakoa da, eta mezuak bidaltzeko ez duzu ezer erosi behar. Android eta
iOSen, aplikazio barneko erosketa batek itxaron-denbora kentzen du errepikagailu edo
room server bat irrati bidez kudeatzen duzunean. Windows eta macOS bertsioetan
doan dator desblokeatuta.

Aplikazio ofiziala ez da kode irekikoa. Firmwarea bai, MIT lizentziapean.

## Beste aplikazio batzuk {#others}

Beste egile batzuek egiten dituzte aplikazio hauek. Bakoitzak bere orria du,
deskargekin eta laguntzarekin. Guztiak MeshCore companion batekin komunikatzen dira.

### Mezuak bidaltzeko {#messaging}

- [KiekR](https://kiekr.app/) mezuetarako telefono-aplikazioa da. Estaldura ere
  mapatzen du, eta entzuten duena analizatzaileetara igo dezake. Beta fasean dago:
  Android Google Playn, iPhone TestFlight bidez.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) kode irekiko aplikazioa da
  Android, iOS, Windows, macOS eta Linuxerako. Web bertsioak USB bidez soilik
  funtzionatzen du.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) iPhone, iPad eta Macerako
  aplikazio natiboa da.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) macOS, Linux eta
  Windowserako mahaigaineko aplikazioa da. Meshtastic eta Reticulum irratiekin ere
  komunikatzen da.
- [mc-webui](https://github.com/MarekWo/mc-webui) aplikazioak web interfaze bat jartzen
  dio meshcore-cli tresnari. Horrela, nabigatzailetik bidaltzen dituzu mezuak.

### Lan jakin baterako {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) aplikazioak zure companion-ak entzuten duen
  pakete bakoitza erregistratzen du, zure GPS kokapenarekin. Oinez edo autoz
  hurbiltzen zara nahi ez den trafikoaren iturrira.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  aplikazioak estaldura mapatzen du Androiden, oinez edo autoz zabiltzan bitartean.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) bilaketa- eta erreskate-taldeentzako
  lineaz kanpoko aplikazioa da, mezuekin, ahotsarekin, irudiekin, mapekin eta
  partekatutako kokapenekin.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) tresnarekin mezuak
  bidali eta irakurtzen dituzu komando-lerrotik, Bluetooth, USB edo TCP bidez.
- [Home Assistant integrazioak](https://github.com/meshcore-dev/meshcore-ha)
  zure companion-a Home Assistantekin konektatzen du, USB, Bluetooth edo TCP bidez.

[Proiektuak](/projects/) orrian MeshCoren gainean eraikitako tresna gehiago dituzu.

## Zerbait ez dabil? {#help}

Aplikazioak ez du zure nodoa aurkitzen, edo parekatzeak huts egiten du: ikusi
[aplikazioak ez du zure nodoa aurkitzen edo mantentzen](/support/bluetooth/).
