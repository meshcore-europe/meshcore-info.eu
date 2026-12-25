---
title: Ne vidiš nijedan čvor ni kontakt
lead: Companion je uključen, aplikacija je povezana, a popis kontakata ostaje prazan. Provjeri ove 4 stvari, prvo onu najvjerojatniju.
description: MeshCore ne prikazuje čvorove ni kontakte? Provjeri radijski preset, pošalji flood advert, pronađi repetitor u dometu i provjeri sat. Provjereno na firmwareu 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '269e2e62'
  seeded: '2026-12-25'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'c9471222', '2697fe93', 'e7d1fd3c', '0e4e6163', 'eb515a45']
  blocks: ['83a99ea7', '55d07a06', '581cdc25', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Ova stranica odnosi se na MeshCore firmware 1.19.0.

## 1. Provjeri svoj preset {#preset}

Dva čvora čuju jedan drugoga samo ako koriste istu frekvenciju, širinu pojasa,
spreading factor i coding rate. Zajedno te vrijednosti čine radijski preset.
Ako se ijedna razlikuje, tvoj čvor ne čuje baš ništa, koliko god drugi bili blizu.

U [postavkama za tvoje područje](/guides/settings/) potraži preset koji se ondje
koristi i postavi isti u aplikaciji. Sam naziv preseta nije dovoljan: provjeri
sve 4 vrijednosti.

## 2. Pošalji advert {#advert}

Advertom čvor javlja meshu svoje ime i ključ. Companion je čvor s kojeg
šalješ poruke. On šalje advert samo kad u aplikaciji pritisneš gumb za advert.
Odaberi flood advert: repetitori ga prosljeđuju, pa za tebe saznaju i udaljeniji
čvorovi, a njihovi odgovori stižu natrag do tebe.

Repetitori sami šalju flood advert, ali prema zadanim postavkama samo svakih 47 sati, a neki vlasnici to isključe. Tvoj popis može ostati prazan 2 dana nakon što se pridružiš. Da repetitor vidiš ranije, zamoli vlasnika ili svoju [lokalnu grupu](/community/) da pošalje advert.

## 3. Pronađi repetitor u dometu {#reach}

Tvoj companion ne prosljeđuje poruke. Bez repetitora u dometu čuješ samo radio
uređaje u svojoj blizini. U zatvorenom prostoru zidovi smanjuju domet.

- Iznesi čvor van ili ga stavi uz visok prozor pa ponovno pošalji flood advert.
- Na [kartama](/map/) potraži repetitore u svojoj blizini ili pitaj svoju
  [lokalnu grupu](/community/) gdje je najbliži repetitor.
- Provjeri je li antena dobro zavijena. Radio koji odašilje bez antene može se pokvariti.

## 4. Pusti aplikaciju da dodaje nove kontakte {#auto-add}

Aplikacija ima postavku za samostalno dodavanje novih kontakata. Ako je isključena,
čvorovi koje čuješ ne završavaju na tvom popisu. Osim toga, aplikacija dodaje samo
čvorove unutar svog ograničenja skokova. Provjeri oboje u postavkama aplikacije.

## Provjeri i ovo {#also}

**Kontakt prikazuje „last seen“ od prije nekoliko dana iako je aktivan.** Jedan
od 2 čvora ima pogrešno vrijeme. Companion preuzima vrijeme s tvog mobitela.
Repetitoru ili room serveru vrijeme postavlja vlasnik: naredbom `clock sync`
preko udaljene prijave ili naredbom `time` preko USB-a.

**I dalje ništa?** Pitaj svoju [lokalnu grupu](/community/) ili pogledaj ostale
[probleme](/support/).
