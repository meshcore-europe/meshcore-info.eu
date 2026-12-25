---
title: La app no encuentra tu nodo o pierde la conexión
lead: 'La app de MeshCore no ve tu nodo por Bluetooth, el emparejamiento falla o la conexión se corta una y otra vez. Revisa primero el firmware: es la causa más habitual.'
description: ¿La app de MeshCore no encuentra tu nodo por Bluetooth? Revisa el firmware que has flasheado, el código de emparejamiento, el emparejamiento antiguo en tu móvil y el modo de rescate. Comprobado con el firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Esta página se basa en el firmware 1.19.0 de MeshCore.

## 1. Comprueba que flasheaste el companion Bluetooth {#firmware}

Solo el firmware companion para Bluetooth se comunica con la app por Bluetooth.

- **Companion USB** funciona únicamente por cable.
- **Repetidor y room server** no tienen Bluetooth en absoluto. Accedes a ellos
  a través de la malla desde tu companion, o por USB en la
  [consola serie](/firmware/console/).

Vuelve a flashear con el [flasher](/firmware/flasher/) y elige el companion
para Bluetooth.

## 2. El código de emparejamiento {#pin}

La app te pide un PIN. Una placa con pantalla lo muestra. Sin pantalla, el PIN
por defecto es `123456`.

## 3. El emparejamiento falla una y otra vez {#pairing}

Puede que tu móvil aún guarde un emparejamiento antiguo, por ejemplo después de
volver a flashear la placa. Elimina el nodo de los ajustes de Bluetooth del
móvil, apaga y enciende el Bluetooth y vuelve a emparejarlo.

## 4. La conexión se corta una y otra vez {#drops}

Mantén el móvil cerca del nodo. En la Heltec V3, la antena Bluetooth integrada
es pequeña y solo alcanza pocos metros.

## 5. Nada funciona {#rescue}

**Algunas placas tienen un botón de usuario**, como algunas placas RAK y la
Heltec T114. Mantenlo pulsado durante los primeros 8 segundos tras arrancar la
placa. Así el companion abre una consola de rescate por USB. En la consola de
[flasher.meshcore.io](https://flasher.meshcore.io), `set pin <pin>` establece un
nuevo PIN de Bluetooth y `erase` borra el dispositivo.

**Empieza de cero.** En el flasher, borra la memoria flash y vuelve a flashear
el companion para Bluetooth. Así también borras tu clave y tus contactos. Si la
app aún se conecta, exporta primero tus ajustes e impórtalos después.

**¿Sigues atascado?** Pregunta a tu [grupo local](/community/) o consulta los
otros [problemas](/support/).
