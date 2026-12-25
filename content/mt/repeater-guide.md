---
title: Gwida għar-ripetituri
lead: Ripetitur f'post għoli jgħaddi l-messaġġi għal kulħadd madwaru, madwar belt jew wied sħiħ. Agħżel il-post, ħaddmu bix-xemx, ikkonfigurah u ibqa' fil-limiti tal-liġi.
description: 'Ippjana, agħti l-enerġija, ikkonfigura u ħaddem ripetitur MeshCore skont il-liġi fl-Ewropa: l-għażla tal-post, id-daqs tas-sistema solari, is-settings tas-CLI, u l-limiti tal-qawwa u tad-duty cycle fuq 868 MHz.'
eyebrow: 868 MHz · sa 500 mW · mingħajr liċenzja
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Ir-repeaters iżommu l-mesh għaddej. Il-companions, ir-radjijiet li minnhom tibgħat il-messaġġi, ma jibagħtux il-messaġġi 'l quddiem. Għalhekk, mingħajr repeaters, tilħaq biss lin-nies fil-medda diretta tiegħek. Repeater fil-post it-tajjeb iwessa' l-mesh għal kulħadd madwaru. Din il-gwida timxi mal-firmware MeshCore 1.19.0.

Qabel ma tibda, kellem lill-[grupp lokali](/community/) tiegħek. Il-grupp jaf fejn hemm nuqqas ta' kopertura, liema [preset tuża ż-żona tiegħek](/guides/settings/) u kif jissemmew ir-ripetituri. Fittex ir-ripetituri qrib tiegħek fuq il-[mapep tal-kopertura](/map/), u sellem fuq il-[kanali](/guides/channels/) pubbliċi jew lokali.

## Għandek bżonn wieħed? {#need}

Repeater jgħaddi kull messaġġ flood li jisma'. Ir-repeaters kollha fil-medda jaqsmu l-istess ħin fl-arja. Fejn il-mesh diġà jilħqek, repeater ieħor iżid it-traffiku, mhux il-kopertura. Companion imqiegħed f'post għoli, f'tieqa tal-attic jew fuq gallarija, jista' jkun dak kollu li għandek bżonn.

Aktar repeaters f'post wieħed ma jaqsmux ix-xogħol. Kull wieħed li jisma' messaġġ jerġa' jibagħtu, wara stennija qasira u każwali. B'5 repeaters fil-medda ta' xulxin, messaġġ wieħed joħroġ 6 darbiet. Kull repeater jonfoq id-[duty cycle](#duty-cycle) tiegħu fuqu. Is-sitt repeater hemmhekk ma jgħaddi l-ebda messaġġ żejjed. Iżid biss is-seba' trażmissjoni. Ir-repeaters iżidu l-kapaċità biss fejn iġorru messaġġi differenti: fejn ma jisimgħux lil xulxin, jew f'[reġjuni](/guides/settings/#traffic) differenti. Fuq [hub and spoke](/guides/hub-and-spoke/) issib għaliex backbone separat b'ċelloli madwaru għadu ma jsolvix dan.

Waħħal ripetitur fejn hemm nuqqas ta' kopertura:

- il-[mapep tal-kopertura](/map/) ma juru l-ebda ripetitur qrib tiegħek, jew juru biss ripetituri li l-companion tiegħek ma jismax;
- il-grupp lokali tiegħek jgħid li ż-żona għandha bżonn wieħed.

Mappa turi fejn jinsabu r-repeaters, mhux jekk il-companion tiegħek jilħaqhomx.
Iċċekkja dan qabel ma tiddeċiedi:

- **Sib in-nodes qrib tiegħek.** Din l-għodda fl-app MeshCore titlob lir-repeaters fil-medda diretta biex iwieġbu. Turik ukoll kemm jismagħek tajjeb kull wieħed minnhom. Il-companion tiegħek għandu bżonn firmware 1.10.0 jew verżjoni aktar ġdida.
- **Dur fiż-żona.** Ħu l-companion tiegħek madwar iż-żona, ibgħat ping lir-repeaters u ibgħat messaġġi ta' prova. Fejn il-messaġġi ma jibqgħux jgħaddu, hemm nuqqas ta' kopertura.
- **Segwi messaġġ ta' prova.** Ibgħat messaġġ fuq kanal u fittex għalih fuq [analyser](/map/). L-analyser juri liema repeaters għaddewh 'il quddiem.

