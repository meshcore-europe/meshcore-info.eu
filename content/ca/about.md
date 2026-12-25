---
title: Què és MeshCore?
lead: MeshCore envia missatges de text per ràdio, de node a node. Funciona sense internet i sense cap subscripció.
description: MeshCore envia missatges de text per ràdio LoRa, de node a node, sense internet ni subscripció. Tipus de nodes, encaminament, xifratge i la banda de 868 MHz.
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

MeshCore és programari lliure per a ràdios LoRa petites. LoRa és una tècnica de ràdio
que envia petites quantitats de dades a grans distàncies, amb molt poca energia. Una ràdio amb MeshCore
s'anomena *node*. Vinculada a l'app del teu mòbil o portàtil, o amb la seva pròpia
pantalla i teclat, envia text a persones que són a quilòmetres de distància. No hi ha cap torre, router ni proveïdor pel mig.

El programari és de codi obert i es desenvolupa a
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore), amb llicència MIT.

## Què no és MeshCore {#not}

Comences amb la ràdio? Això és el que la gent espera més sovint de MeshCore i que no fa.

- **No és internet ni un telèfon.** MeshCore envia missatges de text curts,
  de la llargada aproximada d'un SMS del teu mòbil. No hi ha veu, fotos, vídeo
  ni webs, i no pots trucar ni escriure a un número de telèfon normal.
- **No és un servei d'emergències.** Cap servei d'emergències es compromet a
  escoltar la malla. Sabem que la malla pot funcionar. Ningú sap si funciona
  en una emergència.
- **No és instantani ni arriba a tot arreu.** Un missatge salta de ràdio en
  ràdio i pot trigar uns segons, o no arribar mai. Que arribi depèn dels
  repetidors del teu voltant, de l'altura, dels edificis i de la teva antena.
  Una ràdio petita dins de casa sovint no arriba a ningú. Un repetidor en un
  terrat arriba a quilòmetres de distància.
- **No és un servei que algú gestiona per a tu.** No hi ha cap proveïdor, cap
  servei d'ajuda ni cap promesa de cobertura. La malla existeix allà on gent de
  la comunitat ha instal·lat repetidors.
