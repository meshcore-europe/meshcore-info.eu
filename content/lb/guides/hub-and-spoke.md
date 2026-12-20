---
title: 'Hub and Spoke: e Backbone fir de Mesh?'
lead: E puer héich Repeateren als Réckgrat, mat klenge Zellen aus Companions ronderëm. Hei liest du, wat dat léise géif, firwat MeshCore et haut net ka maachen, a wat dech elo schonn e gutt Stéck wäit bréngt.
description: 'Hub and Spoke fir MeshCore: e Backbone op enger eegener Frequenz oder op 2.4 GHz, mat lokalen Zellen. Wat et léise géif, wat et an der Firmware 1.19.0 blockéiert, a wat haut funktionéiert.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-19'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

D'Iddi kënnt op, soubal e lokale Mesh voll gëtt. MeshCore kann dat haut net. Mat Regiounen, manner Repeateren a méi Companions kriss du dat meescht vun deem, wat d'Iddi versprécht. Dat geet mat der Firmware, déi bei dir schonn leeft. Dës Säit bezitt sech op d'MeshCore-Firmware 1.19.0.

## D'Iddi {#idea}

Hub and Spoke deelt de Mesh an zwou Schichten op, wéi WiFi-Access-Points an engem Büro:

- **De Backbone.** E puer Repeateren op héije Standuerter ginn den Traffic tëscht Gebidder weider, op enger eegener Frequenz oder op 2.4 GHz.
- **D'Zellen.** Ronderëm all Backbone-Standuert läit eng Zell vu ronn 10 km mat 1 bis 3 Repeateren. Nopeschzelle benotzen aner Frequenzen, domat huele se sech géigesäiteg keng Sendezäit ewech.

E Repeater gëtt Messagë fir jidderee weider. E Companion ass den Node, vun deem aus du Messagë schécks, gekoppelt mat dengem Handy. An enger Zell schwätze Companions iwwer hir eege Repeateren, an nëmmen Traffic fir méi wäit ewech leeft iwwer de Backbone.

## Wat de Reiz ausmécht {#why}

