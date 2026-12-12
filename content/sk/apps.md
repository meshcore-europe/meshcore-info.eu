---
title: Aplikácie MeshCore
lead: Nájdi aplikáciu MeshCore pre svoj telefón alebo počítač. Oficiálna aplikácia beží na Androide, iOS, Windows, macOS a Linuxe, aj v prehliadači.
description: Ktorá aplikácia MeshCore beží na tvojom telefóne alebo počítači. Oficiálna aplikácia pre Android, iOS, Windows, macOS, Linux a web, koľko stojí a ďalšie aplikácie, napríklad KiekR. Overené na aplikácii 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Táto stránka vychádza z oficiálnej aplikácie MeshCore 1.52.0 (overené 2. decembra
2026) a z firmvéru MeshCore 1.19.0.

Aplikácia komunikuje s tvojím vlastným rádiom, takzvaným *companion*: je to uzol, z ktorého posielaš správy.
Bez companion nemá aplikácia cez čo posielať. Vyber si dosku na
[stránke so zariadeniami](/devices/), pri ktorej je uvedený companion.

## Oficiálna aplikácia {#official}

Oficiálnu aplikáciu MeshCore vyvíja Liam Cottle. Na každej platforme beží tá istá aplikácia.
Odkazy na všetky verzie nájdeš na [meshcore.io](https://meshcore.io).

| Platforma | Kde ju získaš |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android) alebo APK zo [stránky na stiahnutie](https://files.liamcottle.net/MeshCore/) |
| iPhone a iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 alebo novší |
| Windows, macOS, Linux | [Stránka na stiahnutie](https://files.liamcottle.net/MeshCore/) |
| Prehliadač | [app.meshcore.nz](https://app.meshcore.nz) v Chrome alebo Edge, nič neinštaluješ |

Telefón sa s companion spojí cez Bluetooth. Webová aplikácia sa pripája cez
USB kábel. Nahraj zodpovedajúci firmvér pre companion:
[flasher](/firmware/flasher/) ponúka jeden pre Bluetooth a jeden pre USB.
Návod [Začíname](/get-started/) ťa prevedie od novej dosky po prvú správu.

## Koľko to stojí {#cost}

Aplikácia je zadarmo a na posielanie správ nič kupovať nemusíš. Na Androide a iOS
odstráni jeden nákup v aplikácii čakaciu dobu, keď cez rádio spravuješ repeater
alebo room server. Vo verziách pre Windows a macOS je táto funkcia odomknutá
zadarmo.

Oficiálna aplikácia nie je open source. Firmvér áno, pod licenciou MIT.

## Ďalšie aplikácie {#others}

Tieto aplikácie vyvíjajú iní autori. Každá má vlastnú stránku so súbormi na stiahnutie
a podporou. Všetky komunikujú s MeshCore companion.

### Na posielanie správ {#messaging}

- [KiekR](https://kiekr.app/) je aplikácia do telefónu na posielanie správ. Mapuje aj
  pokrytie a to, čo zachytí, vie nahrať do analyzátorov. Je v beta verzii: Android
  na Google Play, iPhone cez TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) je open-source
  aplikácia pre Android, iOS, Windows, macOS a Linux. Jej webová verzia funguje
  len cez USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) je natívna aplikácia pre
  iPhone, iPad a Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) je desktopová
  aplikácia pre macOS, Linux a Windows. Komunikuje aj s rádiami Meshtastic
  a Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) pridáva k meshcore-cli
  webové rozhranie, takže správy posielaš z prehliadača.

### Na konkrétnu úlohu {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) zaznamenáva každý paket, ktorý tvoj companion
  zachytí, spolu s tvojou polohou z GPS. Potom ideš pešo alebo autom k zdroju
  nechcenej prevádzky.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  mapuje pokrytie na Androide, kým ideš pešo alebo autom.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) je offline aplikácia pre
  pátracie a záchranné tímy, so správami, hlasom, obrázkami, mapami a zdieľanými
  polohami.
- S [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) posielaš a čítaš
  správy z príkazového riadka, cez Bluetooth, USB alebo TCP.
- [Integrácia pre Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  pripojí tvoj companion k Home Assistantu cez USB, Bluetooth alebo TCP.

Ďalšie nástroje postavené na MeshCore nájdeš v [projektoch](/projects/).

## Niečo nefunguje? {#help}

Ak aplikácia nenájde tvoj uzol alebo zlyhá párovanie, pozri si stránku
[Aplikácia nenájde alebo neudrží tvoj uzol](/support/bluetooth/).
