---
title: Wat ass MeshCore?
lead: MeshCore schéckt Textmessagen iwwer Funk, vun Node zu Node. Et funktionéiert ouni Internet an ouni Abonnement.
description: MeshCore schéckt Textmessagen iwwer LoRa-Funk, vun Node zu Node, ouni Internet an ouni Abonnement. Node-Typen, Routing, Verschlësselung an d'868-MHz-Band.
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

MeshCore ass gratis Software fir kleng LoRa-Radioen. LoRa ass eng Radiotechnik,
déi kleng Datemengen iwwer grouss Distanzen schéckt, mat ganz wéineg Stroum. E Radio mat MeshCore
heescht *Node*. Du koppels en mat der App op dengem Handy oder Laptop, oder du benotz säin eegenen
Écran a seng Tastatur. Da schéckt en Text u Leit, déi Kilometer wäit ewech sinn. Et ass keen Tuerm, kee Router a kee Provider dertëschent.

D'Software ass Open Source. D'Entwécklung leeft op
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) ënner der MIT-Lizenz.

## Wat MeshCore net ass {#not}

Nei beim Funk? Dat hei sinn d'Saachen, déi d'Leit am dackste vu MeshCore erwaarden, an déi et net mécht.

- **Et ass net den Internet an och keen Telefon.** MeshCore schéckt kuerz Textmessagen,
  ongeféier sou laang wéi eng SMS op dengem Telefon. Keng Stëmm, Fotoen, Videoen
  oder Websäiten, an du kanns keng normal Telefonsnummer erreechen.
- **Et ass keen Noutdéngscht.** Keen Noutdéngscht verspriecht, um Mesh
  nozelauschteren. Mir wëssen, datt de Mesh funktionéiere kann. Ob en an engem
  Noutfall funktionéiert, weess keen.
- **Et ass net direkt, an net iwwerall.** E Message spréngt vu Radio zu
  Radio a kann e puer Sekonnen daueren, oder guer net ukommen. Ob e
  duerchkënnt, hänkt vun de Repeateren ronderëm dech of, vun der Héicht, vu
  Gebaier a vun denger Antenn. E klenge Radio dobannen erreecht dacks keen.
  E Repeater op engem Daach erreecht Kilometer.
- **Et ass keen Déngscht, deen een fir dech bedreift.** Et gëtt keen
  Provider, keen Helpdesk a kee Verspriechen iwwer d'Ofdeckung. De Mesh gëtt
  et do, wou Leit aus der Communautéit Repeateren opgestallt hunn.
