---
title: Agħmel kanal privat
lead: Kanal privat huwa chat tal-grupp għan-nies li tagħżel int. Toħolqu fl-app, taqsam iċ-ċavetta tiegħu magħhom, u huma biss ikunu jistgħu jaqrawh.
description: 'Agħmel kanal privat ta'' MeshCore: oħolqu fl-app, aqsam iċ-ċavetta bħala kodiċi QR, żid kanal li xi ħadd qasam miegħek, u x''jibqgħu jaraw minnu l-oħrajn. Iċċekkjat mal-firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Din il-paġna ssegwi l-firmware 1.19.0 ta' MeshCore. L-ismijiet tal-menus jistgħu
jvarjaw ftit minn verżjoni għal oħra tal-app.

Kanal huwa isem u ċavetta. Il-kanal Public u l-kanali bil-hashtag, bħal
`#utrecht`, għandhom ċavetta li kulħadd jista' jkun jaf. Kanal privat jieħu
ċavetta każwali. Min tagħtih iċ-ċavetta biss ikun jista' jaqra.

## Oħloq il-kanal {#make}

1. Iftaħ il-kanali fl-app u agħfas il-buttuna biex iżżid wieħed.
2. Agħżel li toħloq kanal privat, u agħtih isem.
3. L-app toħloq ċavetta każwali għalih. Tista' tibda tibgħat fih minnufih.

L-isem huwa biss tikketta fuq in-node tiegħek. Iċ-ċavetta tiddeċiedi min jaqra
l-kanal. Għalhekk żewġ kanali privati bl-istess isem xorta huma żewġ kanali.

## Aqsam iċ-ċavetta {#share}

Iftaħ il-kanal u aqsmu. L-app turik kodiċi QR bl-isem u ċ-ċavetta.

- **Uri l-kodiċi QR** lin-nies li tridhom fil-kanal, pereżempju waqt
  [laqgħa](/meetings/).
- **Ibgħat iċ-ċavetta** biss permezz ta' chat li tafda, jew bħala messaġġ
  privat fuq il-mesh. Qatt ma titfagħha f'kanal, f'chat tal-grupp jew f'forum.

Kull min għandu ċ-ċavetta jista' jaqra l-kanal u jikteb fih. Jista' wkoll
jgħaddi ċ-ċavetta lil ħaddieħor. Ma tistax tieħuha lura. Biex teskludi lil xi
ħadd, oħloq kanal ġdid u aqsam iċ-ċavetta tiegħu mal-oħrajn biss.

## Żid kanal li xi ħadd qasam miegħek {#add}

1. Iftaħ il-kanali fl-app u agħfas il-buttuna biex iżżid wieħed.
2. Skennja l-kodiċi QR, jew agħżel li tingħaqad ma' kanal privat u ikteb l-isem
   u ċ-ċavetta.
3. Il-messaġġi fil-kanal jidhrulek minn issa 'l quddiem. Ma tirċevix dawk li
   ntbagħtu qabel.

Node għandu numru fiss ta' slots għall-kanali, minn 8 sa 40 fuq il-biċċa l-kbira
tal-boards. Meta jimtlew, neħħi kanal li m'għadekx tuża.

## Min jista' jaqrah {#who}

In-nodes biss li għandhom iċ-ċavetta jistgħu jaqraw messaġġ. Ir-repeaters
jgħadduh 'il quddiem mingħajr ma jaqrawh, bħal [messaġġ privat](/support/private-message/).

Dak li l-oħrajn xorta jaraw, u dak li l-[observers](/network/) jirrappurtaw lill-mapep:

- li ħareġ messaġġ fil-kanal, meta, u minn liema repeaters għadda;
- ħjiel ta' 1 byte taċ-ċavetta, wisq qasir biex wieħed isib iċ-ċavetta minnu.

Ma jarawx l-isem tal-kanal, it-test jew min kitbu.

Ġewwa l-kanal, isem mhuwiex prova. Kull min għandu ċ-ċavetta jista' jikteb
taħt kwalunkwe isem. Għal xi ħaġa li persuna waħda biss tista' tgħid, uża
[messaġġ privat](/support/private-message/).

Messaġġ fil-kanal dejjem jagħmel flood, għalhekk jieħu airtime fuq iż-żona
kollha. Żomm il-messaġġi qosra.

Li jmiss: [ilħaq repeater](/support/reach-repeater/).