All Noden, déi sech géigesäiteg héieren, deele sech ee Kanal. Nëmmen een dovun kann zur selwechter Zäit schécken. All Repeater schéckt héchstens 360 Sekonnen an der Stonn: dat ass den 10% [Duty Cycle](/repeater-guide/#duty-cycle). Op engem SF7-Preset wéi Netherlands brauch eng kuerz Kanalmessage ongeféier 0,23 Sekonnen. Esou gëtt ee Repeater der ongeféier 1.500 an der Stonn weider.

All Flood kascht eng Sendung fir all Repeater, deen en héiert. Mat 5 Repeateren, déi sech géigesäiteg héieren, geet eng Message 6 Mol eraus. Stell dir eng Stad vir, an där 10.000 Leit all eng Message schécken. Bei 1.500 an der Stonn sinn dat fir all Repeater méi wéi 6 Stonne Sendezäit.

Hub and Spoke packt béid Zuelen un. All Zell kritt hiren eegene Kanal, an eng Noriicht bleift an hirer Zell, ausser se ass fir méi wäit ewech geduecht.

## Firwat MeshCore dat haut net kann {#why-not}

**En Node huet eng Radio op enger Frequenz.** E Repeater lauschtert a schéckt op der Frequenz, déi du astells. Wann den Traffic tëscht enger Zell an engem Backbone op enger anerer Frequenz soll lafen, brauchs du 2 Boards mat enger Bréck dertëscht. MeshCore huet dat: iwwer e serielle Kabel oder iwwer ESP-NOW, d'Wi-Fi-Verbindung vun Espressif tëscht ESP32-Boards (`get bridge.type`).

**Eng Bréck gëtt alles weider.** D'Bréck schéckt eriwwer, wat hire
Repeater schéckt. Déi aner Säit floodt et nach eng Kéier. Ouni
[Regiounen](/guides/settings/#traffic) kënnt all Flood vun all Zell an
all aner Zell un, an de Backbone spuert näischt. Hei maachen d'Regiounen
d'Aarbecht, net déi separat Frequenz.

**Companions wiesselen d'Zell net.** E Companion benotzt déi eng Frequenz, déi
du an der App astells. MeshCore kann e Companion net an eng Zell setzen. Et kann
en och net an déi nächst Zell réckelen, wann s du ënnerwee bass. Fir béides
bräicht all Companion nei Firmware, an eng App, déi matmécht.

**D'Band huet Plaz fir 4 Kanäl.** Déi europäesch Presets vu MeshCore leien
tëscht 869.40 an 869.65 MHz, 250 kHz breet. Do passe 4 Kanäl vu 62.5 kHz eran.
All Node op all Kanal hält sech un den Duty Cycle vun 10%. Zwee Radioen an enger Këscht,
op Nopeschkanäl, maache sech och géigesäiteg daf: wärend déi eng schéckt,
héiert déi aner wéineg.

**2.4 GHz reecht manner wäit.** Am 2.4-GHz-Band däerf en Node héchstens
100 mW e.i.r.p. ausstralen, Antennegewënn abegraff. Op 869 MHz däerf e Repeater
500 mW e.r.p. ausstralen, an dat op enger Frequenz, déi méi wäit reecht. Iwwer 10 km
brauch eng 2.4-GHz-Verbindung fräi Siicht an un béiden Enden eng Parabolantenn:
eng fest Verbindung tëscht 2 Mäster, keen Netz, dat sech vu selwer ännert.

**Keen bedreift de Mesh.** Jidderee kann e Repeater opstellen, op egal wéi engem Daach, mat egal wéi enger Astellung. E Backbone funktionéiert nëmmen, wann d'Besëtzer vun den héije Standuerter sech iwwer Frequenzen, Regiounen a wie mat wiem verbënnt eens ginn. Dat geet nëmme mat enger lokaler Grupp, net mat enger Funktioun an der Firmware.

## Wat haut geet {#today}

Mat dëse Schrëtt kriss du dat meescht vun deem, wat Hub and Spoke versprécht, an dat mat der Firmware
1.19.0:

- **Manner Repeateren, méi Companions.** Wou de Mesh dech schonn erreecht,
  bréngt e Companion un enger Fënster um Späicher keen Traffic dobäi. E Repeater
  op där Plaz setzt bei all Flood eng Sendung dobäi. Kuck [brauchs du een?](/repeater-guide/#need)
- **Regiounen als Zellen.** Setz all Repeater nëmmen an d'Regiounen, déi en
  ofdeckt. Eng Message fir `nl-ov-zwo` bleift dann bei de Repeateren an där Grupp.
  Dat ass d'Zell, ouni eng eege Frequenz.
- **Hop-Limitten.** `set flood.max.unscoped 1` a `set flood.max.advert 3`
  halen den Traffic ouni Regioun no bei doheem. An de
  [recommandéierten Astellungen](/guides/settings/#traffic) stinn se fir all Géigend.
- **Héich Standuerter, ofgeschwat.** Plang déi puer Repeateren, déi Gebidder
  matenee verbannen, mat denger [lokaler Grupp](/community/): wou se stinn, wéi eng
  Regiounen se droen, mat wéi vill Leeschtung se senden.
- **Floods drausse halen.** [Maach de Mesh robust](/guides/resilient/) weist,
  wéi s du e Flood erkenns a wéi eng Astellung en stoppt.

## Quellen {#sources}

- Befeelsreferenz fir MeshCore 1.19.0:
  [Bréck, Regiounen an Hop-Limitten](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 bis 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Annex 1, Band h1.7. Kuck d'[gesetzlech Limitten](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  Klausel 4.3.2.2: héchstens 20 dBm (100 mW) e.i.r.p. Gepréift de 15. Dezember 2026.
