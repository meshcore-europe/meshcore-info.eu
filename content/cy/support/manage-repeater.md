---
title: Rheoli ailadroddydd
lead: Mewngofnoda fel gweinyddwr yn yr ap a newid gosodiadau dy ailadroddydd dros y radio, heb ddringo ato. Mae angen y cebl USB ar ambell orchymyn.
description: 'Ffurfweddu ailadroddydd MeshCore o bell: mewngofnodi fel gweinyddwr yn yr ap, newid ei osodiadau dros y rhwyll, gosod ei gloc, a beth sydd angen USB. Wedi’i wirio yn erbyn cadarnwedd 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-13'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Mae’r dudalen hon yn dilyn cadarnwedd MeshCore 1.19.0. Gall enwau’r dewislenni
amrywio ychydig rhwng fersiynau o’r ap.

Rwyt ti’n gosod ailadroddydd newydd dros USB yn gyntaf: ei ragosodiad, ei enw a’i
gyfrineiriau. Mae’r [canllaw ailadroddydd](/repeater-guide/#config) yn dangos sut.
Unwaith y bydd ar y rhwyll, rwyt ti’n ei reoli o unrhyw le y mae’r rhwyll yn ei gyrraedd.

## Mewngofnodi fel gweinyddwr {#login}

1. Chwilia am yr ailadroddydd yn dy gysylltiadau a’i agor.
2. Mewngofnoda gyda chyfrinair y gweinyddwr. Darllena
   [cyrraedd ailadroddydd](/support/reach-repeater/) pan nad yw’n ateb.
3. Agor ei osodiadau, neu ei linell orchymyn i deipio gorchmynion.

Ar Android ac iOS, mae’r ap yn gwneud i ti aros rhwng ceisiadau, oni bai dy fod
di’n datgloi rheoli o bell gyda phryniant yn yr ap. Yn yr apiau Windows a macOS,
mae wedi’i ddatgloi. Gweler [apiau MeshCore](/apps/#cost).

## Beth y gelli di ei newid {#settings}

Dros y radio, rwyt ti’n defnyddio’r un gorchmynion â thros USB. Dyma’r rhai sydd
eu hangen arnat ti amlaf:

| Beth | Gorchymyn |
| --- | --- |
| Ei enw | `set name <name>` |
| Ei leoliad | `set lat <degrees>` a `set lon <degrees>` |
| Ei gloc, o amser dy ffôn | `clock sync` |
| Oriau rhwng adverts gorlif | `set flood.advert.interval <hours>` |
| Ei gyhoeddi nawr | `advert` |
| Ailgychwyn | `reboot` |

**Defnyddia werthoedd dy ardal.** Efallai fod dy ardal wedi newid rhai o’r
gwerthoedd diofyn, fel yr oriau rhwng adverts. Mae
[Gosodiadau a argymhellir](/guides/settings/) yn eu rhestru fesul ardal, gyda’r
gorchmynion i’w copïo. Mae’r adran
[cadw traffig yn isel](/guides/settings/#traffic) yn berthnasol i bob ardal.

**Gosoda’r cloc bob hyn a hyn.** Heb fodiwl cloc, mae ailadroddydd yn colli’r
amser bob tro y mae’r pŵer yn torri. Mae `clock sync` yn ei osod o dy ffôn.

**Diweddara fe dros yr awyr.** Mae `start ota` yn cychwyn diweddariad cadarnwedd
ar fyrddau sy’n ei gefnogi. Mae’r camau yn y
[canllaw ailadroddydd](/repeater-guide/#update).

## Beth sy’n gofyn am USB {#usb}

Mae rhai gorchmynion yn gweithio dros USB yn unig, fel `set freq` a’r ailosodiad
ffatri `erase`. Gall newid y rhagosodiad dros y radio hefyd dy dorri di i ffwrdd:
wedyn dydy’r ailadroddydd ddim yn clywed dy gydymaith mwyach. Newidia’r rhagosodiad
dros USB.

Mae pob gorchymyn, gyda’r hyn mae’n ei wneud a’i werth cychwynnol, i’w weld yn
[gorchmynion CLI](/guides/cli/).
