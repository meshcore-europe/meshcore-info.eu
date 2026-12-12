---
title: Dodaj kontakt
lead: Neko se pojavi među tvojim kontaktima kada do tebe stigne njegov advert ili kada skeniraš njegov QR kod. Pošalji i svoj advert, da bi i on mogao da te doda.
description: 'Dodaj MeshCore kontakt: preko adverta, pomoću QR koda ili tako što podeliš svoj. Zašto se kontakt ne pojavljuje i šta da proveriš. Provereno na firmveru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Ova stranica prati MeshCore firmver 1.19.0. Nazivi menija mogu se malo
razlikovati od verzije do verzije aplikacije.

Kontakt je čvor koji tvoj companion poznaje: osoba, repetitor ili room
server. Da biste razmenjivali direktne poruke, morate biti kontakti jedno drugom.

## Preko adverta {#advert}

*Advert* je kratak paket u kom čvor objavljuje svoje ime i ključ.

1. Zamoli drugu osobu da iz svoje aplikacije pošalje flood advert.
2. Njeno ime se pojavi među tvojim kontaktima čim advert stigne do tebe.
3. I ti pošalji flood advert, da bi se i ti pojavio kod nje.

Flood advert putuje preko repetitora. Advert sa nula hopova stiže samo
do radija koji te čuju neposredno.

**Tvoj companion automatski dodaje nove čvorove**, osim ako si to isključio.
U podešavanjima aplikacije piše koje vrste dodaje: osobe, repetitore, room
servere, senzore. Kada je to isključeno, čvor sam dodaješ sa liste primljenih
adverta.

## Pomoću QR koda {#qr}

Otvori svoj kontakt u aplikaciji i pokaži njegov QR kod. Druga osoba ga
skenira i ti si među njenim kontaktima. Ovo radi bez radija, na primer
na [okupljanju](/meetings/).

## Kontakt se ne pojavljuje {#missing}

- **Njegov advert nije stigao do tebe.** Bez repetitora u dometu čuješ samo
  radije u blizini. Pogledaj [nema čvorova ni kontakata](/support/no-nodes/).
- **Tvoja lista kontakata je puna.** Aplikacija može da zameni najstariji
  kontakt koji nije među omiljenima. Ukloni kontakte koje više ne koristiš.

Sledeće: [pošalji privatnu poruku](/support/private-message/).
