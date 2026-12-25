---
title: Wat is MeshCore?
lead: MeshCore stjoert tekstberjochten oer de radio, fan node nei node. It wurket sûnder ynternet en sûnder abonnemint.
description: MeshCore stjoert tekstberjochten fia LoRa-radio, fan node nei node, sûnder ynternet of abonnemint. Soarten nodes, routing, fersifering en de 868 MHz-bân.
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

MeshCore is fergese software foar lytse LoRa-radio's. LoRa is in radiotechnyk
dy't lytse hoemannichten data oer grutte ôfstannen ferstjoert, mei hiel min stroom. In radio mei MeshCore
hjit in *node*. Keppelst him oan de app op dyn telefoan of laptop, of hat er in eigen
skerm en toetseboerd, dan stjoerst dêrmei tekst nei minsken dy't kilometers fier fuort binne. Der sit gjin mast, router of provider tusken.

De software is iepen boarne. De ûntwikkeling bart by
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore), ûnder de
MIT-lisinsje.

## Wat MeshCore net is {#not}

Bist nij yn de radiowrâld? Dit binne de dingen dy't minsken it faakst fan MeshCore
ferwachtsje, en dy't it net docht.

- **It is net it ynternet of in telefoan.** MeshCore stjoert koarte tekstberjochten,
  sawat sa lang as in sms op dyn telefoan. Gjin spraak, foto's, fideo
  of websites, en do kinst gjin gewoan telefoannûmer berikke.
- **It is gjin needtsjinst.** Gjin needtsjinst belooft om op de mesh
  te harkjen. Wy witte dat de mesh wurkje kin. Oft er wurket by in
  need, dat wit nimmen.
- **It is net direkt, en net oeral.** In berjocht springt fan radio nei
  radio en kin in pear sekonden duorje, of hielendal net oankomme. Oft it
  trochkomt, hinget ôf fan de repeaters om dy hinne, fan hichte, gebouwen en dyn
  antenne. In lytse radio binnendoar berikt faak nimmen. In repeater op in dak
  berikt kilometers fier.
- **It is gjin tsjinst dy't immen foar dy fersoarget.** Der is gjin provider, gjin
  helpdesk en gjin dekkingsbelofte. De mesh bestiet dêr't minsken út de
  mienskip repeaters pleatst hawwe.
