---
title: Dydy dy ailadroddydd yn clywed dim
lead: Mae dy ailadroddydd yn rhedeg, ond does dim nod gerllaw yn ymddangos yn ei restr. Gwiria'r rhagosodiad, yr enillion derbyn, yr antena, y llawr sŵn a'r ymyriant, yn y drefn honno.
description: Dydy dy ailadroddydd MeshCore yn clywed dim? Gwiria ei ragosodiad radio, yr enillion derbyn wedi'u hybu, yr antena, y llawr sŵn a'r ymyriant ger ei amledd, gyda'r gorchmynion ar gyfer pob un. Wedi'i wirio yn erbyn cadarnwedd 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-13'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Mae'r dudalen hon yn dilyn cadarnwedd MeshCore 1.19.0. Teipia'r gorchmynion yn y
[consol cyfresol](/firmware/console/) dros USB, neu drwy fewngofnodi o bell o'th
gydymaith. Mae'r dudalen [gorchmynion CLI](/guides/cli/) yn esbonio pob un.

## 1. Gwiria beth mae'n ei glywed {#check}

Mae `neighbors` yn rhestru'r ailadroddyddion a glywodd yn uniongyrchol, o'u 8 advert diwethaf.
Mae `stats-radio`, dros USB yn unig, yn dangos y llawr sŵn, cryfder y signal diwethaf
a'r gwallau derbyn.

## 2. Mae'r rhagosodiad yn cyfateb i'th ardal {#preset}

```
get radio
```

Rhaid i'r 4 gwerth, sef amledd, lled band, ffactor lledaenu a chyfradd codio, gyfateb
i'r rhagosodiad yn y [gosodiadau ar gyfer dy ardal](/guides/settings/). Os yw un
yn wahanol, fydd yr ailadroddydd ddim yn clywed dim byd.

## 3. Mae'r enillion derbyn uwch ymlaen {#rxgain}

```
get radio.rxgain
```

Dylai ddweud `on`. Os gwnest ti ddiweddaru ailadroddydd i 1.14.1 neu fersiwn diweddarach heb ddileu'r
fflach, gall fod yn `off`. Tro fe ymlaen gyda `set radio.rxgain on`.

## 4. Yr antena {#antenna}

Gwiria fod yr antena wedi'i sgriwio'n dynn, ei fod yn addas ar gyfer 868 MHz, a bod ei gebl
heb ei wasgu na'i wlychu. Mae'r [canllaw antena](/guides/antenna/) yn trafod cysylltwyr a
cholled cebl.

## 5. Darllena'r llawr sŵn {#noise}

Mae `stats-radio` yn dangos y llawr sŵn mewn dBm: y sŵn radio mae dy ailadroddydd yn ei
glywed pan nad oes neb yn trawsyrru. Po isaf, tawelaf. Ar 2 Rhagfyr 2026, roedd hanner
y 1,543 arsylwr ar y [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
yn darllen -109 dBm neu'n is. Roedd y chwarter tawelaf yn darllen -115 neu'n is, a'r
degfed mwyaf swnllyd -91 neu'n uwch.

- **-110 neu'n is:** safle tawel. Os nad yw'n clywed dim o hyd, mae'r
  achos yng nghamau 2 i 4.
- **Uwch na -100:** mae dy ailadroddydd yn hanner byddar. Am bob dB uwchlaw -110, mae
  angen dB yn rhagor o signal ar nod i'w gyrraedd. Felly mae'n colli'r nodau gwan y mae
  ailadroddydd tawel yn eu clywed. Chwilia am drosglwyddydd cryf ger yr
  antena, fel mast ffonau symudol ar yr un to. Yna rho gynnig ar gam 6,
  a hidlydd os nad yw hynny'n helpu.

**Dewisa'r hidlydd.** Mae hidlydd rhwng y radio a'r antena yn gadael dy fand drwodd
ac yn atal y gweddill. Mae hidlydd SAW bach yn ddigon i nod ar bŵer
isel. Ar fast gydag antenâu ffonau symudol, neu uwchlaw pŵer graddedig yr hidlydd SAW,
defnyddia hidlydd ceudod: mae'n colli llai ac yn goddef sawl wat.
Mae'r [canllaw antena](/guides/antenna/#filters) yn cymharu'r ddau ac yn dweud
beth i'w wirio yn y daflen ddata.

Os yw dy ailadroddydd hefyd yn arsylwr, mae ei dudalen ar y MeshCore Analyzer
yn dangos ei lawr sŵn fesul awr mewn siart. Os yw'r llawr yn neidio ar oriau penodol,
mae hynny'n pwyntio at drosglwyddydd sydd ymlaen ar yr oriau hynny.

## 6. Mae ymyriant yn byddaru'r radio {#agc}

Gall trosglwyddydd cryf ger amledd dy ailadroddydd wneud ei radio'n fyddar i
signalau gwan. Mae ailosod rheolaeth enillion y radio bob ychydig eiliadau yn helpu:

```
set agc.reset.interval 4
```

Mae'r gwerth mewn eiliadau, wedi'i dalgrynnu i lawr i luosrif o 4. Mae `0` yn ei
ddiffodd, a dyna'r rhagosodiad.

**Yn dal yn sownd?** Gofynna i'th [grŵp lleol](/community/), neu edrycha ar y
[problemau](/support/) eraill.
