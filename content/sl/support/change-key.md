---
title: Zamenjaj ključ
lead: Javni ključ je identiteta tvojega vozlišča. Repetitorju lahko daš ključ s prosto predpono ali pa ključ svojega companiona preseliš na novo ploščo.
description: 'Zamenjaj javni ključ vozlišča MeshCore: repetitorju prek USB nastavi nov ključ ali pa ključ uvozi v companion iz aplikacije. Preberi tudi, kaj se spremeni za tvoje stike. Preverjeno z vdelano programsko opremo 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Ta stran velja za vdelano programsko opremo MeshCore 1.19.0. Imena menijev se med
različicami aplikacije lahko nekoliko razlikujejo.

Vsako vozlišče ima zasebni ključ in javni ključ. Oba nastaneta naključno, ko ga
prvič sprogramiraš. Javni ključ je njegova identiteta: stiki ga poznajo po tem ključu.
Pot pa repetitor označi s prvimi bajti ključa, s t. i. *predpono*.

**Z novim ključem si za vse ostale novo vozlišče.** Stiki, ki so poznali stari
ključ, te ne dosežejo več. Po menjavi pošlji najavo s poplavljanjem, da te lahko spet
dodajo.

## Ustvari ključ {#make}

Z orodjem [Ustvari ključ](/guides/keygen/) ustvariš ključ v brskalniku, s
predpono po svoji izbiri. Izberi predpono, ki je ne uporablja noben repetitor v
tvoji bližini.

## Na repetitorju ali sobnem strežniku {#repeater}

Prek USB v [serijski konzoli](/firmware/console/):

1. Z `get prv.key` izpišeš trenutni zasebni ključ. Shrani ga na varno mesto.
2. Z `set prv.key <key>` nastaviš novega.
3. Z `reboot` novi ključ začne veljati.

## Na tvojem companionu {#companion}

Preden karkoli spremeniš, v aplikaciji izvozi zasebni ključ svojega companiona.
Nato v nastavitvah aplikacije uvozi novi ključ.

Z enakimi koraki preseliš svojo identiteto na novo ploščo. Ključ izvozi iz
starega companiona in ga uvozi v novega. Tvoji stiki te potem dosežejo kot prej.

## Varuj svoj ključ {#safe}

Kdor ima tvoj zasebni ključ, lahko pošilja v tvojem imenu. Ne deli ga z nikomer
in ga ne pokaži na posnetku zaslona.
