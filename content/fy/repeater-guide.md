---
title: Repeaterhantlieding
lead: In repeater dy't heech stiet, stjoert berjochten troch foar elkenien yn 'e omkriten, oer in hiele stêd of delling. Kies in plak, lit him op sinneenerzjy rinne, stel him yn en bliuw binnen de wet.
description: 'In MeshCore-repeater yn Europa planne, fan stroom foarsjen, ynstelle en wetlik brûke: plakkeuze, sinnepanielen berekkenje, CLI-ynstellings, 868 MHz-fermogen en duty-cycle-grinzen.'
eyebrow: 868 MHz · oant 500 mW · sûnder fergunning
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Repeaters drage de mesh. Companions, de radio's dêr'tsto berjochten mei stjoerst, jouwe gjin berjochten troch. Sûnder repeaters berikst dus allinnich de minsken yn dyn direkte berik. In repeater op it goede plak wreidet de mesh út foar elkenien yn de omkriten. Dizze gids giet út fan MeshCore firmware 1.19.0.

Praat foar'tsto begjinst mei dyn [pleatslike groep](/community/). Sy witte wêr't
dekking ûntbrekt, hokker [preset dyn gebiet brûkt](/guides/settings/) en hoe'tsto repeaters neamst. Sjoch op de
[dekkingskaarten](/map/) hokker repeaters by dy yn 'e buert steane, en sis goeie op de iepenbiere
of pleatslike [kanalen](/guides/channels/).

## Hasto der ien nedich? {#need}

In repeater jout elk flood-berjocht troch dat er heart. Alle repeaters yn berik diele deselde etertiid. Wêr't de mesh dy al berikt, jout ien repeater mear ekstra ferkear, gjin ekstra dekking. As do in companion heech setst, by in souderrút of op in balkon, kin dat al genôch wêze.

