---
title: Aplikacija ne pronalazi tvoj čvor ili gubi vezu s njim
lead: 'Aplikacija MeshCore ne vidi tvoj čvor preko Bluetootha, uparivanje ne uspijeva ili se veza stalno prekida. Najprije provjeri firmware: to je najčešći uzrok.'
description: Aplikacija MeshCore ne pronalazi tvoj čvor preko Bluetootha? Provjeri firmware koji si flashao, kod za uparivanje, staro uparivanje na mobitelu i način za spašavanje. Provjereno na firmwareu 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Ova stranica odgovara MeshCore firmwareu 1.19.0.

## 1. Provjeri je li na pločici Bluetooth companion {#firmware}

S aplikacijom preko Bluetootha komunicira samo companion firmware za Bluetooth.

- **Companion USB** radi samo preko kabela.
- **Repetitor i room server** uopće nemaju Bluetooth. Do njih dolaziš preko
  mesha sa svog companiona ili preko USB-a u
  [serijskoj konzoli](/firmware/console/).

Ponovno flashaj pomoću [flashera](/firmware/flasher/) i odaberi companion za
Bluetooth.

## 2. Kod za uparivanje {#pin}

Aplikacija traži PIN. Ploča sa zaslonom ga prikazuje. Bez zaslona zadani je
PIN `123456`.

## 3. Uparivanje stalno ne uspijeva {#pairing}

Mobitel možda još pamti staro uparivanje, na primjer nakon ponovnog flashanja
ploče. Ukloni čvor iz Bluetooth postavki mobitela, isključi i uključi Bluetooth
pa ga ponovno upari.

## 4. Veza se stalno prekida {#drops}

Drži mobitel blizu čvora. Heltec V3 ima malu ugrađenu Bluetooth antenu s
dometom od samo nekoliko metara.

## 5. Ništa ne pomaže {#rescue}

**Neke ploče imaju korisničku tipku**, na primjer neke RAK ploče i Heltec T114.
Drži je pritisnutu u prvih 8 sekundi nakon pokretanja ploče. Companion tada
otvara konzolu za spašavanje preko USB-a. U konzoli na
[flasher.meshcore.io](https://flasher.meshcore.io) naredbom `set pin <pin>`
postavljaš novi Bluetooth PIN, a naredbom `erase` brišeš uređaj.

**Kreni ispočetka.** U flasheru obriši flash i ponovno flashaj Bluetooth
companion. Time brišeš i svoj ključ i svoje kontakte. Ako se aplikacija još
povezuje, najprije izvezi postavke, a nakon toga ih uvezi.

**I dalje zapinješ?** Pitaj svoju [lokalnu grupu](/community/) ili pogledaj
ostale [probleme](/support/).
