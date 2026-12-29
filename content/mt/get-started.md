---
title: Ibda
lead: Minn radju ġdid sal-ewwel messaġġ tiegħek fuq il-mesh. Għandek bżonn radju LoRa żgħir, kompjuter biex tinstalla MeshCore fuqu, u mowbajl jew laptop għall-app.
description: Installa MeshCore fuq ir-radju tiegħek mill-browser, qabbad l-app, issettja l-preset tar-radju u r-reġjun li tuża ż-żona tiegħek, u ibgħat l-ewwel messaġġ tiegħek.
eyebrow: 6 passi · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Dawn il-passi jsegwu l-firmware MeshCore 1.19.0. L-ismijiet tal-menus fl-app jistgħu jvarjaw ftit bejn verżjoni u oħra.

Dawn il-kliem jerġgħu jidhru f'kull pass:

- Il-**bord** huwa r-radju LoRa żgħir li tixtri. LoRa jġorr messaġġi qosra 'l bogħod bi ftit enerġija.
- Il-**firmware** huwa s-software fuq il-bord. **Flash** tfisser li tinstallah hemm.
- **Node** huwa bord li qed iħaddem MeshCore. Tiegħek isir **companion**: in-node li tikteb minnu.
- **Repeater** huwa node li jgħaddi l-messaġġi ta' ħaddieħor.

## 1. Agħżel bord {#device}

Agħżel bord mill-[paġna tal-apparati](/devices/) li jkollu companion imniżżel. Tqabbdu mal-mowbajl jew mal-laptop tiegħek permezz ta' Bluetooth jew USB. Xi bordijiet għandhom l-iskrin u t-tastiera tagħhom u jaħdmu mingħajr mowbajl.

Ħu l-verżjoni ta' 868 MHz. L-antenna li tiġi fil-kaxxa tajba biżżejjed.

Il-bord tiegħek qed iħaddem Meshtastic bħalissa? MeshCore jieħu postu, u dawn it-2 ma jistgħux jitkellmu ma' xulxin.

{{< callout type="warning" >}}
Waħħal l-antenna qabel ma tixgħel ir-radju. Radju LoRa li jittrasmetti mingħajr antenna jista' jagħmel ħsara liċ-ċippa tiegħu stess.
{{< /callout >}}

## 2. Installa MeshCore fuqu {#flash}

1. Qabbad il-bord mal-kompjuter b'kejbil USB tad-dejta. Xi kejbils jiċċarġjaw biss, u mbagħad il-kompjuter ma jarax il-bord.
2. Iftaħ il-[flasher](/firmware/flasher/) f'Chrome, Edge jew Opera.
3. Agħżel il-bord tiegħek u **Companion, Bluetooth** bħala r-rwol. Agħżel **Companion, USB** jekk se tużah biss b'kejbil.
4. Agħżel **Installazzjoni ġdida** għal bord ġdid u agħfas **Ikkonnettja u agħmel flash**. Għal xi bordijiet minflok tikkopja fajl fuq il-bord; il-flasher juri kif.

Agħżel **Aġġornament** meta aktar tard tinstalla verżjoni aktar ġdida. Iżżomm il-kuntatti tiegħek u ċ-ċavetta tiegħek, li biha l-oħrajn jagħrfu n-node tiegħek. Installazzjoni ġdida tħassar it-tnejn.

Jieqaf f'nofs? Ara [il-web flasher ma jaħdimx](/support/flasher/).

## 3. Installa l-app {#app}

L-app uffiċjali ta' MeshCore taħdem fuq Android, iOS, Windows, macOS u Linux. [App ta' MeshCore](/apps/) fiha links għal kull verżjoni u tgħid kemm tiswa. Fuq kompjuter tista' tuża wkoll [app.meshcore.nz](https://app.meshcore.nz) f'Chrome jew Edge, b'kejbil USB.