- **Net alles dorop ass privat.** Direktmessagen sinn verschlësselt. Mee
  Public an d'Hashtag-Kanäl kann jiddereen liesen, an den Numm vun dengem Node
  an deng gedeelte Positioun gesäit jiddereen a Reechwäit.
  [Observeren](/network/) mellen dat, wat se héieren, op ëffentlech Kaarten.
  D'[Sektioun iwwer d'Verschlësselung](#encryption) erkläert, wat privat bleift.
- **Et ass net onbegrenzt.** Jiddereen an enger Géigend deelt sech ee
  Radiokanal, an d'Reegele fir d'[868 MHz-Band](#band) begrenzen, wéi laang
  all Radio senden dierf. All Message hëlt allen aneren Sendzäit ewech.
  Dofir maache Bots, heefeg Adverts an Testmessagen de Mesh fir jiddereen méi lues.
- **Et ass net Meshtastic.** Meshtastic ass en anere System, deen op
  bal dene selwechte Boards leeft. Déi zwee kënnen net matenee schwätzen.

## De Mesh an enger Minutt {#mesh}

E LoRa-Radio erreecht an enger Stad e puer Kilometer, a vun engem Hiwwel oder Daach aus vill méi wäit. Fir méi wäit ze kommen, ginn d'Radioe Message fireneen weider: dat ass e *Mesh*. Bei MeshCore maachen dat Radioen, déi *Repeateren* heeschen. E Repeater, deen e Message héiert, schéckt en nach eng Kéier, sou kann en eng ganz Regioun duerchqueren.

Kengem gehéiert de Mesh. All Node an all Repeater gehéiert engem aus der Communautéit. De Mesh geet sou wäit wéi hir Repeateren.

## D'Zorte vun Nodes {#roles}

Du wiels, wat fir en Node et gëtt, wann s du MeshCore drop installéiers. Däin éischten Node ass e Companion. Nieft den 3 hei drënner gëtt et och e Sensor-Node, dee Saache moosst: kuck, [fir wat d'Leit e benotzen](#uses).

**Companion.** Däin eegene Radio. Du verbënns en iwwer Bluetooth oder USB mat der MeshCore-App op dengem Telefon oder Laptop; verschiddener hunn en eegene Bildschierm an eng eegen Tastatur. An der App liess a schreifs du. De Companion späichert deng Kontakter a Kanäl, an och d'Messagen, déi ukomm sinn, wärend d'App net verbonnen war. E Companion gëtt keng Message fir anerer weider.

**Repeater.** E Radio, deen héich steet a Message fir jiddereen weiderschéckt. Déi meescht lafe mat Solarenergie. Däin eegene brauchs du nëmmen do, wou de Mesh nach net hikënnt. En huet keng eegen App. Du riichts en iwwer USB an, oder du logges dech mat engem Passwuert an a verwalts en iwwer Funk. De [Repeater-Guide](/repeater-guide/) weist, wéi dat geet.

**Room Server.** E klengt Message-Board um Mesh. Wann s du dech aloggs, kriss du d'Posts, déi s du verpasst hues, wärend s du ausser Reechwäit waars, bis zu de leschten 32. En hält se nëmmen am Späicher, also läscht e Restart oder e Stroumausfall se. Eng lokal Grupp benotzt esou ee fir Ukënnegungen.

## Wéi e Message säi Wee fënnt {#routing}

All Node huet e geheime Schlëssel an en ëffentleche Schlëssel. Den ëffentleche Schlëssel ass seng Identitéit. E Node mellt sech mat engem *Advert*: engem signéierte Paket mat sengem Numm an, wann s du dat wëlls, senger Positioun. Een erschéngt an denge Kontakter, nodeems ee vu sengen Adverten dech erreecht huet, oder wann s du säi QR-Code scanns. An der App gëtt et e Knäppchen, fir däin eegenen ze schécken.

Däin éischte Message un e Kontakt geet als *Flood* eraus. All Repeater, deen en
héiert, gëtt en eng Kéier weider an hänkt ënnerwee seng eege kuerz ID drun. D'Äntwert
bréngt dës Lëscht vun IDen zréck. Vun do u follegen deng Messagen un dee Kontakt
dem gespäicherte Wee, an nëmmen d'Repeateren op deem Wee senden. Wann de Wee
ofbrécht, mécht d'App nees e Flood. All Richtung huet hiren eegene Wee, dofir
kënnen deng Messagen an d'Äntwerten iwwer aner Repeateren goen.

Den Empfänger bestätegt all Direktmessage, an deng App markéiert en dann als ugekomm. Heiansdo geet nëmmen d'Bestätegung um Réckwee verluer. Déi aner Persoun huet däi Message scho gelies, während deng App nach waart.

Messagen un e Kanal hunn keng eenzeg Adress, dofir ginn se ëmmer als Flood eraus. Keen
bestätegt se: du gesäis net, wien eng kritt huet, an en Node ausser Reechwäit verpasst
se fir ëmmer. Nëmmen e [Room Server](#roles) behält Posts fir spéider.

Repeateren erënnere sech un dat, wat se viru Kuerzem weiderginn hunn, a verwerfe Kopien, déi
nach eng Kéier iwwer en anere Wee ukommen. E Message ka bis zu 64 Repeateren passéieren, oder 32, wann de Preset 2-Byte-IDe
benotzt.

## Wéi wäit e Message kënnt {#reach}

Observer sinn Nodes, déi dat, wat se héieren, un [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) mellen. Hir Meldunge weisen, wéi wäit Messagen an der Praxis kommen. Dës Zuele si vum 25. Dezember 2026.

D'Observer hunn a 24 Stonne ronn 590.000 verschidde Pakete héieren, aus 38 Länner. Eleng um Kanal Public hunn d'Leit an der Woch dovir tëscht 7.500 an 9.500 Messagen den Dag geschriwwen.

Déi meescht Verbindunge si kuerz. Méi wéi d'Hallschent vun de Verbindungen tëscht 2 Nodes ass méi kuerz wéi 20 km, an 9 vun 10 si méi kuerz wéi 100 km. Déi längst Verbindung aus Holland, déi a béid Richtunge funktionéiert, geet 149 km wäit, bis an Däitschland.

Déi meescht Pakete kommen no e puer Hops un. En Hop ass ee Schrëtt vun engem Repeater bei deen nächsten. D'Hallschent vun allen Adverts gëtt bannent 4 Hops héieren, an 9 vun 10 bannent 8.

Du erreechs also deng Stad an deng Regioun, an heiansdo d'Nopeschland. Du chatts net mam aneren Enn vun Europa, an dat ass gewollt: [Regiounen](/guides/settings/) halen d'Messagë lokal, sou bleift Sendezäit fir d'Leit an der Géigend.

## Verschlësselung a Privatsphär {#encryption}

Deng Direktmessage si vun Enn zu Enn verschlësselt: nëmmen du an déi aner Persoun kënnen se liesen. Fir wien e Paket ass, gesäit e Repeater nëmmen als Hiweis vun 1 Byte.

Kanäl si mat engem gemeinsame Schlëssel verschlësselt. Wien se liese kann, hänkt also dovun of, wien dee Schlëssel huet:

- **Public** ass op all Companion agestallt. Säi Schlëssel ass publizéiert, also ka jiddereen e liesen.
- **Hashtag-Kanäl**, wéi `#utrecht`, huelen hire Schlëssel aus hirem Numm. Jiddereen, deen den Numm kennt, ka matmaachen, dofir behandel se och als ëffentlech.
- **Privat Kanäl** benotzen en zoufällege Schlëssel, deen s du selwer deels, zum Beispill als QR-Code.

Den Numm vum Sender an enger Kanalmessage ass bloussen Text. Näischt kontrolléiert en, dofir
kann jiddereen, deen de Schlëssel huet, ënner egal wéi engem Numm schreiwen. Eng Direktmessage ass mam Schlëssel
vum Sender signéiert, do weess de also, wien se geschriwwen huet.

Adverte si signéiert, awer net verschlësselt. Den Numm vun dengem Node, a seng Positioun, wann s du se deels, gesäit jiddereen a Reechwäit. Wiel en Numm, dee net méi verréit, wéi s du wëlls.

## De Band vun 868 MHz an Europa {#band}

An Europa benotzt MeshCore e klengen Deel vum 868 MHz-Band, dat jiddereen ouni Lizenz benotze kann. E *Preset* ass e fäerdege Saz vu Radio-Wäerter. Deen europäeschen, EU/UK (Narrow), benotzt 869.618 MHz mat engem 62.5 kHz breede Kanal. E läit am Ënnerband 869.40-869.65 MHz, dat bis zu 500 mW e.r.p. erlaabt. Do däerf en Apparat héchstens 10% vun der Zäit senden. De [legalen Deel vum Repeater-Guide](/repeater-guide/#legal) gëtt d'Detailer an d'Limitte pro Land.

Jiddereen an enger Regioun benotzt de selwechte Preset, soss kënnen d'Radioe sech net héieren. Verschidde Länner a Regioune benotzen eng Variant: deng
[lokal Grupp](/community/) weess, wéi eng.

## Wofir d'Leit et benotzen {#uses}

- A Kontakt bleiwen op Wanderungen, um Mier an op Festivaler, wou d'Mobilnetz
  iwwerlaascht ass oder feelt. Dat geet och
  [ouni Repeater](/guides/without-a-repeater/).
- E Reservekanal fir d'Famill oder d'Noperen, wann de Stroum oder d'Mobilnetz
  ausfält. Den 28. Abrëll 2025 haten Spuenien a Portugal kee Stroum, op e puer Plazen
  bis zu 20 Stonnen. [Wann de Stroum deeglaang ewech ass](/guides/power-cut/)
  weist, wat s du virdrun astells.
- Eng Reserve fir lokal Autoritéiten, wann hir gewéinlech Netzer ausfalen. Zu
  Amsterdam hunn [d'Waag an d'Stad](https://waag.org/en/project/nodenet/)
  dat vum Dezember 2025 bis Mee 2026 getest, mat 30 MeshCore-Noden, déi
  Awunner doheem haten.
  An Drenthe hunn d'[Sécherheetsregioun an 2 Firmen](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) e
  Repeater op den TV-Tuerm vun Hoogersmilde gesat, fir et ze testen.
- Lokale Chat op Radioen, déi de Leit selwer gehéieren.
- Eng Sich- a Rettungsequipe a Kontakt halen, wou et kee Mobilnetz gëtt.
  MeshCore SAR, eng App aus der Communautéit op [Projeten](/projects/), bréngt Kaarten
  a gedeelte Positiounen derbäi.
- Vun doheem aus eng ofgeleeë Plaz kontrolléieren. Repeateren a Sensor-Noden mellen
  hir Batteriespannung an aner Moosswäerter, wann s du dono frees.
- E Sensor iwwerwaachen. E Sensor-Node leeft mat der MeshCore-Firmware fir
  Miessungen. En hält eng Historik vu senger Batteriespannung. Wann s du dech als Admin
  aloggs, warnt en dech, wann d'Batterie eidel gëtt. Warnunge fir aner Moosswäerter
  setz du mat dengem eegene Code derbäi.
- Eppes wäit ewech schalten, zum Beispill eng Pompel. Dat setz du mat dengem
  eegene Code an d'Sensor-Firmware derbäi.
- Experimentéiere mat Funk, Antennen, Solarenergie an Open-Source-Software.

Verschidden Autoritéite bauen oder testen e Backup op Basis vu MeshCore. Mir hunn dës
Beispiller am November 2026 nogekuckt.

- Den Zyklon Gabrielle huet zu Tairāwhiti, an Neiséiland, all Kommunikatioun ofgeschnidden. Am
  September 2025 huet d'Katastrophemanagement vun der Regioun MeshCore
  [als eng vu mindestens 6 Reservemanéiere fir ze kommunizéieren](https://www.scoop.co.nz/stories/AK2509/S00669.htm) genannt.
  Et war och dobäi, Solar-Repeateren als Réckgrat opzebauen.
- De däitsche Landkrees Bad Kissingen
  [baut en Textnetz op MeshCore op](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html),
  fir Autoritéiten, Noutdéngschter a kritesch Plazen. D'Pompjeescasernen
  ginn als éischt ugeschloss.
- De Gemengerot vun Hilversum, an den Nidderlanden, huet
  [mat 34 zu 1 fir en Test gestëmmt](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien),
  mat engem Repeater um Tuerm vum Stadhaus. D'Gemeng
  [evaluéiert en am Hierscht 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 nidderlännesch Sécherheetsregiounen, déi d'Reaktioun op eng Kris organiséieren,
  experimentéiere mat MeshCore:
  [Südlimburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  an [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe seet, et wier ze fréi fir ze soen, wéi oder wéini et MeshCore kéint asetzen.
- Zu Dalfsen, och an den Nidderlanden,
  [féiere Fräiwëlleger e Pilotprojet zesumme mat de Gemengen](https://noodnetoverijssel.nl/).
  Si setzen an éischter Linn op Sprechfunk a benotzen MeshCore als zweet Schicht fir Text.

Ob de Mesh bei dir an engem Noutfall funktionéiert, weess keen.
