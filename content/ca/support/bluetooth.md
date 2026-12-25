---
title: L'app no troba el teu node o en perd la connexió
lead: 'L''app de MeshCore no veu el teu node per Bluetooth, la vinculació falla o la connexió es talla una vegada i una altra. Comprova primer el firmware: és la causa més habitual.'
description: L'app de MeshCore no troba el teu node per Bluetooth? Comprova el firmware que hi has carregat, el codi de vinculació, la vinculació antiga del mòbil i el mode de rescat. Revisat amb el firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Aquesta pàgina segueix el firmware 1.19.0 de MeshCore.

## 1. Comprova que la placa té el companion Bluetooth {#firmware}

Només el firmware companion per a Bluetooth es comunica amb l'app per Bluetooth.

- **Companion USB** només funciona amb cable.
- **Repetidor i room server** no tenen Bluetooth de cap mena. Hi accedeixes per la malla
  des del teu companion, o per USB a la
  [consola sèrie](/firmware/console/).

Torna a carregar el firmware amb el [flasher](/firmware/flasher/) i tria el
companion per a Bluetooth.

## 2. El codi de vinculació {#pin}

L'app et demana un PIN. Si la placa té pantalla, el mostra; si no en té, el
PIN per defecte és `123456`.

## 3. La vinculació falla una vegada i una altra {#pairing}

Potser el mòbil encara guarda una vinculació antiga, per exemple si has tornat
a carregar la placa. Elimina el node de la configuració Bluetooth del mòbil,
apaga i encén el Bluetooth i torna a vincular-lo.

## 4. La connexió es talla una vegada i una altra {#drops}

Mantén el mòbil a prop del node. L'antena Bluetooth integrada del Heltec V3 és
petita i només arriba a pocs metres.

## 5. Res no funciona {#rescue}

**Algunes plaques tenen un botó d'usuari**, com algunes plaques RAK i el Heltec
T114. Si el mantens premut durant els primers 8 segons després d'engegar la
placa, el companion obre una consola de rescat per USB. A la consola de
[flasher.meshcore.io](https://flasher.meshcore.io), amb `set pin <pin>` poses
un PIN de Bluetooth nou i amb `erase` esborres el dispositiu.

**Comença de zero.** Al flasher, esborra la memòria flash i torna a carregar el
companion per a Bluetooth. Així també esborres la teva clau i els teus
contactes: si l'app encara s'hi connecta, exporta primer la configuració i
importa-la després.

**Encara no te'n surts?** Pregunta al teu [grup local](/community/) o consulta
els altres [problemes](/support/).
