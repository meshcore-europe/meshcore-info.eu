---
title: Configura un room server
lead: Un room server es un tablón de mensajes para tu zona. Quien estaba fuera de alcance entra más tarde y recibe las publicaciones que se perdió.
description: 'Configura un room server de MeshCore: flashéalo, ajusta su preajuste, su nombre y sus contraseñas, colócalo donde le llegue la malla y entra desde la app. Comprobado con el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Esta página sigue el firmware 1.19.0 de MeshCore.

Un mensaje de canal solo llega a quienes están al alcance en ese momento. Un
room server guarda las publicaciones. Cuando entras, te envía las que te
perdiste, hasta las 32 últimas. Un grupo local lo usa para avisos y actas de
reuniones.

## Qué debes saber antes {#limits}

- **Guarda las publicaciones solo en memoria.** Un reinicio o un corte de luz las borra. Ponlo en una alimentación estable.
- **No repite por defecto.** Para eso, pon un [repetidor](/repeater-guide/) en una placa aparte.
- **Una publicación admite hasta 151 bytes**, algo menos que un mensaje de texto.

## 1. Flashéalo {#flash}

Sirve cualquier placa de la [página de dispositivos](/devices/) que indique
room server. Abre el [flasher](/firmware/flasher/), elige tu placa y selecciona
**Room server**.

El firmware de MeshCore funciona en placas LoRa, no en un ordenador Raspberry
Pi. Su código fuente incluye una versión de room server para la Raspberry Pi
Pico W, una pequeña placa con microcontrolador.

## 2. Configúralo por USB {#setup}

Deja la placa en el cable USB. Abre la [consola serie](/firmware/console/) en Chrome, Edge u Opera, y teclea estos comandos:

| Qué | Comando |
| --- | --- |
| El preajuste de tu zona | `set radio <freq>,<bw>,<sf>,<cr>` |
| Su nombre | `set name <name>` |
| Contraseña de administrador | `password <new password>` |
| Contraseña para entrar | `set guest.password <password>` |
| Su posición, opcional | `set lat <lat>` y `set lon <lon>` |
| Reiniciar | `reboot` |

En [Ajustes recomendados](/guides/settings/) están los valores del preajuste de cada zona.
Sin el preajuste correcto, el room server no oye la mesh.

**Cambia la contraseña de administrador.** Al principio es `password`, y quien entra
con ella se convierte en administrador. Desde la 1.19 tiene que ser distinta de la contraseña para
entrar.

**Elige la contraseña para entrar.** La mayoría de las builds empiezan con `hello`; `get
guest.password` muestra la tuya. Quien la conoce puede leer y publicar. Dásela
a las personas que quieres en la sala.

**Deja que otros lean sin contraseña**, si quieres: con `set allow.read.only on`
cualquiera puede entrar a leer, pero no a publicar. Viene desactivado, y entonces una contraseña incorrecta
no recibe respuesta.

## 3. Colócalo {#place}

Ponlo donde lo oiga un repetidor de la malla. Envía un anuncio por inundación
cada 47 horas, para que otros puedan añadirlo. Escribe `advert` una vez después
de colocarlo, así nadie tiene que esperar tanto.

## 4. Entra desde la app {#login}

1. Busca el room server en tus contactos. Aparece cuando te ha llegado su
   anuncio.
2. Ábrelo y entra con la contraseña para entrar.
3. Las publicaciones que te perdiste llegan una a una. Escribe una publicación
   como un mensaje en un chat.

Con la contraseña de administrador también accedes a sus ajustes. Entonces lo
gestionas por radio, con los mismos comandos que por USB. Algunos comandos solo
funcionan por USB, como `set freq` y `erase`.

Con `room.post <text>` publicas un mensaje en nombre del propio room server,
por ejemplo un aviso.

En [Comandos CLI](/guides/cli/) tienes todos los comandos, con lo que hace cada
uno y su valor de fábrica.
