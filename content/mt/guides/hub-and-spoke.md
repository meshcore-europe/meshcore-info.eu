---
title: 'Hub and spoke: sinsla tad-dahar għall-mesh?'
lead: Ftit repeaters għoljin bħala sinsla, b'ċelloli żgħar ta' companions madwarhom. Hawn x'jissolva b'dan, għaliex MeshCore ma jistax jagħmlu llum, u x'iwasslek l-biċċa l-kbira tat-triq issa.
description: 'Hub and spoke għal MeshCore: backbone fuq frekwenza tagħha jew fuq 2.4 GHz, b''ċelloli lokali. X''issolvi, x''iwaqqafha fil-firmware 1.19.0, u x''jaħdem illum.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

L-idea toħroġ kull meta mesh lokali timtela. MeshCore ma jistax jagħmilha llum.
Ir-reġjuni, inqas repeaters u aktar companions jagħtuk il-biċċa l-kbira ta' dak
li twiegħed, bil-firmware li diġà tħaddem. Din il-paġna ssegwi l-firmware
MeshCore 1.19.0.

## L-idea {#idea}

Hub and spoke jaqsam il-mesh f'żewġ saffi, bħall-access points tal-Wi-Fi f'uffiċċju:

- **Il-backbone.** Ftit repeaters f'postijiet għoljin jgħaddu t-traffiku bejn
  iż-żoni, fuq frekwenza tagħhom jew fuq 2.4 GHz.
- **Iċ-ċelloli.** Madwar kull post tal-backbone hemm ċellola ta' madwar 10 km
  b'1 sa 3 repeaters. Iċ-ċelloli ġirien jużaw frekwenzi differenti, biex ma
  jieħdux airtime minn xulxin.

Repeater jgħaddi l-messaġġi għal kulħadd. Companion huwa n-node li tibgħat
il-messaġġi minnu, imqabbel mat-telefon tiegħek. F'ċellola, il-companions
jitkellmu permezz tar-repeaters tagħhom, u t-traffiku biss li jmur aktar
'il bogħod jgħaddi mill-backbone.

## Għaliex togħġob {#why}

