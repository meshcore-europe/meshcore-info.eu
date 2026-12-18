---
title: Webbflashern fungerar inte
lead: Webbläsaren hittar inte ditt kort, eller så avbryts flashningen halvvägs. Kontrollera webbläsaren, kabeln och kortets läge.
description: Fungerar inte MeshCores webbflasher? Använd Chrome, Edge eller Opera, en datakabel, rätt port, DFU-läge på ett nRF52-kort och på Linux åtkomst till serieporten. Kontrollerat mot firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Den här sidan utgår från MeshCore firmware 1.19.0 och flashern på den här webbplatsen.

## 1. Använd Chrome, Edge eller Opera {#browser}

[Flashern](/firmware/flasher/) kommunicerar med kortet via webbläsarens stöd
för serieportar. Öppna den i Chrome, Edge eller Opera på en dator.

## 2. Använd en datakabel {#cable}

Vissa USB-kablar kan bara ladda. Med en sådan kabel får kortet ström, men
webbläsaren ser det aldrig. Prova en annan kabel och anslut direkt till
datorn, utan hubb.

## 3. Välj rätt port {#port}

När webbläsaren ber dig välja port drar du ur kortet och ser vilken rad som
försvinner. Den raden är ditt kort.

## 4. Sätt ett nRF52-kort i DFU-läge {#dfu}

Kort med ett nRF52-chip, till exempel RAK och Seeed T1000-E, tar emot ny
firmware i DFU-läge. På [flasher.meshcore.io](https://flasher.meshcore.io)
trycker du först på `Enter DFU mode` och flashar sedan. Du kan också kopiera
UF2-filen från [flashern](/firmware/flasher/) till enheten som kortet visar
i DFU-läge.

## 5. Ge dig själv åtkomst till porten på Linux {#linux}

På Linux kan flashern misslyckas med `Failed to open serial port`. Din
användare behöver åtkomst till porten:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Kort som ansluter via chipets egen USB, till exempel Heltec V4, visas i stället
som `/dev/ttyACM0`. Använd det namnet i kommandot. För att hitta ditt kör du
`ls /dev/ttyACM* /dev/ttyUSB*` med kortet anslutet och sedan igen utan det.
Namnet som försvinner är ditt kort.

Du kan också lägga till dig själv i gruppen `dialout` och logga in igen.

## 6. Flashningen lyckades, men kortet startar inte {#erase}

Tryck på `Erase Flash` på [flasher.meshcore.io](https://flasher.meshcore.io)
och flasha sedan igen. Då raderas även nodens nyckel och kontakter.

**Sitter du fortfarande fast?** Fråga din [lokala grupp](/community/) eller titta på de
andra [problemen](/support/).
