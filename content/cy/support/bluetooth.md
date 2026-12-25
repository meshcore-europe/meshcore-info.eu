---
title: Dydy'r ap ddim yn dod o hyd i dy nod nac yn ei gadw
lead: 'Dydy ap MeshCore ddim yn gweld dy nod dros Bluetooth, mae''r paru''n methu, neu mae''r cysylltiad yn torri o hyd. Gwiria''r gadarnwedd yn gyntaf: dyna''r achos mwyaf cyffredin.'
description: Dyw ap MeshCore ddim yn dod o hyd i dy nod dros Bluetooth? Gwiria'r gadarnwedd a fflachiaist, y cod paru, yr hen baru ar dy ffôn a'r modd achub. Wedi'i wirio yn erbyn cadarnwedd 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Mae'r dudalen hon yn dilyn cadarnwedd MeshCore 1.19.0.

## 1. Gwiria fod gan y bwrdd y companion Bluetooth {#firmware}

Dim ond cadarnwedd y cydymaith ar gyfer Bluetooth sy'n siarad â'r ap dros Bluetooth.

- Mae'r **cydymaith USB** yn gweithio dros gebl yn unig.
- Does gan yr **ailadroddydd a'r gweinydd ystafell** ddim Bluetooth o gwbl. Rwyt ti'n eu cyrraedd dros
  y rhwyll o dy gydymaith, neu dros USB yn y
  [consol cyfresol](/firmware/console/).

Fflachia eto gyda'r [fflachiwr](/firmware/flasher/) a dewisa'r cydymaith ar gyfer
Bluetooth.

## 2. Y cod paru {#pin}

Mae'r ap yn gofyn am PIN. Mae bwrdd gyda sgrin yn ei ddangos. Heb sgrin, y PIN diofyn yw `123456`.

## 3. Mae paru'n methu o hyd {#pairing}

Efallai fod hen baru yn dal ar dy ffôn, er enghraifft ar ôl i ti fflachio'r
bwrdd eto. Tynna'r nod o osodiadau Bluetooth dy ffôn. Diffodd Bluetooth a'i
droi ymlaen eto, a gwna'r paru eto.

## 4. Mae'r cysylltiad yn torri o hyd {#drops}

Cadwa'r ffôn yn agos at y nod. Ar y Heltec V3, mae'r antena Bluetooth adeiledig
yn fach. Dim ond ychydig fetrau y mae'n eu cyrraedd.

## 5. Does dim byd yn helpu {#rescue}

**Mae gan rai byrddau fotwm defnyddiwr**, fel rhai byrddau RAK a'r Heltec T114.
Dalia'r botwm o fewn yr 8 eiliad cyntaf ar ôl i'r bwrdd gychwyn. Wedyn mae'r cydymaith
yn agor consol achub dros USB. Yn y consol ar
[flasher.meshcore.io](https://flasher.meshcore.io), mae `set pin <pin>` yn gosod PIN
Bluetooth newydd. Mae `erase` yn clirio'r ddyfais.

**Dechreua o'r newydd.** Ar y fflachiwr, clira'r cof fflach a fflachia'r cydymaith
Bluetooth eto. Mae hyn hefyd yn dileu dy allwedd a dy gysylltiadau. Os yw'r ap yn dal
i gysylltu, allforia dy osodiadau yn gyntaf, a mewnforia nhw wedyn.

**Yn dal yn sownd?** Gofynna i dy [grŵp lleol](/community/), neu edrycha ar y
[problemau](/support/) eraill.
