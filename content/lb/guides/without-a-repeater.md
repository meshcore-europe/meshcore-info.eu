---
title: Als Grupp Messagen schécken ouni Repeater
lead: Op enger Wanderung, engem Boot oder engem Festivalsterrain erreecht dech vläicht keen Repeater. Deng Nodes héieren sech awer an direkter Reechwäit, an e Repeater, deen s du matbréngs, bréngt dech méi wäit.
description: 'MeshCore als Grupp benotzen, wou dech keen Repeater erreecht: an direkter Reechwäit schreiwen, däin eegene Repeater matbréngen oder Repeat Mode op 869.495 MHz benotzen. Mat der Firmware 1.19.0 iwwerpréift.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-13'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Dës Säit baséiert op der MeshCore-Firmware 1.19.0.

## An direkter Reechwäit {#direct}

Companions sinn d'Nodes, vun deenen s du Messagen schécks. Si héieren sech
ouni Repeater, wa se an direkter Reechwäit sinn. Du brauchs näischt
zousätzlech.

- Stell jiddereen op dee selwechte Preset.
- Fir Direktmessagen brauchs du deen aneren als Kontakt, an hien dech. Schéck
  en Advert; an der Reechwäit geet och en Advert mat null Hops.
- Fir déi ganz Grupp benotz e private Kanal mat engem gemeinsame
  Schlëssel oder en Hashtag-Kanal.

Maueren, Hiwwelen a mënschlech Kierper verkierzen d'Reechwäit.

## E Repeater matbréngen {#repeater}

E Repeater ass en Node, dee Messagen weidergëtt. Mat engem eegene Repeater
kënns du am beschte méi wäit. Flash e Board am [Flasher](/firmware/flasher/)
als Repeater. Gëff him duerno däi Preset, en Numm an en neit
Admin-Passwuert. D'Schrëtt fënns du am [Repeater-Guide](/repeater-guide/#config).

Stell en esou héich op wéi s du kanns: op eng Zeltstaang, e Mast oder en
Hiwwel. Eng Powerbank oder eng Batterie versuergt en mat Stroum.

Deng eege Nodes behalen hir normal Astellungen. Du bass erëm am Mesh, soubal
ee vu sengen Repeateren an der Géigend ass.

- **Regioun.** En neie Repeater gëtt Messagen ouni Regioun weider. Schéckt
  iergendeen seng App mat enger Regioun, als Standardregioun oder um Kanal? Dann
  trag dës Regioun um Repeater an, oder läsch se an der App.
- **Sendzäit.** Tipp `set dutycycle 10`. E Repeater fänkt mat 50% un, an
  d'Limit an Europa an dësem Band ass 10%.

Wann de Repeater sech beweegt, stëmmen d'Strecken net méi, déi deng Nodes
geléiert hunn. Setz de Wee bei engem Kontakt an der App zréck, oder benotz e
Kanal.

E [Room Server](/guides/room-server/) hält déi lescht 32 Posts fir Leit, déi
ausser Reechwäit waren. Standardméisseg gëtt hien näischt weider.

## Repeat Mode {#repeat-mode}

Wann s du Repeat Mode aschalts, gëtt och e Companion Messagen weider. Dës
Funktioun gëtt et zënter der Firmware 1.13. Si funktionéiert nëmmen op 3
Frequenzen: 433.000, 869.495 an 918.000 MHz. An Europa passt nëmmen
869.495 MHz. 433.000 läit just ënnert dem lizenzfräie Band, a fir 918 gëllt
an engem groussen Deel vun Europa eng ganz enk Limit.

Benotz et nëmmen als lescht Méiglechkeet, wéinst dësen Aschränkungen:

- **Du verléiss de Mesh.** Keen europäesche Preset benotzt 869.495 MHz. Jiddereen
  an der Grupp stellt déi selwecht 4 Radiowäerter an, an duerno erëm
  zréck.
- **Benotz 62.5 oder 125 kHz Bandbreet.** Mat 250 kHz gees du iwwer de Rand
  vum Band eraus. D'Band geet vun 869.4 bis 869.65 MHz.
- **Op d'mannst een Node huet Repeat Mode un.**
- **Hal d'Grupp kleng.** D'Firmware limitéiert net, wéi wäit e Message
  weidergi gëtt.
- **Schéck wéineg.** Gesetzlech erlaabt sinn 10% vun der Zäit, an e Companion
  hält dech eréischt bei 50% op.

## Doheem testen {#test}

Riicht alles an, ier s du fortgees. Géi mat deenen aneren auserneen a kuck, wou d'Messagen
ophalen. Lued all Node op a paak eng Ersatzbatterie an.

## Noutfäll {#emergencies}

Verlooss dech net op MeshCore, fir Hëllef ze ruffen: Et ka sinn, datt keen an
der Reechwäit ass, an et muss och keen nolauschteren. An de Bierger huel e
perséinleche Noutsender (PLB) mat. Um Mier huel e PLB an e VHF-Funkgerät
mat.
