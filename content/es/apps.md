---
title: Apps de MeshCore
lead: Encuentra la app de MeshCore para tu móvil o tu ordenador. La app oficial funciona en Android, iOS, Windows, macOS y Linux, y también en el navegador.
description: Qué app de MeshCore funciona en tu móvil o tu ordenador. La app oficial para Android, iOS, Windows, macOS, Linux y la web, lo que cuesta, y otras apps como KiekR. Revisado con la app 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Esta página se basa en la app oficial de MeshCore 1.52.0, revisada el 2 de diciembre
de 2026, y en el firmware de MeshCore 1.19.0.

La app se comunica con tu propia radio, el *companion*: el nodo desde el que
envías mensajes. Sin un companion, la app no tiene por dónde enviar nada. Elige
en la [página de dispositivos](/devices/) una placa que indique companion.

## La app oficial {#official}

Liam Cottle desarrolla la app oficial de MeshCore. La misma app funciona en
todas las plataformas. En [meshcore.io](https://meshcore.io) encuentras enlaces
a todas las versiones.

| Plataforma | Dónde conseguirla |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), o el APK de [la página de descargas](https://files.liamcottle.net/MeshCore/) |
| iPhone y iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 o posterior |
| Windows, macOS, Linux | [La página de descargas](https://files.liamcottle.net/MeshCore/) |
| Navegador | [app.meshcore.nz](https://app.meshcore.nz) en Chrome o Edge, sin instalar nada |

Tu móvil se conecta al companion por Bluetooth. La app web se conecta mediante
un cable USB. Graba el firmware de companion que corresponda: el
[flasher](/firmware/flasher/) ofrece uno para Bluetooth y otro para USB.
[Primeros pasos](/get-started/) te lleva de una placa nueva a tu primer mensaje.

## Cuánto cuesta {#cost}

La app es gratuita, y para enviar mensajes no tienes que comprar nada. En
Android e iOS, una compra dentro de la app elimina el tiempo de espera cuando
gestionas un repetidor o un room server por radio. En las versiones de Windows
y macOS viene desbloqueada gratis.

La app oficial no es de código abierto. El firmware sí lo es, con licencia MIT.

## Otras apps {#others}

Otros desarrolladores crean estas apps. Cada una tiene su propia página con las
descargas y el soporte. Todas se comunican con un companion de MeshCore.

### Para enviar mensajes {#messaging}

- [KiekR](https://kiekr.app/) es una app de móvil para mensajería. También crea
  mapas de cobertura y puede subir lo que escucha a analizadores. Está en beta:
  Android en Google Play, iPhone a través de TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) es una app de código
  abierto para Android, iOS, Windows, macOS y Linux. Su versión web solo
  funciona por USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) es una app nativa para
  iPhone, iPad y Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) es una app de
  escritorio para macOS, Linux y Windows. También se comunica con radios de
  Meshtastic y Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) añade una interfaz web sobre
  meshcore-cli, así envías mensajes desde un navegador.

### Para una tarea concreta {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) registra cada paquete que escucha tu
  companion junto con tu posición GPS. Luego vas a pie o en coche hacia el origen
  del tráfico no deseado.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  crea mapas de cobertura en Android mientras vas a pie o en coche.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) es una app sin conexión
  para equipos de búsqueda y rescate, con mensajes, voz, imágenes, mapas y
  ubicaciones compartidas.
- Con [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) envías y lees
  mensajes desde la línea de comandos, por Bluetooth, USB o TCP.
- La [integración de Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  conecta tu companion a Home Assistant, por USB, Bluetooth o TCP.

En [Proyectos](/projects/) encuentras más herramientas basadas en MeshCore.

## ¿Algo no funciona? {#help}

Si la app no encuentra tu nodo o falla el emparejamiento, consulta
[la app no encuentra o no mantiene tu nodo](/support/bluetooth/).
