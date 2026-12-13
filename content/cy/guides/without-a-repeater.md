---
title: Anfon negeseuon fel grŵp heb ailadroddydd
lead: Ar daith gerdded, ar gwch neu ar gae gŵyl, efallai na fydd unrhyw ailadroddydd yn dy gyrraedd. Mae dy nodau'n dal i glywed ei gilydd o fewn cyrraedd uniongyrchol, ac mae ailadroddydd rwyt ti'n ei gario yn mynd â ti ymhellach.
description: 'Defnyddia MeshCore fel grŵp lle nad oes ailadroddydd yn dy gyrraedd: anfon negeseuon o fewn cyrraedd uniongyrchol, tyrd â dy ailadroddydd dy hun, neu defnyddia Repeat Mode ar 869.495 MHz. Wedi’i wirio yn erbyn cadarnwedd 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-13'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Mae'r dudalen hon yn dilyn cadarnwedd MeshCore 1.19.0.

## O fewn cyrraedd uniongyrchol {#direct}

Mae cymdeithion, y nodau rwyt ti'n anfon negeseuon ohonyn nhw, yn clywed ei gilydd heb
ailadroddydd pan fyddan nhw o fewn cyrraedd uniongyrchol. Does dim angen dim byd ychwanegol arnat ti.

- Gwna'n siŵr fod pawb ar yr un rhagosodiad.
- Ar gyfer negeseuon uniongyrchol, rhaid i'r ddau ohonoch gael y llall fel
  cyswllt. Anfon advert. O fewn cyrraedd, mae advert sero naid yn ddigon.
- Ar gyfer y grŵp cyfan, defnyddia sianel breifat gydag allwedd a rennir, neu
  sianel hashnod.

Mae waliau, bryniau a chyrff pobl yn byrhau'r cyrraedd.

## Tyrd ag ailadroddydd {#repeater}

Nod sy'n trosglwyddo negeseuon ymlaen yw ailadroddydd. Ailadroddydd rwyt ti'n dod ag ef dy hun
yw'r ffordd orau o gyrraedd ymhellach. Fflachia fwrdd fel ailadroddydd yn y
[fflachiwr](/firmware/flasher/), yna rho dy ragosodiad, enw a chyfrinair
gweinyddu newydd iddo. Mae'r camau yn y [canllaw ailadroddydd](/repeater-guide/#config).

Rho fe mor uchel ag y gelli di: ar bolyn pabell, ar fast neu ar fryn. Mae banc
pŵer neu fatri yn ei bweru.

Mae dy nodau dy hun yn cadw eu gosodiadau arferol. Rwyt ti ar y rhwyll eto cyn
gynted ag y bydd un o'i hailadroddyddion gerllaw.

- **Rhanbarth.** Mae ailadroddydd newydd yn trosglwyddo negeseuon heb ranbarth.
  Ydy ap rhywun yn anfon gyda rhanbarth, fel rhanbarth diofyn neu ar y sianel?
  Ychwanega'r rhanbarth hwnnw at yr ailadroddydd, neu cliria fe yn yr ap.
- **Amser darlledu.** Teipia `set dutycycle 10`. Mae ailadroddydd yn dechrau ar
  50%, a 10% yw terfyn Ewrop yn y band hwn.

Mae ailadroddydd sy'n symud yn torri'r llwybrau a ddysgodd dy nodau. Ailosoda'r
llwybr at gyswllt yn yr ap, neu defnyddia sianel.

Mae [gweinydd ystafell](/guides/room-server/) yn cadw'r 32 neges olaf i bobl a oedd
allan o gyrraedd. Dydy e ddim yn ailadrodd yn ddiofyn.

## Repeat Mode {#repeat-mode}

Pan fydd Repeat Mode ymlaen, mae cydymaith hefyd yn trosglwyddo negeseuon ymlaen.
Mae'n bod ers cadarnwedd 1.13, a dim ond ar 3 amledd y mae'n gweithio: 433.000,
869.495 a 918.000 MHz. Yn Ewrop, dim ond 869.495 MHz sy'n addas. Mae 433.000 ychydig
o dan y band di-drwydded, ac mae gan 918 derfyn tynn iawn mewn rhannau helaeth o Ewrop.

Defnyddia fe fel dewis olaf, oherwydd ei gyfyngiadau:

- **Rwyt ti'n gadael y rhwyll.** Does dim rhagosodiad Ewropeaidd yn defnyddio
  869.495 MHz. Mae pawb yn y grŵp yn newid i'r un 4 gwerth radio, ac yn ôl wedyn.
- **Defnyddia led band 62.5 neu 125 kHz.** Mae 250 kHz yn mynd dros ymyl y band,
  sy'n rhedeg o 869.4 i 869.65 MHz.
- **Mae gan o leiaf un nod Repeat Mode ymlaen.**
- **Cadw'r grŵp yn fach.** Dydy'r gadarnwedd ddim yn cyfyngu ar ba mor bell mae
  neges yn cael ei throsglwyddo ymlaen.
- **Paid ag anfon llawer.** Y terfyn cyfreithiol yw 10% o'r amser, a dydy cydymaith
  ddim yn dy atal di cyn 50%.

## Profi gartref {#test}

Gosoda bopeth cyn i ti adael. Cerdda oddi wrth y lleill a gwela lle mae'r negeseuon yn
stopio. Gwefra bob nod a phacia fatri sbâr.

## Argyfyngau {#emergencies}

Paid â dibynnu ar MeshCore i alw am help: efallai nad oes neb o fewn cyrraedd, a
does dim rhaid i neb fod yn gwrando. Yn y mynyddoedd, caria ffagl leoli
bersonol (PLB). Ar y môr, caria PLB a radio VHF.
