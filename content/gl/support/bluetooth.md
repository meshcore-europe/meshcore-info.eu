---
title: A app non atopa ou non mantén o teu nodo
lead: 'A app de MeshCore non ve o teu nodo por Bluetooth, o emparellamento falla ou a conexión córtase unha e outra vez. Comproba primeiro o firmware: é a causa máis habitual.'
description: A app de MeshCore non atopa o teu nodo por Bluetooth? Comproba o firmware que instalaches, o código de emparellamento, o emparellamento antigo no teu móbil e o modo de rescate. Revisado co firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Esta páxina segue o firmware 1.19.0 de MeshCore.

## 1. Comproba que a placa ten o companion Bluetooth {#firmware}

Só o firmware companion para Bluetooth se comunica coa app por Bluetooth.

- **Companion USB** funciona só por cable.
- **Repetidor e servidor de sala** non teñen Bluetooth de ningún tipo. Accedes a eles
  pola malla desde o teu companion, ou por USB na
  [consola serie](/firmware/console/).

Volve instalar o firmware co [flasher](/firmware/flasher/) e escolle o companion
para Bluetooth.

## 2. O código de emparellamento {#pin}

A app pídeche un PIN. Se a placa ten pantalla, móstrao nela. Sen pantalla, o
PIN predeterminado é `123456`.

## 3. O emparellamento falla unha e outra vez {#pairing}

Pode que o teu móbil garde aínda un emparellamento antigo, por exemplo despois
de volver instalar o firmware na placa. Elimina o nodo da configuración de
Bluetooth do móbil, apaga e acende o Bluetooth, e emparella de novo.

## 4. A conexión córtase unha e outra vez {#drops}

Mantén o móbil preto do nodo. Na Heltec V3, a antena de Bluetooth integrada é
pequena e só chega a poucos metros.

## 5. Nada funciona {#rescue}

**Algunhas placas teñen un botón de usuario**, como algunhas placas RAK e a
Heltec T114. Se o mantés premido nos primeiros 8 segundos tras arrincar a
placa, o companion abre unha consola de rescate por USB. Na consola de
[flasher.meshcore.io](https://flasher.meshcore.io), `set pin <pin>` define un
novo PIN de Bluetooth e `erase` borra o dispositivo.

**Comeza de cero.** No flasher, borra a memoria flash e volve instalar o
companion para Bluetooth. Isto tamén borra a túa chave e os teus contactos. Se
a app aínda se conecta, exporta antes a túa configuración e impórtaa despois.

**Segues atascado?** Pregunta ao teu [grupo local](/community/) ou mira os
outros [problemas](/support/).
