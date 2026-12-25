---
title: Ne vidiš nijedan čvor ni kontakt
lead: Tvoj companion je uključen, aplikacija je povezana, a lista kontakata ostaje prazna. Proveri ove 4 stvari, prvo najverovatniju.
description: MeshCore ne prikazuje čvorove ni kontakte? Proveri radio preset, pošalji flood advert, pronađi repetitor u dometu i proveri sat. Provereno na firmveru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '269e2e62'
  seeded: '2026-12-25'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'c9471222', '2697fe93', 'e7d1fd3c', '0e4e6163', 'eb515a45']
  blocks: ['83a99ea7', '55d07a06', '581cdc25', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Ova stranica se odnosi na MeshCore firmver 1.19.0.

## 1. Proveri svoj preset {#preset}

Dva čvora se čuju samo ako koriste istu frekvenciju, širinu opsega,
spreading factor i coding rate. Te vrednosti zajedno čine radio preset. Ako se
jedna od njih razlikuje, tvoj čvor ne čuje ništa, koliko god drugi bili blizu.

Pronađi preset koji se koristi u tvom području u [podešavanjima za tvoje područje](/guides/settings/)
i podesi isti u aplikaciji. Sam naziv preseta nije dovoljan: proveri
sve 4 vrednosti.

## 2. Pošalji advert {#advert}

Advert je poruka kojom čvor javlja mesh mreži svoje ime i ključ. Companion,
čvor sa kog šalješ poruke, šalje advert samo kad pritisneš dugme za advert u aplikaciji.
Izaberi flood advert: repetitori ga prosleđuju, pa i udaljeniji čvorovi saznaju za
tebe, a njihovi odgovori stižu do tebe.

Repetitori sami šalju flood advert, ali podrazumevano samo na svakih 47 sati, a neki vlasnici to isključe. Tvoja lista može da ostane prazna 2 dana nakon što se pridružiš. Da repetitor vidiš ranije, zamoli vlasnika ili svoju [lokalnu grupu](/community/) da pošalje advert.

## 3. Pronađi repetitor u dometu {#reach}

Tvoj companion ne prosleđuje poruke. Bez repetitora u dometu čuješ samo
radio uređaje u svojoj blizini. U zatvorenom prostoru zidovi smanjuju domet.

- Iznesi čvor napolje ili ga stavi na visok prozor, pa ponovo pošalji flood advert.
- Potraži repetitore u blizini na [mapama](/map/) ili pitaj svoju
  [lokalnu grupu](/community/) gde je najbliži repetitor.
- Proveri da li je antena zavrnuta. Radio uređaj može da se pokvari ako
  šalje bez antene.

## 4. Pusti aplikaciju da dodaje nove kontakte {#auto-add}

Aplikacija ima podešavanje za automatsko dodavanje novih kontakata. Ako je isključeno, čvorovi
koje čuješ ne završavaju u tvojoj listi. Osim toga, dodaje samo čvorove unutar zadatog ograničenja hopova.
Proveri oba podešavanja u aplikaciji.

## Proveri i ovo {#also}

**Kontakt pokazuje „last seen“ od pre više dana, iako je aktivan.** Jedan od 2
čvora ima pogrešno vreme. Companion preuzima vreme sa tvog telefona. Repetitoru
ili room serveru vreme podešava vlasnik: komandom `clock sync` preko daljinske
prijave ili komandom `time` preko USB-a.

**I dalje ništa?** Pitaj svoju [lokalnu grupu](/community/) ili pogledaj ostale
[probleme](/support/).