Jogħġobna wkoll [KiekR](https://kiekr.app/), app tal-messaġġi għall-mowbajl li timmappja wkoll il-kopertura. Tinsab f'beta. Il-passi li jmiss isegwu l-app uffiċjali.

## 4. Qabbad in-node tiegħek {#pair}

Ixgħel in-node, iftaħ l-app u qabbad miegħu permezz ta' Bluetooth. Meta l-app titolbok PIN:

- node **bi** skrin juri PIN: daħħal dak;
- node **mingħajr** skrin juża `123456`.

Imbagħad agħti isem lin-node tiegħek. Kulħadd fuq il-mesh jista' jarah, għalhekk ħalli barra ismek sħiħ u l-indirizz tiegħek sakemm ma tridx taqsamhom.

## 5. Issettja l-preset u r-reġjun taż-żona tiegħek {#preset}

**Il-preset huwa obbligatorju.** Jissettja l-frekwenza u 3 valuri oħra tar-radju. B'valuri differenti minn tan-nodes ta' madwarek ma tisma' xejn. Fis-settings tar-radju tal-app, agħżel il-preset li tuża ż-żona tiegħek:

{{< presets >}}

Pajjiżek mhux fil-lista? Mela uża **EU/UK (Narrow)**. Il-preset tiegħek mhux fl-app? Daħħal il-valuri tiegħu bl-idejn.

**Issettja r-reġjun jekk iż-żona tiegħek tuża wieħed.** Reġjun huwa kodiċi qasir għaż-żona li għaliha huwa maħsub messaġġ, bħal `nl` għan-Netherlands. Companion ġdid m'għandu l-ebda reġjun, u f'xi żoni r-repeaters jarmu messaġġ mingħajr reġjun. Imbagħad taqra lill-oħrajn, iżda l-messaġġi tiegħek ma jgħaddux.

1. Fittex iż-żona tiegħek fis-[settings rakkomandati](/guides/settings/), jew staqsi lill-[grupp lokali tiegħek](/community/) liema kodiċi għandek tuża.
2. Daħħlu bħala r-reġjun default, fis-settings sperimentali tal-app.

Iż-żona tiegħek ma tużax reġjuni? Ħalli l-kaxxa vojta.

## 6. Sellem {#hello}

1. **Ippreżenta ruħek.** Agħfas il-buttuna tal-advert fl-app u agħżel *flood*. *Advert* huwa messaġġ qasir bl-isem tan-node tiegħek. Ir-repeaters jgħaddu flood advert 'il quddiem, biex nies aktar 'il bogħod ikunu jistgħu jżiduk ukoll.
2. **Ikteb f'Public.** Dan il-kanal diġà jinsab fl-app u m'għandekx bżonn kuntatti biex tużah. Kull min jirċievi l-messaġġ tiegħek jista' jaqrah.
3. **Agħti ħin lil-lista tal-kuntatti tiegħek.** Xi ħadd jidher hemm meta l-advert tiegħu jasal għandek. Ir-repeaters jibagħtu flood advert kull 47 siegħa b'mod default, għalhekk lista vojta fl-ewwel jum hija normali.
4. **Żid lil xi ħadd bl-idejn.** M'għandekx għalfejn tistenna advert: skennja l-kodiċi QR tan-node tiegħu bl-app. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) juri wieħed fuq il-paġna ta' kull node li sema'.
5. **Ibgħat messaġġ privat.** Iftaħ kuntatt u ikteb. Il-persuna l-oħra jrid ikollha lilek bħala kuntatt ukoll.
6. **Żid kanal.** Agħfas it-3 tikek fuq il-lemin tal-app, agħżel *Add Channel* u mbagħad *Join a Hashtag Channel*, u ttajpja l-isem. Uża `#test` biex tipprova. Il-[grupp lokali tiegħek](/community/) jaf liema kanali huma attivi qribek, bħal `#nl`.

Trid tiltaqa' mal-oħrajn wiċċ imb wiċċ? Ara l-[laqgħat](/meetings/) fil-qrib tiegħek.

## Meta xi ħaġa ma taħdimx {#troubleshooting}

- **L-app ma ssibx in-node tiegħek, jew it-tqabbid ifalli.** Il-bord jista' jkollu l-verżjoni USB. Ara [Bluetooth u tqabbid](/support/bluetooth/).
- **Il-lista tal-kuntatti tiegħek għadha vojta wara 2 ijiem.** Ara [l-ebda node jew kuntatt](/support/no-nodes/).
- **Taqra lill-oħrajn, iżda ħadd ma jwieġeb.** L-ewwel iċċekkja r-reġjun tiegħek. Ara [il-messaġġi ma jaslux](/support/messages/#reach).
- **Xi ħaġa oħra.** [Għajnuna](/support/) għandha paġna għal kull problema, u l-[grupp lokali tiegħek](/community/) jaf in-netwerk ta' madwarek.
