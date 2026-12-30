---
title: Éischt Schrëtt
lead: Vun engem neie Radio bis bei däin éischte Message am Mesh. Du brauchs e klenge LoRa-Radio, e Computer, fir MeshCore op de Radio z'installéieren, an en Telefon oder Laptop fir d'App.
description: Installéier MeshCore aus dem Browser op dengem Radio, koppel d'App, stell de Radio-Preset an d'Regioun vun denger Géigend an, a schéck däin éischte Message.
eyebrow: 6 Schrëtt · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Dës Schrëtt si fir d'MeshCore-Firmware 1.19.0 geschriwwen. An denger Versioun vun der App kënnen d'Menüen e bëssen anescht heeschen.

Dës Wierder kommen an all Schrëtt erëm:

- D'**Board** ass de klengen LoRa-Apparat, deen s du keefs. LoRa ass eng Radiotechnik, déi kuerz Messagë wäit schéckt a wéineg Energie verbraucht.
- D'**Firmware** ass d'Software, déi um Board leeft. Se dohin z'installéieren heescht **flashen**.
- En **Node** ass e Board mat MeshCore. Den Node, mat deem s du selwer Messagë schécks, heescht **Companion**.
- E **Repeater** ass en Node, deen d'Messagë vun anere weidergëtt.

## 1. Wiel e Board {#device}

Op der [Apparater-Säit](/devices/) steet bei all Board, fir wat et gutt ass. Wiel eent, bei deem Companion steet. Du koppels et iwwer Bluetooth oder USB mat dengem Telefon oder Laptop. Et gëtt och Boards mat engem eegene Schierm an enger eegener Tastatur, an dofir brauchs du keen Telefon.

Huel d'Versioun fir 868 MHz. Mat der Antenn aus der Këscht kanns du roueg ufänken.

Ass elo Meshtastic op dengem Board? Da ersetz et duerch MeshCore. Duerno kanns du net méi mat Meshtastic-Nodes schwätzen.

{{< callout type="warning" >}}
Schléiss ëmmer fir d'éischt d'Antenn un a schalt d'Board eréischt duerno an. Wann e LoRa-Radio ouni Antenn sent, kann den Chip futti goen.
{{< /callout >}}

## 2. Installéier MeshCore drop {#flash}

1. Schléiss d'Board mat engem USB-Kabel un de Computer un. Wann de Computer d'Board net gesäit, probéier en anere Kabel. E puer Kabele kënnen nëmme lueden.
2. Maach de [Flasher](/firmware/flasher/) a Chrome, Edge oder Opera op.
3. Wiel däi Board an duerno d'Roll **Companion, Bluetooth**. Wann s du et nëmme mam Kabel benotz, da wiel **Companion, USB**.
4. Wiel bei engem neie Board **Nei Installatioun** an dréck op **Verbannen a flashen**. Bei e puer Boards kopéiers du selwer e Fichier op d'Board. De Flasher weist der dann, wéi dat geet.

Wann s du méi spéit eng méi nei Versioun wëlls, da wiel **Update**. Da behäls du deng Kontakter an och de Schlëssel, un deem déi aner däin Node erkennen. Bei enger neier Installatioun verléiers du béides.

Wann et net klappt, da kuck [de Web-Flasher funktionéiert net](/support/flasher/).

## 3. Installéier d'App {#app}

Déi offiziell MeshCore-App gëtt et fir Android, iOS, Windows, macOS a Linux. Op der Säit [MeshCore-Appen](/apps/) stinn all d'Versiounen a wat se kaschten. Op engem Computer muss du näischt installéieren: maach [app.meshcore.nz](https://app.meshcore.nz) a Chrome oder Edge op a schléiss däin Node mat engem USB-Kabel un.

