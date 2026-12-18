---
title: El flasheador web no funciona
lead: El navegador no detecta tu placa, o el flasheo se detiene a mitad. Revisa el navegador, el cable y el modo de la placa.
description: ¿No funciona el flasheador web de MeshCore? Usa Chrome, Edge u Opera, un cable de datos, el puerto correcto, el modo DFU en una placa nRF52 y, en Linux, acceso al puerto serie. Comprobado con el firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Esta página se basa en el firmware 1.19.0 de MeshCore y en el flasheador de este sitio.

## 1. Usa Chrome, Edge u Opera {#browser}

El [flasheador](/firmware/flasher/) se comunica con la placa mediante el soporte
de puerto serie de tu navegador. Ábrelo en Chrome, Edge u Opera, en un ordenador.

## 2. Usa un cable de datos {#cable}

Algunos cables USB solo sirven para cargar. Con uno de ellos, la placa recibe
corriente, pero el navegador nunca la detecta. Prueba otro cable y conéctalo
directamente al ordenador, sin hub.

## 3. Elige el puerto correcto {#port}

Cuando el navegador te pida un puerto, desconecta la placa y fíjate en qué
entrada desaparece. Esa es tu placa.

## 4. Pon la placa nRF52 en modo DFU {#dfu}

Las placas con chip nRF52, como las RAK y la Seeed T1000-E, aceptan el firmware
nuevo en modo DFU. En [flasher.meshcore.io](https://flasher.meshcore.io), pulsa
primero `Enter DFU mode` y después flashea. También puedes copiar el archivo UF2
del [flasheador](/firmware/flasher/) a la unidad que la placa muestra en modo DFU.

## 5. En Linux, date acceso al puerto {#linux}

En Linux, el flasheador puede fallar con `Failed to open serial port`. Tu
usuario necesita acceso al puerto:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Las placas que se conectan por el USB del propio chip, como la Heltec V4,
aparecen en cambio como `/dev/ttyACM0`. Usa ese nombre en el comando. Para saber
cuál es el tuyo, ejecuta `ls /dev/ttyACM* /dev/ttyUSB*` con la placa conectada y
otra vez sin ella. El nombre que desaparece es el de tu placa.

O añádete al grupo `dialout` y vuelve a iniciar sesión.

## 6. El flasheo terminó, pero la placa no arranca {#erase}

En [flasher.meshcore.io](https://flasher.meshcore.io), pulsa `Erase Flash` y
vuelve a flashear. Así también borras la clave y los contactos del nodo.

**¿Sigues atascado?** Pregunta a tu [grupo local](/community/) o consulta los
otros [problemas](/support/).
