---
title: Web flasher ne radi
lead: Pregledač ne vidi tvoju ploču ili se flešovanje prekine na pola. Proveri pregledač, kabl i režim ploče.
description: MeshCore web flasher ne radi? Koristi Chrome, Edge ili Opera, kabl za podatke, pravi port, DFU režim na nRF52 ploči, a na Linuxu pristup serijskom portu. Provereno na firmveru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Ova stranica važi za MeshCore firmver 1.19.0 i flasher na ovom sajtu.

## 1. Koristi Chrome, Edge ili Operu {#browser}

[Flasher](/firmware/flasher/) komunicira s pločom preko podrške za serijski port
u tvom pregledaču. Otvori ga u Chromeu, Edgeu ili Operi, na računaru.

## 2. Koristi kabl za podatke {#cable}

Neki USB kablovi služe samo za punjenje. S takvim kablom ploča dobija napajanje,
ali je pregledač nikad ne vidi. Probaj drugi kabl i poveži ploču direktno
na računar, bez razdelnika.

## 3. Izaberi pravi port {#port}

Kad pregledač zatraži port, izvuci ploču i pogledaj koja stavka nestane.
To je tvoja ploča.

## 4. Prebaci nRF52 ploču u DFU režim {#dfu}

Ploče s nRF52 čipom, kao što su RAK i Seeed T1000-E, primaju novi firmver
u DFU režimu. Na [flasher.meshcore.io](https://flasher.meshcore.io) prvo pritisni
`Enter DFU mode`, pa onda flešuj. Možeš i da kopiraš UF2 fajl iz
[flashera](/firmware/flasher/) na disk koji ploča prikaže u DFU režimu.

## 5. Na Linuxu daj sebi pristup portu {#linux}

Na Linuxu flasher može da javi grešku `Failed to open serial port`. Tvoj korisnički nalog
mora da ima pristup portu:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Ploče koje se povezuju preko USB-a samog čipa, kao što je Heltec V4, umesto toga se pojavljuju
kao `/dev/ttyACM0`. U komandi koristi to ime. Da pronađeš svoje, pokreni
`ls /dev/ttyACM* /dev/ttyUSB*` dok je ploča priključena, a zatim ponovo bez
nje. Ime koje nestane je tvoja ploča.

Ili se dodaj u grupu `dialout` i ponovo se prijavi.

## 6. Flešovanje je uspelo, ali se ploča ne pokreće {#erase}

Na [flasher.meshcore.io](https://flasher.meshcore.io) pritisni `Erase Flash`,
pa ponovo flešuj. Time brišeš i ključ čvora i kontakte.

**I dalje ne ide?** Pitaj svoju [lokalnu grupu](/community/) ili pogledaj druge
[probleme](/support/).