Mir hunn och [KiekR](https://kiekr.app/) gär. Mat där App schécks du Messagen a gesäis op enger Kaart, wou s du Ofdeckung hues. KiekR ass nach an der Beta an nëmme fir den Telefon. An den nächste Schrëtt geet et ëm déi offiziell App.

## 4. Verbann däin Node {#pair}

Schalt däin Node un, maach d'App op a verbann dech iwwer Bluetooth. Wann d'App no engem PIN freet, da steet en um Schierm vun dengem Node. Huet däin Node kee Schierm, dann ass et `123456`.

Gëff dengem Node duerno en Numm. Jiddereen am Netz gesäit deen Numm, also huel léiwer net däi vollen Numm oder deng Adress.

## 5. Stell däi Preset an deng Regioun an {#preset}

Däi Radio muss déi selwecht Wäerter hu wéi d'Nodes ronderëm dech, soss héiers du näischt. Dofir gëtt et **Presets**: 1 Auswiel stellt all d'Wäerter richteg an. Wiel an de Radio-Astellunge vun der App de Preset, deen an denger Géigend benotzt gëtt.

{{< presets >}}

Steet däi Land net op der Lëscht, da wiel **EU/UK (Narrow)**. Feelt däi Preset an der App, da kanns du d'Wäerter och selwer aginn.

A verschiddene Géigende brauchs du och eng **Regioun**. Dat ass e kuerze Code fir d'Géigend, wou däi Message hi soll, wéi `nl` fir Holland. En neie Companion huet nach keng. Da kanns du zwar liesen, wat déi aner schreiwen, mä Repeater, déi op d'Regioun kucken, ginn deng Messagen net weider.

1. Sich deng Géigend an de [recommandéierten Astellungen](/guides/settings/), oder fro deng [lokal Grupp](/community/), wéi ee Code s du brauchs.
2. Gëff dee Code an der App als Standard-Regioun an. D'Feld ass an den experimentellen Astellungen.

Gi bei dir keng Regioune benotzt, da looss d'Feld eidel.

## 6. So Moien {#hello}

1. **Weis, datt s du do bass.** Dréck op den Advert-Knäppchen an der App a wiel *flood*. En *Advert* ass e kuerze Message mam Numm vun dengem Node. Repeater ginn en weider, sou datt och Leit méi wäit ewech dech derbäisetze kënnen.
2. **Schreif eppes op Public.** Dee Kanal ass schonn an denger App. Du brauchs keng Kontakter dofir, a jiddereen, deen däi Message kritt, kann e liesen.
3. **Gëff denger Kontaktlëscht e bëssen Zäit.** Du gesäis een eréischt, wann s du en Advert vu sengem Node kritt hues. Repeater schécke standardméisseg all 47 Stonnen een, also kann d'Lëscht um éischten Dag nach eidel sinn.
4. **Setz selwer een derbäi.** Dat geet och ouni Advert: scann mat der App de QR-Code vum Node. Op [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) fënns du en op der Säit vun all Node, deen do héieren gouf.
5. **Schéck e private Message.** Maach e Kontakt op an tipp däi Message. Déi aner Persoun muss dech och als Kontakt hunn.
6. **Setz e Kanal derbäi.** Tipp uewe riets op déi 3 Punkten, wiel *Add Channel* an dann *Join a Hashtag Channel*, a gëff den Numm an. Fir en Test hëls du `#test`. Deng [lokal Grupp](/community/) weess, wéi eng Kanäl et an denger Géigend gëtt, wéi `#nl`.

Wëlls du déi aner och emol perséinlech treffen? Da kuck, ob et e [Treffen](/meetings/) an denger Géigend gëtt.

## Wann eppes net funktionéiert {#troubleshooting}

- **D'App fënnt däin Node net, oder d'Koppele klappt net.** Vläicht hues du d'USB-Versioun op däi Board gesat. Lies weider op [Bluetooth a Koppelen](/support/bluetooth/).
- **Deng Kontaktlëscht ass no 2 Deeg nach ëmmer eidel.** Lies weider op [keng Nodes oder Kontakter](/support/no-nodes/).
- **Du lies déi aner, mä keen äntwert.** Kuck fir d'éischt, ob deng Regioun stëmmt. Lies weider op [Messagë kommen net un](/support/messages/#reach).
- **Eppes anescht.** An der [Hëllef](/support/) gëtt et eng Säit fir all Problem, an deng [lokal Grupp](/community/) kennt d'Netz ronderëm dech.
