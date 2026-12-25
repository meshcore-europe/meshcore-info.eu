---
title: Repeater-Guide
lead: E Repeater op enger héijer Plaz gëtt Messagen un all d'Leit ronderëm weider, iwwer eng ganz Stad oder en ganzen Dall. Wiel e Standuert, bedreif en mat Solarstroum, riicht en an a bleif am Kader vum Gesetz.
description: 'E MeshCore-Repeater an Europa plangen, mat Stroum versuergen, konfiguréieren a legal bedreiwen: Standuert, Solardimensioun, CLI-Astellungen, 868 MHz Leeschtung an Duty-Cycle-Limitten.'
eyebrow: 868 MHz · bis zu 500 mW · ouni Lizenz
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Repeater droen d'Mesh. Companions, d'Radioen, mat deenen s du Messagen schécks, ginn keng Messagen weider. Ouni Repeater erreechs du dofir nëmmen d'Leit an direkter Reechwäit. E Repeater op der richteger Plaz erweidert d'Mesh fir jiddereen ronderëm. Dëse Guide baséiert op der MeshCore-Firmware 1.19.0.

Schwätz virum Ufank mat denger [lokaler Grupp](/community/). Si weess, wou d'Ofdeckung feelt, [wéi ee Preset deng Regioun benotzt](/guides/settings/) a wéi s du Repeatere nenne solls. Kuck op den [Ofdeckungskaarten](/map/) no Repeateren an denger Géigend, a so Moien op den ëffentlechen oder lokale [Kanäl](/guides/channels/).

## Brauchs du een? {#need}

E Repeater gëtt all Flood-Message weider, déi en héiert. All Repeateren a Reechwäit deelen sech déi selwecht Sendezäit. Wou d'Mesh dech schonn erreecht, bréngt nach e Repeater méi Traffic, awer keng méi Ofdeckung. Wann s du e Companion héich opstells, un enger Späicherfënster oder op engem Balcon, ka dat scho genuch sinn.