- **No tot el que hi circula és privat.** Els missatges directes van xifrats,
  però qualsevol pot llegir Public i els canals amb etiqueta (hashtag). A més,
  tothom qui és dins l'abast veu el nom del teu node i la posició que comparteixes.
  Els [observadors](/network/) envien el que senten a mapes públics. La
  [secció sobre el xifratge](#encryption) explica què es manté privat.
- **No és il·limitat.** A cada zona, tothom comparteix un sol canal de ràdio, i
  les normes de la [banda de 868 MHz](#band) limiten quant de temps pot emetre
  cada ràdio. Cada missatge treu temps d'emissió a tots els altres. Per això els
  bots, els anuncis freqüents i els missatges de prova alenteixen la malla per a
  tothom.
- **No és Meshtastic.** Meshtastic és un sistema diferent que funciona en
  plaques molt semblants. Els dos sistemes no es poden comunicar entre si.

## La malla en un minut {#mesh}

Una ràdio LoRa arriba a uns quants quilòmetres dins d'una població, i molt més lluny des d'un turó o un terrat. Per arribar més lluny, les ràdios es passen els missatges les unes a les altres: això és una *malla*. A MeshCore, d'aquesta feina se n'encarreguen unes ràdios anomenades *repetidors*. Quan un repetidor sent un missatge, el torna a enviar, i així el missatge pot travessar tota una regió.

La malla no és de ningú. Cada node i cada repetidor és d'algú de la comunitat. La malla arriba fins on arriben els seus repetidors.

## Els tipus de node {#roles}

Tries quin tipus de node serà quan hi instal·les MeshCore. El teu primer node és un companion. A més dels 3 de sota també hi ha un node sensor, que mesura coses: mira [per a què el fa servir la gent](#uses).

**Companion.** La teva pròpia ràdio. La connectes a l'app de MeshCore del mòbil o de l'ordinador per Bluetooth o USB; alguns models tenen pantalla i teclat propis. A l'app llegeixes i escrius. El companion guarda els teus contactes i canals, i també els missatges que han arribat mentre l'app no estava connectada. Un companion no retransmet missatges d'altres persones.

**Repetidor.** Una ràdio col·locada en alt que retransmet els missatges de tothom. La majoria funcionen amb energia solar. Només en necessites un de propi on la malla encara no arriba. No té app pròpia. El configures per USB, o hi entres amb una contrasenya i el gestiones per ràdio. La [guia del repetidor](/repeater-guide/) t'explica com fer-ho.

**Room server.** Un petit tauler de missatges a la malla. Quan hi entres, reps les publicacions que t'has perdut mentre eres fora d'abast, fins a les 32 últimes. Només les guarda a la memòria, de manera que un reinici o un tall de corrent les esborra. Un grup local en fa servir un per als avisos.

## Com troba el camí un missatge {#routing}

Cada node té una clau secreta i una clau pública. La clau pública és la seva identitat. Un node es dona a conèixer amb un *anunci*: un paquet signat amb el seu nom i, si vols, la seva posició. Algú apareix als teus contactes quan t'ha arribat un dels seus anuncis, o quan escanes el seu codi QR. L'app té un botó per enviar el teu.

El teu primer missatge a un contacte surt com a *inundació*. Cada repetidor que
el sent el retransmet una vegada, i de passada hi afegeix el seu identificador curt. La resposta
torna amb aquesta llista d'identificadors. A partir d'aleshores, els teus missatges a aquest contacte
segueixen la ruta registrada, i només hi transmeten els repetidors d'aquesta ruta. Quan la ruta
falla, l'app torna a fer una inundació. Cada direcció té la seva pròpia ruta, de manera que
els teus missatges i les respostes poden passar per repetidors diferents.

El destinatari confirma cada missatge directe i llavors la teva app el marca com a lliurat. De vegades només es perd la confirmació en el camí de tornada. L'altra persona ja ha llegit el teu missatge mentre la teva app encara espera.

Els missatges a un canal no tenen una adreça única, per això sempre van per inundació. Ningú
no els confirma: no veus qui n'ha rebut un, i un node fora d'abast el perd
per sempre. Només un [room server](#roles) guarda les publicacions per a més tard.

Els repetidors recorden el que han retransmès fa poc i descarten les còpies
que tornen a arribar per una altra ruta. Un missatge pot travessar fins a 64 repetidors, o 32 si el preset fa servir
identificadors de 2 bytes.

## Fins on arriba un missatge {#reach}

Els observadors són nodes que informen del que senten a [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Els seus informes mostren fins on arriben els missatges a la pràctica. Aquestes xifres són del 25 de desembre de 2026.

Els observadors van sentir uns 590.000 paquets diferents en 24 hores, de 38 països. Només al canal Public, la gent va escriure entre 7.500 i 9.500 missatges al dia durant la setmana anterior.

La majoria d'enllaços són curts. Més de la meitat dels enllaços entre 2 nodes fan menys de 20 km, i 9 de cada 10 fan menys de 100 km. L'enllaç més llarg des dels Països Baixos que funciona en tots dos sentits arriba a 149 km, fins a Alemanya.

La majoria de paquets arriben després d'uns quants salts. Un salt és un pas d'un repetidor al següent. La meitat de tots els anuncis se senten dins de 4 salts, i 9 de cada 10 dins de 8.

Així arribes a la teva ciutat i a la teva regió, i de vegades al país del costat. No xateges amb l'altra punta d'Europa, i això és volgut: les [regions](/guides/settings/) mantenen els missatges locals, cosa que deixa temps d'emissió per a la gent de prop.

## Xifratge i privadesa {#encryption}

Els teus missatges directes van xifrats d'extrem a extrem: només els podeu llegir tu i l'altra persona. D'un paquet, un repetidor només veu una pista d'1 byte sobre el destinatari.

Els canals es xifren amb una clau compartida, així que qui els pot llegir depèn de qui té aquesta clau:

- **Public** ve configurat a tots els companions. La seva clau està publicada, de manera que qualsevol el pot llegir.
- **Els canals hashtag**, com ara `#utrecht`, treuen la clau del seu nom. Qualsevol que en sàpiga el nom s'hi pot unir, així que tracta'ls també com a públics.
- **Els canals privats** fan servir una clau aleatòria que comparteixes tu mateix, per exemple amb un codi QR.

El nom del remitent en un missatge de canal és text pla. Ningú no el comprova, de manera que
qualsevol que tingui la clau pot escriure amb el nom que vulgui. Un missatge directe va signat amb
la clau del remitent, així que en aquest cas saps qui l'ha escrit.

Els anuncis van signats, però no xifrats. Tothom qui estigui a l'abast veu el nom del teu node, i també la seva posició si la comparteixes. Tria un nom que no digui més del que vols.

## La banda de 868 MHz a Europa {#band}

A Europa, MeshCore fa servir una petita part de la banda de 868 MHz, que tothom pot utilitzar sense llicència. Un *preset* és un conjunt de valors de ràdio ja preparat. L'europeu, EU/UK (Narrow), fa servir 869.618 MHz amb un canal de 62.5 kHz. És dins la subbanda 869.40-869.65 MHz, que permet fins a 500 mW e.r.p. Allà un dispositiu pot transmetre com a màxim un 10% del temps. La [part legal de la guia de repetidors](/repeater-guide/#legal) dona els detalls i els límits per país.

Tothom d'una mateixa zona fa servir el mateix preajust; si no, les ràdios no es poden sentir entre elles. Alguns països i regions fan servir una variant: el teu [grup local](/community/) sap quina.

## Per a què ho fa servir la gent {#uses}

- Mantenir-te en contacte en excursions, al mar i en festivals on la xarxa mòbil
  està saturada o no hi és. Això també funciona
  [sense repetidor](/guides/without-a-repeater/).
- Un canal de reserva per a la família o els veïns quan fallen la llum o les
  xarxes mòbils. El 28 d'abril de 2025, Espanya i Portugal es van quedar sense
  llum, en alguns llocs fins a 20 hores. [Quan no hi ha llum durant dies](/guides/power-cut/)
  t'explica què has de preparar abans que passi.
- Un sistema de reserva per a les autoritats locals quan fallen les seves xarxes habituals. A
  Amsterdam, [Waag i l'ajuntament](https://waag.org/en/project/nodenet/)
  ho van provar de desembre de 2025 a maig de 2026, amb 30 nodes MeshCore que
  els veïns tenien a casa.
  A Drenthe, la [regió de seguretat i 2 empreses](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) van posar un
  repetidor a la torre de televisió de Hoogersmilde per provar-ho.
- Xat local amb ràdios que són de qui les fa servir.
- Mantenir en contacte un equip de cerca i rescat on no hi ha xarxa mòbil.
  MeshCore SAR, una app de la comunitat que trobaràs a [Projectes](/projects/), hi afegeix mapes i
  ubicacions compartides.
- Comprovar un lloc remot des de casa. Els repetidors i els nodes sensors informen
  de la tensió de la bateria i d'altres lectures quan els ho demanes.
- Vigilar un sensor. Un node sensor funciona amb el firmware de MeshCore per mesurar
  coses. Guarda un historial de la tensió de la seva bateria. Si hi entres com a administrador,
  t'avisa quan la bateria està baixa. Els avisos per a altres lectures els afegeixes
  amb el teu propi codi.
- Activar o aturar una cosa que és lluny, com ara una bomba. Això ho afegeixes al firmware
  del sensor amb el teu propi codi.
- Experimentar amb la ràdio, les antenes, l'energia solar i el programari de codi obert.

Algunes autoritats estan construint o provant un sistema de reserva basat en MeshCore. Vam comprovar aquests exemples el novembre de 2026.

- El cicló Gabrielle va tallar totes les comunicacions a Tairāwhiti, a Nova Zelanda. El
  setembre de 2025, el servei de gestió d'emergències de la regió va incloure MeshCore entre
  [almenys 6 maneres alternatives de comunicar-se](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  També hi construïa repetidors solars com a columna vertebral de la xarxa.
- El districte alemany de Bad Kissingen
  [construeix una xarxa de text amb MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  per a les autoritats, els serveis d'emergència i els emplaçaments crítics. Els parcs de bombers
  són els primers a connectar-s'hi.
- El consell municipal de Hilversum, als Països Baixos,
  [va aprovar una prova per 34 vots a 1](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  amb un repetidor a la torre de l'ajuntament. El municipi
  [l'avaluarà la tardor de 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 regions de seguretat neerlandeses, que organitzen la resposta a les crisis,
  experimenten amb MeshCore:
  [Limburg del Sud](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  i [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe diu que encara és massa aviat per saber com o quan el podria fer servir.
- A Dalfsen, també als Països Baixos, uns voluntaris
  [fan una prova pilot conjuntament amb els municipis](https://noodnetoverijssel.nl/).
  Primer fan servir la ràdio de veu i, com a segona capa per al text, MeshCore.

Ningú sap si la malla del teu voltant funciona en una emergència.
