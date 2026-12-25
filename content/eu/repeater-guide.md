---
title: Errepikagailuen gida
lead: Toki altuan jarritako errepikagailuak inguruko guztien mezuak birbidaltzen ditu, herri edo haran oso batean. Aukeratu kokapena, elikatu eguzkiaren bidez, konfiguratu eta bete legea.
description: 'Planifikatu, elikatu, konfiguratu eta legearen barruan erabili MeshCore errepikagailu bat Europan: kokapena, eguzki-sistemaren neurria, CLI ezarpenak, 868 MHz bandako potentzia eta duty cycle mugak.'
eyebrow: 868 MHz · gehienez 500 mW · lizentziarik gabe
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Errepikagailuek eusten diote mesh sareari. Companion-ek, mezuak bidaltzeko erabiltzen dituzun irratiek, ez dituzte mezuak birbidaltzen. Beraz, errepikagailurik gabe zure irismen zuzenean dauden pertsonengana bakarrik iristen zara. Leku egokian jarritako errepikagailu batek mesh sarea zabaltzen du inguruan dagoen guztiarentzat. Gida hau MeshCore firmwarearen 1.19.0 bertsioan oinarritzen da.

Hasi aurretik, hitz egin [tokiko taldearekin](/community/). Taldeak badaki non falta den estaldura, [zure inguruan zein preset erabiltzen den](/guides/settings/) eta nola izendatu errepikagailuak. Begiratu [estaldura-mapetan](/map/) zein errepikagailu dituzun gertu, eta agurtu jendea [kanal](/guides/channels/) publikoetan edo tokikoetan.

## Behar duzu errepikagailurik? {#need}

Errepikagailu batek entzuten duen flood mezu oro birbidaltzen du. Irismen barruan dauden errepikagailu guztiek emisio-denbora bera partekatzen dute. Mesh sarea dagoeneko zuregana iristen bada, beste errepikagailu batek trafikoa gehitzen du, ez estaldura. Companion bat goian jarrita, ganbarako leiho batean edo balkoi batean, nahikoa izan daiteke zuretzat.

