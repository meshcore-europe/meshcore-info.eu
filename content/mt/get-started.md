---
title: Ibda
lead: Minn radju ġdid sal-ewwel messaġġ tiegħek fuq il-mesh. Għandek bżonn radju LoRa żgħir, kompjuter biex tinstalla MeshCore fuqu, u mowbajl jew laptop għall-app.
description: Installa MeshCore fuq ir-radju tiegħek mill-browser, qabbad l-app, issettja l-preset tar-radju u r-reġjun li tuża ż-żona tiegħek, u ibgħat l-ewwel messaġġ tiegħek.
eyebrow: 6 passi · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Dawn il-passi huma miktuba għall-firmware MeshCore 1.19.0. Fil-verżjoni tiegħek tal-app, il-menus jista' jkollhom ismijiet kemxejn differenti.

Dawn il-kliem jerġgħu jidhru f'kull pass:

- Il-**bord** huwa l-apparat LoRa żgħir li tixtri. LoRa hija teknika tar-radju li tibgħat messaġġi qosra fuq distanza twila u tuża ftit enerġija.
- Il-**firmware** huwa s-software li jaħdem fuq il-bord. Li tinstallah hemm jissejjaħ **flash**.
- **Node** huwa bord b'MeshCore fuqu. In-node li tibgħat il-messaġġi tiegħek minnu jissejjaħ **companion**.
- **Repeater** huwa node li jgħaddi l-messaġġi ta' ħaddieħor.

## 1. Agħżel bord {#device}

Il-[paġna tal-apparati](/devices/) tgħid għal xiex hu tajjeb kull bord. Agħżel wieħed li jkollu companion imniżżel. Tqabbdu mal-mowbajl jew mal-laptop tiegħek permezz ta' Bluetooth jew USB. Hemm ukoll bordijiet bl-iskrin u t-tastiera tagħhom, u għal dawk m'għandekx bżonn mowbajl.

Ħu l-verżjoni għal 868 MHz. Bl-antenna li tiġi fil-kaxxa tista' tibda bla problemi.

Għandek Meshtastic fuq il-bord bħalissa? Mela ibdlu b'MeshCore. Wara ma tkunx tista' titkellem aktar ma' nodes ta' Meshtastic.

{{< callout type="warning" >}}
Dejjem waħħal l-antenna l-ewwel, u ixgħel il-bord biss wara. Meta radju LoRa jittrasmetti mingħajr antenna, iċ-ċippa tista' titħassar.
{{< /callout >}}

## 2. Installa MeshCore fuqu {#flash}

1. Qabbad il-bord mal-kompjuter b'kejbil USB. Jekk il-kompjuter ma jarax il-bord, ipprova kejbil ieħor. Xi kejbils jistgħu jiċċarġjaw biss.
2. Iftaħ il-[flasher](/firmware/flasher/) f'Chrome, Edge jew Opera.
3. Agħżel il-bord tiegħek u mbagħad ir-rwol **Companion, Bluetooth**. Jekk se tużah biss b'kejbil, agħżel **Companion, USB**.
4. Għal bord ġdid, agħżel **Installazzjoni ġdida** u agħfas **Ikkonnettja u agħmel flash**. Għal xi bordijiet int tikkopja fajl fuq il-bord. F'dak il-każ il-flasher jurik kif issir.

Jekk aktar tard trid verżjoni aktar ġdida, agħżel **Aġġornament**. Hekk iżżomm il-kuntatti tiegħek, u anke ċ-ċavetta li biha l-oħrajn jagħrfu n-node tiegħek. B'installazzjoni ġdida titlef it-tnejn.

Jekk ma jirnexxix, ara [il-web flasher ma jaħdimx](/support/flasher/).

## 3. Installa l-app {#app}

