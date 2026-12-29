---
title: Primeros pasos
lead: De una radio nueva a tu primer mensaje en la malla. Necesitas una pequeña radio LoRa, un ordenador para instalarle MeshCore y un teléfono o portátil para la app.
description: Instala MeshCore en tu radio desde el navegador, empareja la app, pon el preajuste de radio y la región que usa tu zona, y envía tu primer mensaje.
eyebrow: 6 pasos · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Estos pasos siguen el firmware MeshCore 1.19.0. Los nombres de los menús de la app pueden variar un poco entre versiones.

Estas palabras aparecen en cada paso:

- Una **placa** es la pequeña radio LoRa que compras. LoRa lleva mensajes cortos a larga distancia con poca energía.
- El **firmware** es el software de la placa. **Flashear** es instalarlo en ella.
- Un **nodo** es una placa que ejecuta MeshCore. El tuyo será un **companion**: el nodo desde el que escribes.
- Un **repetidor** es un nodo que reenvía mensajes de otros.

## 1. Elige una placa {#device}

Elige en la [página de dispositivos](/devices/) una placa que indique companion. La emparejas con tu teléfono o portátil por Bluetooth o USB. Algunas placas tienen pantalla y teclado propios, y funcionan sin teléfono.

Compra la versión de 868 MHz. La antena que viene en la caja sirve.

¿Tu placa ejecuta Meshtastic ahora? MeshCore lo sustituye, y los 2 no pueden hablar entre sí.

{{< callout type="warning" >}}
Conecta la antena antes de encender la radio. Si una radio LoRa transmite
sin antena, puede dañar su propio chip.
{{< /callout >}}

## 2. Instálale MeshCore {#flash}

1. Conecta la placa al ordenador con un cable USB de datos. Algunos cables solo cargan, y entonces el ordenador no ve la placa.
2. Abre el [flasher](/firmware/flasher/) en Chrome, Edge u Opera.
3. Elige tu placa, y **Companion, Bluetooth** como rol. Elige **Companion, USB** si solo la vas a usar con cable.
4. Elige **Instalación limpia** para una placa nueva y pulsa **Conectar y flashear**. En algunas placas copias un archivo a la placa en su lugar; el flasher muestra cómo.

Elige **Actualizar** cuando instales una versión más nueva más adelante. Conserva tus contactos y tu clave, que es como los demás reconocen tu nodo. Una instalación nueva borra las dos cosas.

¿Se para a medias? Mira [el flasher web no funciona](/support/flasher/).

## 3. Instala la app {#app}

La app oficial de MeshCore funciona en Android, iOS, Windows, macOS y Linux. [Apps de MeshCore](/apps/) enlaza cada versión y dice cuánto cuesta. En un ordenador también puedes usar [app.meshcore.nz](https://app.meshcore.nz) en Chrome o Edge, con un cable USB.

También nos gusta [KiekR](https://kiekr.app/), una app de mensajería para el teléfono que además traza mapas de cobertura. Está en beta. Los pasos siguientes siguen la app oficial.

## 4. Empareja tu nodo {#pair}

Enciende tu nodo, abre la app y conéctate a él por Bluetooth. Cuando
te pida un PIN:

- un nodo **con** pantalla muestra un PIN; escribe ese;
- un nodo **sin** pantalla usa `123456`.

Después ponle un nombre a tu nodo. Todos en la malla pueden verlo, así que deja fuera tu nombre completo y tu dirección, salvo que quieras compartirlos.

## 5. Pon el preajuste y la región de tu zona {#preset}

**El preajuste es obligatorio.** Fija la frecuencia y otros 3 valores de radio. Con valores distintos de los de los nodos que te rodean, no oyes nada. En los ajustes de radio de la app, elige el preajuste que usa tu zona:

{{< presets >}}

¿Tu país no está en la lista? Entonces usa **EU/UK (Narrow)**. ¿Tu preajuste no está en la app? Teclea sus valores a mano.

**Pon la región si tu zona usa una.** Una región es un código corto para la zona a la que va dirigido un mensaje, como `nl` para los Países Bajos. Un companion nuevo no tiene ninguna, y en algunas zonas los repetidores descartan un mensaje sin región. Entonces lees a los demás, pero tus propios mensajes no llegan.

1. Busca tu zona en los [ajustes recomendados](/guides/settings/), o pregunta a tu [grupo local](/community/) qué código usar.
2. Introdúcelo como región por defecto, en los ajustes experimentales de la app.

¿Tu zona no usa regiones? Déjalo vacío.

## 6. Saluda {#hello}

1. **Anúnciate.** Pulsa el botón de anuncio en la app y elige *inundación* (flood). Un *anuncio* (advert) es un mensaje corto con el nombre de tu nodo. Los repetidores reenvían un anuncio por inundación, para que gente más lejana pueda añadirte.
2. **Escribe en Public.** Este canal ya está en la app, y no necesitas contactos para usarlo. Todo el que recibe tu mensaje puede leerlo.
3. **Dale tiempo a tu lista de contactos.** Alguien aparece ahí cuando su anuncio te llega. Los repetidores envían un anuncio por inundación cada 47 horas por defecto, así que una lista vacía el primer día es normal.
4. **Añade a alguien a mano.** No hace falta esperar a un anuncio: escanea el código QR de su nodo con la app. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) muestra uno en la página de cada nodo que ha oído.
5. **Envía un mensaje privado.** Abre un contacto y escribe. La otra persona también tiene que tenerte como contacto.
6. **Añade un canal.** Toca los 3 puntos de arriba a la derecha en la app, elige *Add Channel* y luego *Join a Hashtag Channel*, y escribe el nombre. Usa `#test` para hacer pruebas. Tu [grupo local](/community/) sabe qué canales están activos cerca de ti, como `#nl`.

¿Quieres conocer a los demás en persona? Mira los [encuentros](/meetings/) cerca de ti.

## Cuando algo no funciona {#troubleshooting}

- **La app no encuentra tu nodo, o el emparejamiento falla.** Puede que la placa tenga la versión USB. Mira [Bluetooth y emparejamiento](/support/bluetooth/).
- **Tu lista de contactos sigue vacía tras 2 días.** Mira [sin nodos ni contactos](/support/no-nodes/).
- **Lees a otros, y nadie responde.** Tu región es lo primero que debes comprobar. Mira [los mensajes no llegan](/support/messages/#reach).
- **Otra cosa.** [Ayuda](/support/) tiene una página por problema, y tu [grupo local](/community/) conoce la malla de tu zona.