Mear repeaters op ien plak diele it wurk net. Elk dy't in berjocht heart, stjoert it opnij, nei in koarte willekeurige wachttiid. Mei 5 repeaters dy't inoar berike, giet ien berjocht 6 kear de loft yn. Elke repeater brûkt dêr syn eigen [duty cycle](#duty-cycle) foar. In sechsde repeater dêre lit gjin ekstra berjocht troch. Hy foeget allinnich in sânde útstjoering ta. Repeaters jouwe allinnich ekstra romte wêr't se ferskillende berjochten drage: wêr't se inoar net hearre, of yn ferskillende [regio's](/guides/settings/#traffic). Wêrom't in aparte backbone mei sellen deromhinne dit noch net oplost, lêsto op [hub and spoke](/guides/hub-and-spoke/).

Set in repeater del wêr't dekking ûntbrekt:

- op de [dekkingskaarten](/map/) stiet gjin repeater by dy yn 'e buert, of allinnich repeaters dy't dyn
  companion net heart;
- dyn pleatslike groep seit dat it gebiet der ien nedich hat.

In kaart lit sjen wêr't repeaters steane, net oft dyn companion se berikt.
Kontrolearje dat foardatsto beslutst:

- **Nodes yn 'e buert ûntdekke.** Dit ark yn 'e MeshCore-app freget de
  repeaters yn direkt berik om te antwurdzjen. It lit sjen hoe goed elk dy heart. Dyn companion hat firmware 1.10.0 of letter nedich.
- **Rin der omhinne.** Nim dyn companion mei troch it gebiet, ping de
  repeaters en stjoer testberjochten. Wêr't se net mear trochkomme, is der gjin dekking.
- **Folgje in testberjocht.** Stjoer in berjocht op in kanaal en sykje it op
  in [analyser](/map/) op. Dy lit sjen hokker repeaters it trochjûn hawwe.

Yn in drok gebiet heart dyn repeater in protte oaren. In legere
[stjoerkrêft](#erp) kin dan genôch wêze, en sa foeget dyn repeater fier fuort
gjin ferkear ta.

## Kies in plak {#site}

Hichte wint it fan fermogen. LoRa op 868 MHz komt it fierst by frij sicht.
Heuvels, gebouwen en tichte beammen kostje folle mear berik as in pear ekstra
milliwatt weromwinne.

- **Gean heech.** In dak, in mêst, in heech gebou of in heuvel dekt folle mear
  as in finsterbank. Sels in pear meter boppe de dakken yn 'e omkriten helpt.
  Sjoch foar foarbylden de [plakken dy't DTIS brûkt](https://www.dtis.io/locaties) yn
  Nederlân: 30 repeaters, 10 oant 208 m heech. Yn Drinte stiet in repeater
  op de [tv-toer by Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Hâld de antenne frij.** Monteer him boppe de dakrânen, fuort fan metaal,
  goaten en oare antennes.
- **Kontrolearje it sicht.** Ark lykas [HeyWhatsThat](https://www.heywhatsthat.com/)
  litte sjen wat fan in plak út te sjen is. De MeshCore-app
  [berekkent wat in repeater dêr berikke kin](#check-site).
- **Lit romte frij.** In radiopaad hat frije romte om de direkte line hinne nedich,
  net allinnich de line sels. Op 868 MHz is dy romte sa'n 20 m om it
  midden fan in paad fan 5 km. By 20 km is it sa'n 40 m.
- **Freegje tastimming.** Freegje de eigner om tastimming foar it dak of de mêst, en sprek
  ôf hoe'tsto foar ûnderhâld by de repeater komst. Stjoer de eigner
  [In repeater op dyn gebou](/guides/host-a-repeater/). Dy beantwurdet har
  fragen en befettet in koarte oerienkomst om te tekenjen.

### Kontrolearje in plak yn de app {#check-site}

Ferzje 1.33 of letter fan de MeshCore-app hat dit ark ûnder **Tools** yn
it menu. It wurket sûnder dat der in radio ferbûn is.

- **Line of Sight** tekenet de grûn tusken 2 punten, en de romte dy't it
  sinjaal dêrboppe nedich hat. Druk lang op 2 punten op de kaart, of tik repeaters oan.
- **Antenna Coverage** lit op de kaart sjen wat in antenne op 1 punt berikke kin.
  Druk lang op in punt of tik in repeater oan. Foegje mear punten ta om plakken te fergelykjen.

Op in kompjûter kiesto **Add Point** yn it menu fan it ark en typest de koördinaten yn.

Beide ark begjinne mei de antenne op dyn plak op 5 m, dus stel de hichte dy'tsto
plannest yn de ynstellingen fan it ark yn. Antenna Coverage begjint mei in
ûntfangstantenne op 1 m. As der gjin radio ferbûn is, begjint Line of Sight op
915 MHz: stel yn de ynstellingen de frekwinsje fan dyn [preset](/guides/settings/) yn.

De ark rekkenje mei hichtegegevens en teste dyn radio net. Kontrolearje sels beammen en
nije gebouwen, nim dan in companion mei nei it plak en sjoch hokker
repeaters dy heart.

In [mjitting yn Bonn](https://github.com/mclab-hbrs/lora-bonn) lit sjen wêrom.
Sensors op jiskeweinen stjoerden 230 dagen lang LoRa-berjochten nei 9 ûntfangers op
dakken. Op deselde ôfstân ferskilde it sinjaal faak in faktor tsien fan de iene
strjitte nei de oare. In berekkening mei detaillearre hichtegegevens foarsei it net
better as in ienfâldige formule. De measte berjochten kamen oan fan sa'n 3 km ôf, de
fierste fan 13 km, mei LoRaWAN-ynstellingen ynstee fan dy fan MeshCore.

![Line of Sight yn de MeshCore-app: de grûn tusken 2 punten, en de romte dy't it sinjaal dêrboppe nedich hat](/media/guides/line-of-sight.webp)

![Antenna Coverage yn de MeshCore-app: it gebiet dat in antenne op in heuvel berikke kin, op in kaart](/media/guides/antenna-coverage.webp)

## Hardware {#hardware}

- **Board.** Kies in nRF52-board dat min stroom brûkt, lykas it
  [Heltec T114](/devices/), RAK WisBlock of de SenseCAP Solar Node. ESP32-boards
  brûke mear stroom (de apparatenside markearret se mei High). Dêrtroch is it
  dreech om se op sinne-enerzjy draaie te litten.
- **Antenne.** Brûk in antenne dy't makke is foar 868 MHz, en monteer him fertikaal. De
  [antennegids](/guides/antenna/) giet oer soarten, ferbinings, kabel en
  montaazje. De antennewinst telt mei by de wetlike fermogensgrins. Sjoch
  [Wetlike grinzen](#legal).
- **Kabel.** Hâld de koaksiale kabel koart, of brûk kabel mei in leech ferlies. Op 868 MHz
  kostje in pear meter tinne kabel dy de helte fan dyn fermogen.
- **Kast.** In waarbestindige kast (IP65 of better) mei in kabelwartel, in
  luchtgat of ôfwetteringsgat tsjin kondinsaasje, en in ljochte kleur of in sinneskerm.
  Batterijen hawwe lêst fan waarmte en kinne ûnder it friespunt net opladen wurde.
- **Wjerljocht.** In antenne op in dak is in doelwyt. Folgje de pleatslike regels foar
  ierding, of monteer him dêr't in ynslach de bedrading fan it gebou net
  berikke kin.

**Besjoch folsleine bouwurken.** De Tsjechyske mienskip set
[repeater-bouwurken](https://meshcore.cz/en:hardware:stavby) op in rige, mei de ûnderdielen,
de prizen en in beoardieling fan it brânrisiko. It binne foarbylden, en de wiki hat se net
kontrolearre. Batterijen kinne yn 'e brân reitsje: bou der allinnich sels ien as do
ferstân hast fan elektroanika.

## Stroom en sinnepanielen berekkenje {#power}

In sinne-repeater moat de tsjusterste wiken fan 'e winter trochstean. Set earst stroombesparring oan: nei `powersaving on` sliept de repeater tusken pakketten. It wurket op nRF52-boards, en op ESP32-boards dêr't de firmware gjin bridge yn hat. Bepaal dêrnei hoe grut de batterij en it paniel wêze moatte:

1. **Mjit it ferbrûk.** Lit de ynstelde repeater in dei lang troch in USB-stroommeter
   rinne. Lês it ferbrûk ôf yn wattoere (Wh). It ferkear yn
   dyn gebiet feroaret it getal, dus mjit op it plak sels as it kin.
2. **Tel reserve derby.** Plan batterijkapasiteit foar op syn minst 5 oant 7 dagen
   sûnder brûkbere sinne.
3. **Sykje dyn wintersinne op.** Mei it fergese
   [PVGIS-ark](https://re.jrc.ec.europa.eu/pvg_tools/en/) fan de EU sjochsto foar elk
   plak hoefolle enerzjy in paniel per moanne opwekt. Nim de moanne mei de
   minste sinne.
4. **Bepaal de grutte fan it paniel.** It paniel moat yn dy minste moanne it ferbrûk fan elke dei goedmeitsje,
   mei romte foar laadferlies.

In útwurke foarbyld, mei oannommen getallen: in repeater dy't 1 Wh per dei brûkt,
hat foar in wike reserve in batterij fan op syn minst 7 Wh nedich, sa'n 2 Ah
brûkbere kapasiteit by 3.7 V. Seit PVGIS dat in paniel fan 1 W op dyn plak
0.5 Wh per dei jout yn desimber, dan hasto op syn minst in paniel fan 2 W nedich. Mei 3 oant 5 W
hasto marzje foar wolken, snie en âlderdom.

### It paniel kantelje {#panel}

De wintersinne bliuwt leech, dus in paniel dat plat leit, fangt net folle op. Rjochtsje it
nei it suden en kantelje it 60 oant 70°. Snie glydt der dan ek earder ôf.

Dit is wat elke watt paniel op in trochsneed desimberdei jout:

| Plak | Plat | 60° kantele |
| --- | --- | --- |
| Rome | 1.34 Wh | 3.13 Wh |
| München | 0.71 Wh | 1.85 Wh |
| Amsterdam | 0.37 Wh | 1.08 Wh |
| Stockholm | 0.08 Wh | 0.54 Wh |
| Trondheim | 0.01 Wh | 0.08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Berekkene mei PVGIS 5.2 foar in paniel dat nei it suden rjochte is, mei 14% ferlies. Beammen,
gebouwen en snie ferleegje dizze getallen. Lêst neisjoen: 3 desimber 2026.

**Fier yn it noarden** helpt de sinne in repeater net troch de winter. By
Tromsø jout de sinne yn desimber en jannewaris neat, ûnder hokker hoeke dan ek. Kies in plak
mei netstroom, of rekkenje derop dat de repeater ophâldt oant de sinne werom is.

### It paniel by it board passe {#panel-voltage}

Tefolle volt kin de sinne-yngong fan in board stikken meitsje. Kontrolearje de limyt fan dyn board
foardatsto in paniel keapest:

- It basisboerd RAK19007 kin
  [op syn heechst 5.5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/) ferneare.
- Foar de Heltec T114 advisearret Heltec
  [in paniel fan sa'n 5 V](https://heltec.org/project/mesh-node-t114/).
- De Heltec MeshSolar hat in paniel fan
  [18 oant 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf) nedich.

In paniel fan 12 V hat tusken it paniel en de batterij in lader nedich dy't dêrfoar makke is.

## Ynstelle {#config}

**Flash him.** Brûk de [flasher](/firmware/flasher/) en kies **Repeater** as rol foar dyn board. Sjoch [Begjinne](/get-started/#flash) foar de flashstappen.

**Stel yn oer USB.** Wylst de repeater noch oan de kompjûter sit, iepenje de [seriële konsole](/firmware/console/) op dizze side, of [config.meshcore.io](https://config.meshcore.io). Do kinst ek elke seriële terminal op 115200 baud brûke. De wichtichste kommando's:

| Wat | Kommando |
|---|---|
| Feroarje it wachtwurd fan de behearder | `password <new password>` |
| Wachtwurd foar gasten, dy't de status lêze kinne | `set guest.password <password>` |
| Wachtwurd om ek de sensoren te lêzen, sûnt 1.19 | `set ro.password <password>` |
| Jou him in namme | `set name <name>` |
| Radio-preset: frekwinsje, bânbreedte, SF, CR (jildt nei in herstart) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Duty-cycle-limyt, yn prosint | `set dutycycle 10` |
| Stjoerkrêft fan de radiochip, yn dBm | `set tx <dBm>` |
| Posysje, sadat er op kaarten stiet | `set lat <degrees>` en `set lon <degrees>` |
| Kontaktgegevens foar oare operators | `set owner.info <text>` |
| Oeren tusken flood-adverts, de adverts dy't de hiele mesh heart | `set flood.advert.interval <hours>` |
| Meld him no oan | `advert` |
| Opnij starte | `reboot` |

It standert adminwachtwurd is `password`, en elkenien dy't dêrmei ynlogt,
wurdt admin. Feroarje it foar't de repeater de loft yn giet.

It gastewachtwurd is earst leech. Elkenien kin dan sûnder wachtwurd as gast ynlogge
en de status fan de repeater en syn buorlju lêze. Elk fersyk jout
ferkear op de mesh. Stel in gastewachtwurd yn en jou it oan de minsken dy't it
nedich hawwe.

Sûnt 1.19 kin in repeater ek in wachtwurd mei allinnich lêsrjochten hawwe. Wa't dêrmei ynlogt,
lêst ek de sensoren fan de repeater út en feroaret neat. It is earst leech, en dan kin
nimmen it brûke. De 3 wachtwurden moatte oars wêze as elkoar.

**Hâld it oantal adverts leech.** In repeater rûtearret sûnder adverts. Syn adverts sette him
allinnich yn de kontaktlisten fan oaren. In flood-advert ferspriedt him as in earste
berjocht: elke repeater dy't him heart, stjoert him opnij, standert oant 8 hops.
In repeater stjoert standert elke 47 oere ien. Set dat út mei
`set flood.advert.interval 0`, útsein as dyn [pleatslike groep](/community/) der
om freget. Litsto it oan, dan is 168 oere it langste ynterval. In zero-hop-advert
berikt allinnich nodes yn direkt berik en kostet ien útstjoering. In nije repeater
stjoert elke 2 minuten ien, oantsto in ynstelling bewarrest. Wolsto se hâlde,
set `advert.interval` dan tusken 60 en 240 minuten.

**Kies in namme.** Neam him sa't dyn pleatslike groep syn repeaters neamt.
Sûnder groep setsto it lân, it plak en in koarte namme deryn, lykas
`DE-63477-MUF1`. Oare behearders sjogge dan wêr't de repeater stiet. In namme
kin maksimaal 31 bytes lang wêze, en 23 passe yn in advert dat ek in posysje befettet.

**Brûk de preset fan dyn omkriten.** [Oanrikkemandearre ynstellingen](/guides/settings/) jout de wearden foar `set radio` per lân. Mei oare wearden heart dyn repeater it mesh net. Foar EU/UK (Narrow) is it kommando `set radio 869.618,62.5,8,8`.

**De klok ynstelle.** Sûnder klokmodule (RTC) ferliest in repeater de tiid by
elke stroomûnderbrekking en begjint er wer by maaie 2024. Wylst er rint, ferrint
syn klok ek: hy rint hieltyd fierder foar of efter. Stel de klok dus sa no en dan yn: log
fanút de app op ôfstân yn en brûk `clock sync`, of stel de tiid yn fia USB. Mei
in RTC-module hoechsto dat selden: dy hâldt de tiid by stroomûnderbrekkings by en
ferrint folle minder. De firmware fynt sels in DS3231-, RV3028-, PCF8563- of
RX8130-module.

**In board mei GPS** stelt se beide foar dy yn. Nei `gps on` nimt de repeater
elke 30 minuten de tiid oer fan GPS, en `gps setloc` set syn posysje yn
`lat` en `lon`. De GPS brûkt stroom sa lang as er oan stiet. Op sinne-enerzjy
fierst `gps setloc` ien kear op it plak út en skeakelsto him út mei `gps off`. De klok
hat dan wer `clock sync` nedich. Sûnt 1.19 makket `gps period 1h` de GPS ien kear
yn 'e oere wekker, ynstee fan him oan te litten.

**Op ôfstân beheare.** As er op 'e mesh is, logsto yn fanút de MeshCore-app
mei it adminwachtwurd. Dêr lêsto syn status en brûkst deselde kommando's
oer de radio. Guon kommando's wurkje allinnich oer USB, lykas `set freq` en de
fabrykreset `erase`.

**Bewarje syn identiteit.** Typ foar in erase `get prv.key` oer USB en bewarje
de privee kaai dy't er toant op in feilich plak. Nei de erase jouwe `set prv.key <key>`
en in `reboot` de repeater syn âlde identiteit werom. Nodes dy't him kenne,
fine him dan ûnder deselde prefix.

De folsleine kommandolist stiet yn de
[MeshCore CLI-referinsje](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Bywurkje oer de loft {#update}

As de repeater heech stiet, wurkest him fanôf de grûn by. Log fia de
MeshCore-app yn mei it adminwachtwurd, iepenje syn kommandorigel en typ
`start ota`. De stappen foar nRF52- en ESP32-boards steane hjirûnder. Elk oar board antwurdet `Error`:
dat wurkest fia USB by.

**nRF52-boards**, lykas RAK, Heltec T114, Seeed XIAO en SenseCAP Solar:

1. Download de **ZIP** fan de nije firmware foar dyn board fan de
   [webflasher](https://flasher.meshcore.io).
2. Typ `start ota`. De repeater antwurdet `OK` en ferskynt oer Bluetooth
   as `<board>_OTA`, bygelyks `RAK4631_OTA`.
3. Iepenje de app nRF Device Firmware Update op dyn tillefoan, kies de ZIP en
   de repeater, en laad op. Dat duorret in pear minuten.

Ynstallearje de [OTAFIX-bootloader](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
op in nRF52-board, foardatst it de hichte yn bringst. Mei de standert-bootloader kinst in mislearre
fernijing allinnich fia USB reparearje. Mei OTAFIX falt it board werom yn
de fernijingsmodus, en dan besykjest it opnij fia Bluetooth. `get bootloader.ver` lit sjen
hokker bootloader in board hat: mei OTAFIX stiet `OTAFIX` yn it antwurd.

Nei in fernijing lit `ver` sjen hokker firmwareferzje no rint.

**ESP32-boards**, lykas de Heltec V3 en V4:

1. Download de **net-merged** `.bin` foar dyn board fan de webflasher:
   it bestân sûnder "merged" yn de namme.
2. Typ `start ota`. De repeater iepenet in WiFi-netwurk mei de namme `MeshCore-OTA`
   en jout as antwurd it adres fan syn uploadside.
3. Ferbyn dyn tillefoan of laptop binnen WiFi-berik mei dat netwurk, iepenje it
   adres en laad it bestân op.

## Wetlike grinzen {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
De Europeeske presets fan MeshCore lizze yn de subbân **869.40-869.65 MHz**. Yn de
EU, it Feriene Keninkryk, Switserlân en Noarwegen meie apparaten mei koart berik dizze subbân sûnder
fergunning brûke, binnen dizze grinzen:

- op syn heechst **500 mW e.r.p.** útstrielle fermogen;
- op syn heechst **10% duty cycle**: net mear as 360 sekonden stjoere yn
  elk oere, per apparaat. As alternatyf mei in apparaat listen-before-talk
  mei adaptive frequency agility brûke, sa't ETSI EN 300 220-2 dat definiearret;
- it hiele sinjaal, op syn heechst 250 kHz breed, moat binnen de subbân bliuwe.

De bân is dield: do meist tsjinsten mei fergunning net steure, en oaren meie
dy steure.
De radio moat in CE-markearring hawwe (yn Grut-Brittanje CE of UKCA).
{{< /callout >}}

Boarnen: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
Annex 1, bân h1.7;
[Kommisjebeslút 2006/771/EG](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123)
en de wizigings dêrfan;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf),
bân O.

### Fermogen: e.r.p. en dyn antenne {#erp}

De grins jildt foar it *útstrielle* fermogen, mjitten tsjin in ienfâldige dipoalantenne
(e.r.p.). Antennewinst telt mei; kabelferlies giet derôf. Fabrikanten jouwe
antennewinst yn dBi. Dat is 2.15 dB mear as deselde winst yn dBd
(relatyf oan in dipoal). Hâld dizze som op of ûnder 27 dBm (500 mW):

> stjoerfermogen (dBm) + antennewinst (dBi) − kabelferlies (dB) − 2.15 ≤ 27

- In board dat 22 dBm stjoert nei in antenne fan 5 dBi troch 1 dB kabel:
  22 + 5 − 1 − 2.15 = 23.85 dBm, sa'n 240 mW e.r.p. Binnen de grins.
- In board mei in fersterker fan 30 dBm (1 W) nei in antenne fan 3 dBi:
  30 + 3 − 2.15 = 30.85 dBm, sa'n 1.2 W e.r.p. Oer de grins; set it
  stjoerfermogen leger.

Mei `set tx` stelsto it útgongsfermogen fan de LoRa-chip yn, yn dBm. De SX1262-chip sels
giet net heger as 22 dBm. De firmware kontrolearret it getal dat do ynfierst net. Boards mei in ekstra
fersterker, lykas de Heltec V4 of de Station G2, stjoere folle mear út as
it getal datsto ynstelst. Sjoch de tabel fan de fabrikant nei foar'tsto it ynstelst, en
begjin leech.

### Duty cycle {#duty-cycle}

In repeater stjoert foar elkenien yn 'e omkriten. Dêrom brûkt er syn etertiid flugger op
as in companion. De duty-cycle-begrinzer fan MeshCore stiet standert op 50%. Dat is
mear as dizze bân talit. Set him op elke repeater op 10%:

```text
set dutycycle 10
```

### Frekwinsjekrektens {#frequency}

It EU/UK (Narrow)-kanaal, 869.618 MHz mei 62.5 kHz bânbreedte, rint oant
869.649 MHz: minder as 1 kHz ûnder de boppekant fan de subbân. It sinjaal
moat by elke temperatuer binnen de bân bliuwe. Dêr is in
temperatuerkompensearre kristal (TCXO) foar nedich. Hast elk hjoeddeisk board hat der ien; âldere
boards sûnder, lykas de Heltec V2, driuwe te fier ôf om betrouber te wurkjen
op 62.5 kHz.

### Notysjes per lân {#countries}

- **EU-lidsteaten** moatte dizze subbân op dizze betingsten beskikber stelle
  (Beslút 2006/771/EG, Artikel 3).
- **Feriene Keninkryk:** deselde grinzen, yn Ofcom
  [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Switserlân en Lychtenstein:** deselde grinzen, yn OFCOM
  [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Noarwegen:** deselde grinzen, yn de
  [regeling foar algemiene fergunningen](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77)
  (fribruksforskriften).

Dizze notysjes binne gjin juridysk advys. Regels feroarje; by twifel, freegje it nei by
dyn nasjonale tafersjochhâlder.

## Kontrolelist foar it pleatsen {#checklist}

Foardatsto de repeater omheech bringst, rinsto de
[kontrolelist foar repeaters](/guides/repeater-checklist/) troch. Dy neamt alles wat do
kontrolearje moatst, mei it kommando dat it sjen lit.
