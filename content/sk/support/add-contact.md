---
title: Pridanie kontaktu
lead: Niekto sa ti objaví v kontaktoch, keď k tebe dorazí jeho advert alebo keď naskenuješ jeho QR kód. Pošli aj svoj advert, aby si ťa mohol pridať aj on.
description: 'Pridanie kontaktu v MeshCore: z advertu, cez QR kód alebo zdieľaním vlastného. Prečo sa kontakt nezobrazí a čo skontrolovať. Overené na firmvéri 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0. Názvy v menu sa môžu
v jednotlivých verziách aplikácie mierne líšiť.

Kontakt je uzol, ktorý tvoj companion pozná: človek, repeater alebo room
server. Aby ste si mohli posielať priame správy, musíte sa mať navzájom v kontaktoch.

## Z advertu {#advert}

*Advert* je krátky paket, ktorým uzol oznamuje svoje meno a kľúč.

1. Požiadaj druhú osobu, aby vo svojej aplikácii poslala flood advert.
2. Jej meno sa ti objaví v kontaktoch, keď k tebe advert dorazí.
3. Pošli flood advert aj ty, aby ťa dostala aj ona.

Flood advert prechádza cez repeatery. Advert s nulovým počtom hopov dorazí
len k rádiám, ktoré ťa počujú priamo.

**Tvoj companion pridáva nové uzly automaticky**, pokiaľ si to nevypol.
V nastaveniach aplikácie nájdeš, ktoré druhy pridáva: ľudí, repeatery, room servery
a senzory. Ak je to vypnuté, uzol pridáš sám zo zoznamu zachytených advertov.

## Cez QR kód {#qr}

Otvor v aplikácii svoj vlastný kontakt a ukáž jeho QR kód. Druhá osoba ho
naskenuje a ocitneš sa v jej kontaktoch. Funguje to aj bez rádia, napríklad
na [stretnutí](/meetings/).

## Kontakt sa nezobrazí {#missing}

- **Jeho advert k tebe nedorazil.** Bez repeatera v dosahu počuješ len
  rádiá v blízkosti. Pozri [žiadne uzly ani kontakty](/support/no-nodes/).
- **Tvoj zoznam kontaktov je plný.** Aplikácia môže nahradiť najstarší kontakt,
  ktorý nie je obľúbený. Odstráň kontakty, ktoré už nepoužívaš.

Ďalej: [pošli súkromnú správu](/support/private-message/).
