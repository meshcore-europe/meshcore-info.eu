---
title: Ibgħat messaġġ privat
lead: 'Iftaħ kuntatt u ikteb. Dik il-persuna biss tista’ taqra l-messaġġ: huwa kriptat minn tarf għal tarf, u l-app turik meta wasal.'
description: 'Ibgħat messaġġ privat (dirett) fil-MeshCore: iftaħ kuntatt u ikteb, ara meta wasal, u x’għandek tagħmel meta ma jasalx. Iċċekkjat mal-firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-13'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Din il-paġna hija bbażata fuq il-firmware 1.19.0 tal-MeshCore. L-ismijiet
tal-menus jistgħu jvarjaw ftit minn verżjoni għal oħra tal-app.

Messaġġ privat, jew messaġġ dirett, imur għand kuntatt wieħed. Messaġġ
f’kanal imur għand kull min għandu dak il-kanal.

## Ibagħtu {#send}

1. Trid ikollok lill-persuna l-oħra bħala kuntatt, u hi trid ikollha lilek. Ara
   [żid kuntatt](/support/add-contact/).
2. Iftaħ il-kuntatt fl-app u ikteb il-messaġġ tiegħek.
3. Ibagħtu. L-app timmarkah meta n-naħa l-oħra tikkonferma li wasal.

Dak il-kuntatt biss jista’ jaqrah: huwa kriptat minn tarf għal tarf. Ir-repeaters
fit-triq jgħadduh ’il quddiem mingħajr ma jaqrawh.

## Kif isib it-triq {#route}

L-ewwel messaġġ tiegħek lil kuntatt imur bi flood: kull repeater li jismgħu
jgħaddih ’il quddiem. Il-konferma ġġib lura r-rotta li ħa. Il-messaġġi
li jmiss isegwu dik ir-rotta, u jibagħtu biss ir-repeaters li jinsabu fuqha.

Meta r-rotta tinqata’, l-app terġa’ tibgħat il-messaġġ. B’mod awtomatiku,
l-aħħar tentattiv imur bi flood. Imbagħad rotta ġdida tieħu post
il-qadima. Tista’ wkoll tirrisettja int stess ir-rotta għal dak il-kuntatt
fl-app.

## Ma jasalx {#fails}

Jekk messaġġ ma jkollux konferma, ma laħaqx in-naħa l-oħra, jew il-konferma
ntilfet fit-triq lura. Ara
[il-messaġġi ma jaslux](/support/messages/#direct) għall-kawżi, l-aktar
probabbli l-ewwel.

Li jmiss: [ilħaq repeater](/support/reach-repeater/).
