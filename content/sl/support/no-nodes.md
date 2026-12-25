---
title: Ne vidiš nobenega vozlišča ali stika
lead: Tvoj companion je vklopljen, aplikacija je povezana, seznam stikov pa ostaja prazen. Preveri te 4 stvari, najverjetnejšo najprej.
description: MeshCore ne prikaže nobenega vozlišča ali stika? Preveri radijsko prednastavitev, pošlji najavo s poplavljanjem, poišči repetitor v dosegu in preveri uro. Preverjeno z vdelano programsko opremo 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '269e2e62'
  seeded: '2026-12-25'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'c9471222', '2697fe93', 'e7d1fd3c', '0e4e6163', 'eb515a45']
  blocks: ['83a99ea7', '55d07a06', '581cdc25', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Ta stran velja za vdelano programsko opremo MeshCore 1.19.0.

## 1. Preveri svojo prednastavitev {#preset}

Dve vozlišči se slišita le, če uporabljata enako frekvenco, pasovno širino,
faktor razširjanja in kodno razmerje. Skupaj so to radijska prednastavitev.
Če se ena od vrednosti razlikuje, tvoje vozlišče ne sliši ničesar, ne glede
na to, kako blizu so druga vozlišča.

V [nastavitvah za tvoje območje](/guides/settings/) poišči prednastavitev, ki
jo uporabljajo v tvojem območju, in v aplikaciji nastavi enako. Samo ime
prednastavitve ne zadošča: preveri vse 4 vrednosti.

## 2. Pošlji najavo {#advert}

Z najavo vozlišče mreži sporoči svoje ime in ključ. Companion je vozlišče, s
katerega pošiljaš sporočila. Najavo pošlje le, ko v aplikaciji pritisneš gumb
za najavo. Izberi najavo s poplavljanjem: repetitorji jo posredujejo.
Tako zate izvedo tudi bolj oddaljena vozlišča, njihovi odgovori pa pridejo
do tebe.

Repetitorji najavo flood pošiljajo sami, vendar privzeto le vsakih 47 ur, nekateri lastniki pa to izklopijo. Tvoj seznam lahko ostane prazen 2 dni po tem, ko se pridružiš. Če želiš repetitor videti prej, prosi lastnika ali svojo [lokalno skupino](/community/), naj pošlje najavo.

## 3. Poišči repetitor v dosegu {#reach}

Tvoj companion sporočil ne posreduje. Brez repetitorja v dosegu slišiš
le radijske naprave v svoji bližini. V zaprtih prostorih stene zmanjšajo doseg.

- Odnesi vozlišče ven ali k visokemu oknu in znova pošlji najavo s
  poplavljanjem.
- Na [zemljevidih](/map/) poišči repetitorje v svoji bližini ali vprašaj svojo
  [lokalno skupino](/community/), kje je najbližji repetitor.
- Preveri, ali je antena privita. Radio, ki oddaja brez antene, se lahko
  pokvari.

## 4. Dovoli aplikaciji dodajanje novih stikov {#auto-add}

Aplikacija ima nastavitev za samodejno dodajanje novih stikov. Če je izklopljena,
vozlišča, ki jih slišiš, ne pridejo na tvoj seznam. Poleg tega aplikacija doda
le vozlišča znotraj svoje omejitve skokov. Oboje preveri v nastavitvah
aplikacije.

## Preveri tudi {#also}

**Pri stiku piše »nazadnje viden« pred več dnevi, čeprav je aktiven.** Eno od 2
vozlišč ima napačen čas. Companion prevzame čas s tvojega telefona.
Repetitorju ali sobnemu strežniku čas nastavi njegov lastnik: z ukazom
`clock sync` prek oddaljene prijave ali z ukazom `time` prek USB.

**Še vedno nič?** Vprašaj svojo [lokalno skupino](/community/) ali si oglej
druge [težave](/support/).
