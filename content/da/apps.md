---
title: MeshCore-apps
lead: Find MeshCore-appen til din telefon eller computer. Den officielle app kører på Android, iOS, Windows, macOS og Linux og i browseren.
description: Hvilken MeshCore-app kører på din telefon eller computer. Den officielle app til Android, iOS, Windows, macOS, Linux og nettet, hvad den koster, og andre apps som KiekR. Kontrolleret mod app 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Siden bygger på den officielle MeshCore-app 1.52.0, kontrolleret den 2. december
2026, og MeshCore-firmware 1.19.0.

Appen taler med din egen radio, din *companion*: den node, du sender beskeder fra.
Uden en companion har appen intet at sende gennem. Vælg et board på
[siden om enheder](/devices/), som har companion med på listen.

## Den officielle app {#official}

Liam Cottle udvikler den officielle MeshCore-app. Den samme app kører på alle
platforme. Du finder links til alle versioner på [meshcore.io](https://meshcore.io).

| Platform | Hvor du henter den |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), eller APK-filen fra [downloadsiden](https://files.liamcottle.net/MeshCore/) |
| iPhone og iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 eller nyere |
| Windows, macOS, Linux | [Downloadsiden](https://files.liamcottle.net/MeshCore/) |
| Browser | [app.meshcore.nz](https://app.meshcore.nz) i Chrome eller Edge, du skal ikke installere noget |

En telefon forbinder sig til din companion via Bluetooth. Webappen forbinder sig via
et USB-kabel. Flash den companion-firmware, der passer: i
[flasheren](/firmware/flasher/) kan du vælge én til Bluetooth og én til USB.
[Kom i gang](/get-started/) fører dig fra et nyt board til din første besked.

## Hvad den koster {#cost}

Appen er gratis, og du skal ikke købe noget for at sende beskeder. På Android og iOS
fjerner ét køb i appen ventetiden, når du administrerer en repeater eller en room
server over radioen. I versionerne til Windows og macOS er købet låst op
gratis.

Den officielle app er ikke open source. Det er firmwaren til gengæld, under MIT-licensen.

## Andre apps {#others}

Andre udviklere laver disse apps. Hver app har sin egen side med downloads og
support. De taler alle med en MeshCore-companion.

### Til at sende beskeder {#messaging}

- [KiekR](https://kiekr.app/) er en telefonapp til beskeder, som også kortlægger
  dækning og kan uploade det, den hører, til analyseværktøjer. Den er i beta: Android
  på Google Play, iPhone via TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) er en open source-app
  til Android, iOS, Windows, macOS og Linux. Webversionen virker kun over
  USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) er en native app til
  iPhone, iPad og Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) er en desktopapp
  til macOS, Linux og Windows. Den taler også med Meshtastic- og
  Reticulum-radioer.
- [mc-webui](https://github.com/MarekWo/mc-webui) lægger en webgrænseflade oven på
  meshcore-cli, så du kan sende beskeder fra en browser.

### Til én opgave {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) logger hver pakke, din companion
  hører, sammen med din GPS-position. Du går eller kører mod kilden til
  uønsket trafik.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  kortlægger dækning på Android, mens du går eller kører.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) er en offline-app til
  eftersøgnings- og redningshold, med beskeder, tale, billeder, kort og delte
  positioner.
- Med [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) sender og læser du
  beskeder fra kommandolinjen, over Bluetooth, USB eller TCP.
- [Home Assistant-integrationen](https://github.com/meshcore-dev/meshcore-ha)
  forbinder din companion med Home Assistant, over USB, Bluetooth eller TCP.

Under [Projekter](/projects/) finder du flere værktøjer, der bygger på MeshCore.

## Virker noget ikke? {#help}

Appen finder ikke din node, eller parringen mislykkes: se
[appen finder eller beholder ikke din node](/support/bluetooth/).
