---
title: CLI-kommandon
layout: cli
lead: Alla kommandon för din repeater, room server, sensor eller companion, sorterade efter vad du vill göra. Läs vad kommandot gör och vilket värde det börjar med, fyll i ditt eget och kopiera det.
description: 'Alla kommandon i MeshCore firmware 1.19.0 för repeaters, room servers, sensorer och companions, grupperade efter uppgift: vad kommandot gör, vilket värde firmware startar med och vilka noder som har det.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

De här kommandona följer MeshCore firmware 1.19.0 och är hämtade ur firmwarens
källkod. Ett kommando som lagts till i en nyare version anger vilken version det
kräver. En repeater skickar vidare meddelanden, en room server sparar inlägg för
en grupp, en sensor rapporterar mätvärden. Room servers, sensorer och companions
har många kommandon gemensamt. Varje kommando anger vilka noder som har det.
"Vilken nod?" visar bara kommandona för din.

På en repeater, room server eller sensor skriver du kommandona via USB från din
dator, till exempel i [seriekonsolen](/firmware/console/) här på sajten. MeshCore-appen skickar dem via meshen.
[Repeaterguiden](/repeater-guide/#config) visar båda sätten.

Sedan 1.18 har även en companion (noden du skickar meddelanden från, parkopplad med
din telefon eller laptop, eller med en egen skärm) en kommandorad. Öppna Command Line
i inställningarna i MeshCore-appen, version 1.50 eller senare. En kontakt med
behörigheten Remote CLI kan skicka samma kommandon till din companion via meshen.
Det gäller även kommandona för Wi-Fi och PIN.

Värdet som ett kommando börjar med är repeaterns. En room server, sensor eller
companion kan börja med ett annat värde. Ett kommando som bara finns på en companion visar sitt eget värde.
