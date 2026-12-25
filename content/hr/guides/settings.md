---
title: Preporučene postavke
layout: settings
lead: Radijski preset koji koristi tvoje područje i postavke koje su tvoji susjedi promijenili. Odaberi državu, postavi preset i kopiraj naredbe.
description: MeshCore radio preset po području u Europi, njegove regije te postavke repetitora i companiona koje su lokalne grupe promijenile, s naredbama.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Svako područje u nastavku koristi vlastiti radijski preset ili mijenja nekoliko zadanih
postavki MeshCorea. Sve što nije navedeno ostaje na zadanoj vrijednosti, pa mijenjaš
samo ono što je promijenilo tvoje područje. Repetitor prosljeđuje poruke za sve.
Companion je čvor s kojeg šalješ poruke: uparen je s tvojim mobitelom ili laptopom
preko Bluetootha ili USB-a, ili ima vlastiti zaslon.

[Vodič za repetitor](/repeater-guide/#config) pokazuje kako doći do naredbenog retka
tvog repetitora. U [serijskoj konzoli](/firmware/console/) na ovoj stranici sam upisuješ
naredbe. Pod svakim područjem možeš i poslati njegove postavke preko USB-a. Pogledaj i
[zakonska ograničenja](/repeater-guide/#legal) na 868 MHz.

**Imaš samo companion?** Tada s ove stranice trebaš 2 stvari: preset svog područja i njegovu regiju ako je koristi. Ostalo je za ljude koji vode repetitor.

## Smanji promet {#traffic}

Ove postavke vrijede za svako područje. Svaki repetitor prosljeđuje svaku flood poruku koju čuje. Jedna tvoja poruka troši jedno odašiljanje, plus još jedno za svaki repetitor koji je čuje. Uz radni ciklus od 10 %, repetitor smije odašiljati 360 sekundi na sat. Kratka poruka na kanalu traje oko 0,5 sekundi na presetu EU/UK (Narrow), a 0,23 sekunde na SF7 presetu poput Netherlands. Repetitor tako može proslijediti oko 650 odnosno 1.500 takvih poruka na sat, a taj broj dijele svi oko njega. Poruka koja putuje dalje nego što treba troši dio tog broja.

**Šalji u najmanju regiju kojom dosežeš ljude kojima pišeš.**
Regije su ugniježđene: država, pokrajina, lokalna grupa, svaka sa svojim kodom,
na primjer `nl`, `nl-ov` i `nl-ov-zwo`. Poruka za `nl-ov-zwo` ostaje kod
repetitora u toj grupi. Repetitor prosljeđuje samo regije koje sam ima: ako ima
`nl`, to ne znači da prosljeđuje i `nl-ov`. Svaki repetitor stavi u sve regije
koje poslužuje, i samo u njih; tvoja [lokalna grupa](/community/) zna koje su to.

**U blizini granice dogovori regije sa susjedima.** Repetitor blizu druge
države može imati i regiju te države, na primjer `fr` na njemačkoj strani
Rajne. Tada prosljeđuje poruke za tu regiju preko granice. To najprije dogovori
s grupom s druge strane.

**Ograniči što tvoj repetitor prosljeđuje.** Ove postavke drže blizu kuće
promet koji ne mora putovati daleko:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: adverti, kojima se čvor najavljuje mreži, putuju
  najviše 3 skoka.
- `flood.max.unscoped 1`: poruka bez regije prolazi kroz najviše jedan repetitor.

**Pogledaj koliko koštaju adverti.** U montrealskom meshu više od 1 od 6 paketa
bio je advert: 188.927 od 1.051.112 u 30 dana, prebrojano 20. rujna 2026.
Operateri tog mesha sada savjetuju
[manje adverta i niže ograničenje skokova](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Te vrijednosti vrijede za Montreal. Ako je tvoje područje promijenilo ove postavke,
njegove vrijednosti nalaze se na popisu u nastavku.

## Brži preset ili manje prometa? {#faster}

U opterećenom meshu paketi se sudaraju i poruke se gube. Neke grupe tada prelaze
na brži preset. S nižim spreading factorom (SF) svaki paket traje kraće
u eteru, ali domet je nešto manji.

Nizozemska zajednica izmjerila je to od 6. do 8. ožujka 2026. na 138 parova čvorova
od 24 operatera. Njezino
[izvješće o SF testu](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) pokazalo je:

- Na istim parovima 33,5% traceova stiglo je do drugog kraja na SF8, 59,6% na
  SF7 i 51,5% na SF6.
- Prema procjeni izvješća, SF7 čuje 3 dB slabije od SF8.
- Glavni uzrok neuspjelih traceova bilo je zagušenje. Spreading factor bio je
  na drugom mjestu.

U tom su meshu kraći paketi nadoknadili tih 3 dB. Nizozemska sada koristi SF7, a
[Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) navodi njezine postavke
korak po korak.

Portugal je u listopadu 2025. odabrao SF7 za 868 MHz. Portugalska
[studija](https://www.meshcore.pt/en/docs/articles/estudo868) računa
koliko traje svaki paket.
[Nastavak](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
pokazuje zašto uski kanal na 869.618 MHz ne smeta LoRaWAN-u, mreži
koju koriste mnogi senzori.

Grupe u Hamburgu i Kielu testirale su SF7 14. studenoga 2026., a MeshCore
Analyzer ga je izmjerio. Observeri koji su prešli na SF7 proveli su manje vremena u prijemu.
Udio veza koje su se održale ostao je unutar raspona običnih dana.
[Rezultati](https://meshcore-analyzer.eu/#sf7-hamburg-results) su na njemačkom.
Operateri repetitora HanseMesha zatim su glasali sa 16 prema 2 za SF7. Hamburg i
okolica
[koriste ga od 6. prosinca 2026.](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/)

**Najprije probaj s manje prometa.** Postavke pod
[smanji promet](#traffic) ne smanjuju domet. Na novi preset prijeđi istodobno
sa svim čvorovima u području: čvor čuje samo čvorove na svojem presetu.
Dogovori to u svojoj [lokalnoj grupi](/community/).