In-nodes kollha li jisimgħu lil xulxin jaqsmu kanal wieħed. Wieħed biss minnhom
jista' jibgħat f'daqqa. Kull repeater jibgħat l-aktar 360 sekonda fis-siegħa:
dan huwa d-[duty cycle](/repeater-guide/#duty-cycle) ta' 10%. Fuq preset SF7
bħal Netherlands, messaġġ qasir fuq kanal jieħu madwar 0.23 sekondi. Għalhekk
repeater wieħed jgħaddi madwar 1,500 minnhom fis-siegħa.

Kull flood jiswa trażmissjoni waħda għal kull repeater li jismgħu. B'5
repeaters fil-medda ta' xulxin, messaġġ wieħed joħroġ 6 darbiet. Immaġina
belt fejn kull wieħed minn 10,000 persuna jibgħat messaġġ wieħed. B'1,500
fis-siegħa, dan ifisser aktar minn 6 sigħat ta' trażmissjoni għal kull repeater.

Hub and spoke inaqqas iż-żewġ numri. Kull ċellola jkollha kanal tagħha. Messaġġ
jibqa' fiċ-ċellola tiegħu, sakemm ma jkunx maħsub għal aktar 'il bogħod.

## Għaliex MeshCore ma jistax jagħmilha llum {#why-not}

**Node għandu radju wieħed fuq frekwenza waħda.** Repeater jisma' u jibgħat fuq
il-frekwenza li tagħżel int. Biex tgħaddi t-traffiku bejn ċellola u backbone
fuq frekwenza oħra, għandek bżonn 2 boards magħquda b'bridge. MeshCore għandu
dan: fuq kejbil serjali jew fuq ESP-NOW, il-link Wi-Fi ta' Espressif bejn boards
ESP32 (`get bridge.type`).

**Bridge jgħaddi kollox.** Il-bridge jibgħat fuq in-naħa l-oħra dak li jibgħat
ir-repeater tiegħu. In-naħa l-oħra terġa' tagħmel flood bih. Mingħajr
[reġjuni](/guides/settings/#traffic), kull flood minn kull ċellola jasal f'kull
ċellola oħra, u l-backbone ma jiffranka xejn. Hawn ix-xogħol jagħmluh
ir-reġjuni, mhux il-frekwenza separata.

**Il-companions ma jbiddlux ċellola.** Companion juża l-frekwenza waħda li
tagħżel int fl-app. MeshCore m'għandu l-ebda mod kif ipoġġi companion
f'ċellola, jew kif jgħaddih għaċ-ċellola li jmiss meta tivvjaġġa.
It-tnejn ikunu jeħtieġu firmware ġdid fuq kull companion, u app li tieħu sehem.

**Il-band għandha spazju għal 4 kanali.** Il-presets Ewropej ta' MeshCore
jinsabu bejn 869.40 u 869.65 MHz, medda ta' 250 kHz. F'din il-medda jidħlu
4 kanali ta' 62.5 kHz. Kull node fuq kull kanal iżomm id-duty cycle ta' 10%.
Żewġ radjijiet f'kaxxa waħda, fuq kanali ġirien, jassordu wkoll lil xulxin:
waqt li wieħed jibgħat, l-ieħor jisma' ftit.

**2.4 GHz iwassal inqas 'il bogħod.** Fil-band ta' 2.4 GHz node jista' jirradja
l-aktar 100 mW e.i.r.p., inkluż il-gain tal-antenna. Fuq 869 MHz repeater jista'
jirradja 500 mW e.r.p., fuq frekwenza li twassal aktar 'il bogħod. Fuq 10 km,
link ta' 2.4 GHz jeħtieġ line of sight ċara u dixx fiż-żewġ truf: link fiss bejn
2 arbli, mhux grid li tinbidel waħedha.

**Ħadd ma jmexxi l-mesh.** Kulħadd jista' jtella' repeater, fuq kull saqaf,
b'kull setting. Backbone jaħdem biss jekk is-sidien tal-postijiet għoljin
jaqblu fuq il-frekwenzi, ir-reġjuni u min jgħaqqad ma' min. Għal dan trid grupp
lokali, mhux feature fil-firmware.

## X'jaħdem illum {#today}

Dawn il-passi jagħtuk il-biċċa l-kbira ta' dak li jwiegħed hub and spoke,
bil-firmware 1.19.0:

- **Inqas repeaters, aktar companions.** Fejn il-mesh diġà jaslilek, companion
  f'tieqa tal-attic ma jżid l-ebda traffiku. Repeater hemm iżid trażmissjoni
  waħda ma' kull flood. Ara [għandek bżonn wieħed?](/repeater-guide/#need)
- **Ir-reġjuni bħala ċelloli.** Poġġi kull repeater biss fir-reġjuni li
  jservi. Imbagħad messaġġ għal `nl-ov-zwo` jibqa' mar-repeaters ta' dak
  il-grupp. Din hija ċ-ċellola, mingħajr frekwenza tagħha.
- **Limiti tal-hops.** `set flood.max.unscoped 1` u `set flood.max.advert 3`
  iżommu t-traffiku mingħajr reġjun qrib id-dar. Is-[settings rakkomandati](/guides/settings/#traffic)
  jelenkawhom għal kull żona.
- **Postijiet għoljin, miftiehma.** Ippjana l-ftit repeaters li jgħaqqdu ż-żoni
  flimkien mal-[grupp lokali tiegħek](/community/): fejn joqogħdu, liema
  reġjuni jżommu, u b'kemm qawwa jibagħtu.
- **Żomm il-floods 'il barra.** [Agħmel il-mesh reżiljenti](/guides/resilient/)
  juri kif tagħraf flood u liema setting iwaqqfu.

## Sorsi {#sources}

- Referenza tal-kmandi ta' MeshCore 1.19.0:
  [bridge, reġjuni u limiti tal-hops](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 sa 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Anness 1, band h1.7. Ara l-[limiti legali](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  klawżola 4.3.2.2: l-aktar 20 dBm (100 mW) e.i.r.p. Iċċekkjat fil-15 ta' Diċembru 2026.
