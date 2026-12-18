---
title: Il-web flasher ma jaħdimx
lead: Il-browser ma jarax il-board tiegħek, jew il-flashing jieqaf f'nofs triqtu. Iċċekkja l-browser, il-kejbil u l-mod tal-board.
description: Il-web flasher ta' MeshCore ma jaħdimx? Uża Chrome, Edge jew Opera, kejbil tad-data, il-port it-tajjeb, il-mod DFU fuq board nRF52, u fuq Linux aċċess għall-port serjali. Iċċekkjat mal-firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Din il-paġna hija bbażata fuq il-firmware ta' MeshCore 1.19.0 u fuq il-flasher ta' dan is-sit.

## 1. Uża Chrome, Edge jew Opera {#browser}

Il-[flasher](/firmware/flasher/) jitkellem mal-board permezz tas-sapport tal-port serjali tal-browser tiegħek.
Iftħu f'Chrome, Edge jew Opera, fuq kompjuter.

## 2. Uża kejbil tad-data {#cable}

Xi kejbils USB jiċċarġjaw biss. B'wieħed minnhom, il-board tieħu l-enerġija iżda
l-browser qatt ma jaraha. Ipprova kejbil ieħor, u qabbad il-board dritt mal-kompjuter,
mingħajr hub.

## 3. Agħżel il-port it-tajjeb {#port}

Meta l-browser jitolbok tagħżel port, aqla' l-board u ara liema entrata tisparixxi.
Dik hija l-board tiegħek.

## 4. Poġġi board nRF52 fil-mod DFU {#dfu}

Boards b'ċippa nRF52, bħal RAK u s-Seeed T1000-E, jirċievu firmware ġdid fil-mod DFU.
Fuq [flasher.meshcore.io](https://flasher.meshcore.io), l-ewwel agħfas `Enter DFU mode`,
imbagħad agħmel il-flashing. Tista' wkoll tikkopja l-fajl UF2 mill-[flasher](/firmware/flasher/)
fuq id-drive li l-board turi fil-mod DFU.

## 5. Fuq Linux, agħti lilek innifsek aċċess għall-port {#linux}

Fuq Linux, il-flasher jista' jfalli bil-messaġġ `Failed to open serial port`. L-utent tiegħek
jeħtieġ aċċess għall-port:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Il-boards li jaqbdu mal-USB taċ-ċippa stess, bħall-Heltec V4, minflok jidhru
bħala `/dev/ttyACM0`. Uża dak l-isem fil-kmand. Biex issib l-isem tal-board tiegħek, ħaddem
`ls /dev/ttyACM* /dev/ttyUSB*` bil-board imqabbda, u erġa' ħaddmu mingħajrha.
L-isem li jisparixxi huwa tal-board tiegħek.

Jew żid lilek innifsek mal-grupp `dialout` u erġa' idħol fil-kont.

## 6. Il-flashing irnexxa, iżda l-board ma tibdiex {#erase}

Fuq [flasher.meshcore.io](https://flasher.meshcore.io), agħfas `Erase Flash`,
imbagħad erġa' agħmel il-flashing. Dan iħassar ukoll iċ-ċavetta u l-kuntatti tan-node.

**Għadek imwaħħal?** Staqsi lill-[grupp lokali tiegħek](/community/), jew ara l-[problemi](/support/)
l-oħra.
