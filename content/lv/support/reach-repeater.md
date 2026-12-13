---
title: Kā sasniegt retranslatoru
lead: 'Retranslatoru tu sasniedz pa mesh tīklu no sava companion: pieslēdzies ar tā paroli un nolasi tā statusu. Ar Bluetooth retranslatoram pieslēgties nevar.'
description: 'Pieslēdzies MeshCore retranslatoram: lietotnē ienāc pa mesh tīklu kā viesis vai administrators, pārbaudi, vai tas atbild, un izseko ceļu līdz tam. Pārbaudīts ar programmaparatūru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-13'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Šī lapa atbilst MeshCore programmaparatūrai 1.19.0. Dažādās lietotnes versijās
izvēlņu nosaukumi var nedaudz atšķirties.

Retranslatoram nav Bluetooth. Tu to sasniedz pa mesh tīklu vai ar kabeli:

- **Pa mesh tīklu**, no lietotnes savā companion. Tas darbojas visur, kur
  sniedzas mesh tīkls.
- **Pa USB**, ar kabeli, [seriālajā konsolē](/firmware/console/).

## Pieslēgšanās pa mesh tīklu {#login}

1. Atrodi retranslatoru savos kontaktos. Tas parādās, kad tevi ir sasniedzis
   tā advert. Retranslatori to sūta ik pēc 47 stundām.
2. Atver to un pieslēdzies.
   - Kā **viesis** ar viesa paroli vai bez paroles, ja tādas nav. Tu
     redzi tā statusu un kaimiņus.
   - Ar **tikai lasīšanas paroli**, ja tā īpašnieks tādu ir iestatījis. Tad tu
     redzi arī tā sensorus. Retranslatoriem šī parole ir kopš 1.19.
   - Kā **administrators** ar administratora paroli. Tad tu vari mainīt arī
     tā iestatījumus. Skaties [retranslatora pārvaldība](/support/manage-repeater/).
3. Kad esi pieslēdzies, pieprasi tā statusu: akumulatora līmeni, cik ilgi tas
   darbojas un cik paketes tas ir nosūtījis un uztvēris.

Katrs pieprasījums rada datplūsmu mesh tīklā. Pieslēdzies tad, kad tev vajag,
nevis pēc grafika.

## Pārbaudi, vai tas atbild {#ping}

Atbilde uz tavu pieslēgšanos ir pārbaude: retranslators tevi dzirdēja, un tu
dzirdēji to. Ja atbildes nav, viens no abiem virzieniem nav izgājis cauri.
Mēģini vēlreiz no augstākas vietas vai pārbaudi ceļu, kā aprakstīts zemāk.

**Izseko ceļu.** Lietotnē vari nosūtīt izsekošanu pa ceļu līdz kontaktam.
Katrs retranslators pa ceļam pievieno, cik labi tas dzirdēja iepriekšējo.
Tad tu redzi, kurš lēciens ir vājš.

## Tas neatbild {#fails}

- **Parole ir nepareiza.** Uz nepareizu paroli retranslators neatbild vispār.
  Tāpēc izskatās, ka tas ir ārpus darbības zonas.
- **Tas ir ārpus darbības zonas.** Kā atrast retranslatoru savā darbības
  zonā, skaties sadaļā [nav mezglu vai kontaktu](/support/no-nodes/#reach).
- **Ceļš līdz tam ir pārtrūcis.** Lietotnē atiestati ceļu līdz retranslatoram.
  Tad nākamā pieslēgšanās notiks ar flood.

Tālāk: [retranslatora pārvaldība](/support/manage-repeater/).