Leku berean errepikagailu gehiago izateak ez du lana banatzen. Mezua entzuten duen bakoitzak berriro bidaltzen du, ausazko itxaronaldi labur baten ondoren. Elkarren irismenean 5 errepikagailu badaude, mezu bakoitza 6 aldiz igortzen da. Errepikagailu bakoitzak bere [duty cycle-a](#duty-cycle) gastatzen du horretan. Han seigarren errepikagailu batek ez du mezu gehigarririk pasatzen uzten. Zazpigarren igorpen bat besterik ez du gehitzen. Errepikagailuek tokia gehitzen dute mezu desberdinak eramaten dituzten lekuetan bakarrik: elkar entzuten ez duten lekuetan, edo [eskualde](/guides/settings/#traffic) desberdinetan. Inguruan zelulak dituen bizkarrezur bereizi batek arazo hau oraindik zergatik ez duen konpontzen, [hub and spoke](/guides/hub-and-spoke/) orrian irakurriko duzu.

Jarri errepikagailua estaldura falta den tokian:

- [estaldura-mapek](/map/) ez dute errepikagailurik erakusten zure inguruan, edo zure companion gailuak entzuten ez dituenak bakarrik erakusten dituzte;
- tokiko taldeak dio inguruak errepikagailu bat behar duela.

Mapa batek errepikagailuak non dauden erakusten du, ez zure companion-a haietara iristen den ala ez.
Egiaztatu hori erabaki aurretik:

- **Aurkitu inguruko nodoak.** MeshCore aplikazioko tresna honek irismen zuzenean dauden errepikagailuei erantzuteko eskatzen die. Tresnak erakusten du errepikagailu bakoitzak zein ondo entzuten zaituen. Zure companion-ak 1.10.0 bertsioko firmwarea edo berriagoa behar du.
- **Ibili inguruan.** Eraman zure companion-a eremuan zehar, egin ping errepikagailuei eta bidali proba-mezuak. Mezuak iristeari uzten dioten tokian, estaldura falta da.
- **Jarraitu proba-mezu bati.** Bidali mezu bat kanal batean eta bilatu ezazu [analizatzaile](/map/) batean. Analizatzaileak erakusten du zein errepikagailuk birbidali duten.

Inguru jendetsu batean, zure errepikagailuak beste asko entzuten ditu. Orduan [igorpen-potentzia](#erp) txikiagoa nahikoa izan daiteke, eta horrela zure errepikagailuak ez du trafikorik gehituko urrunean.

## Aukeratu kokapena {#site}

Altuerak potentziak baino gehiago balio du. 868 MHz bandan, LoRa seinalea ikusmen-lerro garbian hedatzen da ondoen. Muinoek, eraikinek eta zuhaitz trinkoek irismen asko kentzen dute, milliwatt gehigarri batzuek berreskuratzen dutena baino askoz gehiago.

- **Jarri goian.** Teilatu batek, masta batek, eraikin altu batek edo muino batek leiho-ertz batek baino askoz gehiago estaltzen du. Inguruko teilatuen gainetik metro gutxi batzuk igotzeak ere laguntzen du. Adibideak ikusteko, begiratu Herbehereetan [DTIS-ek erabiltzen dituen tokiak](https://www.dtis.io/locaties): 30 errepikagailu, 10 eta 208 m arteko altueran. Drenthen, errepikagailu bat [Hoogersmildeko telebista-dorrean](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) dago.
- **Mantendu antena oztoporik gabe.** Muntatu teilatu-ertzen gainetik, metaletik, euri-kanaletatik eta beste antenetatik urrun.
- **Egiaztatu ikuspegia.** [HeyWhatsThat](https://www.heywhatsthat.com/) bezalako tresnek toki batetik zer ikusten den erakusten dute. MeshCore aplikazioak [hor jarritako errepikagailu bat noraino irits daitekeen kalkulatzen du](#check-site).
- **Utzi tartea.** Irrati-bide batek lerro zuzenaren inguruko leku librea behar du, ez lerroa bakarrik. 868 MHz-en, leku hori 20 m ingurukoa da 5 km-ko bide baten erdialdean. 20 km-ko bide batean, 40 m ingurukoa da.
- **Eskatu baimena.** Lortu teilatuaren edo mastaren jabearen baimena, eta adostu nola iritsiko zaren errepikagailura mantentze-lanetarako. Bidali jabeari [Errepikagailu bat zure eraikinean](/guides/host-a-repeater/). Gida horrek jabearen galderei erantzuten die, eta sinatzeko akordio labur bat dauka.

### Egiaztatu toki bat aplikazioan {#check-site}

MeshCore aplikazioak 1.33 bertsiotik aurrera tresna hauek ditu menuko **Tools** atalean. Irratirik konektatu gabe ere funtzionatzen dute.

- **Line of Sight** tresnak 2 punturen arteko lurra marrazten du, baita seinaleak haren gainean behar duen espazioa ere. Sakatu luze mapako 2 puntu, edo ukitu errepikagailuak.
- **Antenna Coverage** tresnak mapan erakusten du 1 puntuko antena bat noraino irits daitekeen. Sakatu luze puntu bat edo ukitu errepikagailu bat. Gehitu puntu gehiago tokiak alderatzeko.

Ordenagailuan, tresnaren menuan, aukeratu **Add Point** eta idatzi koordenatuak.

Bi tresnek 5 m-ko altueran jartzen dute zure kokalekuko antena hasieran. Beraz, ezarri tresnaren ezarpenetan aurreikusten duzun altuera. Antenna Coverage tresnak 1 m-ko altueran jartzen du harrera-antena hasieran. Irratirik konektatu gabe, Line of Sight tresnak 915 MHz erabiltzen du hasieran: ezarri zure [presetaren](/guides/settings/) maiztasuna haren ezarpenetan.

Tresnek altuera-datuetan oinarrituta kalkulatzen dute, eta ez dute zure irratia probatzen. Egiaztatu zuk zeuk zuhaitzak eta eraikin berriak. Ondoren, eraman companion bat lekura eta begiratu zein errepikagailu entzuten dituen.

[Bonnen egindako neurketa batek](https://github.com/mclab-hbrs/lora-bonn) erakusten du horren zergatia.
230 egunez, zabor-kamioietako sentsoreek LoRa mezuak bidali zizkieten teilatuetako 9 hargailuri.
Distantzia berean, seinalea askotan hamar aldiz desberdina zen kale batetik bestera.
Altuera-datu zehatzekin egindako kalkulu batek ez zuen hori formula soil batek baino
hobeto aurreikusi. Mezu gehienak 3 km ingurutik iritsi ziren, eta urrunena 13 km-tik.
Neurketak LoRaWAN ezarpenak erabili zituen, ez MeshCore-renak.

![MeshCore aplikazioko Line of Sight: 2 punturen arteko lurra, eta seinaleak haren gainean behar duen espazioa](/media/guides/line-of-sight.webp)

![Antenna Coverage MeshCore aplikazioan: muino batean dagoen antena batek estal dezakeen eremua, mapa batean](/media/guides/antenna-coverage.webp)

## Hardwarea {#hardware}

- **Plaka.** Aukeratu kontsumo txikiko nRF52 plaka bat, adibidez
  [Heltec T114](/devices/), RAK WisBlock edo SenseCAP Solar Node. ESP32
  plakek korronte gehiago kontsumitzen dute (gailuen orriak High gisa
  markatzen ditu), eta horregatik zaila da eguzki-energiarekin elikatzea.
- **Antena.** Erabili 868 MHz-erako egindako antena bat, bertikalki muntatuta.
  [Antenen gidak](/guides/antenna/) motak, konektoreak, kablea eta muntaketa
  azaltzen ditu. Antenaren irabazia legezko potentzia-mugaren barruan zenbatzen da.
  Ikusi [Legezko mugak](#legal).
- **Kablea.** Erabili kable koaxial laburra, edo galera txikiko kablea.
  868 MHz-en, kable meheko metro gutxi batzuetan zure potentziaren erdia
  gal dezakezu.
- **Kaxa.** Eguraldiaren aurkako kaxa bat (IP65 edo hobea), kable-pasagune
  batekin eta kondentsazioaren aurkako aireztapen- edo drainatze-zulo batekin.
  Kolore argikoa izan behar du, edo eguzkitik babestuta egon. Beroak kalte egiten
  die bateriei, eta ezin dira kargatu izozte-puntutik behera.
- **Tximistak.** Teilatuko antena tximisten jomuga da. Bete lurreratzeari
  buruzko tokiko arauak, edo muntatu antena tximistak eraikineko instalazio
  elektrikoa jo ezin duen tokian.

**Ikusi muntaketa osoak.** Txekiar komunitateak
[errepikagailu-muntaketak](https://meshcore.cz/en:hardware:stavby) zerrendatzen ditu,
piezekin, prezioekin eta sute-arriskuaren balorazioarekin. Adibideak dira, eta wikiak
ez ditu egiaztatu. Bateriek su har dezakete: elektronikaz badakizu bakarrik muntatu
bat zuk zeuk.

## Potentzia eta eguzki-sistemaren neurria {#power}

Eguzki-energiazko errepikagailu batek neguko aste ilunenak gainditu behar ditu. Aktibatu lehenik energia-aurrezpena: `powersaving on` agindua eman ondoren, errepikagailuak lo egiten du paketeen artean. nRF52 plaketan funtzionatzen du, baita bridge-rik gabeko firmwarea duten ESP32 plaketan ere. Ondoren, kalkulatu bateriaren eta panelaren neurria:

1. **Neurtu kontsumoa.** Eduki konfiguratutako errepikagailua martxan egun batez, USB potentzia-neurgailu baten bidez. Irakurri kontsumitutako energia watt-ordutan (Wh). Zure inguruko trafikoak zenbakia aldatzen du. Beraz, neurtu tokian bertan, ahal baduzu.
2. **Gehitu erreserba.** Kalkulatu bateriaren edukiera gutxienez 5 eta 7 egun artean irauteko, eguzki baliagarririk gabe.
3. **Aurkitu zure neguko eguzkia.** EBren doako [PVGIS tresnak](https://re.jrc.ec.europa.eu/pvg_tools/en/) erakusten du, edozein kokapenetan, panel batek hilean zenbat energia sortzen duen. Erabili eguzki gutxien duen hilabetea.
4. **Kalkulatu panelaren neurria.** Hilabete txar horretan, panelak egun bakoitzeko kontsumoa ordeztu behar du, karga-galeretarako tartea utzita.

Adibide bat, zenbaki hipotetikoekin: egunean 1 Wh kontsumitzen duen errepikagailuak gutxienez 7 Wh-ko bateria behar du astebeteko erreserbarako, gutxi gorabehera 2 Ah-ko edukiera erabilgarria 3.7 V-tan. PVGISen arabera 1 W-ko panelak egunean 0.5 Wh ematen baditu abenduan zure kokapenean, gutxienez 2 W-ko panela behar duzu. 3 eta 5 W arteko panelak tartea uzten du hodeietarako, elurrerako eta zahartzerako.

### Makurtu panela {#panel}

Neguko eguzkia baxu dabil, eta horregatik lauan dagoen panel batek argi gutxi jasotzen du.
Jarri panela hegoaldera begira eta makurtu 60 eta 70° artean. Elurra ere lehenago irristatzen da.

Panelaren watt bakoitzak hau ematen du abenduko batez besteko egun batean:

| Tokia | Lauan | 60° makurtuta |
| --- | --- | --- |
| Erroma | 1,34 Wh | 3,13 Wh |
| Munich | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Stockholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

PVGIS 5.2 tresnarekin kalkulatuta, hegoaldera begira dagoen panel baterako, % 14ko galerekin. Zuhaitzek,
eraikinek eta elurrak zenbaki hauek txikitzen dituzte. Azken egiaztapena: 2026ko abenduaren 3a.

**Ipar urrunean**, eguzkiak ez du errepikagailu bat negu osoan elikatzen. Tromsø
inguruan ez du ezer ematen abenduan eta urtarrilean, edozein angelutan ere. Aukeratu sare
elektrikoa duen toki bat, bestela errepikagailua geldituko da eguzkia itzuli arte.

### Egokitu panela plakara {#panel-voltage}

Volt gehiegik plaka baten eguzki-sarrera honda dezake. Panel bat erosi aurretik,
egiaztatu zure plakaren muga:

- RAK19007 oinarri-plakak
  [gehienez 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/) onartzen ditu.
- Heltec T114rako, Heltec-ek
  [5 V inguruko panel bat](https://heltec.org/project/mesh-node-t114/) gomendatzen du.
- Heltec MeshSolar-ek
  [18 eta 24 V arteko](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf) panel bat behar du.

12 V-ko panel batek berarentzat egindako kargagailu bat behar du, panelaren eta bateriaren artean.

## Konfiguratu {#config}

**Flasheatu.** Erabili [flasherra](/firmware/flasher/) eta aukeratu **Errepikagailua** zure plakaren rol gisa. Ikusi [Lehen urratsak](/get-started/#flash) flasheatzeko urratsetarako.

**Konfiguratu USB bidez.** Errepikagailua oraindik ordenagailura konektatuta dagoen bitartean, ireki gune honetako [serie-kontsola](/firmware/console/) edo [config.meshcore.io](https://config.meshcore.io). 115200 baudioko edozein serie-terminal ere erabil dezakezu. Komando garrantzitsuenak:

| Zer | Komandoa |
|---|---|
| Aldatu administratzailearen pasahitza | `password <new password>` |
| Gonbidatuentzako pasahitza: haren egoera irakur dezakete | `set guest.password <password>` |
| Sentsoreak ere irakurtzeko pasahitza, 1.19 bertsiotik aurrera | `set ro.password <password>` |
| Eman izen bat | `set name <name>` |
| Irrati-preseta: maiztasuna, banda-zabalera, SF, CR (berrabiarazi aplikatzeko) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Duty-cycle muga, ehunekotan | `set dutycycle 10` |
| Irrati-txiparen igorpen-potentzia, dBm-tan | `set tx <dBm>` |
| Kokapena, mapetan ager dadin | `set lat <degrees>` eta `set lon <degrees>` |
| Beste operadoreentzako harremanetarako datuak | `set owner.info <text>` |
| Flood iragarkien arteko orduak (mesh sare osoak entzuten ditu iragarki horiek) | `set flood.advert.interval <hours>` |
| Iragarri orain | `advert` |
| Berrabiarazi | `reboot` |

Administratzailearen pasahitz lehenetsia `password` da, eta harekin saioa hasten duen edonor administratzaile bihurtzen da. Aldatu pasahitza errepikagailua emititzen hasi aurretik.

Hasieran, gonbidatuen pasahitza hutsik dago. Orduan, edonork has dezake saioa gonbidatu gisa pasahitzik gabe, eta errepikagailuaren egoera eta haren auzokoak irakur ditzake. Eskaera bakoitza mesh sareko trafikoa da. Ezarri gonbidatuen pasahitz bat eta eman behar duten pertsonei.

1.19 bertsiotik aurrera, errepikagailu batek irakurtzeko soilik den pasahitz bat ere izan dezake.
Harekin saioa hasten duenak errepikagailuaren sentsoreak ere irakurtzen ditu, eta ez du ezer aldatzen.
Hasieran hutsik dago, eta orduan inork ezin du erabili. 3 pasahitzek elkarren artean desberdinak izan behar dute.

**Bidali iragarki gutxi.** Errepikagailu batek iragarkirik gabe bideratzen ditu mezuak. Haren iragarkiek beste batzuen kontaktu-zerrendetan jartzen dute errepikagailua, besterik ez. Flood iragarki bat lehen mezu baten antzera hedatzen da: entzuten duen errepikagailu orok berriro bidaltzen du, lehenespenez gehienez 8 jauzi. Errepikagailu batek 47 orduro bidaltzen du bat, lehenespenez. Desaktibatu `set flood.advert.interval 0` komandoarekin, zure [tokiko taldeak](/community/) eskatzen ez badu. Aktibo uzten baduzu, 168 ordu da tarterik luzeena. Zero jauziko iragarki bat zuzeneko irismenean dauden nodoetara bakarrik iristen da, eta igorpen bat behar du. Errepikagailu berri batek 2 minuturo bidaltzen du bat, ezarpen bat gorde arte. Aktibo uzteko, ezarri `advert.interval` 60 eta 240 minutu artean.

**Aukeratu izen bat.** Jarri izena zure tokiko taldeak bere errepikagailuei jartzen dien moduan.
Talderik ez baduzu, jarri izenean herrialdea, tokia eta izen labur bat, adibidez
`DE-63477-MUF1`. Horrela, beste operadoreek ikusten dute non dagoen errepikagailua.
Izenak gehienez 31 byte izan ditzake. Kokapena ere daraman iragarki batean 23 byte sartzen dira.

**Erabili zure inguruko preseta.** [Gomendatutako ezarpenak](/guides/settings/) orriak `set radio` komandoaren balioak ematen ditu herrialdeka. Beste balio batzuekin zure errepikagailuak ez du mesh sarea entzuten. EU/UK (Narrow) aukerarako komandoa `set radio 869.618,62.5,8,8` da.

**Ezarri erlojua.** Erloju-modulurik (RTC) gabe, errepikagailuak ordua galtzen du
argindarra eteten den bakoitzean, eta 2024ko maiatzetik hasten da berriro. Martxan
dagoen bitartean, erlojua desbideratu ere egiten zaio: aurreratu edo atzeratu
egiten da. Beraz, ezarri erlojua noizean behin: hasi saioa urrunetik aplikazioaren
bidez eta erabili `clock sync`, edo ezarri ordua USB bidez. RTC modulu batekin
gutxitan egin behar duzu: ordua gordetzen du argindarra eten arren, eta askoz
gutxiago desbideratzen da. Firmwareak berak aurkitzen du DS3231, RV3028, PCF8563
edo RX8130 modulu bat.

**GPS duen plaka batek** biak ezartzen ditu zure ordez. `gps on` exekutatu ondoren, errepikagailuak
GPSetik hartzen du ordua 30 minuturo, eta `gps setloc` komandoak GPSaren kokapena
`lat` eta `lon` balioetara kopiatzen du. GPSak energia kontsumitzen du piztuta dagoen
denbora guztian. Eguzki-energiarekin, exekutatu `gps setloc` behin kokalekuan bertan, eta itzali
GPSa `gps off` komandoarekin. Ondoren, erlojuak berriro `clock sync` behar du. 1.19
bertsiotik aurrera, `gps period 1h` komandoak orduro behin esnatzen du GPSa, piztuta
eduki beharrean.

**Kudeatu urrunetik.** Errepikagailua sarean dagoenean, hasi saioa MeshCore aplikaziotik administratzailearen pasahitzarekin. Han irakurtzen duzu haren egoera, eta komando berak erabiltzen dituzu irrati bidez. Komando batzuek USB bidez bakarrik funtzionatzen dute, hala nola `set freq` eta fabrika-berrezarpena egiten duen `erase`.

**Gorde identitatea.** Ezabatu aurretik, idatzi `get prv.key` USB bidez eta gorde erakusten duen gako pribatua toki seguruan. Ezabatu ondoren, `set prv.key <key>` eta `reboot` erabiliz, errepikagailuak bere identitate zaharra berreskuratzen du. Horrela, ezagutzen duten nodoek aurrizki berarekin aurkitzen dute.

Komando-zerrenda osoa [MeshCore CLI erreferentzian](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md) dago.

## Eguneratu airez {#update}

Errepikagailua goian dagoenean, lurretik eguneratzen duzu. Hasi saioa
MeshCore aplikaziotik administratzailearen pasahitzarekin, ireki haren komando-lerroa eta idatzi
`start ota`. Jarraian dituzu nRF52 eta ESP32 plaketarako urratsak. Beste edozein plakak `Error` erantzuten du:
eguneratu USB bidez.

**nRF52 plakak**, hala nola RAK, Heltec T114, Seeed XIAO eta SenseCAP Solar:

1. Deskargatu zure plakarako firmware berriaren **ZIP** fitxategia [web flasher](https://flasher.meshcore.io) tresnatik.
2. Idatzi `start ota`. Errepikagailuak `OK` erantzuten du eta Bluetooth bidez `<board>_OTA` izenarekin agertzen da, adibidez `RAK4631_OTA`.
3. Ireki nRF Device Firmware Update aplikazioa telefonoan, aukeratu ZIP fitxategia eta errepikagailua, eta igo fitxategia. Minutu batzuk irauten du.

Instalatu [OTAFIX abiarazlea](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
nRF52 plakan, plaka gora igo aurretik. Fabrikako abiarazlearekin, huts egindako
eguneratzea USB bidez bakarrik konpon daiteke. OTAFIXekin, plaka eguneratze-modura
itzultzen da, eta Bluetooth bidez saiatzen zara berriro. `get bootloader.ver` aginduak
erakusten du plakak zein abiarazle duen: OTAFIXekin, erantzunean `OTAFIX` agertzen da.

Eguneratu ondoren, `ver` aginduak orain martxan dagoen firmwarearen bertsioa erakusten du.

**ESP32 plakak**, hala nola Heltec V3 eta V4:

1. Deskargatu zure plakarako **non-merged** `.bin` fitxategia web flasher tresnatik:
   izenean "merged" ez duen fitxategia.
2. Idatzi `start ota`. Errepikagailuak `MeshCore-OTA` izeneko Wi-Fi sare bat irekitzen du,
   eta fitxategiak igotzeko orriaren helbidea itzultzen dizu erantzun gisa.
3. Wi-Fi sarearen irismenean zaudela, konektatu telefonoa edo eramangarria sare horretara,
   ireki helbidea eta igo fitxategia.

## Legezko mugak {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
MeshCoreren Europako presetak **869.40-869.65 MHz** azpibandan daude. EBn, Erresuma Batuan, Suitzan eta Norvegian, irismen laburreko gailuek lizentziarik gabe erabil dezakete azpibanda hori, muga hauen barruan:

- gehienez **500 mW e.r.p.** potentzia erradiatua;
- gehienez **%10eko duty cycle**: gailu bakoitzak ordu bakoitzean gehienez 360 segundoz igor dezake. Bestela, gailuak listen-before-talk erabil dezake maiztasun-egokitzapenarekin (adaptive frequency agility), ETSI EN 300 220-2 arauak definitzen duen moduan;
- seinale osoak, gehienez 250 kHz-eko zabalerakoak, azpibandaren barruan egon behar du.

Banda partekatua da: ezin dituzu lizentziadun zerbitzuak oztopatu, eta besteek oztopa zaitzakete.
Irratiak CE marka izan behar du (Britainia Handian, CE edo UKCA).
{{< /callout >}}

Iturriak: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845), 1. eranskina, h1.7 banda; [Batzordearen 2006/771/EE Erabakia](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) eta haren aldaketak; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), O banda.

### Potentzia: e.r.p. eta zure antena {#erp}

Muga potentzia *erradiatuari* aplikatzen zaio, dipolo antena sinple batekin alderatuta neurtuta (e.r.p.). Antenaren irabazia gehitu egiten da, eta kablearen galera kendu. Fabrikatzaileek antenaren irabazia dBi-tan ematen dute, eta hori irabazi bera dBd-tan (dipoloarekiko) baino 2.15 dB gehiago da. Mantendu batura hau 27 dBm-tan (500 mW) edo azpitik:

> igorpen-potentzia (dBm) + antenaren irabazia (dBi) − kablearen galera (dB) − 2.15 ≤ 27

- 22 dBm igortzen dituen plaka bat, 5 dBi-ko antenarekin eta 1 dB galtzen duen kablearekin: 22 + 5 − 1 − 2.15 = 23.85 dBm, gutxi gorabehera 240 mW e.r.p. Mugaren barruan dago.
- 30 dBm-ko (1 W) anplifikadorea duen plaka bat, 3 dBi-ko antenarekin: 30 + 3 − 2.15 = 30.85 dBm, gutxi gorabehera 1.2 W e.r.p. Muga gainditzen du: jaitsi igorpen-potentzia.

`set tx` komandoak LoRa txiparen irteera ezartzen du, dBm-tan. SX1262 txipak berak gehienez 22 dBm ematen ditu, eta firmwareak ez du egiaztatzen sartzen duzun zenbakia. Anplifikadore gehigarria duten plakek, hala nola Heltec V4 edo Station G2, ezartzen duzun zenbakia baino askoz gehiago igortzen dute. Begiratu fabrikatzailearen taula ezarri aurretik, eta hasi balio txiki batekin.

### Duty cycle {#duty-cycle}

Errepikagailuak inguruko guztientzat igortzen du, eta horregatik companion gailu batek baino azkarrago agortzen du bere aire-denbora. MeshCoreren duty cycle mugatzaileak %50 du lehenetsita, eta hori banda honek baimentzen duena baino gehiago da. Ezarri %10 errepikagailu guztietan:

```text
set dutycycle 10
```

### Maiztasunaren zehaztasuna {#frequency}

EU/UK (Narrow) kanala (869.618 MHz, 62.5 kHz-eko banda-zabalera) 869.649 MHz-eraino iristen da: azpibandaren goiko mugatik 1 kHz baino gutxiagora. Seinaleak bandaren barruan egon behar du tenperatura guztietan. Horretarako, tenperatura-konpentsazioa duen kristal bat (TCXO) behar da. Egungo plaka ia guztiek badute. TCXOrik gabeko plaka zaharrak, hala nola Heltec V2, gehiegi desbideratzen dira 62.5 kHz-etan fidagarri funtzionatzeko.

### Herrialdeen oharrak {#countries}

- **EBko estatu kideek** azpibanda hau baldintza hauetan eskuragarri jarri behar dute (2006/771/EE Erabakia, 3. artikulua).
- **Erresuma Batua:** muga berak, Ofcomen [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices) dokumentuan.
- **Suitza eta Liechtenstein:** muga berak, OFCOMen [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09) dokumentuan.
- **Norvegia:** muga berak, [baimen orokorrei buruzko araudian](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Ohar hauek ez dira lege-aholkularitza. Arauak aldatu egiten dira. Zalantzarik baduzu, galdetu zure herrialdeko erregulatzaileari.

## Instalazioaren egiaztapen-zerrenda {#checklist}

Errepikagailua muntatu aurretik, errepasatu
[errepikagailuaren egiaztapen-zerrenda](/guides/repeater-checklist/). Zerrendak
egiaztatu beharreko gauza bakoitza aipatzen du, hura erakusten duen komandoarekin batera.
