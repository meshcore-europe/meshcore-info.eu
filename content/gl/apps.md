---
title: Apps de MeshCore
lead: Atopa a app de MeshCore para o teu móbil ou o teu ordenador. A app oficial funciona en Android, iOS, Windows, macOS e Linux, e tamén no navegador.
description: Que app de MeshCore funciona no teu móbil ou ordenador. A app oficial para Android, iOS, Windows, macOS, Linux e a web, canto custa e outras apps como KiekR. Revisado coa app 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-13'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Esta páxina baséase na app oficial de MeshCore 1.52.0, revisada o 2 de decembro
de 2026, e no firmware de MeshCore 1.19.0.

A app comunícase coa túa propia radio, o *companion*: o nodo dende o que envías as mensaxes.
Sen companion, a app non ten por onde enviar nada. Escolle unha placa da
[páxina de dispositivos](/devices/) que indique companion.

## A app oficial {#official}

Liam Cottle desenvolve a app oficial de MeshCore. A mesma app funciona en todas as
plataformas. En [meshcore.io](https://meshcore.io) tes ligazóns a todas as versións.

| Plataforma | Onde conseguila |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), ou o APK dende [a páxina de descargas](https://files.liamcottle.net/MeshCore/) |
| iPhone e iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 ou posterior |
| Windows, macOS, Linux | [A páxina de descargas](https://files.liamcottle.net/MeshCore/) |
| Navegador | [app.meshcore.nz](https://app.meshcore.nz) en Chrome ou Edge, sen instalar nada |

O móbil conéctase ao teu companion por Bluetooth. A app web conéctase por
cable USB. Grava o firmware de companion que corresponda: no
[flasher](/firmware/flasher/) tes un para Bluetooth e outro para USB.
[Comezar](/get-started/) lévate dunha placa nova á túa primeira mensaxe.

## Canto custa {#cost}

A app é de balde, e para enviar mensaxes non tes que mercar nada. En Android e iOS,
unha compra dentro da app quita o tempo de espera cando xestionas un repetidor ou
un servidor de sala por radio. Nas versións de Windows e macOS isto vén
desbloqueado de balde.

A app oficial non é de código aberto. O firmware si o é, baixo a licenza MIT.

## Outras apps {#others}

Estas apps desenvólvenas outras persoas. Cada unha ten a súa propia páxina coas descargas e
a asistencia. Todas se comunican cun companion de MeshCore.

### Para enviar mensaxes {#messaging}

- [KiekR](https://kiekr.app/) é unha app de móbil para mensaxes que tamén
  fai mapas de cobertura e pode subir o que escoita a analizadores. Está en beta:
  Android en Google Play, iPhone a través de TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) é unha app de código
  aberto para Android, iOS, Windows, macOS e Linux. A súa versión web só funciona
  por USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) é unha app nativa para
  iPhone, iPad e Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) é unha app de
  escritorio para macOS, Linux e Windows. Tamén se comunica con radios
  Meshtastic e Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) pon unha interface web
  sobre meshcore-cli, así que envías mensaxes dende un navegador.

### Para unha tarefa concreta {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) rexistra cada paquete que escoita o teu
  companion xunto coa túa posición GPS. Ti camiñas ou conduces cara á orixe
  do tráfico non desexado.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  fai mapas de cobertura en Android mentres camiñas ou conduces.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) é unha app sen conexión para
  equipos de busca e rescate, con mensaxes, voz, imaxes, mapas e localizacións
  compartidas.
- Con [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) envías e les
  mensaxes dende a liña de comandos, por Bluetooth, USB ou TCP.
- A [integración con Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  conecta o teu companion a Home Assistant, por USB, Bluetooth ou TCP.

En [Proxectos](/projects/) tes máis ferramentas baseadas en MeshCore.

## Algo non funciona? {#help}

A app non atopa o teu nodo ou falla o emparellamento: consulta
[a app non atopa ou non mantén o teu nodo](/support/bluetooth/).
