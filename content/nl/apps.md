---
title: MeshCore-apps
lead: Vind de MeshCore-app voor je telefoon of computer. De officiële app werkt op Android, iOS, Windows, macOS en Linux, en in de browser.
description: Welke MeshCore-app werkt op je telefoon of computer. De officiële app voor Android, iOS, Windows, macOS, Linux en het web, wat hij kost, en andere apps zoals KiekR. Gecontroleerd met app 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Deze pagina beschrijft de officiële MeshCore-app 1.52.0, gecontroleerd op
2 december 2026, en MeshCore-firmware 1.19.0.

De app praat met je eigen radio, de *companion*: de node waarmee je berichten
stuurt. Zonder companion kan de app niets versturen. Kies op de
[apparatenpagina](/devices/) een board waarbij companion staat.

## De officiële app {#official}

Liam Cottle maakt de officiële MeshCore-app. Op elk platform werkt dezelfde
app. Op [meshcore.io](https://meshcore.io) vind je links naar elke versie.

| Platform | Waar je hem haalt |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), of de APK van [de downloadpagina](https://files.liamcottle.net/MeshCore/) |
| iPhone en iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 of nieuwer |
| Windows, macOS, Linux | [De downloadpagina](https://files.liamcottle.net/MeshCore/) |
| Browser | [app.meshcore.nz](https://app.meshcore.nz) in Chrome of Edge, je hoeft niets te installeren |

Met een telefoon verbind je via Bluetooth met je companion. De webapp maakt
verbinding via een USB-kabel. Flash de companion-firmware die daarbij past: de
[flasher](/firmware/flasher/) heeft er een voor Bluetooth en een voor USB.
[Aan de slag](/get-started/) leidt je van een nieuw board naar je eerste bericht.

## Wat het kost {#cost}

De app is gratis, en voor berichten hoef je niets te kopen. Op Android en iOS
haal je met één in-app-aankoop de wachttijd weg als je een repeater of room
server via de radio beheert. In de versies voor Windows en macOS is dat gratis
ontgrendeld.

De officiële app is niet open source. De firmware is dat wel, onder de MIT-licentie.

## Andere apps {#others}

Andere makers bouwen deze apps. Elke app heeft een eigen pagina met de
downloads en de ondersteuning. Ze praten allemaal met een MeshCore-companion.

### Om berichten te sturen {#messaging}

- [KiekR](https://kiekr.app/) is een telefoonapp voor berichten. Hij brengt
  ook de dekking in kaart en kan wat hij hoort naar analysers uploaden. Hij is
  in bèta: Android via Google Play, iPhone via TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) is een opensource-app
  voor Android, iOS, Windows, macOS en Linux. De webversie werkt alleen via USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) is een native app voor
  iPhone, iPad en Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) is een
  desktopapp voor macOS, Linux en Windows. Hij praat ook met Meshtastic- en
  Reticulum-radio's.
- [mc-webui](https://github.com/MarekWo/mc-webui) zet een webinterface bovenop
  meshcore-cli, zodat je berichten vanuit een browser stuurt.

### Voor één taak {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) legt elk pakket dat je companion
  hoort vast, met je GPS-positie. Je loopt of rijdt naar de bron van
  ongewenst verkeer.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  brengt op Android de dekking in kaart terwijl je loopt of rijdt.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) is een offline app
  voor zoek- en reddingsteams, met berichten, spraak, afbeeldingen, kaarten en
  gedeelde locaties.
- Met [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) stuur en
  lees je berichten vanaf de opdrachtregel, via Bluetooth, USB of TCP.
- De [Home Assistant-integratie](https://github.com/meshcore-dev/meshcore-ha)
  verbindt je companion met Home Assistant, via USB, Bluetooth of TCP.

Bij [Projecten](/projects/) vind je meer tools die op MeshCore voortbouwen.

## Werkt er iets niet? {#help}

Vindt de app je node niet, of mislukt de koppeling, kijk dan bij
[de app vindt je node niet of verliest de verbinding](/support/bluetooth/).
