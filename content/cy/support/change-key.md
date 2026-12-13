---
title: Newid dy allwedd
lead: Dy allwedd gyhoeddus yw hunaniaeth dy nod. Rho allwedd â rhagddodiad rhydd i ailadroddydd, neu symud allwedd dy gydymaith i fwrdd newydd.
description: 'Newid allwedd gyhoeddus nod MeshCore: gosod allwedd newydd ar ailadroddydd dros USB, neu fewnforio allwedd i dy gydymaith o’r ap, a beth sy’n newid i dy gysylltiadau. Wedi’i wirio yn erbyn cadarnwedd 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-13'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Mae’r dudalen hon yn dilyn cadarnwedd MeshCore 1.19.0. Gall enwau’r dewislenni
amrywio ychydig rhwng fersiynau’r ap.

Mae gan bob nod allwedd breifat ac allwedd gyhoeddus. Mae’r nod yn eu creu ar
hap pan fyddi di’n ei fflachio am y tro cyntaf. Yr allwedd gyhoeddus yw ei
hunaniaeth: mae cysylltiadau’n ei adnabod wrth yr allwedd honno. Mae llwybr yn
enwi ailadroddydd wrth ei beitiau cyntaf, sef y *rhagddodiad*.

**I bawb arall, mae allwedd newydd yn nod newydd.** Ni all cysylltiadau oedd yn
adnabod yr hen allwedd dy gyrraedd di mwyach. Anfona advert gorlif wedyn, er
mwyn iddyn nhw allu dy ychwanegu di eto.

## Creu allwedd {#make}

Gyda [Cynhyrchu allwedd](/guides/keygen/), rwyt ti’n creu allwedd yn dy
borwr, gyda rhagddodiad o dy ddewis. Dewisa un nad yw’r un ailadroddydd yn
agos atat ti yn ei ddefnyddio.

## Ar ailadroddydd neu weinydd ystafell {#repeater}

Dros USB, yn y [consol cyfresol](/firmware/console/):

1. Mae `get prv.key` yn dangos yr allwedd breifat bresennol. Cadwa hi’n rhywle diogel.
2. Mae `set prv.key <key>` yn gosod yr un newydd.
3. Mae `reboot` yn rhoi’r newid ar waith.

## Ar dy gydymaith {#companion}

Yn yr ap, allforia allwedd breifat dy gydymaith cyn i ti newid dim.
Yna mewnforia’r allwedd newydd yng ngosodiadau’r ap.

Gyda’r un camau, rwyt ti’n symud dy hunaniaeth i fwrdd newydd. Allforia’r
allwedd o’r hen gydymaith a’i mewnforio i’r un newydd. Wedyn mae dy
gysylltiadau’n dy gyrraedd di fel o’r blaen.

## Cadw dy allwedd yn ddiogel {#safe}

Gall unrhyw un sydd â dy allwedd breifat anfon negeseuon fel ti. Paid â’i
rhannu, a phaid â’i rhoi mewn sgrinlun.