F'żona mimlija, ir-repeater tiegħek jisma' ħafna oħrajn. Allura [qawwa tat-trażmissjoni](#erp) aktar baxxa tista' tkun biżżejjed, u żżomm lir-repeater tiegħek milli jżid it-traffiku 'l bogħod.

## Agħżel il-post {#site}

L-għoli jgħodd aktar mill-qawwa. LoRa fuq 868 MHz jasal l-aħjar f'linja tal-vista ħielsa. L-għoljiet, il-binjiet u s-siġar fitti jnaqqsu l-medda ferm aktar milli jistgħu jpattu ftit milliwatts żejda.

- **Itla' fil-għoli.** Saqaf, arblu, bini għoli jew għolja jkopru ħafna aktar minn xifer tat-tieqa. Anki ftit metri fuq is-soqfa ta' madwarek jgħinu. Għal eżempji, ara l-[postijiet li juża DTIS](https://www.dtis.io/locaties) fl-Olanda: 30 repeater, minn 10 sa 208 m fl-għoli. F'Drenthe, repeater jinsab fuq it-[torri tat-TV f'Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Żomm l-antenna fil-miftuħ.** Waħħalha 'l fuq mit-truf tas-saqaf, 'il bogħod mill-metall, mill-kanali tal-ilma tax-xita u minn antenni oħra.
- **Iċċekkja l-vista.** Għodod bħal [HeyWhatsThat](https://www.heywhatsthat.com/) juruk x'jidher minn post. L-app MeshCore [tikkalkula x'jista' jilħaq repeater f'dak il-post](#check-site).
- **Ħalli spazju ħieles.** Path tar-radju jeħtieġ spazju ħieles madwar il-linja diretta, mhux il-linja biss. Fuq 868 MHz, dak l-ispazju huwa ta' xi 20 m madwar in-nofs ta' path ta' 5 km. Fuq 20 km huwa ta' xi 40 m.
- **Itlob il-permess.** Ikseb il-kunsens tas-sid għas-saqaf jew għall-arblu, u ftiehem miegħu kif se tilħaq ir-repeater għall-manutenzjoni. Ibagħtlu [Repeater fuq il-bini tiegħek](/guides/host-a-repeater/). Il-gwida twieġeb il-mistoqsijiet tiegħu u fiha ftehim qasir biex jiffirmah.

### Iċċekkja post fl-app {#check-site}

Il-verżjoni 1.33 tal-app MeshCore, jew verżjoni aktar ġdida, għandha dawn l-għodod taħt **Tools**
fil-menu tagħha. Jaħdmu mingħajr radju mqabbad.

- **Line of Sight** tpinġi l-art bejn 2 punti, u l-ispazju li s-sinjal jeħtieġ fuqha. Agħfas fit-tul fuq 2 punti fil-mappa, jew agħfas fuq ir-repeaters.
- **Antenna Coverage** turik fuq il-mappa x'tista' tilħaq antenna f'1 punt. Agħfas fit-tul fuq punt jew agħfas fuq repeater. Żid aktar punti biex tqabbel il-postijiet.

Fuq il-kompjuter, agħżel **Add Point** fil-menu tal-għodda u ikteb il-koordinati.

Iż-żewġ għodod jibdew bl-antenna fis-sit tiegħek f'għoli ta' 5 m, allura daħħal
l-għoli li qed tippjana fis-settings tal-għodda. Antenna Coverage tibda b'antenna
li tirċievi f'għoli ta' 1 m. Mingħajr radju mqabbad, Line of Sight tibda fuq 915 MHz:
daħħal il-frekwenza tal-[preset](/guides/settings/) tiegħek fis-settings tagħha.

L-għodod jikkalkulaw mid-data tal-għoli u ma jittestjawx ir-radju tiegħek. Iċċekkja s-siġar u
l-binjiet ġodda int stess, imbagħad ħu companion sal-post u ara liema
repeaters jisma'.

[Kejl li sar f'Bonn](https://github.com/mclab-hbrs/lora-bonn) juri għaliex.
Sensuri fuq trakkijiet taż-żibel bagħtu messaġġi LoRa lil 9 riċevituri fuq is-soqfa
għal 230 jum. Fl-istess distanza, is-sinjal spiss kien ivarja b'għaxar darbiet minn
triq għall-oħra. Kalkolu b'data dettaljata tal-għoli ma basarx aħjar minn formula
sempliċi. Il-biċċa l-kbira tal-messaġġi waslu minn xi 3 km, l-aktar wieħed 'il bogħod minn 13 km,
bis-settings ta' LoRaWAN minflok dawk ta' MeshCore.

![Line of Sight fl-app ta' MeshCore: l-art bejn 2 punti u l-ispazju li s-sinjal għandu bżonn fuqha](/media/guides/line-of-sight.webp)

![Antenna Coverage fl-app ta' MeshCore: iż-żona li antenna fuq għolja tista' tilħaq, fuq mappa](/media/guides/antenna-coverage.webp)

## Hardware {#hardware}

- **Board.** Agħżel board nRF52 li jikkonsma ftit enerġija, bħal
  [Heltec T114](/devices/), RAK WisBlock jew is-SenseCAP Solar Node. Il-boards
  ESP32 jikkonsmaw aktar enerġija (il-paġna tal-apparat timmarkahom High).
  Għalhekk huwa diffiċli tħaddimhom bl-enerġija tax-xemx.
- **Antenna.** Uża antenna magħmula għal 868 MHz, immuntata wieqfa.
  [Il-gwida tal-antenni](/guides/antenna/) tkopri t-tipi, il-connectors, il-kejbil
  u l-immuntar. Il-gain tal-antenna jgħodd fil-limitu legali tal-qawwa. Ara
  [Limiti legali](#legal).
- **Kejbil.** Żomm il-kejbil koassjali qasir, jew uża kejbil b'telf baxx. F'868
  MHz, ftit metri ta' kejbil irqiq jistgħu jitilfu nofs il-qawwa tiegħek.
- **Kaxxa.** Kaxxa li ma jidħolx ilma fiha (IP65 jew aħjar) b'cable gland,
  b'toqba ta' ventilazzjoni jew ta' drenaġġ kontra l-kondensazzjoni, u b'kulur
  ċar jew dell kontra x-xemx. Il-batteriji jbatu fis-sħana. Taħt iż-żero ma
  jistgħux jiġu ċċarġjati.
- **Sajjetti.** Antenna fuq saqaf hija mira. Segwi r-regoli lokali tal-earthing,
  jew immuntaha fejn sajjetta ma tilħaqx il-wajers tal-bini.

**Ara bini sħaħ.** Il-komunità Ċeka telenka
[bini ta' repeaters](https://meshcore.cz/en:hardware:stavby) bil-partijiet,
il-prezzijiet u klassifikazzjoni tar-riskju tan-nar. Dawn huma eżempji, u l-wiki ma
vverifikathomx. Il-batteriji jistgħu jaqbdu n-nar: ibni wieħed int stess biss jekk
tifhem fl-elettronika.

## L-enerġija u d-daqs tas-sistema solari {#power}

Repeater solari jrid jgħaddi mill-ġimgħat l-aktar mudlama tax-xitwa. L-ewwel ixgħel
l-iffrankar tal-enerġija: wara `powersaving on` ir-repeater jorqod bejn il-pakketti.
Dan jaħdem fuq bordijiet nRF52, u fuq bordijiet ESP32 li l-firmware tagħhom m'għandux bridge.
Imbagħad iddeċiedi d-daqs tal-batterija u tal-pannell:

1. **Kejjel il-konsum.** Ħaddem ir-ripetitur ikkonfigurat għal ġurnata permezz ta' miter tal-enerġija USB. Aqra l-enerġija użata f'watt-sigħat (Wh). It-traffiku fiż-żona tiegħek ibiddel in-numru, għalhekk kejjel fuq il-post jekk tista'.
2. **Żid riżerva.** Ippjana l-kapaċità tal-batterija għal mill-inqas 5 sa 7 ijiem mingħajr xemx utli.
3. **Sib ix-xemx tax-xitwa fiż-żona tiegħek.** L-[għodda PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) b'xejn tal-UE turik, għal kull post, kemm enerġija jipproduċi pannell kull xahar. Uża x-xahar bl-inqas xemx.
4. **Agħżel id-daqs tal-pannell.** Il-pannell irid jagħmel tajjeb għall-konsum ta' kull jum f'dak l-agħar xahar, b'marġni għat-telf waqt l-iċċarġjar.

Eżempju maħdum, b'numri preżunti: ripetitur li juża 1 Wh kuljum jeħtieġ batterija ta' mill-inqas 7 Wh għal ġimgħa ta' riżerva, madwar 2 Ah ta' kapaċità li tista' tintuża f'3.7 V. Jekk PVGIS jgħid li pannell ta' 1 W fil-post tiegħek jagħti 0.5 Wh kuljum f'Diċembru, għandek bżonn pannell ta' mill-inqas 2 W. Pannell ta' 3 sa 5 W iħalli marġni għas-sħab, għas-silġ u għat-tixjiħ.

### Mejjel il-pannell {#panel}

Ix-xemx tax-xitwa tibqa' baxxa, għalhekk pannell mimdud ċatt jaqbad ftit dawl.
Dawwru lejn in-nofsinhar u mejjlu minn 60 sa 70°. Is-silġ ukoll jiżloq minnu aktar malajr.

Dan hu kemm jagħti kull watt ta' pannell f'jum medju ta' Diċembru:

| Post | Ċatt | Immejjel 60° |
| --- | --- | --- |
| Ruma | 1.34 Wh | 3.13 Wh |
| Munich | 0.71 Wh | 1.85 Wh |
| Amsterdam | 0.37 Wh | 1.08 Wh |
| Stokkolma | 0.08 Wh | 0.54 Wh |
| Trondheim | 0.01 Wh | 0.08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Ikkalkulati b'PVGIS 5.2 għal pannell li jħares lejn in-nofsinhar, b'telf ta' 14%. Is-siġar,
il-binjiet u l-borra jnaqqsu dawn in-numri. L-aħħar verifika: 3 ta' Diċembru 2026.

**Fit-tramuntana l-bogħod**, ix-xemx ma żżommx repeater għaddej matul ix-xitwa. Qrib
Tromsø ma tagħti xejn f'Diċembru u Jannar, ikun x'ikun l-angolu. Agħżel post b'elettriku
mill-mains, jew stenna li r-repeater jieqaf sakemm terġa' tiġi x-xemx.

### Agħżel pannell li jaqbel mal-bord {#panel-voltage}

Wisq volts jistgħu jagħmlu ħsara lill-input solari tal-bord. Iċċekkja l-limitu tal-bord tiegħek
qabel ma tixtri pannell:

- Il-base board RAK19007 jaċċetta
  [mhux aktar minn 5.5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Għall-Heltec T114, Heltec jirrakkomanda
  [pannell ta' madwar 5 V](https://heltec.org/project/mesh-node-t114/).
- Il-Heltec MeshSolar jeħtieġ pannell ta'
  [18 sa 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Pannell ta' 12 V għandu bżonn charger magħmul apposta għalih, bejn il-pannell u l-batterija.

## Ikkonfigurah {#config}

**Agħmillu flash.** Uża l-[flasher](/firmware/flasher/) u agħżel **Repeater** bħala r-rwol tal-bord tiegħek. Ara [Ibda](/get-started/#flash) għall-passi tal-flash.

**Issettjah permezz tal-USB.** Waqt li r-repeater ikun għadu mqabbad mal-kompjuter, iftaħ il-[console serjali](/firmware/console/) ta' dan is-sit jew [config.meshcore.io](https://config.meshcore.io). Tista' tuża wkoll kwalunkwe terminal serjali b'115200 baud. L-aktar kmandi importanti:

| X'inhu | Kmand |
|---|---|
| Ibdel il-password tal-admin | `password <new password>` |
| Password għall-mistednin, li jistgħu jaqraw l-istatus tiegħu | `set guest.password <password>` |
| Password biex taqra s-sensuri tiegħu wkoll, mill-verżjoni 1.19 | `set ro.password <password>` |
| Agħtih isem | `set name <name>` |
| Preset tar-radju: frekwenza, bandwidth, SF, CR (agħmel reboot biex jidħol fis-seħħ) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Limitu tad-duty cycle, f'perċentwal | `set dutycycle 10` |
| Qawwa tat-trażmissjoni taċ-ċippa tar-radju, f'dBm | `set tx <dBm>` |
| Il-pożizzjoni, biex jidher fuq il-mapep | `set lat <degrees>` u `set lon <degrees>` |
| Dettalji ta' kuntatt għal operaturi oħra | `set owner.info <text>` |
| Sigħat bejn l-adverts flood, dawk li jismagħhom il-mesh kollu | `set flood.advert.interval <hours>` |
| Ħabbru issa | `advert` |
| Erġa' ixgħlu | `reboot` |

Il-password default tal-admin hija `password`, u kull min jidħol biha jsir admin. Ibdilha qabel ma r-ripetitur jibda jittrażmetti.

Il-password tal-mistednin tibda vojta. Allura kulħadd jista' jidħol bħala mistieden mingħajr
password u jaqra l-istatus tar-repeater u l-ġirien tiegħu. Kull talba hija
traffiku fuq il-mesh. Agħżel password għall-mistednin u agħtiha lin-nies li
għandhom bżonnha.

Mill-verżjoni 1.19, repeater jista' jkollu wkoll password għall-qari biss. Min jidħol biha
jaqra wkoll is-sensuri tar-repeater, u ma jibdel xejn. Fil-bidu din il-password tkun
vojta, u allura ħadd ma jista' jużaha. It-3 passwords iridu jkunu differenti minn
xulxin.

**Ibgħat ftit adverts.** Repeater jgħaddi l-messaġġi mingħajr adverts. L-adverts tiegħu
iżiduh biss mal-listi tal-kuntatti ta' nies oħra. Advert flood jinxtered bħal ewwel
messaġġ: kull repeater li jismgħu jerġa' jibagħtu, sa 8 hops b'mod awtomatiku.
Repeater jibgħat wieħed kull 47 siegħa b'mod awtomatiku. Itfih bil-kmand
`set flood.advert.interval 0`, ħlief jekk il-[grupp lokali](/community/) tiegħek jitolbu.
Jekk iżżommu, l-itwal intervall huwa ta' 168 siegħa. Advert zero-hop
jasal biss għand nodes fil-medda diretta u jiswa trażmissjoni waħda. Repeater ġdid
jibgħat wieħed kull 2 minuti sakemm taħżen xi setting. Biex iżżommhom,
issettja `advert.interval` bejn 60 u 240 minuta.

**Agħżel isem.** Semmih kif il-grupp lokali tiegħek isemmi r-repeaters tiegħu.
Jekk m'intix f'grupp, poġġi fih il-pajjiż, il-post u isem qasir, bħal
`DE-63477-MUF1`. Hekk operaturi oħra jaraw fejn jinsab ir-repeater. Isem jieħu
sa 31 byte, u 23 jidħlu f'advert li jġorr ukoll pożizzjoni.

**Uża l-preset taż-żona tiegħek.** [Is-settings irrakkomandati](/guides/settings/) telenka l-valuri għal `set radio` għal kull pajjiż. B'valuri oħra r-repeater tiegħek ma jismax il-mesh. Għal EU/UK (Narrow) il-kmand huwa `set radio 869.618,62.5,8,8`.

**Issettja l-arloġġ.** Mingħajr modulu tal-arloġġ (RTC), repeater jitlef il-ħin ma' kull qtugħ
tad-dawl u jerġa' jibda minn Mejju 2024. Waqt li jaħdem, l-arloġġ tiegħu jitbiegħed ukoll mill-ħin:
jimxi 'l quddiem jew lura. Għalhekk issettja l-arloġġ minn żmien għal żmien: idħol mill-bogħod
mill-app u uża `clock sync`, jew issettja l-ħin permezz tal-USB. B'modulu RTC rari jkollok bżonn tagħmel dan:
il-modulu jżomm il-ħin anke meta jinqata' d-dawl u jitbiegħed ferm inqas. Il-firmware isib waħdu modulu
DS3231, RV3028, PCF8563 jew RX8130.

**Board bil-GPS** jissettjalek it-tnejn. Wara `gps on` ir-repeater jieħu
l-ħin mill-GPS kull 30 minuta, u `gps setloc` jikkopja l-pożizzjoni tiegħu f'`lat`
u `lon`. Il-GPS jikkonsma l-enerġija sakemm ikun mixgħul. Jekk taħdem bl-enerġija solari,
ħaddem `gps setloc` darba fis-sit u itfih b'`gps off`. Imbagħad l-arloġġ
jerġa' jkollu bżonn `clock sync`. Mill-verżjoni 1.19, `gps period 1h` iqajjem
il-GPS darba fis-siegħa minflok ma jżommu mixgħul.

**Immaniġġjah mill-bogħod.** Ladarba jkun fuq il-mesh, idħol mill-app MeshCore bil-password tal-admin. Hemmhekk taqra l-istatus tiegħu u tuża l-istess kmandi bir-radju. Xi kmandi jaħdmu bl-USB biss, bħal `set freq` u r-reset tal-fabbrika `erase`.

**Żomm l-identità tiegħu.** Qabel ma tagħmel erase, ikteb `get prv.key` bl-USB u żomm iċ-ċavetta privata li jurik f'post sigur. Wara l-erase, `set prv.key <key>` u `reboot` jagħtu lura lir-ripetitur l-identità l-qadima tiegħu. Hekk, in-nodi li jafuh isibuh taħt l-istess prefiss.

Il-lista sħiħa tal-kmandi tinsab fir-[referenza tas-CLI ta' MeshCore](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Aġġornah fuq l-arja {#update}

Ladarba r-repeater ikun fil-għoli, taġġornah mill-art. Idħol mill-app
MeshCore bil-password tal-admin, iftaħ il-command line tiegħu u ikteb
`start ota`. Il-passi għall-boards nRF52 u ESP32 jinsabu hawn taħt. Kull board ieħor iwieġeb `Error`:
aġġornah bl-USB.

**Bordijiet nRF52**, bħal RAK, Heltec T114, Seeed XIAO u SenseCAP Solar:

1. Niżżel iż-**ZIP** tal-firmware il-ġdid għall-bord tiegħek mill-[web flasher](https://flasher.meshcore.io).
2. Ikteb `start ota`. Ir-ripetitur iwieġeb `OK` u jidher fuq Bluetooth bħala `<board>_OTA`, pereżempju `RAK4631_OTA`.
3. Iftaħ l-app nRF Device Firmware Update fuq it-telefon, agħżel iż-ZIP u r-ripetitur, u tella' l-fajl. Dan jieħu ftit minuti.

Installa l-[bootloader OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
fuq bord nRF52 qabel ma ttellgħu fl-għoli. Bil-bootloader oriġinali, aġġornament
li jfalli tista' ssewwih bl-USB biss. B'OTAFIX il-bord jerġa' lura għall-modalità
tal-aġġornament, u int terġa' tipprova bil-Bluetooth. `get bootloader.ver` juri
liema bootloader għandu bord: b'OTAFIX it-tweġiba fiha `OTAFIX`.

Wara aġġornament, `ver` juri l-verżjoni tal-firmware li qed taħdem issa.

**Bordijiet ESP32**, bħall-Heltec V3 u V4:

1. Niżżel il-fajl `.bin` **non-merged** għall-bord tiegħek mill-web flasher:
   il-fajl li m'għandux "merged" f'ismu.
2. Ikteb `start ota`. Ir-repeater jiftaħ netwerk Wi-Fi bl-isem `MeshCore-OTA`
   u jwieġeb bl-indirizz tal-paġna tal-upload tiegħu.
3. Meta tkun fil-medda tal-Wi-Fi, qabbad it-telefon jew il-laptop tiegħek ma' dak in-netwerk, iftaħ
   l-indirizz u tella' l-fajl.

## Il-limiti legali {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Il-presets Ewropej ta' MeshCore jinsabu fis-sottobanda **869.40-869.65 MHz**. Fl-UE, fir-Renju Unit, fl-Isvizzera u fin-Norveġja, din is-sottobanda hija miftuħa għal apparati ta' medda qasira mingħajr liċenzja, f'dawn il-limiti:

- qawwa radjata ta' mhux aktar minn **500 mW e.r.p.**;
- **duty cycle ta' mhux aktar minn 10%**: mhux aktar minn 360 sekonda ta' trażmissjoni f'kull siegħa, għal kull apparat. Inkella, apparat jista' juża listen-before-talk b'adaptive frequency agility, kif iddefinit f'ETSI EN 300 220-2;
- is-sinjal kollu, b'wisa' ta' mhux aktar minn 250 kHz, irid jibqa' ġewwa s-sottobanda.

Il-banda hija maqsuma ma' oħrajn: ma tistax tfixkel servizzi b'liċenzja, u oħrajn jistgħu jfixklu lilek.
Ir-radju jrid ikollu l-marka CE (fil-Gran Brittanja, CE jew UKCA).
{{< /callout >}}

Sorsi: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845), Anness 1, banda h1.7; [Deċiżjoni tal-Kummissjoni 2006/771/KE](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) u l-emendi tagħha; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), banda O.

### Il-qawwa: e.r.p. u l-antenna tiegħek {#erp}

Il-limitu japplika għall-qawwa *radjata*, imkejla meta mqabbla ma' antenna dipol sempliċi (e.r.p.). Il-gain tal-antenna jgħodd, u t-telf fil-kejbil jitnaqqas. Il-manifatturi jagħtu l-gain tal-antenna f'dBi, li huwa 2.15 dB aktar mill-istess gain f'dBd (meta mqabbel ma' dipol). Żomm din is-somma f'27 dBm (500 mW) jew inqas:

> qawwa tat-trażmissjoni (dBm) + gain tal-antenna (dBi) − telf fil-kejbil (dB) − 2.15 ≤ 27

- Bord li jittrażmetti 22 dBm f'antenna ta' 5 dBi permezz ta' kejbil b'telf ta' 1 dB: 22 + 5 − 1 − 2.15 = 23.85 dBm, madwar 240 mW e.r.p. Fi ħdan il-limitu.
- Bord b'amplifikatur ta' 30 dBm (1 W) f'antenna ta' 3 dBi: 30 + 3 − 2.15 = 30.85 dBm, madwar 1.2 W e.r.p. Aktar mil-limitu: naqqas il-qawwa tat-trażmissjoni.

`set tx` jissettja l-output taċ-ċippa LoRa, f'dBm. Iċ-ċippa SX1262 innifisha tilħaq massimu ta' 22 dBm, u l-firmware ma jiċċekkjax in-numru li ddaħħal. Bordijiet b'amplifikatur addizzjonali, bħall-Heltec V4 jew l-Station G2, jittrażmettu ferm aktar min-numru li tissettja. Iċċekkja t-tabella tal-manifattur qabel ma tissettjah, u ibda baxx.

### Duty cycle {#duty-cycle}

Ripetitur jittrażmetti għal kulħadd madwaru, għalhekk juża l-ħin fuq l-arja tiegħu aktar malajr minn companion. Il-limitatur tad-duty cycle ta' MeshCore ikun fuq 50% b'mod default, aktar milli tippermetti din il-banda. Issettjah għal 10% fuq kull ripetitur:

```text
set dutycycle 10
```

### Il-preċiżjoni tal-frekwenza {#frequency}

Il-kanal EU/UK (Narrow), 869.618 MHz b'bandwidth ta' 62.5 kHz, jasal sa 869.649 MHz: inqas minn 1 kHz taħt il-limitu ta' fuq tas-sottobanda. Is-sinjal irid jibqa' ġewwa l-banda f'kull temperatura. Għal dan hemm bżonn kristall ikkumpensat għat-temperatura (TCXO). Kważi kull bord attwali għandu wieħed. Bordijiet eqdem mingħajru, bħall-Heltec V2, jitbiegħdu wisq mill-frekwenza biex jaħdmu b'mod affidabbli fuq 62.5 kHz.

### Noti skont il-pajjiż {#countries}

- **L-Istati Membri tal-UE** iridu jagħmlu din is-sottobanda disponibbli b'dawn il-kundizzjonijiet (Deċiżjoni 2006/771/KE, Artikolu 3).
- **Ir-Renju Unit:** l-istess limiti, f'[IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices) ta' Ofcom.
- **L-Isvizzera u l-Liechtenstein:** l-istess limiti, f'[RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09) ta' OFCOM.
- **In-Norveġja:** l-istess limiti, fir-[regolament dwar l-awtorizzazzjonijiet ġenerali](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Dawn in-noti mhumiex parir legali. Ir-regoli jinbidlu. Jekk ikollok xi dubju, iċċekkja mar-regolatur nazzjonali tiegħek.

## Lista ta' kontroll għat-twaħħil {#checklist}

Qabel ma ttella' r-repeater fl-għoli, għaddi minn
[il-lista ta' kontroll tar-repeater](/guides/repeater-checklist/). Din issemmi kull ħaġa
li trid tiċċekkja, flimkien mal-kmand li jurihielek.
