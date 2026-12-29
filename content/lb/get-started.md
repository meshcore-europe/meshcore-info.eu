---
title: Éischt Schrëtt
lead: Vun engem neie Radio bis bei däin éischte Message am Mesh. Du brauchs e klenge LoRa-Radio, e Computer, fir MeshCore op de Radio z'installéieren, an en Telefon oder Laptop fir d'App.
description: Installéier MeshCore aus dem Browser op dengem Radio, koppel d'App, stell de Radio-Preset an d'Regioun vun denger Géigend an, a schéck däin éischte Message.
eyebrow: 6 Schrëtt · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Dës Schrëtt riichte sech no der MeshCore-Firmware 1.19.0. D'Nimm vun de Menüen an der App kënne vu Versioun zu Versioun e bëssen ënnerschiddlech sinn.

Dës Wierder kommen an all Schrëtt erëm:

- D'**Board** ass de klenge LoRa-Radio, deen s du keefs. LoRa dréit kuerz Messagë wäit mat wéineg Energie.
- D'**Firmware** ass d'Software um Board. **Flashen** heescht, se dohin z'installéieren.
- En **Node** ass e Board, op deem MeshCore leeft. Däin Node gëtt e **Companion**: den Node, vun deem aus du schreifs.
- E **Repeater** ass en Node, deen d'Messagë vun anere weidergëtt.

## 1. Wiel e Board {#device}

Wiel e Board vun der [Apparater-Säit](/devices/), bei deem Companion steet. Du koppels et iwwer Bluetooth oder USB mat dengem Telefon oder Laptop. E puer Boards hunn en eegene Schierm an eng eegen Tastatur a funktionéieren ouni Telefon.

Huel d'Versioun fir 868 MHz. D'Antenn aus der Këscht geet duer.

Leeft op dengem Board elo Meshtastic? MeshCore ersetzt et, an déi 2 kënnen net matenee schwätzen.

{{< callout type="warning" >}}
Schléiss d'Antenn un, ier s du de Radio aschalts. E LoRa-Radio, deen ouni Antenn
sent, kann säin eegenen Chip beschiedegen.
{{< /callout >}}

## 2. Installéier MeshCore drop {#flash}

1. Schléiss d'Board mat engem USB-Datekabel un de Computer un. E puer Kabele luede just, an da gesäit de Computer d'Board net.
2. Maach de [Flasher](/firmware/flasher/) a Chrome, Edge oder Opera op.
3. Wiel däi Board an **Companion, Bluetooth** als Roll. Wiel **Companion, USB**, wann s du et nëmme mam Kabel benotz.
4. Wiel **Nei Installatioun** fir en neit Board an dréck op **Verbannen a flashen**. Bei e puer Boards kopéiers du amplaz e Fichier op d'Board; de Flasher weist, wéi dat geet.

Wiel **Update**, wann s du méi spéit eng méi nei Versioun installéiers. Dat behält deng Kontakter an däi Schlëssel, un deem déi aner däin Node erkennen. Eng nei Installatioun läscht béides.

Bleift et ënnerwee hänken? Kuck [de Web-Flasher funktionéiert net](/support/flasher/).

## 3. Installéier d'App {#app}

