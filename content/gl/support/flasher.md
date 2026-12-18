---
title: O flasher web non funciona
lead: O navegador non ve a túa placa, ou a gravación párase a metade. Revisa o navegador, o cable e o modo da placa.
description: O flasher web de MeshCore non funciona? Usa Chrome, Edge ou Opera, un cable de datos, o porto correcto, o modo DFU nunha placa nRF52 e, en Linux, acceso ao porto serie. Comprobado co firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Esta páxina segue o firmware 1.19.0 de MeshCore e o flasher deste sitio.

## 1. Usa Chrome, Edge ou Opera {#browser}

O [flasher](/firmware/flasher/) comunícase coa placa a través do soporte de
porto serie do teu navegador. Ábreo en Chrome, Edge ou Opera, nun ordenador.

## 2. Usa un cable de datos {#cable}

Algúns cables USB só serven para cargar. Cun deses, a placa recibe
corrente, pero o navegador nunca a ve. Proba outro cable e conéctaa
directamente ao ordenador, sen hub.

## 3. Escolle o porto correcto {#port}

Cando o navegador che pida un porto, desconecta a placa e mira que entrada
desaparece. Esa é a túa placa.

## 4. Pon unha placa nRF52 en modo DFU {#dfu}

As placas cun chip nRF52, como RAK e a Seeed T1000-E, reciben o firmware novo
en modo DFU. En [flasher.meshcore.io](https://flasher.meshcore.io), preme
primeiro `Enter DFU mode` e despois grava. Tamén podes copiar o ficheiro UF2
do [flasher](/firmware/flasher/) na unidade que mostra a placa en modo DFU.

## 5. En Linux, dáte acceso ao porto {#linux}

En Linux, o flasher pode fallar con `Failed to open serial port`. O teu
usuario necesita acceso ao porto:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

As placas que se conectan polo USB do propio chip, como a Heltec V4, aparecen
en cambio como `/dev/ttyACM0`. Usa ese nome no comando. Para saber cal é a túa, executa
`ls /dev/ttyACM* /dev/ttyUSB*` coa placa conectada e outra vez sen ela. O
nome que desaparece é a túa placa.

Ou engádete ao grupo `dialout` e volve iniciar sesión.

## 6. A gravación funcionou, pero a placa non arranca {#erase}

En [flasher.meshcore.io](https://flasher.meshcore.io), preme `Erase Flash` e
despois grava de novo. Isto tamén borra a chave e os contactos do nodo.

**Segues atascado?** Pregunta ao teu [grupo local](/community/) ou consulta os
outros [problemas](/support/).
