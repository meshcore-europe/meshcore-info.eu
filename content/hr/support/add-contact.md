---
title: Dodaj kontakt
lead: Netko ti se pojavi u kontaktima kad do tebe stigne njegov advert ili kad skeniraš njegov QR kod. Pošalji i svoj advert da te i on može dodati.
description: 'Dodaj MeshCore kontakt: iz adverta, QR kodom ili dijeljenjem vlastitog. Zašto se kontakt ne pojavljuje i što provjeriti. Provjereno na firmwareu 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Ova stranica odnosi se na MeshCore firmware 1.19.0. Nazivi izbornika mogu se
malo razlikovati od verzije do verzije aplikacije.

Kontakt je čvor koji tvoj companion poznaje: osoba, repetitor ili room
server. Za izravne poruke morate jedno drugo imati u kontaktima.

## Iz adverta {#advert}

*Advert* je kratki paket kojim čvor objavljuje svoje ime i ključ.

1. Zamoli drugu osobu da iz svoje aplikacije pošalje flood advert.
2. Njezino ime pojavit će se u tvojim kontaktima kad advert stigne do tebe.
3. Pošalji i ti flood advert kako bi i ona dobila tebe.

Flood advert putuje preko repetitora. Advert bez skokova stiže samo do
radija koji te izravno čuju.

**Tvoj companion automatski dodaje nove čvorove**, osim ako si to isključio.
U postavkama aplikacije vidiš koje vrste dodaje: osobe, repetitore, room
servere, senzore. Ako je to isključeno, čvor dodaješ sam s popisa primljenih
adverta.

## QR kodom {#qr}

U aplikaciji otvori vlastiti kontakt i pokaži njegov QR kod. Druga osoba ga
skenira i ti si u njezinim kontaktima. To funkcionira i bez radija, primjerice na
[susretu](/meetings/).

## Kontakt se ne pojavljuje {#missing}

- **Njegov advert nije stigao do tebe.** Bez repetitora u dometu čuješ samo
  radije u blizini. Pogledaj [nema čvorova ni kontakata](/support/no-nodes/).
- **Popis kontakata ti je pun.** Aplikacija može zamijeniti najstariji
  kontakt koji nije među favoritima. Ukloni kontakte koje više ne koristiš.

Dalje: [pošalji privatnu poruku](/support/private-message/).
