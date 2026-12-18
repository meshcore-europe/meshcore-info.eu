---
title: Web flasher ne radi
lead: Preglednik ne vidi tvoju pločicu ili se flashanje prekine na pola. Provjeri preglednik, kabel i način rada pločice.
description: MeshCore web flasher ne radi? Koristi Chrome, Edge ili Operu, podatkovni kabel, pravi port, DFU način na nRF52 pločici, a na Linuxu pristup serijskom portu. Provjereno s firmwareom 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Ova stranica prati MeshCore firmware 1.19.0 i flasher na ovom webu.

## 1. Koristi Chrome, Edge ili Operu {#browser}

[Flasher](/firmware/flasher/) komunicira s pločicom preko podrške za serijski
port u tvom pregledniku. Otvori ga u Chromeu, Edgeu ili Operi, na računalu.

## 2. Koristi podatkovni kabel {#cable}

Neki USB kabeli služe samo za punjenje. S takvim kabelom pločica dobiva
napajanje, ali je preglednik nikad ne vidi. Probaj drugi kabel i spoji pločicu
izravno na računalo, bez huba.

## 3. Odaberi pravi port {#port}

Kad preglednik zatraži port, iskopčaj pločicu i pogledaj koji unos nestane.
To je tvoja pločica.

## 4. Prebaci nRF52 pločicu u DFU način {#dfu}

Pločice s čipom nRF52, poput RAK-a i Seeed T1000-E, primaju novi firmware u
DFU načinu. Na [flasher.meshcore.io](https://flasher.meshcore.io) prvo pritisni
`Enter DFU mode`, a zatim flashaj. UF2 datoteku iz
[flashera](/firmware/flasher/) možeš i kopirati na disk koji pločica prikaže u
DFU načinu.

## 5. Na Linuxu si daj pristup portu {#linux}

Na Linuxu flasher može javiti grešku `Failed to open serial port`. Tvoj
korisnički račun treba pristup portu:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Pločice koje se spajaju preko USB-a samog čipa, poput Heltec V4, umjesto toga se
pojavljuju kao `/dev/ttyACM0`. U naredbi koristi taj naziv. Svoj naziv pronađeš ovako:
pokreni `ls /dev/ttyACM* /dev/ttyUSB*` s priključenom pločicom, pa opet bez nje.
Naziv koji nestane je tvoja pločica.

Ili se dodaj u grupu `dialout` i ponovno se prijavi.

## 6. Flashanje je uspjelo, ali pločica se ne pokreće {#erase}

Na [flasher.meshcore.io](https://flasher.meshcore.io) pritisni `Erase Flash`,
a zatim ponovno flashaj. Time brišeš i ključ i kontakte čvora.

**Još uvijek ne ide?** Pitaj svoju [lokalnu grupu](/community/) ili pogledaj
ostale [probleme](/support/).
