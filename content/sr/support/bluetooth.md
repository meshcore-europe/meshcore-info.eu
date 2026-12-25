---
title: Aplikacija ne pronalazi ili ne zadržava tvoj čvor
lead: 'MeshCore aplikacija ne vidi tvoj čvor preko Bluetooth veze, uparivanje ne uspeva ili veza stalno puca. Prvo proveri firmver: to je najčešći uzrok.'
description: MeshCore aplikacija ne pronalazi tvoj čvor preko Bluetooth veze? Proveri firmver koji si fleševao, kod za uparivanje, staro uparivanje na telefonu i režim za spasavanje. Provereno na firmveru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Ova stranica prati MeshCore firmver 1.19.0.

## 1. Proveri da li je na pločici Bluetooth companion {#firmware}

Samo companion firmver za Bluetooth komunicira sa aplikacijom preko Bluetooth veze.

- **Companion USB** radi samo preko kabla.
- **Repetitor i room server** uopšte nemaju Bluetooth. Njima pristupaš preko
  mesh mreže sa svog companion uređaja ili preko USB-a u
  [serijskoj konzoli](/firmware/console/).

Ponovo fleširaj pomoću [flešera](/firmware/flasher/) i izaberi companion za
Bluetooth.

## 2. Kod za uparivanje {#pin}

Aplikacija traži PIN. Ploča sa ekranom ga prikazuje. Bez ekrana, podrazumevani
PIN je `123456`.

## 3. Uparivanje stalno ne uspeva {#pairing}

Tvoj telefon možda još pamti staro uparivanje, na primer kad si ponovo
fleširao ploču. Ukloni čvor iz Bluetooth podešavanja na telefonu, isključi i
ponovo uključi Bluetooth, pa ih ponovo upari.

## 4. Veza stalno puca {#drops}

Drži telefon blizu čvora. Heltec V3 ima malu ugrađenu Bluetooth antenu koja
doseže samo nekoliko metara.

## 5. Ništa ne pomaže {#rescue}

**Neke ploče imaju korisničko dugme**, na primer neke RAK ploče i Heltec T114.
Drži ga pritisnuto u prvih 8 sekundi posle pokretanja ploče i companion
otvara konzolu za spasavanje preko USB-a. U konzoli na
[flasher.meshcore.io](https://flasher.meshcore.io) komandom `set pin <pin>`
postavljaš novi Bluetooth PIN, a komandom `erase` brišeš uređaj.

**Kreni ispočetka.** U flešeru obriši fleš memoriju i ponovo fleširaj
companion za Bluetooth. Time brišeš i svoj ključ i svoje kontakte: ako se
aplikacija još povezuje, prvo izvezi podešavanja, a posle ih uvezi.

**I dalje ne ide?** Pitaj svoju [lokalnu grupu](/community/) ili pogledaj
ostale [probleme](/support/).
