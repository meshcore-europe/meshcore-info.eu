---
title: Maach de Mesh méi robust
lead: Ass de Mesh bei dir lues oder voller Müll? Fann eraus, wourun et läit, schalt d'Repeater-Astellung an, déi et stoppt, a so denger lokaler Grupp Bescheed.
description: 'Floods a Spam op engem MeshCore-Mesh: wéi s du all Aart erkenns, wéi eng Repeater-Astellung hëlleft, wéi s du e Flood gesäis a wéi s du seng Quell fënns.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '24d9791e'
  seeded: '2026-12-18'
  fields: {title: '33ec7ac8', lead: '780da19b', description: '1826e5e8'}
  sections: ['68ca5d36', 'c4df52b3', 'e6451420', 'f4cc9cad', '85eed9f2', 'e9193e3e', 'a3cc1a5d', '3e3554f1', '036abbc7', 'f348e208']
  blocks: ['68ca5d36', 'c9cfbe6c', 'bcb31992', 'de7f60e4', '1fa88772', '3f7df4cf', '25f34d1d', 'c3c3ea52', 'ade4303a', 'ca345747', '2bcea703', '871a7661', '2690aacf', 'a4aec3a1', 'd6da27c6', 'e8405458', 'f9150ee6', '0a314e18', '4b03ccd5', 'ff5fffa6', '695adde7', 'eba5a5b5', '836e0bac', '3497c5e8', '71c78fa1', 'a56b38b3', '6a315252', '7c84dc56', '682e08e6', '258d7a27', '67ef8637', '53af1400', '0dbebf97', 'ac0dca3c', '2d049f37', '9f055f50', 'ae90facc']
---

Kommen Noriichten ze spéit oder guer net un? Fëllt Public sech mat Müll? Dat
ass e Flood: méi Traffic, wéi de Mesh packt, aus Versinn oder mat Absicht
geschéckt. Sich dat, wat s du gesäis, an den Tabellen hei drënner. All Rei nennt
d'Astellung, déi et stoppt. Schalt se op dengem Repeater an, dem Node, deen
Noriichte weiderleet. So duerno denger [lokaler Grupp](/community/) Bescheed,
fir datt d'Repeatere ronderëm dech datselwecht maachen. All Repeater, deen e
Flood verwerft, léisst Sendezäit fir all déi aner fräi.

## Floods aus Versinn {#mistake}

E Flood aus Versinn kënnt vun engem Node, deem säi Besëtzer net weess, datt
en ee verursaacht. En hält op, soubal de Besëtzer et weess. An den Tabellen hei
drënner ass en Advert de Gréiss, deen e Node schéckt, fir datt anerer en
fannen.

D'Astellungen an den Tabelle baséieren op deem, wat d'Firmware mécht. Nach net
all Astellung huet op engem richtege Mesh e Flood gestoppt.

