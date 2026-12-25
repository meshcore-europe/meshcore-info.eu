---
title: Seriell konsol
layout: console
lead: Skriv kommandon till din repeater från webbläsaren, via USB.
description: Ställ in en MeshCore-repeater, room server eller sensor via USB i Chrome, Edge eller Opera, med en seriell konsol i webbläsaren och utan att installera något.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

En repeater skickar meddelanden vidare, en room server sparar inlägg för en grupp och en sensor rapporterar mätvärden. De har ingen app, så du ställer in dem genom att skriva kommandon över USB. Anslut noden till datorn, öppna den här sidan i Chrome, Edge eller Opera på en dator och välj nodens port. Konsolen skickar först `get role` och `ver`, så att den vet vad din nod är. Båda läser bara. Sedan visar den vad din nod säger; skriv ett kommando som `get name` och tryck på Enter. Medan du skriver föreslår den kommandon som din nod förstår, och Tab fyller i det första.

En companion, den nod du skickar meddelanden från, pratar i stället med appen via USB. Kommandoraden för den finns i
MeshCore-appen, version 1.50 eller senare.
