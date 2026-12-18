---
title: Webový flasher nefunguje
lead: Prehliadač nevidí tvoju dosku alebo sa flashovanie zastaví v polovici. Skontroluj prehliadač, kábel a režim dosky.
description: Webový flasher pre MeshCore nefunguje? Použi Chrome, Edge alebo Operu, dátový kábel a správny port. Dosku s nRF52 prepni do režimu DFU a na Linuxe si zabezpeč prístup k sériovému portu. Overené na firmvéri 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0 a z flashera na tomto webe.

## 1. Použi Chrome, Edge alebo Operu {#browser}

[Flasher](/firmware/flasher/) komunikuje s doskou cez podporu sériového portu
v tvojom prehliadači. Otvor ho v Chrome, Edge alebo Opere na počítači.

## 2. Použi dátový kábel {#cable}

Niektoré USB káble slúžia len na nabíjanie. Doska cez taký kábel dostane
napájanie, ale prehliadač ju neuvidí. Skús iný kábel a pripoj dosku priamo
k počítaču, bez rozbočovača.

## 3. Vyber správny port {#port}

Keď sa ťa prehliadač spýta na port, odpoj dosku a sleduj, ktorá položka
zmizne. Práve tá je tvoja doska.

## 4. Prepni dosku s nRF52 do režimu DFU {#dfu}

Dosky s čipom nRF52, napríklad RAK a Seeed T1000-E, prijímajú nový firmvér
v režime DFU. Na [flasher.meshcore.io](https://flasher.meshcore.io) najprv
stlač `Enter DFU mode` a potom flashuj. Súbor UF2 z
[flashera](/firmware/flasher/) môžeš tiež skopírovať na disk, ktorý doska
zobrazí v režime DFU.

## 5. Na Linuxe si zabezpeč prístup k portu {#linux}

Na Linuxe môže flasher zlyhať s chybou `Failed to open serial port`. Tvoj
používateľský účet potrebuje prístup k portu:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Dosky, ktoré sa pripájajú cez USB zabudované priamo v čipe, napríklad Heltec V4,
sa namiesto toho zobrazia ako `/dev/ttyACM0`. Tento názov použi v príkaze. Svoj
port zistíš takto: spusti `ls /dev/ttyACM* /dev/ttyUSB*` s pripojenou doskou
a potom znova bez nej. Názov, ktorý zmizne, patrí tvojej doske.

Alebo sa pridaj do skupiny `dialout` a znova sa prihlás.

## 6. Flashovanie prebehlo, ale doska sa nespustí {#erase}

Na [flasher.meshcore.io](https://flasher.meshcore.io) stlač `Erase Flash`
a potom flashuj znova. Tým vymažeš aj kľúč a kontakty uzla.

**Stále si nevieš rady?** Spýtaj sa svojej [miestnej skupiny](/community/)
alebo si pozri ďalšie [problémy](/support/).