- **Net alles derop is privee.** Direkte berjochten binne fersifere, mar
  Public en de hashtag-kanalen kin elkenien lêze. De namme fan dyn node
  en dyn dielde posysje binne sichtber foar elkenien binnen berik.
  [Observers](/network/) jouwe wat se hearre troch oan publike kaarten. De
  [seksje oer fersifering](#encryption) leit út wat privee bliuwt.
- **It is net ûnbeheind.** Elkenien yn in gebiet dielt ien radiokanaal, en
  de regels foar de [868 MHz-bân](#band) beheine hoe lang elke radio stjoere mei.
  Elk berjocht nimt stjoertiid ôf fan alle oaren. Bots, faak útstjoerde adverts
  en testberjochten meitsje de mesh dêrom stadiger foar elkenien.
- **It is net Meshtastic.** Meshtastic is in oar systeem dat op
  sawat deselde boerden draait. De twa kinne net mei-inoar prate.

## De mesh yn in minút {#mesh}

Ien LoRa-radio berikt yn in stêd in pear kilometer, en folle fierder fan in
heuvel of in dak. Om fierder te kommen, jouwe radio's berjochten foar elkoar
troch: dat is in *mesh*. Yn MeshCore dogge radio's dy't *repeaters* hjitte
dat trochjaan. Heart in repeater in berjocht, dan stjoert er it opnij út. Sa
kin it berjocht in hiele regio oerstekke.

Nimmen is eigner fan de mesh. Elke node en elke repeater heart by ien út de
mienskip. De mesh rikt sa fier as harren repeaters.

## De soarten nodes {#roles}

Do kiest hokker soarte node it wurdt asto der MeshCore op ynstallearrest. Dyn earste node is in companion. Njonken de 3 hjirûnder is der de sensornode, dy't dingen mjit: sjoch [wêr't minsken him foar brûke](#uses).

**Companion.** Dyn eigen radio. Do koppelst him oer Bluetooth of USB oan de
MeshCore-app op dyn telefoan of laptop; guon hawwe in eigen skerm en
toetseboerd. Yn de app lêst en typest do. De companion bewarret dyn kontakten
en kanalen, en de berjochten dy't oankamen wylst de app net ferbûn wie. In companion jout gjin berjochten foar oaren troch.

**Repeater.** In radio dy't heech stiet en berjochten foar elkenien trochjout.
De measte rinne op sinne-enerzjy. Do hast allinnich in eigen repeater nedich
dêr't de mesh noch net komt. Hy hat gjin eigen app. Do stelst him yn oer USB,
of do logst yn mei in wachtwurd en behearst him oer de radio. Yn de
[repeater-hantlieding](/repeater-guide/) lêsto hoe.

**Room server.** In lyts prikboerd op de mesh. As do ynlogst, krijst de
berjochten dy'tst mist hast wylst do bûten berik wiest, oant de lêste 32. Hy
bewarret se allinnich yn it ûnthâld, dus in herstart of in stroomûnderbrekking
wisket se. In pleatslike groep brûkt der ien foar oankundigingen.

## Hoe't in berjocht syn wei fynt {#routing}

Elke node hat in geheime kaai en in iepenbiere kaai. De iepenbiere kaai is syn identiteit. In node
kundiget him oan mei in *advert*: in ûndertekene pakket mei syn namme en, as do dat
wolst, syn posysje. Ien ferskynt yn dyn kontakten as ien fan syn adverts dy
berikt hat, of as do syn QR-koade scanst. Yn de app sit in knop om dyn eigen advert te stjoeren.

Dyn earste berjocht oan in kontakt giet der as *flood* út. Elke repeater dy't it heart, jout it ien kear troch en foeget ûnderweis syn eigen koarte ID ta. It antwurd bringt dy list mei ID's werom. Fan dan ôf folgje dyn berjochten oan dat kontakt it fêstleine paad, en allinnich de repeaters dêrop stjoere. Brekt it paad, dan stjoert de app wer in flood. Elke rjochting hat in eigen paad, dus dyn berjochten en de antwurden kinne lâns oare repeaters gean.

De ûntfanger befêstiget elk direkt berjocht, en dyn app markearret it dan as oankommen. Soms giet allinnich de befêstiging ferlern op de weromwei. De oar hat dyn berjocht al lêzen wylst dyn app noch wachtet.

Berjochten oan in kanaal hawwe gjin inkeld adres, dus se geane altyd as flood. Nimmen
befêstiget se: do sjochst net wa't it ûntfongen hat, en in node bûten berik mist
it foargoed. Allinnich in [room server](#roles) bewarret berjochten foar letter.

Repeaters ûnthâlde wat se koartlyn trochjûn hawwe en smite kopyen fuort dy't oer in oare rûte wer oankomme. In berjocht kin oer maksimaal 64 repeaters gean, of 32 as de preset 2-byte-ID's brûkt.

## Hoe fier komt in berjocht {#reach}

Observers binne nodes dy't melde wat se hearre oan [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Harren meldingen litte sjen hoe fier berjochten yn de praktyk komme. Dizze sifers binne fan 25 desimber 2026.

Observers hearden likernôch 590.000 ferskillende pakketten yn 24 oeren, út 38 lannen. Allinnich al yn it kanaal Public skreaunen minsken yn de wike dêrfoar 7.500 oant 9.500 berjochten deis.

De measte ferbiningen binne koart. Mear as de helte fan de ferbiningen tusken 2 nodes is koarter as 20 km, en 9 fan de 10 binne koarter as 100 km. De langste ferbining út Nederlân wei dy't beide kanten op wurket, komt 149 km fier, oant yn Dútslân.

De measte pakketten komme nei in pear hops oan. In hop is ien stap fan de iene repeater nei de folgjende. De helte fan alle adverts wurdt binnen 4 hops heard, en 9 fan de 10 binnen 8.

Do berikst dus dyn stêd en dyn regio, en soms it buorlân. Do chatst net mei de oare kant fan Europa, en dat is mei opsetsin: [regio's](/guides/settings/) hâlde berjochten lokaal, en dat lit stjoertiid oer foar minsken yn de buert.

## Fersifering en privacy {#encryption}

Dyn direkte berjochten binne fan ein ta ein fersifere: allinnich do en de oare
persoan kinne se lêze. In repeater sjocht foar wa't in pakket is allinnich as
in hint fan 1 byte.

Kanalen binne fersifere mei in dielde kaai. Wa't se lêze kin, hinget dus ôf
fan wa't dy kaai hat:

- **Public** stiet op elke companion klear. De kaai is iepenbier, dus
  elkenien kin it lêze.
- **Hashtag-kanalen**, lykas `#utrecht`, helje harren kaai út harren namme.
  Elkenien dy't de namme wit, kin meidwaan. Sjoch se dus ek as iepenbier.
- **Privee kanalen** brûke in willekeurige kaai dy'tst sels dielst,
  bygelyks as QR-koade.

De namme fan de stjoerder yn in kanaalberjocht is gewoane tekst. Neat kontrolearret him, dus elkenien mei de kaai kin ûnder elke namme skriuwe. In direkt berjocht is ûndertekene mei de kaai fan de stjoerder, dus dêr witsto wa't it skreaun hat.

Adverts binne ûndertekene, mar net fersifere. De namme fan dyn node, en syn
posysje as do dy dielst, sjocht elkenien binnen berik. Kies in namme dy't net
mear seit as do wolst.

## De 868 MHz-bân yn Europa {#band}

Yn Europa brûkt MeshCore in lyts part fan de 868 MHz-bân dat elkenien sûnder fergunning brûke mei. In *preset* is in klearmakke set radiowearden. De Europeeske, EU/UK (Narrow), brûkt 869.618 MHz mei in kanaal fan 62.5 kHz. Dy leit yn de subbân 869.40-869.65 MHz, dy't oant 500 mW e.r.p. talit. In apparaat mei dêr op syn heechst 10% fan de tiid stjoere. It [juridyske part fan de repeatergids](/repeater-guide/#legal) hat de details en de grinzen per lân.

Elkenien yn in gebiet brûkt deselde preset, oars kinne de radio's elkoar net
hearre. Guon lannen en regio's brûke in fariant: dyn
[pleatslike groep](/community/) wit hokker.

## Wêr't minsken it foar brûke {#uses}

- Kontakt hâlde by kuiertochten, op see en op festivals dêr't it mobile netwurk
  oerbelêste is of ûntbrekt. Dat wurket ek
  [sûnder repeater](/guides/without-a-repeater/).
- In reservekanaal foar famylje of buorlju as stroom of mobile netwurken
  útfalle. Op 28 april 2025 foel yn Spanje en Portugal de stroom út, op guon
  plakken oant 20 oeren. [As de stroom dagenlang út is](/guides/power-cut/)
  lit sjen wat'st ynstelst foardat dat bart.
- In reserve foar pleatslike oerheden as harren gewoane netwurken útfalle. Yn
  Amsterdam testen [Waag en de stêd](https://waag.org/en/project/nodenet/)
  dat fan desimber 2025 oant maaie 2026, mei 30 MeshCore-nodes dy't
  bewenners thús hiene.
  Yn Drinte pleatsten de [feiligensregio en 2 bedriuwen](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) in
  repeater op de tv-toer by Hoogersmilde om it te testen.
- Pleatslik petearjen op radio's dy't minsken sels hawwe.
- In sykje-en-rêdingsploech yn kontakt hâlde dêr't gjin mobyl netwurk is.
  MeshCore SAR, in mienskipsapp op [Projekten](/projects/), foeget kaarten en
  dielde lokaasjes ta.
- In plak fier fuort fan hûs út kontrolearje. Repeaters en sensornodes jouwe
  harren batterijspanning en oare mjittingen troch as do dêrom freegest.
- In sensor yn 'e gaten hâlde. In sensornode draait de firmware fan MeshCore
  foar it mjitten fan dingen. Hy hâldt in skiednis fan syn batterijspanning by.
  Log yn as admin, dan warskôget er dy as de batterij leech rint. Warskôgingen
  foar oare mjittingen foegest ta mei dyn eigen koade.
- Wat fier fuort yn- of útskeakelje, lykas in pomp. Dat foegest ta oan de
  sensorfirmware mei dyn eigen koade.
- Eksperimintearje mei radio, antennes, sinne-enerzjy en iepenboarnesoftware.

Guon oerheden bouwe of teste in reservesysteem mei MeshCore. Wy hawwe dizze
foarbylden yn novimber 2026 kontrolearre.

- Sykloan Gabrielle snie yn Tairāwhiti, Nij-Seelân, alle kommunikaasje ôf. Yn
  septimber 2025 neamde it rampebehear fan de regio MeshCore
  [ien fan teminsten 6 reservewizen om te kommunisearjen](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  It boude ek oan repeaters op sinne-enerzjy as rêchbonke.
- It Dútske distrikt Bad Kissingen
  [bout in tekstnetwurk op MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  foar oerheden, hulptsjinsten en krityske lokaasjes. De brânwachtkazernes
  slute earst oan.
- De gemeenteried fan Hilversum, yn Nederlân,
  [stimde mei 34 tsjin 1 foar in proef](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  mei in repeater op de toer fan it riedhûs. De gemeente
  [evaluearret de proef yn de hjerst fan 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 Nederlânske feilichheidsregio's, dy't de oanpak fan in krisis organisearje,
  eksperimintearje mei MeshCore:
  [Súd-Limburch](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  en [Drinte](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Neffens Drinte is it te betiid om te sizzen hoe of wannear't de regio it brûke kin.
- Yn Dalfsen, ek yn Nederlân,
  [draaie frijwilligers in pilot tegearre mei de gemeenten](https://noodnetoverijssel.nl/).
  Se brûke earst spraakradio en MeshCore as twadde laach foar tekst.

Oft de mesh by dy yn 'e buert yn in needgefal wurket, dat wit nimmen.
