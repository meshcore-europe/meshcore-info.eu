---
title: De webflasher wurket net
lead: Dyn browser sjocht dyn board net, of it flashen hâldt healwei op. Kontrolearje de browser, de kabel en de modus fan it board.
description: Wurket de MeshCore-webflasher net? Brûk Chrome, Edge of Opera, in datakabel, de goede poarte, DFU-modus op in nRF52-board, en op Linux tagong ta de seriële poarte. Kontrolearre mei firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Dizze side giet út fan MeshCore-firmware 1.19.0 en de flasher op dizze webside.

## 1. Brûk Chrome, Edge of Opera {#browser}

De [flasher](/firmware/flasher/) praat mei it board fia de stipe foar seriële
poarten yn dyn browser. Iepenje him yn Chrome, Edge of Opera, op in kompjûter.

## 2. Brûk in datakabel {#cable}

Guon USB-kabels kinne allinnich laden. Mei sa'n kabel krijt it board wol
stroom, mar dyn browser sjocht it nea. Besykje in oare kabel. Ferbyn it board
streekrjocht mei de kompjûter, sûnder hub.

## 3. Kies de goede poarte {#port}

As de browser om in poarte freget, helje dan de stekker fan it board derút.
Sjoch hokker rigel ferdwynt. Dat is dyn board.

## 4. Set in nRF52-board yn DFU-modus {#dfu}

Boards mei in nRF52-chip, lykas RAK en de Seeed T1000-E, nimme nije firmware
oan yn DFU-modus. Druk op [flasher.meshcore.io](https://flasher.meshcore.io)
earst op `Enter DFU mode` en flash dêrnei. Do kinst ek it UF2-bestân fan de
[flasher](/firmware/flasher/) kopiearje nei de skiif dy't it board yn
DFU-modus sjen lit.

## 5. Jou dysels op Linux tagong ta de poarte {#linux}

Op Linux kin de flasher mislearje mei `Failed to open serial port`. Dyn
brûkersaccount hat tagong ta de poarte nedich:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Boards dy't fia de eigen USB fan de chip ferbine, lykas de Heltec V4, ferskine
ynstee as `/dev/ttyACM0`. Brûk dy namme yn it kommando. Sa fynst do dynes: fier
`ls /dev/ttyACM* /dev/ttyUSB*` út mei it board ynstutsen, en nochris sûnder
board. De namme dy't ferdwynt, is dyn board.

Of foegje dysels ta oan de groep `dialout` en meld dy opnij oan.

## 6. It flashen is slagge, mar it board start net {#erase}

Druk op [flasher.meshcore.io](https://flasher.meshcore.io) op `Erase Flash`
en flash dan opnij. Dêrmei wiskest do ek de kaai en de kontakten fan de node.

**Kom'st der noch net út?** Freegje it dyn [pleatslike groep](/community/), of
sjoch by de oare [problemen](/support/).