{{< callout type="warning" >}}
E puer Astellungen op dëser Säit brauchen d'DMC-Firmware. De Standard-**MeshCore**
1.19.0 huet Regiounen, d'Hop-Limitten `flood.max.*`, d'Loop-Erkennung an den
Duty Cycle. De Paketfilter kënnt mat der **DMC-Firmware** vun
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Dat sinn
d'Reegelen, mat deenen däi Repeater Schrott ewechgeheit. Duty-Cycle-Gating an de
Companion-Filter kommen och mat där Firmware. Dës Säit baséiert op dem DMC-Dev-Build
1.19.0.1 vum 5. Dezember 2026 (`99e4f96`). D'Säit iwwer de
[Paketfilter](/guides/filter/#firmware) seet dir, wou s du se kriss.
{{< /callout >}}

| Wat s de gesäis | Wat et ass | Wat hëlleft |
| --- | --- | --- |
| Ufroen u Repeatere vun engem Node, Dag an Nuecht, an e Mesh, deen deeglaang lues bleift | Eng Hausautomatioun oder e Bot, deen d'Repeatere ze dacks no hirem Status freet | `filter on`. De Paketfilter léisst dann 5 Ufroen d'Minutt duerch. So dem Besëtzer Bescheed. |
| Déiselwecht Zort Noriicht op engem Kanal, all Minutt | E Bot, deen ze dacks postt | [Spär de Kanal](/guides/filter/#channel) oder [brems de Sender](/guides/filter/#sender). So dem Besëtzer Bescheed. |
| Onliesbar Noriichten op Public an op anere Kanäl | En Node mat futtisser Firmware oder falsche Funkastellungen | `filter malformed on` gehäit se op Public ewech. So dem Besëtzer Bescheed. |
| Den Advert vun engem Node all puer Minutten | En Node, deen esou agestallt ass, datt en ze dacks Adverten schéckt | `filter advert 24` léisst den Advert vun all Node eemol den Dag duerch. `set flood.max.advert 3` hält Adverten bannent 3 Hops. |
| Noriichte vu wäit ewech, mat Regiounen, déi net heihinner gehéieren | Eng Bréck, déi Meshen iwwer den Internet verbënnt | `set flood.max.unscoped 1`, a setz däi Repeater nëmmen an d'[Regiounen, déi en ofdeckt](/guides/settings/#traffic). |
| Déiselwecht Noriicht kënnt ëmmer erëm duerch, mat der ID vun dengem Repeater méi wéi eemol an hirem Wee | E Repeater, deen Pakete verännert a weiderschéckt, sou datt se an enger Schleef lafen | D'Loop-Erkennung leeft standardméisseg op `minimal`. `set loop.detect moderate` gehäit eng Schleef méi fréi ewech. |

## Floods mat Absicht {#purpose}

Verschidde Floods si Spam: Müll, deen ee mat Absicht schéckt, fir de Mesh
zouzestoppen. De Sender wiesselt Nimm, Schlësselen a Pathen, dofir stoppt keng
eenzeg Regel de Flood.

| Wat s de gesäis | Wat et ass | Wat hëlleft |
| --- | --- | --- |
| Vill nei Nodes mat zoufällegen Nimm, all mat engem neie Schlëssel | Gefälschten Adverten | `filter rate 04 5 60` léisst 5 Adverten d'Minutt duerch. `filter advert` hëlleft net: all Advert kënnt vun engem [neie Schlëssel](#forged). |
| Noriichte mat onliesbarem Text vun erfonnte Sender, dacks méi wéi ee Joer zréckdatéiert | Kanal-Spam | `filter malformed on` gehäit se op Public ewech. `filter age 60` gehäit déi mat engem alen Datum op Public an op [iwwerwaachte Kanäl](/guides/filter/#settings) ewech, an och déi mat engem Datum an der Zukunft. |
| Bis zu 200 Direktmessagen d'Minutt un Nodes, déi et net gëtt, a keng Bestätegungen zréck | E Flood vun Direktmessagen | `filter rate 02 5 60`. Deng App weist dës Noriichten net, en Observer awer schonn. |
| Rafale vun Ufroen vun engem Node u Dosende vun aneren | Ufro-Spam | Mat `filter on` léisst de Paketfilter 5 Ufroen d'Minutt duerch. |
| Eng Noriicht kënnt 10 bis 20 Minutte méi spéit erëm, mat bal deemselwechte Wee | Replay: eng Kopie, déi een nach eemol schéckt | E Repeater verhält sech déi lescht 160 Paketen, déi e gesinn huet. Op engem volle Mesh kënnt eng spéider Kopie dofir nees duerch. `filter age` gehäit eng Gruppennoriicht ewech, déi méi al ass, wéi s du erlaabs. |
| Noriichte vu Public, déi een ënner engem erfonnte Sender nach eemol schéckt, heiansdo mat engem alen Datum | Echo-Spam | `filter age 60`. `filter malformed on` gehäit och en Datum ewech, deen ëm méi wéi eng Woch falsch ass. |
| All puer Sekonnen eng Noriicht op e puer Kanäl, all vun engem neien Numm, mat normale Froen | Eng Bot-Well | `filter rate 05 10 60`, a [spär d'Kanäl](/guides/filter/#channel), déi deng Géigend net benotzt. All Numm ass nei, dofir erfaassen d'[Sender-Reegelen](#forged) se net. |

Op engem Companion, dem Node, vun deem aus s de schreifs, stells de näischt géint Spam an: D'Astellungen an dësem Guide si fir Repeateren. Äntwer net op Spam, well all Äntwert kascht Airtime vun jidderengem ronderëm dech. D'Säit Kanäl um [MeshCore Analyzer](https://meshcore-analyzer.eu/) markéiert Spam an huet e Knäppchen, fir en ze verstoppen.

## Wat geklappt huet {#worked}

Lokal Gruppen hunn Floods mat dëse Schrëtt gestoppt:

1. **So dem Besëtzer Bescheed.** E Flood aus Versinn hält op, soubal säi
   Besëtzer et weess. Schéck him eng frëndlech Noriicht.
2. **Reagéier net um Mesh.** Eng Äntwert weist engem Spammer, datt de Spam
   funktionéiert.
3. **Fro no Observeren.** En Observer ass en Node, deen all Paket, deen en
   héiert, iwwer MQTT mellt. Wat méi Observere ronderëm dech sinn, wat s du méi
   séier gesäis, wou e Flood erakënnt. Maach aus dengem eegene Repeater een, mat
   [MQTT op dengem Observer](/guides/mqtt/).
4. **Fann d'Quell.** Observere lokaliséieren de Sender an enger Géigend. Fir de
   leschte Kilometer musse Leit mat engem Funkgeräit trëppele goen. Kuck
   [Fann d'Quell](#source).
5. **Bréng deng lokal Grupp a Beweegung.** Ee Repeater mat de richtegen
   Astellungen hëlleft. All d'Repeateren an der Géigend zesumme stoppen e Flood.
   Deng [lokal Grupp](/community/) kritt all Besëtzer dozou, d'Astellung
   anzeschalten.

## Erfonnte Sender a Pathen {#forged}

Dës Deeler vun engem Paket schreift de Sender, an näischt kontrolléiert se:

- **Den Numm vum Sender.** An enger Kanalnoriicht ass den Numm en Deel vum Text.
  Jiddereen, deen de Kanalschlëssel huet, kann all Numm schreiwen.
- **Den Ufank vum Path.** All Repeater setzt seng eegen ID un d'Enn vum Path.
  Näischt kontrolléiert d'IDen, déi virdru do stoungen, dofir kann e Sender de
  Path mat erfonnten IDen ufänken. D'Enn vum Path ass echt.

{{< forged-path >}}

Dofir stoppen `filter sender` a `filter path` e Sender nëmme bis en säin Numm
oder säi Wee ännert. Bleift en Deel vum Numm oder vum Text gläich, dann gräift
eng Regel op deen Deel weiderhin: kuck
[E Sender, deen säin Numm ännert](/guides/filter/#changing-name). Eng [Wee-Spär](/guides/filter/#path) gehäit och den
echten Traffic vum Repeater ewech, deem seng ID dran ass. Rate-Limitten,
Hop-Limitten, d'Kontrolle vum Alter a vu futtisse Paketen, Kanalspären,
Regiounen an den Duty Cycle funktionéiere weider.

## Astellunge fir all Flood {#always}

Dës Astellungen hëllefen allem, wat sech als Flood duerch de Mesh verbreet:

- **Duty Cycle op 10%.** Däi Repeater sent dann ni méi, wéi d'Gesetz erlaabt,
  egal wat erakënnt. De [Repeater-Guide](/repeater-guide/#duty-cycle) erkläert
  dat.
- **Regiounen an Hop-Limitten.** Eng Regioun ass d'Géigend, an där eng Noriicht
  bleift. E Repeater leet nëmmen Noriichten aus de Regiounen weider, déi en huet,
  an `flood.max.*` hält den Traffic an der Géigend. Béid stinn am Abschnitt
  [Hal den Traffic niddreg](/guides/settings/#traffic).
- **De Paketfilter fir en ausgelaaschte Repeater.** Déi
  [fäerdeg Astellungen](/guides/filter/#busy) hallwéiere Gruppenoriichten an
  Adverts. Probéier se als éischt am [Dry-Run](/guides/filter/#dryrun): deen
  zielt nëmmen, wat e géif verwerfen.
- **De Companion-Filter, an der DMC-Firmware.** Däi Companion, den Node, vun deem
  aus s du Noriichte schéckt, hält Müll aus denger App. E verstoppt futtis an al
  Noriichten, an Noriichte vun engem Repeater, engem Sender oder mat engem Wuert,
  déi s du spärs. Eng Regel fir e Sender oder e Wuert verstoppt d'Noriicht nëmme
  fir dech; anerer kréie se weiderhin.

### Duty-Cycle-Gating {#gate}

An der DMC-Firmware kann däi Repeater senger eegener Regioun Virrang ginn, wann
en ausgelaascht ass. Soubal e méi wéi 35% vun der leschter Minutt gesent huet,
leet e keng Noriichten ouni Regioun méi weider. Bleift en ausgelaascht, verwerft
en duerno déi breetste Regioun, ëmmer een Niveau op eemol. Seng eege Regioun kënnt
ëmmer duerch. Dat funktionéiert nëmmen, wann s du op dengem Repeater Regiounen
agestallt hues. Schalt et an a kontrolléier et:

```text
set dc.gate on
get dc.gate.status
```

{{< dc-gate >}}

Wat hien ewechgeheit, gesäis du net an `filter stats`. Gëtt de Repeater erëm roueg, kommen d'Regiounen zréck, déi bannescht als éischt. Dat fänkt ënner 25% un: d'Schwell vu 35% minus eng Marge vun 10. Du änners se mat `set dc.gate.thresh` an `set dc.gate.hyst`. Hal d'Marge ënner der Schwell, soss kommen d'Regiounen ni zréck. Op engem Ënnerband mat 1% passt eng Schwell vun 10 bis 15 besser.

## E Flood gesinn {#see}

Deng App weist nëmmen, wat bei dech kënnt. Nëmmen en Observer héiert e Flood vun
direkte Noriichten un Noden, déi et net gëtt. All Observer mellt un den
[MeshCore Analyzer](https://meshcore-analyzer.eu/), wou jiddereen et gesi kann.
Maach aus dengem Repeater een, mat
[MQTT op dengem Observer](/guides/mqtt/).

Kuck dir um Analyzer all Kopie vun engem Paket un. Säi Path weist normalerweis,
wouhier e kënnt. E Flooder kann de Path mat [erfonnten IDen](#forged) ufänken,
dofir soen dir seng éischt IDen näischt. Mee all Kopie huet deeselwechten
erfonnten Ufank. D'Kopie mam kierzste Path ass duerch déi mannst echt Repeatere
gaangen, also gouf se am nooste beim Sender héieren.

{{< copies >}}

An Holland weist den [MC Spam Detector](https://mc-spamdetector.nl/), ob grad
e Flood leeft, an e lëscht déi fréier op.

Op dengem eegene Repeater weist `filter stats`, wat de Paketfilter verworf huet.
`filter stats top` weist den éischte Byte vun de Node-IDen, op déi déi meescht
verworfe Paketen zeréckginn. Vill Noden deelen dëse Byte, dofir schränkt en d'Sich
an, nennt awer net de Sender.

## Fann d'Quell {#source}

Wann e Flood ëmmer erëm kënnt:

1. **Verfolleg d'Pathen.** Lies e Path vum Enn hir: déi lescht IDe sinn d'Repeateren,
   duerch déi de Flood gaangen ass. Déi fréist echt ID ass no bei der Quell; d'IDen
   dovir kënnen [erfonnt](#forged) sinn.
2. **Grenz d'Géigend an.** Wa verschidden Observeren dee selwechte Paket héieren,
   lokaliséiere si de Sender an enger Géigend. Den
   [Localizer](https://meshcore-analyzer.eu/#localizer) rechent dat aus de
   Repeateren aus, déi de Paket héieren hunn.
3. **Trëppel de leschte Kilometer.** D'Repeateren héieren d'Quell nëmmen um Rand
   vun hirer Reechwäit, dofir musse Leit dee leschten Deel zu Fouss maachen.
   [Mesh-Hunter](https://mesh-hunter.eu/) verbënnt sech mat dengem Companion a
   protokolléiert all Paket, deen en héiert, mat denger GPS-Positioun. Wa méi Leit
   gläichzäiteg trëppelen, fanne se d'Quell méi séier.
4. **So denger [lokaler Grupp](/community/) Bescheed.** Si gesinn méi vum Mesh, si
   entscheeden, wéi et weidergeet, a si kontaktéieren deen, dee mat Absicht floodt.

## Setz derbäi, wat s du gesinn hues {#add}

Hues du e Flood erlieft, deen net an dësen Tabelle steet? Huet eng Astellung ee
gestoppt? So eis et op [Discord](https://discord.meshcore-info.eu/): wat s du
gesinn an ageschalt hues. Mir setzen et op d'Säit.
