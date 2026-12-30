---
title: Primeros pasos
lead: De una radio nueva a tu primer mensaje en la malla. Necesitas una pequeña radio LoRa, un ordenador para instalarle MeshCore y un teléfono o portátil para la app.
description: Instala MeshCore en tu radio desde el navegador, empareja la app, pon el preajuste de radio y la región que usa tu zona, y envía tu primer mensaje.
eyebrow: 6 pasos · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Estos pasos están escritos para el firmware MeshCore 1.19.0. En tu versión de la app, los menús pueden llamarse de forma un poco distinta.

Estas palabras aparecen en cada paso:

- Una **placa** es el pequeño aparato LoRa que compras. LoRa es una técnica de radio que envía mensajes cortos a larga distancia y gasta poca energía.
- El **firmware** es el software que funciona en la placa. Instalarlo en ella se llama **flashear**.
- Un **nodo** es una placa con MeshCore. El nodo con el que envías tus propios mensajes se llama **companion**.
- Un **repetidor** es un nodo que reenvía los mensajes de otros.

## 1. Elige una placa {#device}

En la [página de dispositivos](/devices/) pone para qué sirve cada placa. Elige una que indique companion. La emparejas con tu teléfono o portátil por Bluetooth o USB. También hay placas con pantalla y teclado propios, y con esas no necesitas teléfono.

Compra la versión para 868 MHz. Con la antena que viene en la caja puedes empezar sin problema.

¿Tu placa tiene Meshtastic ahora? Entonces lo cambias por MeshCore. Después ya no puedes hablar con nodos de Meshtastic.

{{< callout type="warning" >}}
Conecta siempre primero la antena y enciende la placa solo después. Si una radio LoRa transmite sin antena, el chip se puede estropear.
{{< /callout >}}

## 2. Instálale MeshCore {#flash}

1. Conecta la placa al ordenador con un cable USB. Si tu ordenador no ve la placa, prueba con otro cable. Algunos cables solo sirven para cargar.
2. Abre el [flasher](/firmware/flasher/) en Chrome, Edge u Opera.
3. Elige tu placa y luego el rol **Companion, Bluetooth**. Si solo la vas a usar con cable, elige **Companion, USB**.
4. Con una placa nueva, elige **Instalación limpia** y pulsa **Conectar y flashear**. En algunas placas copias tú un archivo a la placa. El flasher te enseña entonces cómo se hace.

Si más adelante quieres una versión más nueva, elige **Actualizar**. Así conservas tus contactos y también la clave por la que los demás reconocen tu nodo. Con una instalación limpia pierdes las dos cosas.

Si no funciona, mira [el flasher web no funciona](/support/flasher/).

## 3. Instala la app {#app}

La app oficial de MeshCore existe para Android, iOS, Windows, macOS y Linux. En [Apps de MeshCore](/apps/) están todas las versiones y lo que cuestan. En un ordenador no tienes que instalar nada: abre [app.meshcore.nz](https://app.meshcore.nz) en Chrome o Edge y conecta tu nodo con un cable USB.

También nos gusta [KiekR](https://kiekr.app/). Con esa app envías mensajes y ves en un mapa dónde tienes cobertura. KiekR sigue en beta y es solo para el teléfono. Los pasos siguientes tratan de la app oficial.

## 4. Empareja tu nodo {#pair}

Enciende tu nodo, abre la app y conéctate por Bluetooth. Si la app te pide un PIN, lo ves en la pantalla de tu nodo. Si tu nodo no tiene pantalla, es `123456`.

Luego ponle un nombre a tu nodo. Todos en la malla ven ese nombre, así que mejor no uses tu nombre completo ni tu dirección.

## 5. Pon tu preajuste y tu región {#preset}

Tu radio tiene que usar los mismos valores que los nodos que te rodean; si no, no oyes nada. Para eso están los **preajustes**: con 1 elección quedan bien todos los valores. En los ajustes de radio de la app, elige el preajuste que se usa cerca de ti.

{{< presets >}}

Si tu país no está en la lista, elige **EU/UK (Narrow)**. Si tu preajuste no aparece en la app, también puedes escribir los valores tú.

En algunas zonas necesitas además una **región**. Es un código corto para la zona a la que debe llegar tu mensaje, como `nl` para los Países Bajos. Un companion nuevo todavía no tiene ninguna. Entonces puedes leer lo que escriben los demás, pero los repetidores que miran la región no reenvían tus mensajes.

1. Busca tu zona en los [ajustes recomendados](/guides/settings/), o pregunta a tu [grupo local](/community/) qué código necesitas.
2. Escribe ese código en la app como región por defecto. El campo está en los ajustes experimentales.

Si cerca de ti no se usan regiones, deja el campo vacío.

## 6. Saluda {#hello}

1. **Haz saber que estás ahí.** Pulsa el botón de anuncio en la app y elige *inundación* (flood). Un *anuncio* (advert) es un mensaje corto con el nombre de tu nodo. Los repetidores lo reenvían, para que también pueda añadirte gente más lejana.
2. **Escribe algo en Public.** Ese canal ya está en tu app. No necesitas contactos, y todo el que recibe tu mensaje puede leerlo.
3. **Dale un poco de tiempo a tu lista de contactos.** Solo ves a alguien cuando has recibido un anuncio de su nodo. Los repetidores envían uno cada 47 horas por defecto, así que el primer día tu lista puede seguir vacía.
4. **Añade tú a alguien.** También se puede sin anuncio: escanea con la app el código QR de su nodo. En [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) está en la página de cada nodo que se ha oído allí.
5. **Envía un mensaje privado.** Abre un contacto y escribe tu mensaje. La otra persona también tiene que tenerte como contacto.
6. **Añade un canal.** Toca los 3 puntos de arriba a la derecha, elige *Añadir canal* y luego *Unirse a un canal hashtag*, y escribe el nombre. Para una prueba, usa `#test`. Tu [grupo local](/community/) sabe qué canales hay cerca de ti, como `#nl`.

¿Te gustaría conocer a los demás en persona? Mira si hay un [encuentro](/meetings/) cerca de ti.

## Cuando algo no funciona {#troubleshooting}

- **La app no encuentra tu nodo, o el emparejamiento falla.** Quizá has puesto la versión USB en tu placa. Sigue leyendo en [Bluetooth y emparejamiento](/support/bluetooth/).
- **Tu lista de contactos sigue vacía después de 2 días.** Sigue leyendo en [sin nodos ni contactos](/support/no-nodes/).
- **Lees a otros, pero nadie responde.** Mira primero si tu región es la correcta. Sigue leyendo en [los mensajes no llegan](/support/messages/#reach).
- **Otra cosa.** En [Ayuda](/support/) hay una página para cada problema, y tu [grupo local](/community/) conoce la malla de tu zona.
