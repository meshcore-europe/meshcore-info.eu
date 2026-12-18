---
title: Tīmekļa flešotājs nedarbojas
lead: Pārlūks neredz tavu plati, vai flešošana apstājas pusceļā. Pārbaudi pārlūku, kabeli un plates režīmu.
description: MeshCore tīmekļa flešotājs nedarbojas? Izmanto Chrome, Edge vai Opera, datu kabeli un pareizo portu. nRF52 platei ieslēdz DFU režīmu, bet Linux sistēmā iegūsti piekļuvi seriālajam portam. Pārbaudīts ar programmaparatūru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Šī lapa atbilst MeshCore programmaparatūrai 1.19.0 un flešotājam šajā vietnē.

## 1. Izmanto Chrome, Edge vai Opera {#browser}

[Flešotājs](/firmware/flasher/) sazinās ar plati, izmantojot pārlūka atbalstu
seriālajiem portiem. Atver to datorā, pārlūkā Chrome, Edge vai Opera.

## 2. Izmanto datu kabeli {#cable}

Daži USB kabeļi der tikai uzlādei. Ar tādu kabeli plate saņem strāvu, bet
pārlūks to tā arī neierauga. Pamēģini citu kabeli un pievieno plati tieši
datoram, bez centrmezgla.

## 3. Izvēlies pareizo portu {#port}

Kad pārlūks prasa izvēlēties portu, atvieno plati un skaties, kurš ieraksts
pazūd. Tā ir tava plate.

## 4. Pārslēdz nRF52 plati DFU režīmā {#dfu}

Plates ar nRF52 mikroshēmu, piemēram, RAK un Seeed T1000-E, jaunu
programmaparatūru pieņem DFU režīmā. Vietnē
[flasher.meshcore.io](https://flasher.meshcore.io) vispirms nospied
`Enter DFU mode`, tad flešo. UF2 failu no [flešotāja](/firmware/flasher/) vari
arī nokopēt uz disku, ko plate parāda DFU režīmā.

## 5. Linux sistēmā piešķir sev piekļuvi portam {#linux}

Linux sistēmā flešotājs var apstāties ar kļūdu `Failed to open serial port`.
Tavam lietotājam vajag piekļuvi portam:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Plates, kas pieslēdzas caur pašas mikroshēmas USB, piemēram, Heltec V4, tā vietā
parādās kā `/dev/ttyACM0`. Komandā izmanto šo nosaukumu. Lai atrastu savējo, palaid
`ls /dev/ttyACM* /dev/ttyUSB*`, kad plate ir pievienota, un vēlreiz, kad tā ir
atvienota. Nosaukums, kas pazūd, ir tava plate.

Vai arī pievieno sevi grupai `dialout` un piesakies no jauna.

## 6. Flešošana izdevās, bet plate nestartē {#erase}

Vietnē [flasher.meshcore.io](https://flasher.meshcore.io) nospied
`Erase Flash`, tad flešo vēlreiz. Tas izdzēš arī mezgla atslēgu un
kontaktus.

**Joprojām neizdodas?** Pajautā savai [vietējai grupai](/community/) vai
apskati citas [problēmas](/support/).
