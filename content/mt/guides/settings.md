---
title: Is-settings irrakkomandati
layout: settings
lead: Il-preset tar-radju li tuża ż-żona tiegħek, u s-settings li bidlu l-ġirien tiegħek. Agħżel il-pajjiż tiegħek, issettja l-preset u kkopja l-kmandi.
description: Il-preset tar-radju ta' MeshCore għal kull żona fl-Ewropa, ir-reġjuni tagħha, u s-settings tar-repeater u tal-companion li biddlu l-gruppi lokali, bil-kmandi.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Kull żona t'hawn taħt tuża l-preset tar-radju tagħha, jew tbiddel ftit mis-settings default ta' MeshCore. Kull ma mhuwiex imniżżel jibqa' fuq id-default. Għalhekk tibdel biss dak li biddlet iż-żona tiegħek. Repeater jgħaddi l-messaġġi għal kulħadd. Companion huwa n-node li minnu tibgħat il-messaġġi tiegħek. Tqabbdu mat-telefon jew mal-laptop tiegħek bil-Bluetooth jew bl-USB, jew ikollu skrin tiegħu.

Il-[gwida tar-repeater](/repeater-guide/#config) turik kif tasal għall-command line tar-repeater tiegħek. Fil-[console serjali](/firmware/console/) ta' dan is-sit, tikteb il-kmandi int stess. Taħt kull żona tista' wkoll tibgħat is-settings tagħha permezz tal-USB. Ara wkoll il-[limiti legali](/repeater-guide/#legal) fuq 868 MHz.

**Għandek companion biss?** Mela għandek bżonn 2 affarijiet minn din il-paġna: il-preset taż-żona tiegħek u r-reġjun tagħha, jekk tuża wieħed. Il-bqija huwa għan-nies li jmexxu repeater.

## Żomm it-traffiku baxx {#traffic}

Dawn is-settings jgħoddu għal kull żona. Kull repeater jgħaddi 'l quddiem kull messaġġ flood li jisma'. Messaġġ wieħed minnek jiswa trażmissjoni waħda, flimkien ma' waħda għal kull repeater li jismgħu. Taħt id-duty cycle ta' 10%, repeater jista' jittrażmetti għal 360 sekonda fis-siegħa. Messaġġ qasir f'kanal jieħu madwar 0.5 sekondi fuq il-preset EU/UK (Narrow) u 0.23 sekondi fuq preset SF7 bħal Netherlands. Imbagħad repeater jista' jgħaddi madwar 650 jew 1,500 minnhom fis-siegħa, u kulħadd madwaru jaqsam dak in-numru. Messaġġ li jasal aktar 'il bogħod milli għandu bżonn jikel parti minnu.

**Ibgħat lill-iżgħar reġjun li jilħaq lin-nies li tikteb lilhom.**
Ir-reġjuni jidħlu wieħed ġewwa l-ieħor: pajjiż, provinċja, grupp lokali, kull
wieħed bil-kodiċi tiegħu, bħal `nl`, `nl-ov` u `nl-ov-zwo`. Messaġġ għal
`nl-ov-zwo` jibqa' mar-repeaters ta' dak il-grupp. Repeater jgħaddi biss
ir-reġjuni li għandu hu stess: jekk għandu `nl`, xorta ma jgħaddix `nl-ov`. Poġġi
kull repeater f'kull reġjun li jservi, u f'dawk biss; il-[grupp lokali
tiegħek](/community/) jaf liema huma.

**Ħdejn fruntiera, ftiehem dwar ir-reġjuni mal-ġirien tiegħek.** Repeater qrib
pajjiż ieħor jista' jżomm ukoll ir-reġjun ta' dak il-pajjiż, bħal `fr` fuq
in-naħa Ġermaniża tar-Rhine. Imbagħad jgħaddi l-messaġġi ta' dak ir-reġjun
min-naħa għall-oħra tal-fruntiera. L-ewwel ftiehem dwar dan mal-grupp fuq in-naħa l-oħra.

**Illimita dak li jgħaddi r-repeater tiegħek.** Dawn is-settings iżommu qrib id-dar
it-traffiku li m'għandux bżonn jasal 'il bogħod:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: l-adverts, li jħabbru node lill-mesh, jagħmlu l-aktar
  3 hops.
- `flood.max.unscoped 1`: messaġġ mingħajr reġjun jgħaddi minn repeater wieħed
  l-aktar.

**Ara kemm jiswew l-adverts.** Fil-mesh ta' Montreal, aktar minn pakkett 1 minn kull 6
kien advert: 188,927 minn 1,051,112 f'30 jum, skont l-għadd tal-20 ta' Settembru 2026.
L-operaturi tiegħu issa jirrakkomandaw
[inqas adverts u limitu ta' hops aktar baxx](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Dawk il-valuri huma għal Montreal. Jekk iż-żona tiegħek biddlet dawn is-settings,
issib il-valuri tagħha fil-lista t'hawn taħt.

## Preset aktar mgħaġġel jew inqas traffiku? {#faster}

Fuq mesh b'ħafna traffiku, il-pakketti jaħbtu ma' xulxin u l-messaġġi jintilfu. Xi gruppi
mbagħad jaqilbu għal preset aktar mgħaġġel. Spreading factor (SF) aktar baxx
jibgħat kull pakkett f'inqas ħin, iżda ma jasalx daqshekk 'il bogħod.

Il-komunità Olandiża kejlet dan bejn is-6 u t-8 ta' Marzu 2026, b'138 par ta' nodes
minn 24 operatur. Ir-[rapport tagħhom tat-test tal-SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) sab dan:

- Fuq l-istess pari, 33.5% tat-traces waslu sat-tarf l-ieħor b'SF8, 59.6% b'SF7
  u 51.5% b'SF6.
- Skont l-istima tar-rapport, SF7 jisma' 3 dB inqas minn SF8.
- Il-konġestjoni kienet il-kawża ewlenija tat-traces li fallew. L-ispreading factor
  kien it-tieni.

F'dak il-mesh, il-pakketti iqsar ikkumpensaw għal 3 dB. L-Olanda issa tuża SF7, u
[Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) tagħti s-settings pass pass.

Il-Portugall għażel SF7 għal 868 MHz f'Ottubru 2025. L-[istudju](https://www.meshcore.pt/en/docs/articles/estudo868) tiegħu jikkalkula kemm idum kull pakkett. Is-[segwitu](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals) juri għaliex kanal dejjaq fuq 869.618 MHz jibqa' 'l bogħod minn LoRaWAN, netwerk li jużawh ħafna sensuri.

Gruppi f'Hamburg u f'Kiel ittestjaw SF7 fl-14 ta' Novembru 2026, u l-MeshCore
Analyzer kejlu. L-observers li qalbu għal SF7 qattgħu inqas ħin jirċievu.
Is-sehem tal-konnessjonijiet li żammew baqa' fil-firxa tal-jiem normali.
Ir-[riżultati](https://meshcore-analyzer.eu/#sf7-hamburg-results) huma bil-Ġermaniż.
Imbagħad l-operaturi tar-repeaters ta' HanseMesh ivvotaw 16 kontra 2 għal SF7. Hamburg u
l-inħawi tagħha
[jużawh mis-6 ta' Diċembru 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**L-ewwel ipprova naqqas it-traffiku.** Is-settings f'
[żomm it-traffiku baxx](#traffic) ma jnaqqsulekx il-firxa. Aqleb għal preset ġdid
flimkien ma' kull node fiż-żona, fl-istess ħin: node jisma' biss nodes li għandhom l-istess preset tiegħu.
Ftiehem fuqu mal-[grupp lokali tiegħek](/community/).
