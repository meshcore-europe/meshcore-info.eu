---
title: Cyrraedd ailadroddydd
lead: 'Rwyt ti''n cyrraedd ailadroddydd dros y rhwyll, o dy gydymaith: mewngofnoda gyda''i gyfrinair a darllen ei statws. Nid yw Bluetooth yn cysylltu ag ailadroddydd.'
description: 'Cysylltu ag ailadroddydd MeshCore: mewngofnoda dros y rhwyll o''r ap fel gwestai neu weinyddwr, gwiria ei fod yn ateb, ac olrhain y llwybr ato. Wedi''i wirio yn erbyn cadarnwedd 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-13'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Mae'r dudalen hon yn dilyn cadarnwedd MeshCore 1.19.0. Gall enwau'r dewislenni amrywio ychydig
rhwng fersiynau'r ap.

Does gan ailadroddydd ddim Bluetooth. Rwyt ti'n ei gyrraedd dros y rhwyll neu dros gebl:

- **Dros y rhwyll**, o'r ap ar dy gydymaith. Mae hyn yn gweithio o unrhyw le
  mae'r rhwyll yn ei gyrraedd.
- **Dros USB**, gyda chebl, yn y [consol cyfresol](/firmware/console/).

## Mewngofnodi dros y rhwyll {#login}

1. Chwilia am yr ailadroddydd yn dy gysylltiadau. Mae'n ymddangos ar ôl i'w advert dy
   gyrraedd. Mae ailadroddyddion yn anfon un bob 47 awr.
2. Agor e a mewngofnoda.
   - Fel **gwestai**, gyda'r cyfrinair gwestai, neu heb un pan nad oes ganddo un.
     Rwyt ti'n darllen ei statws a'i gymdogion.
   - Gyda'r **cyfrinair darllen yn unig**, pan fydd ei berchennog wedi gosod un.
     Rwyt ti hefyd yn darllen ei synwyryddion. Mae gan ailadroddyddion y cyfrinair
     hwn ers 1.19.
   - Fel **gweinyddwr**, gyda'r cyfrinair gweinyddwr. Rwyt ti hefyd yn newid ei
     osodiadau. Gweler [rheoli ailadroddydd](/support/manage-repeater/).
3. Unwaith y byddi di i mewn, gofyn am ei statws: ei fatri, am faint mae wedi bod
   ymlaen, a faint o becynnau a anfonodd ac a glywodd.

Mae pob cais yn draffig ar y rhwyll. Mewngofnoda pan fydd angen, nid ar amserydd.

## Gwirio ei fod yn ateb {#ping}

Ateb i dy fewngofnodi yw'r gwiriad: clywodd yr ailadroddydd di, a chlywaist ti
e'n ôl. Mae diffyg ateb yn golygu na ddaeth un o'r ddau drwodd. Rho gynnig arall o
le uwch, neu gwiria'r llwybr isod.

**Olrhain y llwybr.** Gall yr ap anfon olrheiniad ar hyd y llwybr i gyswllt.
Mae pob ailadroddydd ar y ffordd yn ychwanegu pa mor dda y clywodd yr un o'i
flaen. Wedyn rwyt ti'n gweld pa naid sy'n wan.

## Dydy e ddim yn ateb {#fails}

- **Mae'r cyfrinair yn anghywir.** Dydy ailadroddydd ddim yn ateb cyfrinair anghywir
  o gwbl, felly mae'n edrych fel petai e allan o gyrraedd.
- **Mae e allan o gyrraedd.** Gweler
  [dim nodau na chysylltiadau](/support/no-nodes/#reach) i weld sut i ddod o hyd i
  ailadroddydd o fewn cyrraedd.
- **Torrodd y llwybr ato.** Ailosoda'r llwybr i'r ailadroddydd yn yr ap, fel bod
  y mewngofnodi nesaf yn mynd fel gorlif.

Nesaf: [rheoli ailadroddydd](/support/manage-repeater/).
