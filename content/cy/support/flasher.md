---
title: Dydy'r fflachiwr gwe ddim yn gweithio
lead: Dydy'r porwr ddim yn gweld dy fwrdd, neu mae'r fflachio'n stopio hanner ffordd. Gwiria'r porwr, y cebl a modd y bwrdd.
description: Fflachiwr gwe MeshCore ddim yn gweithio? Defnyddia Chrome, Edge neu Opera, cebl data, y porth cywir, modd DFU ar fwrdd nRF52, ac ar Linux fynediad i'r porth cyfresol. Wedi'i wirio yn erbyn cadarnwedd 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Mae'r dudalen hon yn dilyn cadarnwedd MeshCore 1.19.0 a'r fflachiwr ar y wefan hon.

## 1. Defnyddia Chrome, Edge neu Opera {#browser}

Mae'r [fflachiwr](/firmware/flasher/) yn siarad â'r bwrdd drwy'r porth cyfresol
yn dy borwr. Agora'r fflachiwr yn Chrome, Edge neu Opera, ar gyfrifiadur.

## 2. Defnyddia gebl data {#cable}

Mae rhai ceblau USB yn gwefru yn unig. Gydag un o'r rheini, mae'r bwrdd yn cael
pŵer, ond dydy'r porwr byth yn ei weld. Rho gynnig ar gebl arall. Cysyllta'n
syth â'r cyfrifiadur, heb hwb.

## 3. Dewisa'r porth cywir {#port}

Pan fydd y porwr yn gofyn am borth, datgysyllta'r bwrdd a gwylia pa gofnod sy'n
diflannu. Hwnnw yw dy fwrdd di.

## 4. Rho fwrdd nRF52 yn y modd DFU {#dfu}

Mae byrddau â sglodyn nRF52, fel RAK a'r Seeed T1000-E, yn derbyn cadarnwedd
newydd yn y modd DFU. Ar [flasher.meshcore.io](https://flasher.meshcore.io),
pwysa `Enter DFU mode` yn gyntaf, ac yna fflachia. Gelli di hefyd gopïo'r ffeil
UF2 o'r [fflachiwr](/firmware/flasher/) i'r gyriant mae'r bwrdd yn ei ddangos
yn y modd DFU.

## 5. Ar Linux, rho fynediad i'r porth i ti dy hun {#linux}

Ar Linux, gall y fflachiwr fethu gyda `Failed to open serial port`. Mae angen
mynediad i'r porth ar dy ddefnyddiwr:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Mae byrddau sy'n cysylltu drwy USB y sglodyn ei hun, fel y Heltec V4, yn
ymddangos fel `/dev/ttyACM0` yn lle hynny. Defnyddia'r enw hwnnw yn y gorchymyn.
I ddod o hyd i dy un di, rheda `ls /dev/ttyACM* /dev/ttyUSB*` gyda'r bwrdd wedi'i
blygio i mewn, ac eto hebddo. Yr enw sy'n diflannu yw dy fwrdd di.

Neu ychwanega dy hun at y grŵp `dialout` a mewngofnoda eto.

## 6. Fe fflachiodd, ond dydy'r bwrdd ddim yn cychwyn {#erase}

Ar [flasher.meshcore.io](https://flasher.meshcore.io), pwysa `Erase Flash`, ac
yna fflachia eto. Mae hyn hefyd yn dileu allwedd a chysylltiadau'r nod.

**Dal yn sownd?** Gofynna i dy [grŵp lleol](/community/), neu edrych ar y
[problemau](/support/) eraill.
