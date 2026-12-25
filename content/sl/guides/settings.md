---
title: Priporočene nastavitve
layout: settings
lead: Radijska prednastavitev tvojega območja in nastavitve, ki so jih spremenili tvoji sosedje. Izberi državo, nastavi prednastavitev in kopiraj ukaze.
description: Prednastavitev MeshCore radia za vsako območje v Evropi, njegove regije ter nastavitve repetitorja in companiona, ki so jih spremenile lokalne skupine, z ukazi.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Vsako od spodnjih območij uporablja svojo radijsko prednastavitev ali spremeni nekaj privzetih nastavitev MeshCore. Vse, česar ni na seznamu, ostane privzeto, zato spremeniš le tisto, kar je spremenilo tvoje območje. Repetitor posreduje sporočila vseh naprej. Companion je vozlišče, s katerega pošiljaš sporočila: seznanjeno je s tvojim telefonom ali prenosnikom prek povezave Bluetooth ali USB, ali pa ima svoj zaslon.

[Vodnik za repetitor](/repeater-guide/#config) ti pokaže, kako prideš do ukazne vrstice
svojega repetitorja. V [serijsko konzolo](/firmware/console/) na tem spletnem mestu
ukaze vpisuješ sam. Pod vsakim področjem lahko njegove nastavitve pošlješ tudi prek USB.
Oglej si še [zakonske omejitve](/repeater-guide/#legal) na 868 MHz.

**Imaš samo companion?** Potem s te strani potrebuješ 2 stvari: prednastavitev svojega območja in njegovo regijo, če jo uporablja. Ostalo je za ljudi, ki skrbijo za repetitor.

## Omeji promet {#traffic}

Te nastavitve veljajo za vsa območja. Vsak repetitor posreduje vsako sporočilo s poplavljanjem, ki ga sliši. Vsako tvoje sporočilo stane eno oddajo in še eno za vsak repetitor, ki ga sliši. Pri 10-odstotnem obratovalnem ciklu sme repetitor oddajati 360 sekund na uro. Kratko sporočilo v kanalu traja približno 0,5 sekunde na prednastavitvi EU/UK (Narrow) in 0,23 sekunde na prednastavitvi SF7, kot je Netherlands. Repetitor jih tako lahko posreduje približno 650 oziroma 1500 na uro, to število pa si delijo vsi okoli njega. Sporočilo, ki potuje dlje, kot je treba, porabi del tega.

**Pošiljaj v najmanjšo regijo, ki še doseže ljudi, ki jim pišeš.**
Regije so vgnezdene druga v drugo: država, pokrajina, lokalna skupina, vsaka s svojo
kodo, na primer `nl`, `nl-ov` in `nl-ov-zwo`. Sporočilo za `nl-ov-zwo` ostane pri
repetitorjih v tej skupini. Repetitor posreduje samo regije, ki jih ima nastavljene:
če ima `nl`, zato še ne posreduje `nl-ov`. Vsak repetitor dodaj v vse regije, ki
jih pokriva, in samo vanje. Katere so te regije, ve tvoja [lokalna skupina](/community/).

**Ob meji se o regijah dogovori s sosedi.** Repetitor blizu druge države ima lahko
nastavljeno tudi regijo te države, na primer `fr` na nemški strani Rena. Tako
sporočila za to regijo posreduje čez mejo. O tem se najprej dogovori s skupino
na drugi strani.

**Omeji, kaj tvoj repetitor posreduje.** Te nastavitve zadržijo blizu doma promet,
ki mu ni treba potovati daleč:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: oglasi, ki vozlišče najavijo omrežju, potujejo največ
  3 skoke.
- `flood.max.unscoped 1`: sporočilo brez regije gre skozi največ en repetitor.

**Poglej, koliko stanejo najave.** V montrealski mreži je bil več kot 1 od 6 paketov
najava: 188.927 od 1.051.112 v 30 dneh, prešteto 20. septembra 2026.
Njeni upravljavci zdaj svetujejo
[manj najav in nižjo omejitev skokov](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Te vrednosti veljajo za Montreal. Če so na tvojem območju te nastavitve spremenili,
so tamkajšnje vrednosti na spodnjem seznamu.

## Hitrejša prednastavitev ali manj prometa? {#faster}

V zasedeni mreži paketi trčijo in sporočila se izgubijo. Nekatere skupine zato preidejo
na hitrejšo prednastavitev. Nižji faktor razširjanja (SF) pošlje vsak paket v krajšem
času, a ne seže čisto tako daleč.

Nizozemska skupnost je to izmerila od 6. do 8. marca 2026 na 138 parih vozlišč
24 upravljavcev. Njeno
[poročilo o testu SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) je pokazalo:

- Na istih parih je drugi konec doseglo 33,5 % sledenj na SF8, 59,6 % na
  SF7 in 51,5 % na SF6.
- Po oceni poročila ima SF7 za 3 dB slabši sprejem kot SF8.
- Sledenja so najpogosteje spodletela zaradi zasedenosti. Faktor razširjanja je bil
  na drugem mestu.

V tej mreži so krajši paketi odtehtali tiste 3 dB. Nizozemska zdaj uporablja SF7, [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) pa korak za korakom opiše njene nastavitve.

Portugalska je oktobra 2025 za 868 MHz izbrala SF7. Njena
[študija](https://www.meshcore.pt/en/docs/articles/estudo868) izračuna, koliko
časa traja vsak paket.
[Nadaljevanje](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
pokaže, zakaj se ozek kanal na 869.618 MHz izogne omrežju LoRaWAN,
ki ga uporablja veliko senzorjev.

Skupini v Hamburgu in Kielu sta 14. novembra 2026 preizkusili SF7, MeshCore
Analyzer pa je preizkus izmeril. Opazovalci, ki so prešli na SF7, so za sprejem porabili manj časa.
Delež povezav, ki so zdržale, je ostal znotraj razpona običajnih dni.
[Rezultati](https://meshcore-analyzer.eu/#sf7-hamburg-results) so v nemščini.
Upravljavci repetitorjev skupine HanseMesh so nato s 16 glasovi proti 2 podprli SF7.
Hamburg z okolico ga
[uporablja od 6. decembra 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Najprej poskusi z manj prometa.** Nastavitve v razdelku
[omeji promet](#traffic) ne zmanjšajo dosega. Na novo prednastavitev preidi
hkrati z vsemi vozlišči na območju: vozlišče sliši samo vozlišča na svoji prednastavitvi.
O tem se dogovori v svoji [lokalni skupini](/community/).
