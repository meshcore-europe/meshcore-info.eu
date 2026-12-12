---
title: Inga noder eller kontakter syns
lead: Din companion är på, appen är ansluten och kontaktlistan förblir tom. Kontrollera de här 4 sakerna, den mest troliga först.
description: Visar MeshCore inga noder eller kontakter? Kontrollera radioförinställningen, skicka en flood-advert, hitta en repeater inom räckvidd och kontrollera klockan. Kontrollerat mot firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-12'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Den här sidan gäller MeshCore firmware 1.19.0.

## 1. Din förinställning stämmer med ditt område {#preset}

Två noder hör bara varandra när de använder samma frekvens, bandbredd,
spreading factor och coding rate. Tillsammans utgör de radioförinställningen. Om
något av värdena skiljer sig hör din nod ingenting alls, hur nära de andra än är.

Slå upp vilken förinställning ditt område använder i [inställningarna för ditt område](/guides/settings/)
och ställ in samma i appen. Det räcker inte med namnet på förinställningen:
kontrollera de 4 värdena.

## 2. Du har skickat en advert {#advert}

Med en advert berättar en nod sitt namn och sin nyckel för meshen. En companion,
den nod du skickar meddelanden från, skickar bara en när du trycker på
advert-knappen i appen. Välj flood-advert: repeatrar skickar den vidare. Då får
noder längre bort veta att du finns, och deras svar når tillbaka till dig.

Repeatrar skickar en flood-advert av sig själva, men som standard bara var 47:e timme.
En tyst mesh kan se tom ut i ett dygn efter att du har anslutit. Vill du se en
repeater tidigare kan du be dess ägare, eller din [lokala grupp](/community/),
att skicka en advert.

## 3. En repeater finns inom räckvidd {#reach}

Din companion skickar inte meddelanden vidare. Utan en repeater inom räckvidd hör
du bara radioapparaterna nära dig. Inomhus minskar väggarna räckvidden.

- Ta med noden ut eller till ett högt fönster och skicka en flood-advert igen.
- Leta efter repeatrar nära dig på [kartorna](/map/), eller fråga din
  [lokala grupp](/community/) var närmaste repeater finns.
- Kontrollera att antennen är fastskruvad. En radio som sänder utan antenn kan
  gå sönder.

## 4. Appen lägger till nya kontakter {#auto-add}

I appen finns en inställning som lägger till nya kontakter automatiskt. Är den
avstängd hamnar noderna du hör inte i din lista. Appen lägger också bara till
noder inom sin hoppgräns. Kontrollera båda i appens inställningar.

## Kontrollera också {#also}

**En kontakt visas som "senast sedd" för flera dagar sedan fast den är aktiv.**
En av de 2 noderna har fel tid. En companion hämtar tiden från din telefon. En
repeater eller room server får sin tid från sin ägare: `clock sync` via en
fjärrinloggning, eller `time` via USB.

**Fortfarande ingenting?** Fråga din [lokala grupp](/community/), eller titta
bland de andra [problemen](/support/).