L-app uffiċjali ta' MeshCore teżisti għal Android, iOS, Windows, macOS u Linux. F'[App ta' MeshCore](/apps/) hemm il-verżjonijiet kollha u kemm jiswew. Fuq kompjuter m'għandekx għalfejn tinstalla xejn: iftaħ [app.meshcore.nz](https://app.meshcore.nz) f'Chrome jew Edge u qabbad in-node tiegħek b'kejbil USB.

Jogħġobna wkoll [KiekR](https://kiekr.app/). B'din l-app tibgħat messaġġi u tara fuq mappa fejn għandek kopertura. KiekR għadu f'beta u huwa biss għall-mowbajl. Il-passi li jmiss huma dwar l-app uffiċjali.

## 4. Qabbad in-node tiegħek {#pair}

Ixgħel in-node, iftaħ l-app u qabbad permezz ta' Bluetooth. Jekk l-app titolbok PIN, issibu fuq l-iskrin tan-node. Jekk in-node m'għandux skrin, huwa `123456`.

Imbagħad agħti isem lin-node tiegħek. Kulħadd fuq in-netwerk jara dak l-isem, għalhekk aħjar ma tużax ismek sħiħ jew l-indirizz tiegħek.

## 5. Issettja l-preset u r-reġjun tiegħek {#preset}

Ir-radju tiegħek irid ikollu l-istess valuri bħan-nodes ta' madwarek, inkella ma tisma' xejn. Għalhekk hemm il-**presets**: b'għażla 1 il-valuri kollha jkunu tajbin. Fis-settings tar-radju tal-app, agħżel il-preset li jintuża qribek.

{{< presets >}}

Jekk pajjiżek mhux fil-lista, agħżel **EU/UK (Narrow)**. Jekk il-preset tiegħek hu nieqes mill-app, tista' ddaħħal il-valuri bl-idejn ukoll.

F'xi żoni għandek bżonn ukoll **reġjun**. Huwa kodiċi qasir għaż-żona fejn irid jasal il-messaġġ tiegħek, bħal `nl` għan-Netherlands. Companion ġdid għad m'għandu l-ebda wieħed. F'dak il-każ tista' taqra x'jiktbu l-oħrajn, iżda r-repeaters li jħarsu lejn ir-reġjun ma jgħaddux il-messaġġi tiegħek.

1. Fittex iż-żona tiegħek fis-[settings rakkomandati](/guides/settings/), jew staqsi lill-[grupp lokali tiegħek](/community/) liema kodiċi għandek bżonn.
2. Daħħal dak il-kodiċi fl-app bħala r-reġjun default. Il-kaxxa tinsab fis-settings sperimentali.

Jekk qribek ma jintużawx reġjuni, ħalli l-kaxxa vojta.

## 6. Sellem {#hello}

1. **Għarraf lill-oħrajn li wasalt.** Agħfas il-buttuna tal-advert fl-app u agħżel *flood*. *Advert* huwa messaġġ qasir bl-isem tan-node tiegħek. Ir-repeaters jgħadduh 'il quddiem, biex nies aktar 'il bogħod ikunu jistgħu jżiduk ukoll.
2. **Ikteb xi ħaġa f'Public.** Dak il-kanal diġà jinsab fl-app tiegħek. M'għandekx bżonn kuntatti għalih, u kull min jirċievi l-messaġġ tiegħek jista' jaqrah.
3. **Agħti ftit ħin lil-lista tal-kuntatti tiegħek.** Tara lil xi ħadd biss wara li tirċievi advert min-node tiegħu. Ir-repeaters jibagħtu wieħed kull 47 siegħa b'mod default, għalhekk fl-ewwel jum il-lista tista' tkun għadha vojta.
4. **Żid int lil xi ħadd.** Dan jista' jsir ukoll mingħajr advert: skennja l-kodiċi QR tan-node bl-app. Fuq [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) issibu fuq il-paġna ta' kull node li nstema' hemm.
5. **Ibgħat messaġġ privat.** Iftaħ kuntatt u ikteb il-messaġġ tiegħek. Il-persuna l-oħra jrid ikollha lilek bħala kuntatt ukoll.
6. **Żid kanal.** Agħfas it-3 tikek fuq il-lemin, agħżel *Add Channel* u mbagħad *Join a Hashtag Channel*, u ttajpja l-isem. Għal prova, uża `#test`. Il-[grupp lokali tiegħek](/community/) jaf x'kanali hemm qribek, bħal `#nl`.

Tixtieq tiltaqa' mal-oħrajn wiċċ imb wiċċ ukoll? Ara jekk hemmx [laqgħa](/meetings/) fil-qrib tiegħek.

## Meta xi ħaġa ma taħdimx {#troubleshooting}

- **L-app ma ssibx in-node tiegħek, jew it-tqabbid ifalli.** Forsi għandek il-verżjoni USB fuq il-bord. Kompli aqra f'[Bluetooth u tqabbid](/support/bluetooth/).
- **Il-lista tal-kuntatti tiegħek għadha vojta wara 2 ijiem.** Kompli aqra f'[l-ebda node jew kuntatt](/support/no-nodes/).
- **Taqra lill-oħrajn, iżda ħadd ma jwieġeb.** L-ewwel ara jekk ir-reġjun tiegħek huwiex tajjeb. Kompli aqra f'[il-messaġġi ma jaslux](/support/messages/#reach).
- **Xi ħaġa oħra.** F'[Għajnuna](/support/) hemm paġna għal kull problema, u l-[grupp lokali tiegħek](/community/) jaf in-netwerk ta' madwarek.
