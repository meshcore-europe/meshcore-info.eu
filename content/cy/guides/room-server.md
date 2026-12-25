---
title: Gosod gweinydd ystafell
lead: Bwrdd negeseuon i dy ardal di yw gweinydd ystafell. Mae pobl oedd allan o gyrraedd yn mewngofnodi wedyn ac yn cael y negeseuon a gollon nhw.
description: 'Gosod gweinydd ystafell MeshCore: fflachia fe, gosod ei ragosodiad, ei enw a’i gyfrineiriau, rho fe lle mae’r rhwyll yn ei gyrraedd, a mewngofnoda o’r ap. Wedi’i wirio yn erbyn cadarnwedd 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Mae’r dudalen hon yn dilyn cadarnwedd MeshCore 1.19.0.

Dim ond y bobl sydd o fewn cyrraedd ar y pryd sy’n cael neges sianel. Mae
gweinydd ystafell yn cadw’r negeseuon. Pan fyddi di’n mewngofnodi, mae’n
anfon y rhai a gollaist ti, hyd at y 32 olaf. Mae grŵp lleol yn defnyddio un
ar gyfer cyhoeddiadau a nodiadau cyfarfod.

## Beth i’w wybod yn gyntaf {#limits}

- **Dim ond yn y cof mae'n cadw postiadau.** Mae ailgychwyn neu doriad pŵer yn eu dileu. Rho gyflenwad pŵer sefydlog iddo.
- **Dydy e ddim yn ailadrodd yn ddiofyn.** Ar gyfer hynny, rho [ailadroddydd](/repeater-guide/) ar fwrdd ar wahân.
- **Gall postiad ddal hyd at 151 beit**, ychydig yn llai na neges destun.

## 1. Fflachia fe {#flash}

Mae unrhyw fwrdd ar y [dudalen dyfeisiau](/devices/) sy’n rhestru gweinydd
ystafell yn gweithio. Agor y [fflachiwr](/firmware/flasher/), dewis dy fwrdd
a dewis **Room server**.

Mae cadarnwedd MeshCore yn rhedeg ar fyrddau LoRa, nid ar gyfrifiadur
Raspberry Pi. Yn ei god ffynhonnell mae fersiwn gweinydd ystafell ar gyfer y
Raspberry Pi Pico W, bwrdd microreolydd bach.

## 2. Gosod fe dros USB {#setup}

Gad y bwrdd ar y cebl USB. Agor y [consol cyfresol](/firmware/console/) yn Chrome, Edge neu Opera a theipia'r gorchmynion hyn:

| Beth | Gorchymyn |
| --- | --- |
| Rhagosodiad dy ardal | `set radio <freq>,<bw>,<sf>,<cr>` |
| Ei enw | `set name <name>` |
| Cyfrinair y gweinyddwr | `password <new password>` |
| Cyfrinair i ymuno | `set guest.password <password>` |
| Ei leoliad, dewisol | `set lat <lat>` a `set lon <lon>` |
| Ailgychwyn | `reboot` |

Mae [Gosodiadau a argymhellir](/guides/settings/) yn rhestru gwerthoedd y rhagosodiad
ar gyfer pob ardal. Heb y rhagosodiad cywir, dyw’r gweinydd ystafell ddim yn clywed y rhwyll.

**Newid cyfrinair y gweinyddwr.** Mae’n dechrau fel `password`, ac mae unrhyw un sy’n
mewngofnodi gydag e yn dod yn weinyddwr. Ers 1.19 mae’n rhaid iddo fod yn wahanol i’r
cyfrinair i ymuno.

**Dewis y cyfrinair i ymuno.** Mae’r rhan fwyaf o fersiynau’n dechrau gyda `hello`;
mae `get
guest.password` yn dangos dy un di. Gall pawb sy’n ei wybod ddarllen a phostio.
Rhanna fe gyda’r bobl rwyt ti eisiau yn yr ystafell.

**Gad i eraill ddarllen heb gyfrinair**, os wyt ti eisiau: mae `set allow.read.only on`
yn gadael pawb i mewn i ddarllen, ond nid i bostio. Mae wedi’i ddiffodd yn ddiofyn,
felly dyw cyfrinair anghywir ddim yn cael ateb.

## 3. Rho fe yn ei le {#place}

Rho fe lle mae un o ailadroddyddion y rhwyll yn ei glywed. Mae’n anfon advert
gorlif bob 47 awr, fel bod eraill yn gallu ei ychwanegu. Teipia `advert` unwaith
ar ôl ei osod, fel nad oes rhaid i neb aros mor hir.

## 4. Mewngofnoda o’r ap {#login}

1. Chwilia am y gweinydd ystafell yn dy gysylltiadau. Mae’n ymddangos ar ôl
   i’w advert dy gyrraedd di.
2. Agor e a mewngofnoda gyda’r cyfrinair i ymuno.
3. Mae’r negeseuon a gollaist ti’n cyrraedd fesul un. Ysgrifenna neges fel
   neges mewn sgwrs.

Mae’r cyfrinair gweinyddwr yn rhoi ei osodiadau i ti hefyd. Wedyn rwyt ti’n
ei reoli dros y radio, gyda’r un gorchmynion â thros USB. Dim ond dros USB mae
rhai gorchmynion yn gweithio, fel `set freq` ac `erase`.

Mae `room.post <text>` yn postio neges fel y gweinydd ystafell ei hun, er
enghraifft cyhoeddiad.

Mae pob gorchymyn, gyda’r hyn mae’n ei wneud a’i werth cychwynnol, yn
[gorchmynion CLI](/guides/cli/).