Méi Repeateren op enger Plaz deelen sech d'Aarbecht net. All Repeater, deen eng
Message héiert, schéckt se nach eng Kéier, no enger kuerzer, zoufälleger Waardezäit.
Mat 5 Repeateren, déi sech géigesäiteg héieren, geet eng Message 6 Mol eraus. All
Repeater verbraucht dofir säin eegenen [Duty Cycle](#duty-cycle). E sechste
Repeater do léisst keng zousätzlech Message duerch. E bréngt nëmmen eng siwent
Aussendung derbäi. Repeateren bréngen nëmmen do méi Plaz, wou se verschidde Messagen droen:
wou se sech net héieren, oder a verschiddene [Regiounen](/guides/settings/#traffic).
Firwat e separate Backbone mat Zellen ronderëm dat nach net léist, steet op
[Hub and Spoke](/guides/hub-and-spoke/).

Riicht e Repeater do an, wou d'Ofdeckung feelt:

- d'[Ofdeckungskaarte](/map/) weise keng Repeateren an denger Géigend, oder nëmmen där, déi däi Companion net héiert;
- deng lokal Grupp seet, datt d'Géigend ee brauch.

E Kaart weist, wou Repeatere sinn, awer net, ob däi Companion se erreecht.
Kontrolléier dat, ier s de decidéiers:

- **Noperen Nodes entdecken.** Dëst Tool an der MeshCore-App fuerdert d'Repeateren an direkter Reechwäit op, z'äntweren. Et weist, wéi gutt all eenzelen dech héiert. Däi Companion brauch d'Firmware 1.10.0 oder méi nei.
- **Trëppel ronderëm.** Huel däi Companion mat duerch d'Géigend, ping d'Repeateren a schéck Testmessagen. Wou se net méi duerchkommen, feelt d'Ofdeckung.
- **Verfolleg eng Testmessage.** Schéck eng Message op engem Kanal a kuck se op engem [Analyser](/map/) no. Hie weist, wéi eng Repeateren se weiderginn hunn.

An enger beliefter Géigend héiert däi Repeater vill aner Repeateren. Da kann eng méi niddreg
[Sendeleeschtung](#erp) duergoen, an esou bréngt däi Repeater wäit ewech
keen zousätzlechen Traffic.

## Wiel e Standuert {#site}

Héicht zielt méi wéi Leeschtung. LoRa op 868 MHz geet am beschte laanscht eng fräi Siichtlinn. Hiwwelen, Gebaier an dicht Beem kaschte vill méi Reechwäit, wéi e puer Milliwatt méi erëmbréngen.

- **Géi an d'Héicht.** En Daach, e Mast, en héicht Gebai oder en Hiwwel deckt vill méi
  of wéi eng Fënsterbänk. Och e puer Meter iwwer den Diecher ronderëm hëllefen.
  Beispiller fënns du bei de [Standuerter, déi DTIS benotzt](https://www.dtis.io/locaties)
  an Holland: 30 Repeateren, 10 bis 208 m héich. An Drenthe steet e Repeater um
  [Fernsehtuerm vun Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Hal d'Antenn fräi.** Monteier se iwwer den Daachkanten, ewech vu Metall,
  Daachrennen an aneren Antennen.
- **Kontrolléier d'Vue.** Tools wéi [HeyWhatsThat](https://www.heywhatsthat.com/)
  weisen, wat ee vun enger Plaz aus gesäit. D'MeshCore-App
  [rechent aus, wat e Repeater do erreeche kann](#check-site).
- **Looss Plaz fräi.** E Radiowee brauch fräie Raum ronderëm déi direkt Linn,
  net nëmmen d'Linn selwer. Op 868 MHz sinn dat ongeféier 20 m ronderëm d'Mëtt
  vun engem Wee vu 5 km. Iwwer 20 km sinn et ongeféier 40 m.
- **Fro no Erlaabnes.** Huel dir d'Zoustëmmung vum Besëtzer fir den Daach oder de Mast.
  Maach aus, wéi s du fir den Ënnerhalt bei de Repeater kënns. Schéck him
  [E Repeater op dengem Gebai](/guides/host-a-repeater/). Et beäntwert seng
  Froen an huet eng kuerz Ofmaach zum Ënnerschreiwen.

### Préif e Standuert an der App {#check-site}

D'MeshCore-App huet vun der Versioun 1.33 un dës Tools am Menü ënner **Tools**.
Si funktionéieren och, wann kee Radio ugeschloss ass.

- **Line of Sight** zeechent de Buedem tëscht 2 Punkten, an de Raum, deen
  d'Signal driwwer brauch. Dréck laang op 2 Punkten op der Kaart, oder tipp op Repeateren.
- **Antenna Coverage** weist op der Kaart, wat eng Antenn op 1 Punkt erreeche kann.
  Dréck laang op e Punkt oder tipp op e Repeater. Setz méi Punkten derbäi, fir Standuerter ze vergläichen.

Um Computer wiels du am Menü vum Tool **Add Point** a gëss d'Koordinaten an.

Béid Tools fänke mat der Antenn op dengem Standuert op 5 m un. Stell dofir
d'Héicht, déi s du plangs, an den Astellunge vum Tool an. Antenna Coverage
fänkt mat enger Empfangsantenn op 1 m un. Ouni ugeschlossene Radio fänkt Line
of Sight op 915 MHz un: stell d'Frequenz vun dengem [Preset](/guides/settings/)
a sengen Astellungen an.

D'Tools rechnen mat Héichtendaten a testen däi Radio net. Kontrolléier Beem an nei
Gebaier selwer. Huel dann e Companion op d'Plaz a kuck, wéi eng Repeateren en
héiert.

E [Miessung a Bonn](https://github.com/mclab-hbrs/lora-bonn) weist, firwat.
Sensoren op Dreckskamionen hunn 230 Deeg laang LoRa-Messagen un 9 Empfänger op
Diecher geschéckt. Bei der selwechter Distanz war d'Signal vun enger Strooss zur
anerer dacks ëm de Facteur zéng anescht. Eng Berechnung mat detailléierten Héichtendaten
huet et net besser virausgesot wéi eng einfach Formel. Déi meescht Messagen
sinn aus ongeféier 3 km ukomm, déi wäitst aus 13 km. D'Sensoren hunn
LoRaWAN-Astellunge benotzt, net déi vu MeshCore.

![Line of Sight an der MeshCore-App: de Buedem tëscht 2 Punkten, an de Raum, deen d'Signal driwwer brauch](/media/guides/line-of-sight.webp)

![Antenna Coverage an der MeshCore-App: d'Géigend, déi eng Antenn op engem Hiwwel erreeche kann, op enger Kaart](/media/guides/antenna-coverage.webp)

## Hardware {#hardware}

- **Board.** Wiel e spuersamt nRF52-Board, wéi den
  [Heltec T114](/devices/), RAK WisBlock oder de SenseCAP Solar Node. ESP32-Boards
  brauche méi Stroum (d'Säit mat den Apparater markéiert se mat High). Dowéinst
  ass et schwéier, se mat Solarstroum ze bedreiwen.
- **Antenn.** Benotz eng Antenn fir 868 MHz a monteier se vertikal. Den
  [Antennen-Guide](/guides/antenna/) erkläert Typen, Stecker, Kabel a
  Montage. De Gewënn vun der Antenn gëtt beim gesetzleche Leeschtungslimit matgerechent. Kuck
  [Gesetzlech Grenzen](#legal).
- **Kabel.** Hal d'Koaxialkabel kuerz, oder benotz Kabel mat wéineg Verloscht. Op 868 MHz
  kënnen e puer Meter dënnt Kabel d'Halschent vun denger Leeschtung kaschten.
- **Gehäis.** Eng wiederfest Këscht (IP65 oder besser) mat enger Kabeldurchféierung,
  engem Lëftungs- oder Oflafloch géint Kondenswaasser, an enger heller Faarf oder engem
  Sonneschutz. Batterië leiden ënner Hëtzt a loossen sech ënner null Grad net lueden.
- **Blëtz.** Eng Antenn op engem Daach ass en Zil fir de Blëtz. Hal dech un déi lokal Regele
  fir d'Äerdung, oder monteier se do, wou e Blëtzaschlag d'Elektroleitunge vum Gebai net
  erreeche géif.

**Kuck der komplett Builds un.** D'tschechesch Communautéit lëscht
[Repeater-Builds](https://meshcore.cz/en:hardware:stavby) mat hiren Deeler,
Präisser an enger Bewäertung vum Brandrisiko op. Et si Beispiller, an d'Wiki huet
se net nogekuckt. Batterië kënne Feier fänken: bau esou e Build nëmme selwer, wann s du
dech mat Elektronik auskenns.

## Stroum a Solaranlag dimensionéieren {#power}

E Solar-Repeater muss déi däischterst Wochen am Wanter iwwerstoen. Schalt fir d'éischt
de Stroumspuermodus an: no `powersaving on` schléift de Repeater tëscht de Paketen. Dat
funktionéiert op nRF52-Boards, an op ESP32-Boards, deenen hir Firmware keng Bridge huet.
Leg dono d'Gréisst vun der Batterie an dem Panneau fest:

1. **Moos de Verbrauch.** Looss de konfiguréierte Repeater een Dag laang un engem USB-Leeschtungsmesser lafen. Lies déi verbraucht Energie a Wattstonnen (Wh) of. Den Traffic an denger Géigend verännert d'Zuel, moos also wa méiglech op der Plaz.
2. **Plang Reserv an.** Plang d'Batteriekapazitéit fir op d'mannst 5 bis 7 Deeg ouni notzbar Sonn.
3. **Fann deng Wantersonn.** Dat gratis [PVGIS-Tool](https://re.jrc.ec.europa.eu/pvg_tools/en/) vun der EU weist fir all Standuert, wéi vill Energie e Panneau pro Mount produzéiert. Huel de Mount mat der wéinegster Sonn.
4. **Dimensionéier de Panneau.** De Panneau muss an deem schlechtste Mount den Dagesverbrauch ersetzen, mat Spillraum fir Ladeverloschter.

E Rechebeispill mat ugehollenen Zuelen: e Repeater, deen 1 Wh pro Dag verbraucht, brauch eng Batterie vun op d'mannst 7 Wh fir eng Woch Reserv, ongeféier 2 Ah notzbar Kapazitéit bei 3.7 V. Wann PVGIS seet, datt e 1 W-Panneau op dengem Standuert am Dezember 0.5 Wh pro Dag liwwert, brauchs du op d'mannst e 2 W-Panneau. Mat 3 bis 5 W hues du Spillraum fir Wolleken, Schnéi an Alterung.

### Stell de Panneau schréi {#panel}

D'Wantersonn steet déif, dofir fänkt e Panneau, deen flaach läit, wéineg Liicht op. Riicht
en no Süden a stell en 60 bis 70° schréi. Esou rutscht och de Schnéi méi séier erof.

Esou vill liwwert all Watt Panneau un engem duerchschnëttlechen Dag am Dezember:

| Uert | Flaach | 60° schréi |
| --- | --- | --- |
| Roum | 1.34 Wh | 3.13 Wh |
| München | 0.71 Wh | 1.85 Wh |
| Amsterdam | 0.37 Wh | 1.08 Wh |
| Stockholm | 0.08 Wh | 0.54 Wh |
| Trondheim | 0.01 Wh | 0.08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Berechent mat PVGIS 5.2 fir e Panneau, deen no Süden weist, mat 14% Verloschter. Beem,
Gebaier a Schnéi setzen dës Zuelen erof. Fir d'lescht nogekuckt: 3. Dezember 2026.

**Am héijen Norden** bréngt d'Sonn e Repeater net duerch de Wanter. Bei
Tromsø liwwert se am Dezember an am Januar näischt, egal a wéi engem Wénkel. Wiel eng Plaz
mat Netzstroum, oder rechen domat, datt de Repeater stoe bleift, bis d'Sonn zréck ass.

### Pass de Panneau dem Board un {#panel-voltage}

Ze vill Volt kënnen de Solaragang vun engem Board futti maachen. Kuck d'Limit vun dengem Board no,
ier s du e Panneau kafs:

- D'Basisboard RAK19007 verdréit
  [maximal 5.5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Fir den Heltec T114 rot Heltec zu
  [engem Panneau vun ongeféier 5 V](https://heltec.org/project/mesh-node-t114/).
- D'Heltec MeshSolar brauch e Panneau vun
  [18 bis 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

E 12 V-Panneau brauch e passende Chargeur tëscht dem Panneau an der Batterie.

## Riicht en an {#config}

**Flash en.** Benotz de [Flasher](/firmware/flasher/) a wiel **Repeater** als Roll fir däi Board. Kuck [Éischt Schrëtt](/get-started/#flash) fir d'Schrëtt beim Flashen.

**Riicht en iwwer USB an.** Soulaang de Repeater nach um Computer hänkt, maach d'[Seriell Konsol](/firmware/console/) op dësem Site oder [config.meshcore.io](https://config.meshcore.io) op. Du kanns och all seriellen Terminal mat 115200 Baud benotzen. Déi wichtegst Kommandoen:

| Wat | Befeel |
|---|---|
| Änner d'Admin-Passwuert | `password <new password>` |
| Passwuert fir Gäscht, déi säi Status liese kënnen | `set guest.password <password>` |
| Passwuert, fir och seng Sensoren ze liesen, zënter 1.19 | `set ro.password <password>` |
| Gëff him en Numm | `set name <name>` |
| Radio-Preset: Frequenz, Bandbreet, SF, CR (aktiv no engem Restart) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Duty-Cycle-Limit, a Prozent | `set dutycycle 10` |
| Sendeleeschtung vum Radiochip, an dBm | `set tx <dBm>` |
| Positioun, fir datt en op de Kaarte gewise gëtt | `set lat <degrees>` an `set lon <degrees>` |
| Kontaktinformatioune fir aner Bedreiwer | `set owner.info <text>` |
| Stonnen tëscht Flood-Adverts, déi dat ganzt Mesh héiert | `set flood.advert.interval <hours>` |
| Kënneg en elo un | `advert` |
| Nei starten | `reboot` |

D'Standard-Admin-Passwuert ass `password`, a jiddereen, deen sech domat aloggt, gëtt Admin. Änner et, ier de Repeater ufänkt ze senden.

D'Gäschtpasswuert ass am Ufank eidel. Da kann jiddereen sech ouni Passwuert als
Gaascht aloggen an de Status vum Repeater a seng Noperen liesen. All Ufro ass
Traffic am Mesh. Setz e Gäschtpasswuert a gëff et de Leit, déi et
brauchen.

Zënter 1.19 kann e Repeater och e Passwuert mat nëmme Liesrechter hunn. Wien sech
domat aloggt, liest och d'Sensore vum Repeater an ännert näischt. Am Ufank ass
et eidel, an da ka keen et benotzen. Déi 3 Passwierder mussen ënnerschiddlech
sinn.

**Hal d'Adverts rar.** E Repeater routt och ouni Adverts. Seng Adverts setzen en
nëmmen op d'Kontaktlëschte vun anere Leit. E Flood-Advert verbreet sech wéi eng
éischt Message: all Repeater, deen en héiert, schéckt en nach eng Kéier, standardméisseg bis zu 8 Hops.
E Repeater schéckt standardméisseg all 47 Stonnen een. Schalt en mat
`set flood.advert.interval 0` aus, ausser deng [lokal Grupp](/community/) freet
dech drëm. Wann s du en behäls, sinn 168 Stonnen de längsten Intervall. En Zero-Hop-Advert
erreecht nëmmen Nodes an direkter Reechwäit a kascht eng Sendung. En neie Repeater
schéckt all 2 Minutten een, bis s du eng Astellung späichers. Wann s du se behale wëlls,
setz `advert.interval` op en Wäert tëscht 60 an 240 Minutten.

**Wiel en Numm.** Nenn en esou, wéi däi lokale Grupp seng Repeateren nennt.
Ouni Grupp setz d'Land, d'Uertschaft an e kuerzen Numm dran, wéi
`DE-63477-MUF1`. Aner Bedreiwer gesinn dann, wou de Repeater steet. En Numm
kann bis zu 31 Bytes hunn, an 23 passen an en Advert, deen och eng Positioun enthält.

**Benotz de Preset vun denger Géigend.** [Recommandéiert Astellungen](/guides/settings/) gëtt d'Wäerter fir `set radio` pro Land. Mat anere Wäerter héiert däi Repeater d'Mesh net. Fir EU/UK (Narrow) ass de Kommando `set radio 869.618,62.5,8,8`.

**D'Auer stellen.** Ouni Auermodul (RTC) verléiert e Repeater bei all Stroumausfall d'Zäit
a fänkt erëm am Mee 2024 un. Wärend en leeft, geet seng Auer och falsch: se geet ëmmer
méi vir oder no. Stell d'Auer dofir vun Zäit zu Zäit: logg dech vun der App aus op Distanz an
a benotz `clock sync`, oder stell d'Zäit iwwer USB. Mat engem RTC-Modul brauchs du dat
seelen: en hält d'Zäit och bei Stroumausfäll a geet vill manner falsch. D'Firmware
erkennt e Modul vum Typ DS3231, RV3028, PCF8563 oder RX8130 vu selwer.

**E Board mat GPS** stellt béides fir dech an. No `gps on` hëlt de Repeater all
30 Minutten d'Zäit vum GPS, an `gps setloc` kopéiert seng Positioun an `lat`
an `lon`. De GPS verbraucht Stroum, soulaang en un ass. Mat Solarstroum féier
`gps setloc` eemol um Standuert aus a schalt de GPS mat `gps off` aus. D'Auer brauch
dann erëm `clock sync`. Zënter 1.19 weckt `gps period 1h` de GPS eemol an der
Stonn, amplaz en dauernd unzeloossen.

**Op Distanz verwalten.** Soubal en an der Mesh ass, logg dech mam Admin-Passwuert aus der MeshCore-App an. Do liess du säi Status a benotz déi selwecht Befeeler iwwer Radio. Verschidde Befeeler funktionéieren nëmmen iwwer USB, wéi `set freq` an de Factory-Reset `erase`.

**Seng Identitéit behalen.** Tipp virun engem Erase `get prv.key` iwwer USB a späicher de private Schlëssel, deen e weist, op enger sécherer Plaz. Nom Erase ginn `set prv.key <key>` an e `reboot` dem Repeater seng al Identitéit zréck. Esou fannen d'Noden, déi e kennen, hien ënner deem selwechte Prefix.

Déi komplett Lëscht vun de Befeeler fënns du an der [MeshCore CLI-Referenz](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Aktualiséier en iwwer Funk {#update}

Wann de Repeater eemol héich uewen ass, aktualiséiers du en vum Buedem aus. Logg dech mam
Admin-Passwuert aus der MeshCore-App an, maach seng Kommandozeil op a tipp
`start ota`. D'Schrëtt fir nRF52- an ESP32-Boards kommen hei drënner. All anert Board äntwert `Error`:
aktualiséier et iwwer USB.

**nRF52-Boards**, wéi RAK, Heltec T114, Seeed XIAO a SenseCAP Solar:

1. Lued den **ZIP** vun der neier Firmware fir däi Board vum [Web-Flasher](https://flasher.meshcore.io) erof.
2. Tipp `start ota`. De Repeater äntwert `OK` a weist sech iwwer Bluetooth als `<board>_OTA`, zum Beispill `RAK4631_OTA`.
3. Maach d'App nRF Device Firmware Update op dengem Telefon op, wiel den ZIP an de Repeater a lued en erop. Dat dauert e puer Minutten.

Installéier den [OTAFIX-Bootloader](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
op engem nRF52-Board, ier et eropkënnt. Mam Standard-Bootloader kanns du e
feelgeschloenen Update nëmmen iwwer USB flécken. Mat OTAFIX geet d'Board
zréck an den Update-Modus, an du probéiers et nach eng Kéier iwwer Bluetooth.
`get bootloader.ver` weist, wéi ee Bootloader e Board huet: mat OTAFIX steet
`OTAFIX` an der Äntwert.

No engem Update weist `ver` d'Firmware-Versioun, déi elo leeft.

**ESP32-Boards**, wéi den Heltec V3 a V4:

1. Lued de **net zesummegefaasste** `.bin` fir däi Board vum Web-Flasher erof:
   de Fichier ouni "merged" am Numm.
2. Tipp `start ota`. De Repeater mécht e Wi-Fi-Netz mam Numm `MeshCore-OTA` op
   an äntwert mat der Adress vu senger Upload-Säit.
3. Verbann däin Telefon oder Laptop an der Wi-Fi-Reechwäit mat deem Netz, maach
   d'Adress op a lued de Fichier erop.

## Gesetzlech Limitten {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Déi europäesch Presets vu MeshCore leien am Subband **869.40-869.65 MHz**. An der EU, am Vereenegte Kinnekräich, an der Schwäiz an an Norwegen ass et fir Apparater mat kuerzer Reechwäit ouni Lizenz op, bannent dëse Limitten:

- héchstens **500 mW e.r.p.** ofgestraalt Leeschtung;
- héchstens **10% duty cycle**: net méi wéi 360 Sekonnen Senden an all Stonn, pro Apparat. Alternativ däerf en Apparat Listen-before-talk mat adaptiver Frequenzagilitéit benotzen, wéi ETSI EN 300 220-2 et definéiert;
- dat ganzt Signal, héchstens 250 kHz breet, muss am Subband bleiwen.

D'Band ass gedeelt: du däerfs lizenzéiert Déngschter net stéieren, an anerer däerfen dech stéieren.
De Radio muss eng CE-Markéierung hunn (a Groussbritannien CE oder UKCA).
{{< /callout >}}

Quellen: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845), Annexe 1, Band h1.7; [Commission Decision 2006/771/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) a seng Ännerungen; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), Band O.

### Leeschtung: e.r.p. an deng Antenn {#erp}

D'Limitt gëllt fir déi *ofgestraalt* Leeschtung, gemooss am Verglach mat enger einfacher Dipolantenn (e.r.p.). Den Antennegain zielt derbäi, de Kabelverloscht geet of. D'Hiersteller ginn den Antennegain an dBi un, an dat ass 2.15 dB méi wéi dee selwechte Gain an dBd (relativ zu engem Dipol). Hal dës Rechnung bei 27 dBm (500 mW) oder drënner:

> Sendeleeschtung (dBm) + Antennegain (dBi) − Kabelverloscht (dB) − 2.15 ≤ 27

- E Board sent 22 dBm an eng 5 dBi-Antenn iwwer 1 dB Kabelverloscht: 22 + 5 − 1 − 2.15 = 23.85 dBm, ongeféier 240 mW e.r.p. Dat ass bannent der Limitt.
- E Board mat engem 30 dBm (1 W) Verstäerker sent an eng 3 dBi-Antenn: 30 + 3 − 2.15 = 30.85 dBm, ongeféier 1.2 W e.r.p. Dat ass iwwer der Limitt; setz d'Sendeleeschtung erof.

`set tx` stellt d'Ausgangsleeschtung vum LoRa-Chip an, an dBm. De SX1262-Chip selwer geet bis maximal 22 dBm; d'Firmware kontrolléiert d'Zuel net, déi s du agëss. Boards mat engem zousätzleche Verstäerker, wéi den Heltec V4 oder d'Station G2, schécke vill méi eraus wéi d'Zuel, déi s du astells. Kuck an d'Tabell vum Hiersteller, ier s du se astells, a fänk niddereg un.

### Duty cycle {#duty-cycle}

E Repeater sent fir jidderee ronderëm, dofir verbraucht e seng Sendezäit méi séier wéi e Companion. De Duty-Cycle-Limiter vu MeshCore steet standardméisseg op 50%, an dat ass méi, wéi dëst Band erlaabt. Stell en op all Repeater op 10%:

```text
set dutycycle 10
```

### Frequenzgenauegkeet {#frequency}

De Kanal EU/UK (Narrow), 869.618 MHz mat 62.5 kHz Bandbreet, geet bis 869.649 MHz: manner wéi 1 kHz ënner dem ieweschten Enn vum Subband. D'Signal muss bei all Temperatur am Band bleiwen. Dofir brauchs du e temperaturkompenséierte Quarz (TCXO). Bal all aktuellt Board huet een; méi al Boards ouni een, wéi den Heltec V2, verrutschen ze wäit, fir bei 62.5 kHz zouverlässeg ze schaffen.

### Hiweiser pro Land {#countries}

- **EU-Memberstaaten** mussen dëst Subband zu dëse Konditiounen zur Verfügung stellen (Decision 2006/771/EC, Artikel 3).
- **Vereenegt Kinnekräich:** déi selwecht Limitten, an Ofcom [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Schwäiz a Liechtenstein:** déi selwecht Limitten, an OFCOM [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norwegen:** déi selwecht Limitten, an der [Reglementatioun iwwer allgemeng Autorisatiounen](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Dës Hiweiser si keng Rechtsberodung. D'Regelen änneren sech; am Zweiwel fro bei denger nationaler Reguléierungsautoritéit no.

## Checklëscht fir den Opbau {#checklist}

Ier de Repeater eropkënnt, géi d'[Checklëscht fir
Repeateren](/guides/repeater-checklist/) duerch. Si nennt all
Punkt, deen s du préiwe solls, mam Befeel, deen en weist.
