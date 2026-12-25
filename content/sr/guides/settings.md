---
title: Preporučena podešavanja
layout: settings
lead: Radio preset koji koristi tvoja oblast i podešavanja koja su promenili tvoji susedi. Izaberi svoju zemlju, podesi preset i kopiraj komande.
description: MeshCore radio preset po oblasti u Evropi, njeni regioni i podešavanja repetitora i companion uređaja koja su lokalne grupe promenile, sa komandama.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Svaka oblast u nastavku koristi sopstveni radio preset ili menja nekoliko podrazumevanih
podešavanja MeshCore-a. Sve što nije navedeno ostaje podrazumevano, pa menjaš samo
ono što je tvoja oblast promenila. Repetitor prosleđuje poruke za sve. Companion je
čvor sa kog šalješ poruke: uparen s telefonom ili laptopom preko Bluetooth-a ili
USB-a, ili sa sopstvenim ekranom.

U [vodiču za repetitor](/repeater-guide/#config) vidiš kako da dođeš do
komandne linije svog repetitora. U [serijskoj konzoli](/firmware/console/) na ovom
sajtu sam kucaš komande. Ispod svake oblasti možeš i da pošalješ njena
podešavanja preko USB-a. Pogledaj i [zakonska ograničenja](/repeater-guide/#legal)
na 868 MHz.

**Imaš samo companion?** Tada ti sa ove stranice trebaju 2 stvari: preset tvog kraja i njegov region ako ga koristi. Ostalo je za ljude koji vode repetitor.

## Smanji saobraćaj {#traffic}

Ova podešavanja važe za svaku oblast. Svaki repetitor prosleđuje svaku flood
poruku koju čuje. Jedna tvoja poruka znači jedno emitovanje, plus po jedno za
svaki repetitor koji je čuje. Uz duty cycle od 10% repetitor sme da
emituje 360 sekundi po satu. Kratka poruka na kanalu traje oko 0,5
sekundi na presetu EU/UK (Narrow) i 0,23 sekunde na SF7 presetu kao što je
Netherlands. Repetitor tako može da prosledi oko 650 ili 1.500 takvih poruka po
satu, a svi oko njega dele taj broj. Poruka koja putuje dalje nego što treba
troši deo tog broja.

**Šalji u najmanji region preko kog stižeš do ljudi kojima pišeš.**
Regioni su ugnežđeni: zemlja, pokrajina i lokalna grupa, svaka sa svojim kodom,
na primer `nl`, `nl-ov` i `nl-ov-zwo`. Poruka za `nl-ov-zwo` ostaje kod
repetitora u toj grupi. Repetitor prosleđuje samo regione koje sam ima:
ako ima `nl`, to ne znači da prosleđuje i `nl-ov`. Stavi svaki repetitor u sve
regione koje opslužuje, i samo u njih. Tvoja [lokalna grupa](/community/) zna
koji su to regioni.

**Blizu granice, dogovori regione sa susedima.** Repetitor blizu druge zemlje
može da ima i region te zemlje, na primer `fr` na nemačkoj strani Rajne. Tada
prosleđuje poruke za taj region preko granice. Prvo se o tome dogovori sa grupom
s druge strane.

**Ograniči šta tvoj repetitor prosleđuje.** Ova podešavanja drže blizu kuće
saobraćaj koji ne mora daleko da putuje:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: adverti, kojima se čvor najavljuje mreži, putuju
  najviše 3 skoka.
- `flood.max.unscoped 1`: poruka bez regiona prolazi kroz najviše jedan
  repetitor.

**Pogledaj koliko adverti koštaju.** U mesh mreži u Montrealu više od 1 od 6 paketa
bio je advert: 188.927 od 1.051.112 za 30 dana, prebrojano 20. septembra 2026.
Operatori te mreže sada savetuju
[manje adverta i niže ograničenje hopova](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Te vrednosti važe za Montreal. Ako je tvoja oblast promenila ova podešavanja,
njene vrednosti su na listi ispod.

## Brži preset ili manje saobraćaja? {#faster}

U zauzetoj mesh mreži paketi se sudaraju i poruke se gube. Neke grupe tada
prelaze na brži preset. Sa nižim spreading factorom (SF) svaki paket kraće
traje u etru, ali domet je nešto manji.

Holandska zajednica izmerila je ovo od 6. do 8. marta 2026, na 138 parova čvorova
od 24 operatora. Njihov
[izveštaj o SF testu](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) je utvrdio sledeće:

- Na istim parovima je 33,5% trace provera stiglo do drugog kraja na SF8, 59,6% na
  SF7 i 51,5% na SF6.
- Prema proceni iz izveštaja, SF7 čuje 3 dB lošije od SF8.
- Zagušenje je bilo glavni uzrok neuspelih trace provera. Spreading factor je bio
  na drugom mestu.

U toj mesh mreži kraći paketi nadoknadili su tih 3 dB. Holandija sada
koristi SF7, a [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) opisuje
njena podešavanja korak po korak.

Portugal je u oktobru 2025. izabrao SF7 za 868 MHz. Njihova
[studija](https://www.meshcore.pt/en/docs/articles/estudo868) računa koliko
traje svaki paket. Njihov
[nastavak](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
pokazuje zašto uzak kanal na 869.618 MHz ne smeta LoRaWAN-u, mreži
koju koriste mnogi senzori.

Grupe u Hamburgu i Kilu testirale su SF7 14. novembra 2026, a MeshCore
Analyzer je to merio. Observeri koji su prešli na SF7 proveli su manje vremena u prijemu.
Udeo veza koje su opstale ostao je u rasponu koji se viđa i običnim danima.
[Rezultati](https://meshcore-analyzer.eu/#sf7-hamburg-results) su na nemačkom.
Operatori repetitora iz HanseMesh-a zatim su sa 16 prema 2 glasali za SF7. Hamburg i
okolina ga
[koriste od 6. decembra 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Prvo probaj sa manje saobraćaja.** Podešavanja iz
[smanji saobraćaj](#traffic) ne smanjuju domet. Na novi preset pređi
istovremeno sa svim čvorovima u oblasti: čvor čuje samo čvorove na svom presetu.
Dogovori se o tome u svojoj [lokalnoj grupi](/community/).
