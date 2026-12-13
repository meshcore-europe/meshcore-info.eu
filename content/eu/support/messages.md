---
title: Mezuak ez dira iristen
lead: Mezu bat bidaltzen duzu, eta beste aldeak ez du inoiz jasotzen. Jakin ezazu mezu zuzena den ala kanal batekoa, eta egiaztatu mota horren kausak.
description: MeshCore mezuak ez dira iristen? Egiaztatu kontaktuak bi aldeetan, errepikagailuen eskualdeak, kanalaren izena eta gakoa, eta zure nodoaren irismena. 1.19.0 firmwarearekin egiaztatua.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-13'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Orri honek MeshCore 1.19.0 firmwarea hartzen du oinarri. Lehenik, egiaztatu zure
nodoak beste nodorik ikusten duen. Ez badu ikusten, hasi
[ez dago nodorik edo kontakturik](/support/no-nodes/) orrian.

## Mezu zuzen bat ez da iristen {#direct}

**Zuk bestea kontaktu gisa izan behar duzu, eta hark zu.** Nodo batek ezagutzen ez duen
norbaiten mezua baztertu egiten du, eta ez dio bidaltzaileari ezer esaten. Bidali flood
iragarki bat, eta eskatu besteari ere bat bidaltzeko. Orduan zu haren zerrendan
agertuko zara, eta hura zurean.

**Kontaktu zaharrek funtzionatzen dute, berriek inoiz ez.** Lehen mezua flood
moduan zabaltzen da. Eskualde bat badarama, errepikagailu batek eskualde hori
duenean bakarrik bidaltzen du aurrera. Eskualderik gabekoa pasatzen da,
errepikagailuak horiek blokeatzen ez baditu. Hurrengo mezuek ikasitako bide bati
jarraitzen diote, eta eskualde-egiaztapen batek ere ez du bide hori geldiarazten.
Galdetu zure [tokiko taldeari](/community/) inguruko errepikagailuek zer
eskualde dituzten, eta begiratu [zure eremuko ezarpenak](/guides/settings/#traffic).

**Mezua iristen da, baina berrespena ez.** Besteak zure mezua irakurri du, eta
zure aplikazioak itxaroten jarraitzen du. Itzulerako bidea joanekoa baino
ahulagoa izan daiteke. Lehen mezu batean, hartzailearen aplikazioak berrespena
flood moduan zabaltzen du bere eskualdean. Zure eskualdea eta harena desberdinak badira,
eta ez badago biak dituen errepikagailurik, berrespena ez zaizu inoiz iristen.
Adostu eskualde bakarra zure kontaktuarekin, edo galdetu zure
[tokiko taldeari](/community/) zein erabili.

**Lehen funtzionatzen zuen, eta gelditu egin da.** Kontaktu ezagun baterako mezu
batek ikasitako bideari jarraitzen dio. Bide horretako errepikagailu bat desagertzen
denean, mezua bidean galtzen da. Berrezarri kontaktu horretarako bidea
aplikazioan. Horrela, hurrengo mezua flood moduan zabalduko da eta bide berri bat
aurkituko du.

## Kanal bateko mezu bat ez da iristen {#channel}

**Besteak duen kanal bera erabiltzen duzu.** Kanal bat izen bat eta gako bat da. `#nl`
bezalako traola-kanal batean, gakoa izenetik ateratzen da. Beraz, izen berak
kanal bera ematen du. Egiaztatu idazkera, `#` barne. Kanal pribatu batean, besteak
duen gako bera behar duzu. [Kanalak aurkitu](/guides/channels/) orrian zure
herrialdean entzuten diren kanalak ikusiko dituzu, beren gakoekin.

**Zure inguruko errepikagailuek kanalaren eskualdea dute.** Kanal bateko mezua
beti flood moduan zabaltzen da. Eskualde bat badarama, eskualde hori ez duen
errepikagailu batek ez du aurrera bidaltzen, goiko lehen mezu zuzenean bezala.
Eskualderik gabe pasatzen da, errepikagailuak horiek blokeatzen ez baditu.

## Zure mezua ez da irteten {#reach}

Besteek idazten dutena irakurtzen duzu, eta inork ez dizu erantzuten. Beraz, zure
preseta zuzena da: oker batekin ez zenuke ezer entzungo.

**Ikusi errepikagailu batek entzun zaituen.** Aplikazioak zenba dezake zenbat
aldiz entzun duen zure nodoak errepikagailu bat zure mezua aurrera bidaltzen.
Hala gertatu bada, zure ondoko errepikagailu batek du zure mezua. Horrek ez du
ezer esaten hartzaileari buruz. Mezu zuzen batek hartzailearen berrespena jasotzen
du. Kanal bateko mezu batek inoiz ez.

**Errepikagailu bat zuregana iristen da, baina zu ez zara harengana iristen.** Goian
dagoen eta antena ona duen errepikagailu bat nodo txiki batera iristen da. Aldiz, nodo
horren seinalea ahulegia da han zarataren gainetik entzuteko. Zure kontaktu-zerrendako
errepikagailu bat ez dago beti irismenean: errepikagailuek iragarkiak aurrera
bidaltzen dituzte, lehenespenez 8 jauzi arte. [Mapetan](/map/) ikusiko duzu non
dauden errepikagailuak. Atera nodoa kanpora edo eraman leiho altu batera, eta
egiaztatu antena torlojuz lotuta dagoela. Eraikitzaileek diotenez, 868 MHz-erako
saltzen diren antena batzuk 915 MHz-erako eginda daude. Ikusi
[antena-gida](/guides/antenna/).
[Egin bidearen trazaketa](/support/reach-repeater/#ping) zein jauzi den ahula ikusteko.

**Zure mezuek ez dute eskualderik.** Companion berri batek ez du eskualderik
ezarrita. Eremu askotan, errepikagailuak eskualderik gabeko mezuak baztertzeko
ezartzen dituzte, berehala edo jauzi kopuru baten ondoren. Zure nodoak ez ditu
jasotzen dituenak eskualdearen arabera iragazten, eta beraz besteenak irakurtzen
jarraitzen duzu. Galdetu zure [tokiko taldeari](/community/) zer eskualde ezarri.

**Bide-hash luzeagoak ezarri dituzu.** 1.13 edo zaharragoa den firmwarea duten
errepikagailuek 2 edo 3 byteko bide-hasha duten mezuak baztertzen dituzte.
Ezarri berriro 1 bytera aplikazioaren ezarpen esperimentaletan, eta bidali
berriro.

**Aplikazioak 10 dBm erakusten ditu Heltec V4 batean.** Hori zuzena da, beraz ez
igo: plakako anplifikadoreak 22 dBm ingurura eramaten du.

**Oraindik trabatuta?** Galdetu zure [tokiko taldeari](/community/), edo ikusi
beste [arazoak](/support/).
