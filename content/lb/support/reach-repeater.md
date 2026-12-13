---
title: E Repeater areechen
lead: 'Du areechs e Repeater iwwer de Mesh, vun dengem Companion aus: du mells dech mat sengem Passwuert un a lies säi Status. Iwwer Bluetooth kanns du dech net mat engem Repeater verbannen.'
description: 'Mat engem MeshCore-Repeater verbannen: mell dech an der App iwwer de Mesh als Gaascht oder Admin un, kuck, ob en äntwert, a verfolleg de Wee bis bei en. Gepréift mat der Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-13'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Dës Säit bezitt sech op d'MeshCore-Firmware 1.19.0. D'Menünimm kënnen
tëscht App-Versiounen e bësse verschidde sinn.

E Repeater huet kee Bluetooth. Du erreechs en iwwer de Mesh oder mat engem Kabel:

- **Iwwer de Mesh**, aus der App op dengem Companion. Dat geet vun iwwerall,
  wou de Mesh hikënnt.
- **Iwwer USB**, mat engem Kabel, an der [serieller Konsol](/firmware/console/).

## Iwwer de Mesh umellen {#login}

1. Sich de Repeater an denge Kontakter. En erschéngt do, nodeems säin Advert
   bei dech ukomm ass. Repeater schécken all 47 Stonnen een.
2. Maach en op a mell dech un.
   - Als **Gaascht**, mam Gaaschtpasswuert, oder ouni, wann en keent huet.
     Du liess säi Status a seng Noperen.
   - Mam **Read-only-Passwuert**, wann säi Besëtzer eent festgeluecht huet. Du
     liess dann och seng Sensoren. Repeater hunn dëst Passwuert zënter 1.19.
   - Als **Admin**, mam Adminpasswuert. Du änners dann och seng Astellungen.
     Kuck [e Repeater verwalten](/support/manage-repeater/).
3. Wann s du dra bass, fro no sengem Status: seng Batterie, wéi laang en
   scho leeft, a wéi vill Pakete hie geschéckt a héieren huet.

All Ufro ass Traffic um Mesh. Mell dech un, wann s du et brauchs, net op
Timer.

## Kucken, ob en äntwert {#ping}

Eng Äntwert op deng Umeldung ass d'Kontroll: de Repeater huet dech héieren, an
du hues hien och héieren. Keng Äntwert heescht, datt eng vun deenen zwou
Richtungen net duerchkomm ass. Probéier et nach eng Kéier vun enger méi héijer
Plaz, oder kuck de Wee hei drënner.

**De Wee verfollegen.** An der App kanns du en Trace laanscht de Wee bis bei
e Kontakt schécken. All Repeater ënnerwee setzt derbäi, wéi gutt hien dee
virdrun héieren huet. Esou gesäis du, wéieen Hop schwaach ass.

## En äntwert net {#fails}

- **D'Passwuert ass falsch.** E Repeater äntwert iwwerhaapt net op e falscht
  Passwuert. Dofir gesäit et aus, wéi wann en ausserhalb vun der Reechwäit wier.
- **En ass ausserhalb vun der Reechwäit.** Kuck
  [keng Noden oder Kontakter](/support/no-nodes/#reach), fir ze gesinn, wéi
  s du e Repeater a Reechwäit fënns.
- **De Wee bis bei en ass ënnerbrach.** Setz de Wee zum Repeater an der App
  zréck, sou datt déi nächst Umeldung als Flood erausgeet.

Weider: [e Repeater verwalten](/support/manage-repeater/).
