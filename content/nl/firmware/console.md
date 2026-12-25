---
title: Seriële console
layout: console
lead: Typ via USB commando's naar je repeater, vanuit je browser.
description: Stel een MeshCore-repeater, room server of sensor via USB in vanuit Chrome, Edge of Opera, met een seriële console in de browser. Je hoeft niets te installeren.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Een repeater geeft berichten door, een room server bewaart berichten voor een groep en een sensor geeft meetwaarden door. Ze hebben geen app, dus je stelt ze in door commando's te typen via USB. Sluit je node aan op je computer, open deze pagina in Chrome, Edge of Opera op een computer en kies de poort van je node. De console stuurt eerst `get role` en `ver`, zodat hij weet wat je node is. Beide lezen alleen. Daarna toont hij wat je node zegt; typ een commando zoals `get name` en druk op Enter. Terwijl je typt, stelt hij de commando's voor die je node begrijpt, en met Tab vul je het eerste in.

Een companion, de node waarmee je berichten verstuurt, praat in plaats daarvan
via USB met de app. De opdrachtregel daarvan vind je in de MeshCore-app, versie
1.50 of nieuwer.
