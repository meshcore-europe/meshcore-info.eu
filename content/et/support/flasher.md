---
title: Veebipõhine flasher ei tööta
lead: Brauser ei näe sinu plaati või püsivara kirjutamine katkeb poole pealt. Kontrolli brauserit, kaablit ja plaadi režiimi.
description: MeshCore'i veebipõhine flasher ei tööta? Kasuta Chrome'i, Edge'i või Operat, andmekaablit ja õiget porti. nRF52 plaadil lülita sisse DFU-režiim, Linuxis anna endale ligipääs jadapordile. Kontrollitud püsivara 1.19.0 põhjal.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

See leht põhineb MeshCore'i püsivaral 1.19.0 ja selle saidi flasheril.

## 1. Kasuta Chrome'i, Edge'i või Operat {#browser}

[Flasher](/firmware/flasher/) suhtleb plaadiga brauseri jadapordi toe kaudu.
Ava see arvutis Chrome'is, Edge'is või Operas.

## 2. Kasuta andmekaablit {#cable}

Mõni USB-kaabel ainult laeb. Sellise kaabliga saab plaat toidet, aga brauser
ei näe seda kunagi. Proovi teist kaablit ja ühenda plaat otse arvutiga, ilma
jaoturita.

## 3. Vali õige port {#port}

Kui brauser küsib porti, ühenda plaat lahti ja vaata, milline kirje kaob.
See ongi sinu plaat.

## 4. Lülita nRF52-plaat DFU-režiimi {#dfu}

nRF52-kiibiga plaadid, näiteks RAK ja Seeed T1000-E, võtavad uue püsivara
vastu DFU-režiimis. Vajuta saidil [flasher.meshcore.io](https://flasher.meshcore.io)
kõigepealt `Enter DFU mode` ja kirjuta siis püsivara. Võid ka kopeerida
[flasherist](/firmware/flasher/) UF2-faili kettale, mille plaat DFU-režiimis
kuvab.

## 5. Anna endale Linuxis ligipääs pordile {#linux}

Linuxis võib flasher anda vea `Failed to open serial port`. Sinu kasutajal
peab olema pordile ligipääs:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Plaadid, mis ühenduvad kiibi enda USB kaudu, näiteks Heltec V4, kuvatakse
hoopis nimega `/dev/ttyACM0`. Kasuta käsus seda nime. Oma pordi leidmiseks
käivita `ls /dev/ttyACM* /dev/ttyUSB*`, kui plaat on ühendatud, ja siis uuesti
ilma plaadita. Nimi, mis kaob, ongi sinu plaat.

Teine võimalus: lisa end gruppi `dialout` ja logi uuesti sisse.

## 6. Püsivara on peal, aga plaat ei käivitu {#erase}

Vajuta saidil [flasher.meshcore.io](https://flasher.meshcore.io) nuppu
`Erase Flash` ja kirjuta püsivara uuesti. See kustutab ka sõlme võtme ja
kontaktid.

**Ikka ei õnnestu?** Küsi oma [kohalikult grupilt](/community/) või vaata
teisi [probleeme](/support/).
