---
title: Aplikace pro MeshCore
lead: Najdi si aplikaci MeshCore pro svůj telefon nebo počítač. Oficiální aplikace běží na Androidu, iOS, Windows, macOS a Linuxu a také v prohlížeči.
description: Která aplikace MeshCore poběží na tvém telefonu nebo počítači. Oficiální aplikace pro Android, iOS, Windows, macOS, Linux a web, kolik stojí a další aplikace, například KiekR. Ověřeno na aplikaci 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Tato stránka vychází z oficiální aplikace MeshCore 1.52.0, ověřené 2. prosince
2026, a z firmwaru MeshCore 1.19.0.

Aplikace komunikuje s tvým vlastním rádiem, tedy s *companionem*: to je uzel,
ze kterého posíláš zprávy. Bez companionu nemá aplikace přes co vysílat.
Vyber si desku na [stránce zařízení](/devices/), u které je uveden companion.

## Oficiální aplikace {#official}

Oficiální aplikaci MeshCore vyvíjí Liam Cottle. Na všech platformách běží
stejná aplikace. Odkazy na všechny verze najdeš na [meshcore.io](https://meshcore.io).

| Platforma | Kde ji získáš |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), nebo APK ze [stránky ke stažení](https://files.liamcottle.net/MeshCore/) |
| iPhone a iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 nebo novější |
| Windows, macOS, Linux | [Stránka ke stažení](https://files.liamcottle.net/MeshCore/) |
| Prohlížeč | [app.meshcore.nz](https://app.meshcore.nz) v Chromu nebo Edgi, nic neinstaluješ |

Telefon se k companionu připojí přes Bluetooth. Webová aplikace se připojí
kabelem USB. Nahraj do companionu odpovídající firmware:
[flasher](/firmware/flasher/) nabízí jeden pro Bluetooth a jeden pro USB.
Návod [Začínáme](/get-started/) tě provede od nové desky až k první zprávě.

## Kolik to stojí {#cost}

Aplikace je zdarma a za posílání zpráv nic neplatíš. Na Androidu a iOS
odstraní jeden nákup v aplikaci čekací dobu, když spravuješ repeater nebo room
server přes rádio. Ve verzích pro Windows a macOS máš tuto funkci odemčenou
zdarma.

Oficiální aplikace nemá otevřený zdrojový kód. Firmware ano, pod licencí MIT.

## Další aplikace {#others}

Tyto aplikace vyvíjejí jiní autoři. Každá má vlastní stránku se soubory ke
stažení a podporou. Všechny komunikují s companionem MeshCore.

### Na posílání zpráv {#messaging}

- [KiekR](https://kiekr.app/) je telefonní aplikace na zprávy. Mapuje také
  pokrytí a umí odesílat to, co zachytí, do analyzátorů. Je v betaverzi:
  Android na Google Play, iPhone přes TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) je open-source
  aplikace pro Android, iOS, Windows, macOS a Linux. Její webová verze funguje
  jen přes USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) je nativní aplikace pro
  iPhone, iPad a Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) je desktopová
  aplikace pro macOS, Linux a Windows. Komunikuje také s rádii Meshtastic a
  Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) přidává k meshcore-cli
  webové rozhraní, takže zprávy posíláš z prohlížeče.

### Na konkrétní úkol {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) zaznamenává každý paket, který tvůj
  companion zachytí, spolu s tvou polohou z GPS. Pěšky nebo autem se pak
  přiblížíš ke zdroji nežádoucího provozu.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  mapuje na Androidu pokrytí, zatímco jdeš nebo jedeš.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) je offline aplikace
  pro pátrací a záchranné týmy. Nabízí zprávy, hlas, obrázky, mapy a sdílení
  polohy.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) posílá a čte
  zprávy z příkazové řádky přes Bluetooth, USB nebo TCP.
- [Integrace pro Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  propojí tvůj companion s Home Assistantem přes USB, Bluetooth nebo TCP.

Další nástroje postavené na MeshCore najdeš v sekci [Projekty](/projects/).

## Něco nefunguje? {#help}

Aplikace nenajde tvůj uzel nebo selže párování: podívej se na stránku
[Aplikace nenajde uzel nebo ho neudrží](/support/bluetooth/).
