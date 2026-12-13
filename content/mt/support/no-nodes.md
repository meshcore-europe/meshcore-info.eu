---
title: Ma jidhru l-ebda node jew kuntatt
lead: Il-companion tiegħek mixgħul, l-app hija konnessa, iżda l-lista tal-kuntatti tibqa' vojta. Iċċekkja dawn l-4 affarijiet, l-iktar probabbli l-ewwel.
description: MeshCore ma juri l-ebda node jew kuntatt? Iċċekkja l-preset tar-radju, ibgħat flood advert, sib repeater fil-firxa u ċċekkja l-ħin. Iċċekkjat mal-firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-13'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Din il-paġna ssegwi l-firmware 1.19.0 ta' MeshCore.

## 1. Il-preset tiegħek jaqbel maż-żona tiegħek {#preset}

Żewġ nodes jisimgħu lil xulxin biss meta jużaw l-istess frekwenza, bandwidth,
spreading factor u coding rate. Dawn flimkien huma l-preset tar-radju. Jekk
wieħed minnhom ikun differenti, in-node tiegħek ma jisma' xejn, ikunu kemm
ikunu qrib l-oħrajn.

Fittex il-preset li tuża ż-żona tiegħek fis-[settings għaż-żona tiegħek](/guides/settings/)
u daħħal l-istess fl-app. L-isem tal-preset waħdu mhuwiex biżżejjed:
iċċekkja l-4 valuri.

## 2. Bgħatt advert {#advert}

Advert huwa l-mod kif node jgħarraf lill-mesh b'ismu u biċ-ċavetta tiegħu. Il-companion,
in-node li minnu tibgħat il-messaġġi, jibgħat wieħed biss meta tagħfas il-buttuna
tal-advert fl-app. Agħżel il-flood advert: ir-repeaters jgħadduh 'il quddiem, hekk
nodes iktar 'il bogħod isiru jafu bik, u t-tweġibiet tagħhom jaslu lura għandek.

Ir-repeaters jibagħtu flood advert waħedhom, iżda b'mod standard biss kull 47 siegħa.
Mesh kwiet jista' jidher vojt għal ġurnata wara li tingħaqad. Biex tara repeater
iktar malajr, staqsi lis-sid tiegħu, jew lill-[grupp lokali tiegħek](/community/),
biex jibgħat advert.

## 3. Hemm repeater fil-firxa {#reach}

Il-companion tiegħek ma jgħaddix il-messaġġi 'il quddiem. Mingħajr repeater fil-firxa,
tisma' biss ir-radji qrib tiegħek. Ġewwa l-bini, il-ħitan inaqqsu l-firxa.

- Oħroġ in-node barra jew poġġih ħdejn tieqa għolja, u erġa' ibgħat flood advert.
- Fittex repeaters qrib tiegħek fuq il-[mapep](/map/), jew staqsi lill-[grupp
  lokali tiegħek](/community/) fejn hu l-eqreb repeater.
- Iċċekkja li l-antenna hija mwaħħla sew. Radju li jibgħat mingħajr l-antenna
  jista' jinkiser.

## 4. L-app iżżid kuntatti ġodda {#auto-add}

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
