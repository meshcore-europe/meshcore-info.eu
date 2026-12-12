---
title: Apps de MeshCore
lead: Troba l'app de MeshCore per al teu mòbil o ordinador. L'app oficial funciona a Android, iOS, Windows, macOS i Linux, i també al navegador.
description: Quina app de MeshCore funciona al teu mòbil o ordinador. L'app oficial per a Android, iOS, Windows, macOS, Linux i el web, quant costa, i altres apps com KiekR. Revisat amb l'app 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Aquesta pàgina segueix l'app oficial de MeshCore 1.52.0, revisada el 2 de desembre
de 2026, i el firmware de MeshCore 1.19.0.

L'app es comunica amb la teva pròpia ràdio, el *companion*: el node des del qual envies missatges.
Sense companion, l'app no té per on enviar res. Tria a la
[pàgina de dispositius](/devices/) una placa que indiqui companion.

## L'app oficial {#official}

Liam Cottle desenvolupa l'app oficial de MeshCore. La mateixa app funciona a totes
les plataformes. A [meshcore.io](https://meshcore.io) hi trobaràs l'enllaç a cada versió.

| Plataforma | On la trobes |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), o l'APK des de [la pàgina de descàrregues](https://files.liamcottle.net/MeshCore/) |
| iPhone i iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 o posterior |
| Windows, macOS, Linux | [La pàgina de descàrregues](https://files.liamcottle.net/MeshCore/) |
| Navegador | [app.meshcore.nz](https://app.meshcore.nz) a Chrome o Edge, sense instal·lar res |

El mòbil es connecta al teu companion per Bluetooth. L'app web s'hi connecta
per cable USB. Instal·la el firmware de companion que correspongui: el
[flasher](/firmware/flasher/) n'ofereix un per a Bluetooth i un per a USB.
La guia [Comença](/get-started/) et porta d'una placa nova al teu primer missatge.

## Quant costa {#cost}

L'app és gratuïta i per enviar missatges no has de comprar res. A Android i iOS,
una compra dins l'app elimina el temps d'espera quan gestiones un repetidor o un room
server per ràdio. A les versions de Windows i macOS ja ho tens desbloquejat
de franc.

L'app oficial no és de codi obert. El firmware sí que ho és, amb la llicència MIT.

## Altres apps {#others}

Altres desenvolupadors creen aquestes apps. Cadascuna té la seva pàgina amb les descàrregues i
el suport. Totes es comuniquen amb un companion de MeshCore.

### Per enviar missatges {#messaging}

- [KiekR](https://kiekr.app/) és una app de mòbil per enviar missatges. També fa mapes
  de cobertura i pot pujar el que capta a eines d'anàlisi. Està en fase beta: Android
  a Google Play, iPhone a través de TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) és una app de codi obert
  per a Android, iOS, Windows, macOS i Linux. La versió web només funciona per
  USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) és una app nativa per a
  iPhone, iPad i Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) és una app d'escriptori
  per a macOS, Linux i Windows. També es comunica amb ràdios Meshtastic i
  Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) afegeix una interfície web
  a meshcore-cli, i així envies missatges des d'un navegador.

### Per a una tasca concreta {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) registra cada paquet que capta el teu companion
  amb la teva posició GPS. Tu camines o condueixes cap a l'origen del
  trànsit no desitjat.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  fa mapes de cobertura a Android mentre camines o condueixes.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) és una app sense connexió per a
  equips de cerca i rescat, amb missatges, veu, imatges, mapes i ubicacions
  compartides.
- Amb [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) envies i llegeixes
  missatges des de la línia d'ordres, per Bluetooth, USB o TCP.
- La [integració amb Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  connecta el teu companion a Home Assistant, per USB, Bluetooth o TCP.

A [Projectes](/projects/) trobaràs més eines basades en MeshCore.

## Alguna cosa no funciona? {#help}

Si l'app no troba el teu node o la vinculació falla, consulta
[l'app no troba o no manté el teu node](/support/bluetooth/).