Déi offiziell MeshCore-App leeft op Android, iOS, Windows, macOS a Linux. [MeshCore-Appen](/apps/) verlinkt op all Versioun a seet, wat se kascht. Op engem Computer kanns du och [app.meshcore.nz](https://app.meshcore.nz) a Chrome oder Edge benotzen, mat engem USB-Kabel.

Mir hunn och [KiekR](https://kiekr.app/) gär, eng Messaging-App fir den Telefon, déi och d'Ofdeckung kartéiert. Si ass an der Beta. Déi nächst Schrëtt riichte sech no der offizieller App.

## 4. Verbann däin Node {#pair}

Schalt däin Node un, maach d'App op a verbann dech iwwer Bluetooth domat. Wann
d'App no engem PIN freet:

- en Node **mat** Schierm weist e PIN; gëff deen an;
- en Node **ouni** Schierm benotzt `123456`.

Gëff dengem Node duerno en Numm. Jiddereen am Mesh gesäit en, also schreif net däi ganzen Numm an deng Adress dran, wann s du se net deele wëlls.

## 5. Stell de Preset an d'Regioun vun denger Géigend an {#preset}

**De Preset ass obligatoresch.** E leet d'Frequenz an 3 weider Radio-Wäerter fest. Mat anere Wäerter wéi d'Nodes ronderëm dech héiers du näischt. Wiel an de Radio-Astellunge vun der App de Preset, deen deng Géigend benotzt:

{{< presets >}}

Däi Land steet net op der Lëscht? Da benotz **EU/UK (Narrow)**. Däi Preset ass net an der App? Gëff seng Wäerter mat der Hand an.

**Stell d'Regioun an, wann deng Géigend eng benotzt.** Eng Regioun ass e kuerze Code fir d'Géigend, fir déi e Message geduecht ass, wéi `nl` fir Holland. En neie Companion huet keng, an a verschiddene Géigende verwerfen d'Repeater e Message ouni Regioun. Da lies du déi aner, mä deng Messagë kommen net duerch.

1. Sich deng Géigend an de [recommandéierten Astellungen](/guides/settings/), oder fro deng [lokal Grupp](/community/), wéi ee Code s du huele solls.
2. Gëff en als Standard-Regioun an, an den experimentellen Astellunge vun der App.

Deng Géigend benotzt keng Regiounen? Looss d'Feld eidel.

## 6. So Moien {#hello}

1. **Mell dech.** Dréck op den Advert-Knäppchen an der App a wiel *flood*. En *Advert* ass e kuerze Message mam Numm vun dengem Node. Repeater ginn e Flood-Advert weider, sou datt och Leit méi wäit ewech dech derbäisetze kënnen.
2. **Schreif op Public.** Dëse Kanal ass schonn an der App, an du brauchs keng Kontakter dofir. Jiddereen, deen däi Message kritt, kann e liesen.
3. **Gëff denger Kontaktlëscht Zäit.** Een erschéngt do, wann säin Advert bei dech kënnt. Repeater schécke standardméisseg all 47 Stonnen e Flood-Advert, also ass eng eidel Lëscht um éischten Dag normal.
4. **Setz ee mat der Hand derbäi.** Du muss net op en Advert waarden: scann de QR-Code vu sengem Node mat der App. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) weist een op der Säit vun all Node, deen e héieren huet.
5. **Schéck e private Message.** Maach e Kontakt op a schreif. Déi aner Persoun muss dech och als Kontakt hunn.
6. **Setz e Kanal derbäi.** Tipp an der App uewe riets op déi 3 Punkten, wiel *Add Channel* an dann *Join a Hashtag Channel*, a gëff den Numm an. Huel `#test` fir eppes auszeprobéieren. Deng [lokal Grupp](/community/) weess, wéi eng Kanäl an denger Géigend aktiv sinn, wéi `#nl`.

Wëlls du déi aner perséinlech treffen? Kuck no [Treffen](/meetings/) an denger Géigend.

## Wann eppes net funktionéiert {#troubleshooting}

- **D'App fënnt däin Node net, oder d'Koppele klappt net.** D'Board huet vläicht d'USB-Versioun. Kuck [Bluetooth a Koppelen](/support/bluetooth/).
- **Deng Kontaktlëscht ass no 2 Deeg nach ëmmer eidel.** Kuck [keng Nodes oder Kontakter](/support/no-nodes/).
- **Du lies déi aner, mä keen äntwert.** Kontrolléier fir d'éischt deng Regioun. Kuck [Messagë kommen net un](/support/messages/#reach).
- **Eppes anescht.** [Hëllef](/support/) huet eng Säit fir all Problem, an deng [lokal Grupp](/community/) kennt d'Netz ronderëm dech.
