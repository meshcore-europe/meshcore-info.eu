---
title: MeshCore-appar
lead: Hitta MeshCore-appen för din telefon eller dator. Den officiella appen finns för Android, iOS, Windows, macOS och Linux, och i webbläsaren.
description: Vilken MeshCore-app som fungerar på din telefon eller dator. Den officiella appen för Android, iOS, Windows, macOS, Linux och webben, vad den kostar, och andra appar som KiekR. Kontrollerad mot app 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Den här sidan utgår från den officiella MeshCore-appen 1.52.0, kontrollerad den 2 december
2026, och MeshCore-firmware 1.19.0.

Appen pratar med din egen radio, din *companion*: den nod du skickar meddelanden från.
Utan en companion har appen inget att skicka via. Välj ett kort på
[sidan om enheter](/devices/) som har companion i listan.

## Den officiella appen {#official}

Liam Cottle utvecklar den officiella MeshCore-appen. Samma app finns för alla
plattformar. På [meshcore.io](https://meshcore.io) hittar du länkar till alla versioner.

| Plattform | Var du hämtar den |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), eller APK-filen från [nedladdningssidan](https://files.liamcottle.net/MeshCore/) |
| iPhone och iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 eller senare |
| Windows, macOS, Linux | [Nedladdningssidan](https://files.liamcottle.net/MeshCore/) |
| Webbläsare | [app.meshcore.nz](https://app.meshcore.nz) i Chrome eller Edge, inget att installera |

Med en telefon ansluter du till din companion via Bluetooth. Webbappen ansluter via
en USB-kabel. Flasha den companion-firmware som passar: i
[flashverktyget](/firmware/flasher/) finns en för Bluetooth och en för USB.
[Kom igång](/get-started/) leder dig från ett nytt kort till ditt första meddelande.

## Vad den kostar {#cost}

Appen är gratis, och du behöver inte köpa något för att skicka meddelanden. På Android och iOS
tar ett köp i appen bort väntetiden när du hanterar en repeater eller room
server via radion. I versionerna för Windows och macOS är det upplåst
gratis.

Den officiella appen är inte öppen källkod. Det är firmwaren, under MIT-licensen.

## Andra appar {#others}

Andra utvecklare bygger de här apparna. Varje app har en egen sida med nedladdningar och
support. Alla pratar med en MeshCore-companion.

### För att skicka meddelanden {#messaging}

- [KiekR](https://kiekr.app/) är en telefonapp för meddelanden som också kartlägger
  täckning och kan ladda upp det den hör till analysverktyg. Den är i beta: Android
  via Google Play, iPhone via TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) är en app med öppen källkod
  för Android, iOS, Windows, macOS och Linux. Webbversionen fungerar bara via
  USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) är en native-app för
  iPhone, iPad och Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) är en skrivbordsapp
  för macOS, Linux och Windows. Den pratar också med Meshtastic- och
  Reticulum-radior.
- [mc-webui](https://github.com/MarekWo/mc-webui) lägger ett webbgränssnitt ovanpå
  meshcore-cli, så att du kan skicka meddelanden från en webbläsare.

### För en enskild uppgift {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) loggar varje paket som din companion
  hör, tillsammans med din GPS-position. Du går eller kör mot källan till
  oönskad trafik.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  kartlägger täckning på Android medan du går eller kör.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) är en offlineapp för
  sök- och räddningsteam, med meddelanden, röst, bilder, kartor och delade
  positioner.
- Med [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) skickar och läser du
  meddelanden från kommandoraden, via Bluetooth, USB eller TCP.
- [Home Assistant-integrationen](https://github.com/meshcore-dev/meshcore-ha)
  kopplar din companion till Home Assistant, via USB, Bluetooth eller TCP.

Under [Projekt](/projects/) hittar du fler verktyg som bygger på MeshCore.

## Fungerar något inte? {#help}

Appen hittar inte din nod, eller parkopplingen misslyckas: läs
[appen hittar inte eller tappar din nod](/support/bluetooth/).
