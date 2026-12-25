---
title: Appen hittar inte din nod eller tappar den
lead: 'MeshCore-appen ser inte din nod via Bluetooth, parkopplingen misslyckas eller anslutningen bryts hela tiden. Kontrollera firmware först: det är den vanligaste orsaken.'
description: Hittar MeshCore-appen inte din nod via Bluetooth? Kontrollera vilken firmware du har flashat, parkopplingskoden, den gamla parkopplingen i telefonen och räddningsläget. Kontrollerat mot firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Den här sidan gäller MeshCore firmware 1.19.0.

## 1. Kontrollera att du flashade Bluetooth-companion {#firmware}

Det är bara companion-firmware för Bluetooth som pratar med appen via Bluetooth.

- **Companion USB** fungerar bara via kabel.
- **Repeater och room server** har ingen Bluetooth alls. Du når dem via
  meshen från din companion, eller via USB i
  [seriekonsolen](/firmware/console/).

Flasha om med [flashverktyget](/firmware/flasher/) och välj companion för
Bluetooth.

## 2. Parkopplingskoden {#pin}

Appen frågar efter en PIN-kod. Har kortet en skärm visas koden där. Utan skärm
är standardkoden `123456`.

## 3. Parkopplingen misslyckas hela tiden {#pairing}

Din telefon kan ha kvar en gammal parkoppling, till exempel om du har flashat om
kortet. Ta bort noden i telefonens Bluetooth-inställningar. Stäng av Bluetooth
och slå på det igen. Parkoppla sedan på nytt.

## 4. Anslutningen bryts hela tiden {#drops}

Håll telefonen nära noden. Heltec V3 har en liten inbyggd Bluetooth-antenn som
bara når några få meter.

## 5. Inget hjälper {#rescue}

**Vissa kort har en användarknapp**, till exempel vissa RAK-kort och Heltec T114.
Håll in den inom de första 8 sekunderna efter att kortet startat. Då öppnar
companion en räddningskonsol via USB. I konsolen på
[flasher.meshcore.io](https://flasher.meshcore.io) sätter du en ny
Bluetooth-PIN med `set pin <pin>`, och med `erase` raderar du enheten.

**Börja om från början.** Radera flashminnet i flashverktyget och flasha
companion för Bluetooth igen. Det raderar även din nyckel och dina kontakter. Om
appen fortfarande ansluter, exportera först dina inställningar och importera dem
efteråt.

**Kommer du fortfarande inte vidare?** Fråga din [lokala grupp](/community/),
eller se de andra [problemen](/support/).
