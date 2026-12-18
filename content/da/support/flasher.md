---
title: Web-flasheren virker ikke
lead: Browseren kan ikke se dit board, eller flashningen stopper halvvejs. Tjek browseren, kablet og boardets tilstand.
description: Virker MeshCore web-flasheren ikke? Brug Chrome, Edge eller Opera, et datakabel, den rigtige port, DFU-tilstand på et nRF52-board og på Linux adgang til den serielle port. Tjekket med firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Denne side følger MeshCore-firmware 1.19.0 og flasheren på dette site.

## 1. Brug Chrome, Edge eller Opera {#browser}

[Flasheren](/firmware/flasher/) kommunikerer med boardet via browserens
understøttelse af serielle porte. Åbn den i Chrome, Edge eller Opera på en computer.

## 2. Brug et datakabel {#cable}

Nogle USB-kabler kan kun lade op. Med sådan et kabel får boardet strøm,
men browseren ser det aldrig. Prøv et andet kabel, og sæt det direkte i
computeren uden hub.

## 3. Vælg den rigtige port {#port}

Når browseren beder dig vælge en port, så tag boardet ud og se, hvilken
linje der forsvinder. Det er dit board.

## 4. Sæt et nRF52-board i DFU-tilstand {#dfu}

Boards med en nRF52-chip, fx RAK og Seeed T1000-E, modtager ny firmware
i DFU-tilstand. På [flasher.meshcore.io](https://flasher.meshcore.io) trykker du
først på `Enter DFU mode` og flasher derefter. Du kan også kopiere UF2-filen fra
[flasheren](/firmware/flasher/) over på det drev, boardet viser i DFU-tilstand.

## 5. Giv dig selv adgang til porten på Linux {#linux}

På Linux kan flasheren fejle med `Failed to open serial port`. Din bruger
skal have adgang til porten:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Boards, der tilsluttes via chippens egen USB, fx Heltec V4, vises i stedet
som `/dev/ttyACM0`. Brug det navn i kommandoen. Du finder dit ved at køre
`ls /dev/ttyACM* /dev/ttyUSB*` med boardet sat i og igen uden.
Det navn, der forsvinder, er dit board.

Du kan også føje dig selv til gruppen `dialout` og logge ind igen.

## 6. Flashningen lykkedes, men boardet starter ikke {#erase}

På [flasher.meshcore.io](https://flasher.meshcore.io) trykker du på `Erase Flash`
og flasher så igen. Det sletter også nodens nøgle og kontakter.

**Sidder du stadig fast?** Spørg din [lokale gruppe](/community/), eller se de andre
[problemer](/support/).
