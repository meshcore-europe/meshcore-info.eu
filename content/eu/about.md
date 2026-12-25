---
title: Zer da MeshCore?
lead: MeshCore-k testu-mezuak irratiz bidaltzen ditu, nodotik nodora. Ez du internetik edo harpidetzarik behar.
description: MeshCore-k testu-mezuak LoRa irrati bidez bidaltzen ditu, nodoz nodo, internetik eta harpidetzarik gabe. Nodo motak, bideratzea, zifratzea eta 868 MHz-eko banda.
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

MeshCore LoRa irrati txikietarako software librea da. LoRa datu kopuru txikiak distantzia luzeetara
eta oso energia gutxirekin bidaltzen dituen irrati-teknika da. MeshCore duen irratiari
*nodo* deritzo. Nodoa zure telefonoko edo ordenagailu eramangarriko aplikazioarekin parekatzen baduzu, edo bere
pantaila eta teklatua erabiltzen badituzu, kilometrotara dagoen jendeari testua bidal diezaiokezu. Ez dago dorrerik, routerrik edo hornitzailerik tartean.

Softwarea kode irekikoa da. [meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) proiektuan garatzen dute, MIT lizentziapean.

## Zer ez den MeshCore {#not}

Irratien munduan berria zara? Hauek dira jendeak MeshCore-ri gehien eskatzen dizkion gauzak, eta MeshCore-k egiten ez dituenak.

