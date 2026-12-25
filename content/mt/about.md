---
title: X'inhu MeshCore?
lead: MeshCore jibgħat messaġġi ta' test bir-radju, minn node għal node. Jaħdem mingħajr internet u mingħajr abbonament.
description: MeshCore jibgħat messaġġi ta' test bir-radju LoRa, minn node għal node, mingħajr internet u mingħajr abbonament. Tipi ta' nodes, routing, encryption u l-medda ta' 868 MHz.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '12801d33'
  seeded: '2026-12-25'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

MeshCore huwa software b'xejn għal radjijiet LoRa żgħar. LoRa hija teknika tar-radju
li tibgħat ftit data fuq distanzi twal, b'ftit ħafna enerġija. Radju bil-MeshCore
jissejjaħ *node*. Mqabbad mal-app fuq il-mowbajl jew il-laptop tiegħek, jew bl-iskrin
u t-tastiera tiegħu stess, jibgħat test lil nies li jinsabu kilometri 'l bogħod. Ma hemm l-ebda torri, router jew provider fin-nofs.

Is-softwer huwa open source, u l-iżvilupp tiegħu jsir f'[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) taħt il-liċenzja MIT.

## X'mhuwiex MeshCore {#not}

Ir-radju għadu ġdid għalik? Dawn huma l-affarijiet li n-nies l-aktar jistennew minn MeshCore, u li MeshCore ma jagħmilx.

- **Mhuwiex l-internet jew telefon.** MeshCore jibgħat messaġġi tat-test qosra,
  bejn wieħed u ieħor daqs messaġġ tat-test fuq il-mowbajl tiegħek. M'hemmx vuċi, ritratti, vidjo
  jew websajts, u ma tistax tilħaq numru tat-telefon normali.
- **Mhuwiex servizz ta' emerġenza.** L-ebda servizz ta' emerġenza ma jwiegħed li jisma'
  fuq il-mesh. Nafu li l-mesh jista' jaħdem. Jekk jaħdimx f'emerġenza,
  ħadd ma jaf.
- **Mhuwiex immedjat, u mhuwiex kullimkien.** Messaġġ jaqbeż minn radju għal
  radju u jista' jieħu ftit sekondi, jew ma jasal qatt. Jekk jgħaddix
  jiddependi mir-repeaters ta' madwarek, mill-għoli, mill-bini u mill-antenna tiegħek.
  Radju żgħir ġewwa d-dar spiss ma jilħaq lil ħadd. Repeater fuq bejt
  jilħaq kilometri.
- **Mhuwiex servizz li xi ħadd imexxi għalik.** M'hemmx fornitur,
  helpdesk jew wegħda ta' kopertura. Il-mesh jeżisti fejn nies mill-komunità
  tellgħu repeaters.
