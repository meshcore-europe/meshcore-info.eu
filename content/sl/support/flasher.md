---
title: Spletni zapisovalnik ne deluje
lead: Brskalnik ne zazna tvoje plošče ali pa se zapisovanje ustavi na pol poti. Preveri brskalnik, kabel in način delovanja plošče.
description: Spletni zapisovalnik za MeshCore ne deluje? Uporabi Chrome, Edge ali Opero, podatkovni kabel in pravi port. Ploščo nRF52 preklopi v način DFU, na Linuxu pa si zagotovi dostop do serijskih portov. Preverjeno z vdelano programsko opremo 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Ta stran velja za vdelano programsko opremo MeshCore 1.19.0 in zapisovalnik na tej strani.

## 1. Uporabi Chrome, Edge ali Opero {#browser}

[Zapisovalnik](/firmware/flasher/) se s ploščo poveže prek podpore za serijske
porte v tvojem brskalniku. Odpri ga na računalniku, v Chromu, Edgeu ali Operi.

## 2. Uporabi podatkovni kabel {#cable}

Nekateri kabli USB so samo za polnjenje. Pri takem kablu plošča dobi napajanje,
brskalnik pa je ne zazna. Poskusi z drugim kablom. Ploščo priklopi neposredno
na računalnik, brez razdelilnika.

## 3. Izberi pravi port {#port}

Ko te brskalnik vpraša za port, odklopi ploščo in poglej, kateri vnos izgine.
To je tvoja plošča.

## 4. Ploščo nRF52 preklopi v način DFU {#dfu}

Plošče s čipom nRF52, na primer RAK in Seeed T1000-E, sprejmejo novo vdelano
programsko opremo v načinu DFU. Na [flasher.meshcore.io](https://flasher.meshcore.io)
najprej pritisni `Enter DFU mode`, nato zapiši. Datoteko UF2 iz
[zapisovalnika](/firmware/flasher/) lahko tudi prekopiraš na pogon, ki ga plošča
pokaže v načinu DFU.

## 5. Na Linuxu si dodeli dostop do porta {#linux}

Na Linuxu zapisovalnik lahko javi napako `Failed to open serial port`.
Tvoj uporabnik potrebuje dostop do porta:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Plošče, ki se povežejo prek USB-ja samega čipa, na primer Heltec V4, se
namesto tega pokažejo kot `/dev/ttyACM0`. V ukazu uporabi to ime. Ime svoje
plošče najdeš tako, da zaženeš `ls /dev/ttyACM* /dev/ttyUSB*` s priklopljeno
ploščo in nato še brez nje. Ime, ki izgine, je tvoja plošča.

Lahko pa se dodaš v skupino `dialout` in se znova prijaviš.

## 6. Zapisovanje je uspelo, a plošča se ne zažene {#erase}

Na [flasher.meshcore.io](https://flasher.meshcore.io) pritisni `Erase Flash`
in nato znova zapiši. S tem izbrišeš tudi ključ vozlišča in stike.

**Še vedno ne gre?** Vprašaj svojo [lokalno skupino](/community/) ali si oglej
druge [težave](/support/).
