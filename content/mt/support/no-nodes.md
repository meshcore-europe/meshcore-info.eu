---
title: Ma jidhru l-ebda node jew kuntatt
lead: Il-companion tiegħek mixgħul, l-app hija konnessa, iżda l-lista tal-kuntatti tibqa' vojta. Iċċekkja dawn l-4 affarijiet, l-iktar probabbli l-ewwel.
description: MeshCore ma juri l-ebda node jew kuntatt? Iċċekkja l-preset tar-radju, ibgħat flood advert, sib repeater fil-firxa u ċċekkja l-ħin. Iċċekkjat mal-firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '269e2e62'
  seeded: '2026-12-25'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'c9471222', '2697fe93', 'e7d1fd3c', '0e4e6163', 'eb515a45']
  blocks: ['83a99ea7', '55d07a06', '581cdc25', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Din il-paġna ssegwi l-firmware 1.19.0 ta' MeshCore.

## 1. Iċċekkja l-preset tiegħek {#preset}

Żewġ nodes jisimgħu lil xulxin biss meta jużaw l-istess frekwenza, bandwidth,
spreading factor u coding rate. Dawn flimkien huma l-preset tar-radju. Jekk
wieħed minnhom ikun differenti, in-node tiegħek ma jisma' xejn, ikunu kemm
ikunu qrib l-oħrajn.

Fittex il-preset li tuża ż-żona tiegħek fis-[settings għaż-żona tiegħek](/guides/settings/)
u daħħal l-istess fl-app. L-isem tal-preset waħdu mhuwiex biżżejjed:
iċċekkja l-4 valuri.

## 2. Ibgħat advert {#advert}

Advert huwa l-mod kif node jgħarraf lill-mesh b'ismu u biċ-ċavetta tiegħu. Il-companion,
in-node li minnu tibgħat il-messaġġi, jibgħat wieħed biss meta tagħfas il-buttuna
tal-advert fl-app. Agħżel il-flood advert: ir-repeaters jgħadduh 'il quddiem, hekk
nodes iktar 'il bogħod isiru jafu bik, u t-tweġibiet tagħhom jaslu lura għandek.

Ir-repeaters jibagħtu flood advert waħedhom, iżda b'mod default kull 47 siegħa biss, u xi sidien jitfuh. Il-lista tiegħek tista' tibqa' vojta għal 2 ijiem wara li tingħaqad. Biex tara repeater aktar kmieni, itlob lis-sid jew lill-[grupp lokali tiegħek](/community/) jibgħat advert.

## 3. Sib repeater fil-firxa {#reach}

Il-companion tiegħek ma jgħaddix il-messaġġi 'il quddiem. Mingħajr repeater fil-firxa,
tisma' biss ir-radji qrib tiegħek. Ġewwa l-bini, il-ħitan inaqqsu l-firxa.

- Oħroġ in-node barra jew poġġih ħdejn tieqa għolja, u erġa' ibgħat flood advert.
- Fittex repeaters qrib tiegħek fuq il-[mapep](/map/), jew staqsi lill-[grupp
  lokali tiegħek](/community/) fejn hu l-eqreb repeater.
- Iċċekkja li l-antenna hija mwaħħla sew. Radju li jibgħat mingħajr l-antenna
  jista' jinkiser.

## 4. Ħalli l-app iżżid kuntatti ġodda {#auto-add}

L-app għandha setting biex iżżid kuntatti ġodda waħedha. Jekk dan ikun mitfi,
in-nodes li tisma' ma jidħlux fil-lista tiegħek. Barra minn hekk, l-app iżżid
biss nodes fil-limitu tal-hops tagħha. Iċċekkja t-tnejn fis-settings tal-app.

## Iċċekkja wkoll {#also}

**Kuntatt juri "last seen" ta' ġranet ilu għalkemm huwa attiv.** Wieħed miż-2
nodes għandu l-ħin ħażin. Il-companion jieħu l-ħin mit-telefon tiegħek. Repeater
jew room server jieħu l-ħin mingħand is-sid tiegħu: `clock sync` permezz ta'
login mill-bogħod, jew `time` permezz ta' USB.

**Għadek ma tara xejn?** Staqsi lill-[grupp lokali tiegħek](/community/), jew ara
l-[problemi](/support/) l-oħra.