- **Mhux kollox fuqu huwa privat.** Il-messaġġi diretti huma kriptati, imma
  kulħadd jista' jaqra Public u l-kanali bil-hashtag. L-isem tan-node tiegħek
  u l-pożizzjoni li taqsam jidhru lil kulħadd fil-medda.
  L-[observers](/network/) jirrappurtaw dak li jisimgħu lil mapep pubbliċi.
  Is-[sezzjoni dwar il-kriptaġġ](#encryption) tispjega x'jibqa' privat.
- **Mhuwiex bla limitu.** Kulħadd f'żona jaqsam kanal tar-radju wieħed, u
  r-regoli tal-[band ta' 868 MHz](#band) jillimitaw kemm żmien jista' jibgħat kull radju.
  Kull messaġġ jieħu mill-ħin fl-arja ta' kulħadd l-ieħor, għalhekk bots, adverts frekwenti
  u messaġġi tat-test idewmu l-mesh għal kulħadd.
- **Mhuwiex Meshtastic.** Meshtastic hija sistema differenti li taħdem fuq
  kważi l-istess boards. It-tnejn ma jistgħux jitkellmu ma' xulxin.

## Il-mesh f'minuta {#mesh}

Radju LoRa wieħed jilħaq ftit kilometri f'belt, u ħafna iktar minn fuq għolja jew bejt. Biex jaslu iktar 'il bogħod, ir-radjijiet jgħaddu l-messaġġi għal xulxin: dan huwa *mesh*. F'MeshCore, dan jagħmluh radjijiet imsejħa *repeaters*. Repeater li jisma' messaġġ jibagħtu mill-ġdid, u għalhekk il-messaġġ jista' jaqsam reġjun sħiħ.

Il-mesh mhu ta' ħadd. Kull node u kull repeater huma ta' xi ħadd fil-komunità. Il-mesh jasal sa fejn jaslu r-repeaters tagħhom.

## It-tipi ta' nodes {#roles}

Tagħżel x'tip ta' node se jkun meta tinstalla MeshCore fuqu. L-ewwel node tiegħek huwa companion. Minbarra t-3 t'hawn taħt hemm ukoll node sensor, li jkejjel l-affarijiet: ara [għal xiex jużawh in-nies](#uses).

**Companion.** Ir-radju tiegħek stess. Tqabbdu mal-app MeshCore fuq il-mowbajl jew il-laptop tiegħek b'Bluetooth jew USB; xi wħud għandhom l-iskrin u t-tastiera tagħhom. Fl-app taqra u tikteb. Il-companion iżomm il-kuntatti u l-kanali tiegħek, u l-messaġġi li waslu meta l-app ma kinitx imqabbda. Companion ma jgħaddix messaġġi għal ħaddieħor.

**Repeater.** Radju mqiegħed f'post għoli li jgħaddi l-messaġġi għal kulħadd. Il-biċċa l-kbira jaħdmu bl-enerġija solari. Ikollok bżonn wieħed tiegħek biss fejn il-mesh għadu ma jasalx. Ma għandux app tiegħu. Tissettjah b'USB, jew tidħol b'password u timmaniġġjah permezz tar-radju. Il-[gwida tar-repeater](/repeater-guide/) turik kif.

**Room server.** Bord żgħir tal-messaġġi fuq il-mesh. Meta tidħol, tirċievi l-posts li tlift meta kont barra l-medda, sal-aħħar 32. Iżommhom fil-memorja biss, għalhekk restart jew qtugħ tad-dawl iħassarhom. Grupp lokali juża wieħed għal avviżi.

## Kif messaġġ isib triqtu {#routing}

Kull node għandu ċavetta sigrieta u ċavetta pubblika. Iċ-ċavetta pubblika hija l-identità tiegħu. Node iħabbar lilu nnifsu b'*advert*: pakkett iffirmat bl-isem tiegħu u, jekk tagħżel, bil-pożizzjoni tiegħu. Xi ħadd jidher fil-kuntatti tiegħek wara li wieħed mill-adverts tiegħu jkun wasal għandek, jew meta tiskennja l-kodiċi QR tiegħu. L-app għandha buttuna biex tibgħat tiegħek.

L-ewwel messaġġ tiegħek lil kuntatt joħroġ bħala *flood*. Kull repeater li
jismgħu jgħaddih darba, u matul it-triq iżid l-ID qasir tiegħu. It-tweġiba
ġġib lura dik il-lista ta' IDs. Minn hemm 'il quddiem, il-messaġġi tiegħek
lil dak il-kuntatt isegwu r-rotta rreġistrata, u jibagħtu biss ir-repeaters
li jinsabu fuqha. Meta r-rotta tinqata', l-app terġa' tagħmel flood. Kull
direzzjoni għandha r-rotta tagħha, għalhekk il-messaġġi tiegħek u t-tweġibiet
jistgħu jgħaddu minn repeaters differenti.

Min jirċievi jikkonferma kull messaġġ dirett, u l-app tiegħek imbagħad timmarkah bħala kkonsenjat. Xi drabi tintilef biss il-konferma fit-triq lura. Il-persuna l-oħra diġà qrat il-messaġġ tiegħek waqt li l-app tiegħek għadha tistenna.

Il-messaġġi f'kanal m'għandhomx indirizz wieħed, għalhekk dejjem jagħmlu flood. Ħadd
ma jikkonfermahom: ma tarax min irċevih, u node li jkun barra l-medda jitilfu
għal dejjem. [Room server](#roles) biss iżomm il-messaġġi għal aktar tard.

Ir-repeaters jiftakru x'għaddew dan l-aħħar u jarmu l-kopji li jerġgħu jaslu minn rotta oħra.
Messaġġ jista' jgħaddi minn sa 64 repeater, jew 32 fejn il-preset juża IDs ta' 2 bytes.

## Kemm jasal 'il bogħod messaġġ {#reach}

L-observers huma nodes li jirrappurtaw dak li jisimgħu lil [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Ir-rapporti tagħhom juru kemm jaslu 'l bogħod il-messaġġi fil-prattika. Dawn in-numri huma tal-25 ta' Diċembru 2026.

L-observers semgħu madwar 590,000 pakkett differenti f'24 siegħa, minn 38 pajjiż. Fil-kanal Public biss, in-nies kitbu bejn 7,500 u 9,500 messaġġ kuljum fil-ġimgħa ta' qabel.

Il-biċċa l-kbira tal-links huma qosra. Aktar minn nofs il-links bejn 2 nodes huma iqsar minn 20 km, u 9 minn kull 10 huma iqsar minn 100 km. L-itwal link min-Netherlands li jaħdem fiż-żewġ direzzjonijiet jilħaq 149 km, sal-Ġermanja.

Il-biċċa l-kbira tal-pakketti jaslu wara ftit hops. Hop huwa pass wieħed minn repeater għal ieħor. Nofs l-adverts kollha jinstemgħu fi żmien 4 hops, u 9 minn kull 10 fi żmien 8.

Mela tilħaq il-belt tiegħek u r-reġjun tiegħek, u xi drabi l-pajjiż ġar. Ma titkellimx man-naħa l-oħra tal-Ewropa, u dan huwa apposta: ir-[reġjuni](/guides/settings/) iżommu l-messaġġi lokali, u hekk jibqa' ħin fl-arja għan-nies fil-qrib.

## Kriptaġġ u privatezza {#encryption}

Il-messaġġi diretti tiegħek huma kriptati minn tarf għal tarf: ħadd ħliefek u l-persuna l-oħra ma jista' jaqrahom. Repeater jara għal min hu pakkett biss bħala ħjiel ta' 1 byte.

Il-kanali huma kriptati b'ċavetta komuni, għalhekk min jista' jaqrahom jiddependi minn min għandu dik iċ-ċavetta:

- **Public** huwa ssettjat fuq kull companion. Iċ-ċavetta tiegħu hija ppubblikata, għalhekk kulħadd jista' jaqrah.
- **Il-kanali bil-hashtag**, bħal `#utrecht`, jieħdu ċ-ċavetta tagħhom mill-isem. Kull min jaf l-isem jista' jingħaqad, għalhekk ittrattahom ukoll bħala pubbliċi.
- **Il-kanali privati** jużaw ċavetta każwali li taqsamha int stess, pereżempju bħala kodiċi QR.

L-isem ta' min jibgħat messaġġ f'kanal huwa test sempliċi. Xejn ma jiċċekkjah, għalhekk
kull min għandu ċ-ċavetta jista' jikteb b'liema isem irid. Messaġġ dirett huwa ffirmat
biċ-ċavetta ta' min jibagħtu, għalhekk hemmhekk taf min kitbu.

L-adverts huma ffirmati imma mhux kriptati. L-isem tan-node tiegħek, u l-pożizzjoni tiegħu jekk taqsamha, jidhru lil kulħadd fil-medda. Agħżel isem li ma jgħidx aktar milli trid.

## Il-banda ta' 868 MHz fl-Ewropa {#band}

Fl-Ewropa MeshCore juża parti żgħira mill-banda ta' 868 MHz, li kulħadd jista' juża mingħajr liċenzja. *Preset* huwa sett lest ta' valuri tar-radju. Dak Ewropew, EU/UK (Narrow), juża 869.618 MHz b'kanal ta' 62.5 kHz. Jinsab fis-sottobanda 869.40-869.65 MHz, li tippermetti sa 500 mW e.r.p. Apparat jista' jittrasmetti hemm mhux aktar minn 10% tal-ħin. Il-[parti legali tal-gwida tar-repeaters](/repeater-guide/#legal) fiha d-dettalji u l-limiti għal kull pajjiż.

Kulħadd f'żona juża l-istess preset, inkella r-radjijiet tagħhom ma jisimgħux lil xulxin. Xi pajjiżi u reġjuni jużaw varjant: il-[grupp lokali tiegħek](/community/) jaf liema.

## Għal xiex jużawh in-nies {#uses}

- Tibqa' f'kuntatt waqt mixjiet, fuq il-baħar u f'festivals fejn in-netwerk tal-mowbajl
  ikun mgħobbi żżejjed jew ma jkunx hemm. Dan jaħdem ukoll
  [mingħajr repeater](/guides/without-a-repeater/).
- Kanal ta' riżerva għall-familja jew il-ġirien meta jaqa' d-dawl jew in-netwerks tal-mowbajl.
  Fit-28 ta' April 2025, Spanja u l-Portugall tilfu d-dawl, f'xi postijiet sa
  20 siegħa. [Meta d-dawl ikun maqtugħ għal jiem](/guides/power-cut/)
  juri x'għandek tipprepara qabel ma jiġri dan.
- Riżerva għall-awtoritajiet lokali meta jaqgħu n-netwerks tas-soltu tagħhom. F'Amsterdam,
  [Waag u l-belt](https://waag.org/en/project/nodenet/)
  ittestjaw dan minn Diċembru 2025 sa Mejju 2026, b'30 node MeshCore li
  r-residenti żammew għandhom id-dar.
  F'Drenthe, ir-[reġjun tas-sigurtà u 2 kumpaniji](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) poġġew
  repeater fuq it-torri tat-TV f'Hoogersmilde biex jittestjawh.
- Chat lokali fuq radjijiet li n-nies ikollhom tagħhom.
- Iżżomm tim ta' tiftix u salvataġġ f'kuntatt fejn m'hemmx netwerk tal-mowbajl.
  MeshCore SAR, app tal-komunità fuq [Proġetti](/projects/), iżżid mapep u
  lokazzjonijiet kondiviżi.
- Tiċċekkja post imbiegħed mid-dar. Ir-repeaters u n-nodes tas-sensuri jibagħtu
  l-vultaġġ tal-batterija tagħhom u qari ieħor meta titlobhom.
- Tissorvelja sensur. Node tas-sensur iħaddem il-firmware ta' MeshCore għall-kejl.
  Iżomm rekord tal-vultaġġ tal-batterija tiegħu. Jekk tidħol bħala admin,
  javżak meta l-batterija tkun baxxa. Twissijiet għal qari ieħor iżżidhom
  int bil-kodiċi tiegħek.
- Tixgħel jew titfi xi ħaġa 'l bogħod, bħal pompa. Dan iżżidu int mal-firmware
  tas-sensur bil-kodiċi tiegħek.
- Tesperimenta bir-radju, l-antenni, l-enerġija solari u s-software open source.

Xi awtoritajiet qed jibnu jew jittestjaw sistema ta' riżerva fuq MeshCore. Iċċekkjajna
dawn l-eżempji f'Novembru 2026.

- Iċ-ċiklun Gabrielle qata' l-komunikazzjoni kollha f'Tairāwhiti, fi New Zealand. F'Settembru
  2025, il-ġestjoni tal-emerġenzi tar-reġjun semmiet lil MeshCore bħala
  [wieħed minn mill-inqas 6 mezzi ta' riżerva għall-komunikazzjoni](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Kienet qed tibni wkoll repeaters solari bħala s-sinsla tan-netwerk.
- Id-distrett Ġermaniż ta' Bad Kissingen
  [qed jibni netwerk ta' messaġġi tat-test fuq MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  għall-awtoritajiet, is-servizzi ta' emerġenza u s-siti kritiċi. L-ewwel jitqabbdu
  l-istazzjonijiet tat-tifi tan-nar.
- Il-kunsill lokali ta' Hilversum, fl-Olanda,
  [ivvota 34 kontra 1 favur prova](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  b'repeater fuq it-torri tal-muniċipju. Il-muniċipalità
  [se tevalwaha fil-ħarifa tal-2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 reġjuni tas-sigurtà Olandiżi, li jorganizzaw ir-rispons għal kriżi, qed
  jesperimentaw b'MeshCore:
  [South Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  u [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe tqis li għadu kmieni wisq biex tgħid kif jew meta tista' tużah.
- F'Dalfsen, ukoll fl-Olanda, xi voluntiera
  [imexxu proġett pilota flimkien mal-muniċipalitajiet](https://noodnetoverijssel.nl/).
  L-ewwel jużaw ir-radju tal-vuċi, imbagħad MeshCore bħala t-tieni saff għat-test.

Jekk il-mesh ta' madwarek jaħdimx f'emerġenza, ħadd ma jaf.
