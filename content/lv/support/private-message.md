---
title: Nosūti privātu ziņu
lead: 'Atver kontaktu un raksti. Ziņu var izlasīt tikai šis cilvēks: tā ir šifrēta no gala līdz galam, un lietotne parāda, kad tā ir nonākusi.'
description: 'Nosūti privātu (tiešo) MeshCore ziņu: atver kontaktu un raksti, redzi, kad tā ir nonākusi, un uzzini, ko darīt, ja tā nenonāk. Pārbaudīts ar programmaparatūru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-13'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Šī lapa atbilst MeshCore programmaparatūrai 1.19.0. Izvēlņu nosaukumi dažādās
lietotnes versijās var nedaudz atšķirties.

Privāta ziņa jeb tiešā ziņa nonāk pie viena kontakta. Kanāla ziņa nonāk pie
visiem, kam ir šis kanāls.

## Nosūti to {#send}

1. Tev un otrai pusei jābūt vienam otra kontaktos. Skati
   [pievieno kontaktu](/support/add-contact/).
2. Atver kontaktu lietotnē un uzraksti ziņu.
3. Nosūti to. Kad otra puse apstiprina saņemšanu, lietotne ziņu atzīmē.

Ziņu var izlasīt tikai šis kontakts: tā ir šifrēta no gala līdz galam.
Retranslatori pa ceļam to nodod tālāk, bet nelasa.

## Kā ziņa atrod ceļu {#route}

Tava pirmā ziņa kontaktam tiek sūtīta kā flood: katrs retranslators, kas to
uztver, to nodod tālāk. Apstiprinājums atnes atpakaļ ceļu, pa kuru ziņa gāja.
Tavas nākamās ziņas iet pa šo ceļu, un sūta tikai retranslatori, kas ir šajā ceļā.

Ja ceļš pārtrūkst, lietotne ziņu sūta vēlreiz. Pēc noklusējuma pēdējo mēģinājumu
tā sūta kā flood. Tad vecā ceļa vietā stājas jauns. Ceļu uz šo kontaktu lietotnē
vari atiestatīt arī pats.

## Ziņa nenonāk {#fails}

Ja ziņai nav apstiprinājuma, tā nav sasniegusi otru pusi vai apstiprinājums
pazuda atpakaļceļā. Cēloņus, sākot ar ticamāko, skati sadaļā
[ziņas nenonāk](/support/messages/#direct).

Tālāk: [sazinies ar retranslatoru](/support/reach-repeater/).
