---
title: Skicka meddelanden i grupp utan repeater
lead: På en vandring, en båt eller ett festivalområde kanske ingen repeater når dig. Gruppens noder hör ändå varandra inom direkt räckvidd, och en repeater som du tar med dig når längre.
description: 'Använd MeshCore i grupp där ingen repeater når dig: skicka meddelanden inom direkt räckvidd, ta med en egen repeater eller använd Repeat Mode på 869.495 MHz. Kontrollerat mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Den här sidan utgår från MeshCore firmware 1.19.0.

## Inom direkt räckvidd {#direct}

Companions, de noder du skickar meddelanden från, hör varandra utan repeater
när de är inom direkt räckvidd. Du behöver inget extra.

- Ställ in samma förinställning hos alla.
- För direktmeddelanden måste du och den andra ha varandra som kontakt. Skicka en
  advert. Inom räckvidd räcker en advert med noll hopp.
- För hela gruppen använder du en privat kanal med en delad nyckel, eller en
  hashtag-kanal.

Väggar, kullar och människokroppar minskar räckvidden.

## Ta med en repeater {#repeater}

En repeater är en nod som skickar meddelanden vidare. En repeater som du tar med
själv är det bästa sättet att nå längre. Flasha ett kort som repeater i
[flashern](/firmware/flasher/). Ge den sedan din förinställning, ett namn och
ett nytt adminlösenord. Stegen finns i [repeaterguiden](/repeater-guide/#config).

Placera den så högt du kan: på en tältstång, en mast eller en kulle. Du driver
den med en powerbank eller ett batteri.

Dina egna noder behåller sina vanliga inställningar. Du är med i meshen igen så
fort en av dess repeatrar är nära.

- **Region.** En ny repeater skickar vidare meddelanden utan region. Skickar
  någons app med en region, som standardregion eller på kanalen? Lägg då till
  den regionen i repeatern, eller ta bort den i appen.
- **Sändningstid.** Skriv `set dutycycle 10`. En repeater startar på 50%, och
  gränsen i Europa i det här bandet är 10%.

En repeater som flyttas bryter de rutter som dina noder har lärt sig. Nollställ
vägen till en kontakt i appen, eller använd en kanal.

En [room server](/guides/room-server/) sparar de senaste 32 inläggen åt dem som
var utom räckvidd. Den skickar inte vidare meddelanden som standard.

## Repeat Mode {#repeat-mode}

När du slår på Repeat Mode skickar även en companion meddelanden vidare.
Funktionen finns sedan firmware 1.13 och fungerar bara på 3 frekvenser:
433.000, 869.495 och 918.000 MHz. I Europa passar bara 869.495 MHz. 433.000
ligger strax under det licensfria bandet, och 918 har en mycket snäv gräns i
stora delar av Europa.

Använd det som en sista utväg, för det har sina begränsningar:

- **Du lämnar meshen.** Ingen europeisk förinställning använder 869.495 MHz.
  Alla i gruppen byter till samma 4 radiovärden, och tillbaka efteråt.
- **Använd 62.5 eller 125 kHz bandbredd.** 250 kHz går över bandkanten,
  och bandet sträcker sig från 869.4 till 869.65 MHz.
- **Minst en nod har Repeat Mode på.**
- **Håll gruppen liten.** Firmwaren begränsar inte hur långt ett meddelande
  skickas vidare.
- **Skicka lite.** Den lagliga gränsen är 10% av tiden, och en companion
  stoppar dig inte förrän vid 50%.

## Testa hemma {#test}

Ställ in allt innan du ger dig av. Gå ifrån varandra och se var meddelandena
slutar komma fram. Ladda varje nod och packa ett extrabatteri.

## Nödsituationer {#emergencies}

Räkna inte med att MeshCore kan kalla på hjälp: kanske finns ingen inom räckvidd,
och ingen är skyldig att lyssna. I fjällen har du med dig en personlig nödsändare
(PLB). Till sjöss har du med dig en PLB och en VHF-radio.