- **Ez da internet, ezta telefono bat ere.** MeshCore-k testu-mezu laburrak bidaltzen ditu, telefonoko SMS baten luzera gutxi gorabehera. Ez dago ahotsik, argazkirik, bideorik edo webgunerik. Ezin duzu telefono-zenbaki arrunt batera deitu edo idatzi.
- **Ez da larrialdi-zerbitzu bat.** Larrialdi-zerbitzu batek ere ez du hitzematen mesh sarean entzungo duenik. Badakigu mesh sareak funtziona dezakeela. Larrialdi batean funtzionatzen duen, inork ez daki.
- **Ez da berehalakoa, eta ez dago leku guztietan.** Mezu bat irratiz irrati jauzika doa, eta segundo batzuk behar ditzake, edo baliteke ez iristea ere. Iristen den ala ez, zure inguruko errepikagailuen araberakoa da, baita altueraren, eraikinen eta zure antenaren araberakoa ere. Etxe barruko irrati txiki bat askotan ez da inorengana iristen. Teilatu bateko errepikagailu bat kilometroetara iristen da.
- **Ez da norbaitek zuretzat kudeatzen duen zerbitzu bat.** Ez dago hornitzailerik, laguntza-zerbitzurik edo estaldura-bermerik. Mesh sarea komunitateko jendeak errepikagailuak jarri dituen lekuetan dago.
- **Bertan dagoen guztia ez da pribatua.** Mezu zuzenak enkriptatuta daude. Hala ere, edonork irakur ditzake Public eta traola-kanalak, eta zure nodoaren izena eta partekatutako kokapena irismenean dagoen edonork ikusten ditu. [Behatzaileek](/network/) entzuten dutena mapa publikoetara bidaltzen dute. [Enkriptazioari buruzko atalak](#encryption) azaltzen du zer geratzen den pribatu.
- **Ez da mugagabea.** Eremu bateko guztiek irrati-kanal bakarra partekatzen dute, eta [868 MHz bandako](#band) arauek mugatzen dute irrati bakoitzak zenbat denbora igor dezakeen. Mezu bakoitzak besteen emisio-denbora kentzen du. Horregatik, botek, maiz bidalitako iragarkiek eta proba-mezuek mesh sarea moteltzen dute guztientzat.
- **Ez da Meshtastic.** Meshtastic beste sistema bat da, eta plaka ia berdinetan dabil. Bi sistemek ezin dute elkarren artean hitz egin.

## Mesh sarea minutu batean {#mesh}

LoRa irrati bat kilometro gutxi batzuetara iristen da herri batean, eta askoz urrunago muino edo teilatu batetik. Urrunago iristeko, irratiek elkarri pasatzen dizkiote mezuak: hori da *mesh* sarea. MeshCore-n, *errepikagailu* izeneko irratiek pasatzen dituzte mezuak. Errepikagailu batek mezu bat entzutean, berriro bidaltzen du, eta horrela mezuak eskualde oso bat zeharka dezake.

Mesh sarea ez da inorena. Nodo eta errepikagailu bakoitza komunitateko norbaitena da. Mesh sarea haien errepikagailuak iristen diren lekuraino iristen da.

## Nodo motak {#roles}

Nodo mota aukeratzen duzu bertan MeshCore instalatzean. Zure lehen nodoa companion bat da. Beheko 3 motez gain, sentsore-nodo bat ere badago, gauzak neurtzen dituena: ikusi [jendeak zertarako erabiltzen duen](#uses).

**Companion.** Zeure irratia. Telefonoko edo eramangarriko MeshCore aplikazioarekin parekatzen duzu, Bluetooth edo USB bidez; batzuek beren pantaila eta teklatua dituzte. Aplikazioan irakurtzen eta idazten duzu. Companionak zure kontaktuak eta kanalak gordetzen ditu, baita aplikazioa konektatu gabe zegoela iritsitako mezuak ere. Companion batek ez ditu besteen mezuak pasatzen.

**Errepikagailua.** Leku altuan jarritako irratia, guztien mezuak pasatzen dituena. Gehienek eguzki-energiarekin funtzionatzen dute. Zeurea mesh sarea oraindik iristen ez den tokian baino ez duzu behar. Ez du bere aplikaziorik. USB bidez konfiguratzen duzu, edo pasahitzarekin saioa hasi eta irratiz kudeatzen duzu. [Errepikagailuen gidan](/repeater-guide/) azaltzen da nola egin.

**Gela-zerbitzaria.** Mesh sareko mezu-taula txiki bat. Saioa hastean, irismenetik kanpo zinela galdu dituzun argitalpenak jasotzen dituzu, gehienez azken 32ak. Memorian bakarrik gordetzen ditu, beraz berrabiarazte batek edo argindar-etete batek ezabatu egiten ditu. Tokiko talde batek iragarpenetarako erabiltzen du.

## Nola aurkitzen duen mezuak bidea {#routing}

Nodo bakoitzak gako sekretu bat eta gako publiko bat ditu. Gako publikoa nodoaren nortasuna da. Nodoak *iragarki* baten bidez aurkezten du bere burua: izena eta, zuk nahi baduzu, kokapena dituen pakete sinatu bat. Norbait zure kontaktuetan agertzen da haren iragarki bat zuregana iritsi ondoren, edo haren QR kodea eskaneatzen duzunean. Aplikazioak botoi bat du zurea bidaltzeko.

Kontaktu bati bidaltzen diozun lehen mezua *flood* gisa ateratzen da. Mezua entzuten duen errepikagailu bakoitzak behin birbidaltzen du, eta bidean bere ID laburra eransten dio.
Erantzunak ID zerrenda hori dakar atzera. Hortik aurrera, kontaktu horri bidaltzen dizkiozun mezuek
gordetako bideari jarraitzen diote, eta bide horretako errepikagailuek bakarrik igortzen dute. Bidea
hausten denean, aplikazioak flood bat egiten du berriro. Norabide bakoitzak bere bidea du, beraz
zure mezuak eta erantzunak errepikagailu desberdinetatik igaro daitezke.

Hartzaileak mezu zuzen bakoitza berresten du, eta orduan zure aplikazioak entregatutzat markatzen du. Batzuetan berrespena bakarrik galtzen da itzulerako bidean. Beste pertsonak zure mezua irakurri du dagoeneko, zure aplikazioa oraindik zain dagoen bitartean.

Kanal batera bidalitako mezuek ez dute helbide bakarra, beraz beti flood moduan zabaltzen dira. Inork
ez ditu berresten: ez duzu ikusten nork jaso duen mezua, eta irismenetik kanpo dagoen nodo batek
betiko galtzen du. [Room server](#roles) batek bakarrik gordetzen ditu argitalpenak gerorako.

Errepikagailuek berriki birbidali dutena gogoratzen dute, eta beste bide batetik berriro iristen diren kopiak baztertzen dituzte. Mezu bat gehienez 64 errepikagailutik pasa daiteke, edo 32tik, presetak 2 byteko IDak erabiltzen baditu.

## Noraino iristen da mezu bat {#reach}

Behatzaileak entzuten dutenaren berri [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) guneari ematen dioten nodoak dira. Haien txostenek erakusten dute mezuak noraino iristen diren praktikan. Zenbaki hauek 2026ko abenduaren 25ekoak dira.

Behatzaileek 590.000 pakete desberdin inguru entzun zituzten 24 ordutan, 38 herrialdetatik. Public kanalean bakarrik, jendeak 7.500 eta 9.500 mezu artean idatzi zituen egunean aurreko astean.

Lotura gehienak laburrak dira. 2 nodoren arteko loturen erdiak baino gehiago 20 km baino laburragoak dira, eta 10 loturatik 9 ez dira 100 km-ra iristen. Bi noranzkoetan dabilen Herbehereetako loturarik luzeena 149 km-ra iristen da, Alemaniaraino.

Pakete gehienak jauzi gutxi batzuen ondoren iristen dira. Jauzi bat errepikagailu batetik hurrengorako urrats bat da. Iragarki guztien erdia 4 jauziren barruan entzuten da, eta 10 iragarkitik 9 entzuten dira 8 jauziren barruan.

Beraz, zure hirira eta zure eskualdera iristen zara, eta batzuetan ondoko herrialdera. Ez duzu Europako beste muturrarekin txateatzen, eta nahita da hori: [eskualdeek](/guides/settings/) mezuak tokian mantentzen dituzte, eta horrela aire-denbora gertuko jendearentzat gelditzen da.

## Zifratzea eta pribatutasuna {#encryption}

Zure mezu zuzenak muturretik muturrera zifratuta doaz: zutaz eta beste pertsonaz gain, inork ezin ditu irakurri. Errepikagailu batek 1 byteko aztarna gisa bakarrik ikusten du nori doakion paketea.

Kanalak gako partekatu batekin zifratuta daude, beraz gako hori nork duen, horren araberakoa da nork irakur ditzakeen:

- **Public** companion guztietan dago konfiguratuta. Haren gakoa argitaratuta dago, beraz edonork irakur dezake.
- **Traolen kanalek**, `#utrecht` adibidez, izenetik hartzen dute gakoa. Izena dakien edonor sar daiteke, beraz hartu horiek ere publikotzat.
- **Kanal pribatuek** ausazko gako bat erabiltzen dute, eta zuk zeuk partekatzen duzu, adibidez QR kode gisa.

Kanal-mezu bateko igorlearen izena testu arrunta da. Ezerk ez du egiaztatzen, beraz
gakoa duen edonork idatz dezake edozein izenekin. Mezu zuzen bat igorlearen gakoarekin
sinatuta dago, beraz hor badakizu nork idatzi duen.

Iragarkiak sinatuta daude, baina ez zifratuta. Irismen barruan dagoen edonork ikus ditzake zure nodoaren izena eta, partekatzen baduzu, haren kokapena. Aukeratu nahi duzuna baino gehiago esaten ez duen izen bat.

## 868 MHz-eko banda Europan {#band}

Europan, MeshCore-k 868 MHz bandaren zati txiki bat erabiltzen du, edonork lizentziarik gabe erabil dezakeena. *Preset* bat irrati-balioen multzo prestatu bat da. Europakoak, EU/UK (Narrow), 869.618 MHz erabiltzen du 62.5 kHz zabalerako kanal batekin. 869.40-869.65 MHz azpibandan dago, eta horrek 500 mW e.r.p. arte onartzen du. Gailu batek denboraren 10% bakarrik transmiti dezake han, gehienez. [Errepikagailuen gidaren lege-atalak](/repeater-guide/#legal) xehetasunak eta herrialdekako mugak ematen ditu.

Eremu bateko guztiek aurrezarpen bera erabiltzen dute, bestela irratiek ezin dute elkar entzun. Herrialde eta eskualde batzuek aldaera bat erabiltzen dute: zure [tokiko taldeak](/community/) badaki zein.

## Zertarako erabiltzen duen jendeak {#uses}

- Mendi-irteeretan, itsasoan eta sare mugikorra gainezka dagoen edo ez dagoen jaialdietan harremanetan egoteko. [Errepikagailurik gabe](/guides/without-a-repeater/)
  ere badabil.
- Familiarentzat edo auzokoentzat ordezko kanal bat, argindarrak edo sare mugikorrek huts egiten dutenean. 2025eko apirilaren 28an Espainiak eta Portugalek argindarra galdu zuten, leku batzuetan
  20 ordu arte. [Argindarra egunetan joaten denean](/guides/power-cut/)
  gidak erakusten du zer prestatu behar duzun hori gertatu aurretik.
- Tokiko agintarientzat ordezko aukera bat, beren ohiko sareek huts egiten dutenean.
  Amsterdamen, [Waag-ek eta udalak](https://waag.org/en/project/nodenet/)
  hau probatu zuten 2025eko abendutik 2026ko maiatzera, bizilagunek etxean zituzten
  30 MeshCore nodorekin.
  Drenthen, [segurtasun-eskualdeak eta 2 enpresak](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/)
  errepikagailu bat jarri zuten Hoogersmildeko telebista-dorrean, hau probatzeko.
- Tokiko txata, jendeak berak dituen irratietan.
- Bilaketa- eta salbamendu-talde bat harremanetan edukitzea, sare mugikorrik ez dagoen lekuan.
  MeshCore SAR, [Proiektuak](/projects/) orrian dagoen komunitateko aplikazio bat, mapak eta
  partekatutako kokapenak gehitzen ditu.
- Urruneko leku bat etxetik egiaztatzea. Errepikagailuek eta sentsore-nodoek beren
  bateriaren tentsioa eta beste neurketa batzuk bidaltzen dizkizute, zuk eskatzean.
- Sentsore bat zaintzea. Sentsore-nodo batek MeshCore-ren neurketetarako firmwarea
  darabil. Bere bateriaren tentsioaren historia gordetzen du. Hasi saioa admin gisa, eta
  abisua emango dizu bateria agortzen ari denean. Beste neurketetarako abisuak zeure
  kodearekin gehitzen dituzu.
- Urrun dagoen zerbait piztu edo itzaltzea, ponpa bat adibidez. Hori sentsore-firmwareari
  zeure kodearekin gehitzen diozu.
- Irratiarekin, antenekin, eguzki-energiarekin eta kode irekiko softwarearekin esperimentatzea.

Agintari batzuk MeshCore-n oinarritutako ordezko sistema bat eraikitzen edo probatzen ari dira. Adibide hauek 2026ko azaroan egiaztatu ditugu.

- Gabrielle zikloiak komunikazio guztiak moztu zituen Tairāwhitin, Zeelanda Berrian.
  2025eko irailean, eskualdeko larrialdi-kudeaketak MeshCore izendatu zuen
  [komunikatzeko gutxienez 6 ordezko bideetako bat](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Eguzki-energiazko errepikagailuak ere eraikitzen ari zen, sarearen bizkarrezur gisa.
- Alemaniako Bad Kissingen barrutia
  [testu-sare bat eraikitzen ari da MeshCore oinarri hartuta](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  agintarientzat, larrialdi-zerbitzuentzat eta gune kritikoentzat. Lehenik suhiltzaile-etxeak
  konektatzen dira.
- Herbehereetan, Hilversumgo udalbatzak
  [proba baten alde bozkatu zuen, 34 boto alde eta 1 aurka](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien),
  udaletxeko dorrean errepikagailu bat jarrita. Udalak
  [2027ko udazkenean ebaluatuko du](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- Herbehereetako 2 segurtasun-eskualde (krisietan erantzuna antolatzen dutenak)
  MeshCore-rekin esperimentatzen ari dira:
  [Hego Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  eta [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drentheren ustez, goizegi da esateko nola edo noiz erabil lezakeen.
- Dalfsenen, hau ere Herbehereetan, boluntarioek
  [proba pilotu bat egiten dute udalekin batera](https://noodnetoverijssel.nl/).
  Lehenik ahots-irratia erabiltzen dute, eta MeshCore testurako bigarren geruza gisa.

Zure inguruko mesh sareak larrialdi batean funtzionatzen duen, inork ez daki.
