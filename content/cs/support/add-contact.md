---
title: Přidání kontaktu
lead: Někdo se ti objeví v kontaktech, až k tobě dorazí jeho advert, nebo když naskenuješ jeho QR kód. Pošli i svůj advert, aby si tě mohl přidat taky.
description: 'Jak přidat kontakt v MeshCore: z advertu, pomocí QR kódu, nebo sdílením vlastního. Proč se kontakt neobjeví a co zkontrolovat. Ověřeno s firmwarem 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0. Názvy položek v menu se
mezi verzemi aplikace můžou trochu lišit.

Kontakt je uzel, který tvůj companion zná: člověk, repeater nebo room
server. Abyste si mohli posílat přímé zprávy, musíte mít jeden druhého v kontaktech.

## Z advertu {#advert}

*Advert* je krátký paket, ve kterém uzel oznamuje své jméno a klíč.

1. Požádej druhého člověka, ať ve své aplikaci pošle flood advert.
2. Jakmile k tobě jeho advert dorazí, objeví se jeho jméno v tvých kontaktech.
3. Sám taky pošli flood advert, aby měl i on tebe.

Flood advert putuje přes repeatery. Advert s nulovým počtem skoků dorazí jen
k rádiím, která tě slyší přímo.

**Tvůj companion přidává nové uzly automaticky**, pokud jsi to nevypnul.
V nastavení aplikace vidíš, jaké druhy přidává: lidi, repeatery, room servery,
senzory. Když je to vypnuté, přidáš uzel sám ze seznamu zachycených advertů.

## Pomocí QR kódu {#qr}

Otevři v aplikaci svůj vlastní kontakt a ukaž jeho QR kód. Druhý člověk ho
naskenuje a jsi v jeho kontaktech. Funguje to bez rádia, třeba
na [setkání](/meetings/).

## Kontakt se neobjeví {#missing}

- **Jeho advert k tobě nedorazil.** Bez repeateru v dosahu slyšíš jen
  rádia poblíž. Viz [žádné uzly ani kontakty](/support/no-nodes/).
- **Tvůj seznam kontaktů je plný.** Aplikace může nahradit nejstarší kontakt,
  který není mezi oblíbenými. Odeber kontakty, které už nepoužíváš.

Dál: [pošli soukromou zprávu](/support/private-message/).
