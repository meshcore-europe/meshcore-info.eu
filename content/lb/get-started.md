---
title: Éischt Schrëtt
lead: Vun engem neie Board bis zu denger éischter Noriicht am Mesh. Du brauchs e LoRa-Board, e Computer mat Chrome oder Edge, an en Telefon oder Laptop fir d'App.
description: Flash MeshCore aus dengem Browser, verbann d'App, wiel de Radio-Preset vun denger Géigend, schéck deng éischt Noriicht a komm an däi lokale Kanal.
eyebrow: 6 Schrëtt · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '13b8196a'
  seeded: '2026-12-13'
  fields: {title: '61e8d44a', lead: '45b0e5c3', description: 'cf031b18', eyebrow: '5e491269'}
  sections: ['184d22f8', 'c5d171d2', 'df7a1665', '9031b58d', 'cb5fb72e', 'a1cf8b26', 'b5081d3f', '1890977a']
  blocks: ['184d22f8', '2a70a7ed', '6f8e6f5f', '16c11d47', '4b1b3466', '081db416', 'd5e7fd0b', '6d28c323', 'eb2ea361', 'de50125c', '83302cd7', 'abd42710', 'c08a865a', '7d1eb0b9', '263e0c96', '0903299f', 'eba20370', '5cdc20cf', '7f542f82', '802ca5a8', '1a854187', '2d51322a', 'f25b16fa', '7c893ae2', '7f5927b4', '237d5276', '39a142cf', 'a786620c', '216897fa', 'c28003fc', 'a9755900', 'f081b357']
---

Dës Schrëtt riichte sech no der MeshCore Firmware 1.19.0 an den offiziellen Tools, wéi se am Oktober 2026 waren. D'Nimm vun de Menüen an der App kënnen tëscht de Versiounen e bësse variéieren.

## 1. Wiel en Apparat {#device}

All Board op der [Apparater-Säit](/devices/), bei deem companion steet, funktionéiert.
Fir däin éischten Node huel e *companion*: de Radio, vun deem aus du Noriichte
schécks. Verbann en iwwer Bluetooth oder USB mat dengem Telefon oder Laptop, oder
huel ee mat eegenem Schierm an eegener Tastatur, deen eleng funktionéiert.

Huel d'Versioun fir 868 MHz. D'Antenn, déi dobäi ass, geet duer; am
[Antennen-Guide](/guides/antenna/) gesäis du, wéi s du eng iwwerpréifs.

Leeft op dengem Board elo Meshtastic? Wann s de MeshCore flashs, ersetz de et,
an déi zwee kënnen net matenee schwätzen.

{{< callout type="warning" >}}
Schléiss d'Antenn un, ier s du de Radio aschalts. E LoRa-Radio, deen ouni Antenn
sent, kann säin eegenen Chip beschiedegen.
{{< /callout >}}

## 2. Flash d'Firmware {#flash}

1. Verbann den Apparat mat engem USB-Datekabel mat dengem Computer.
2. Maach de Web-Flasher op [flasher.meshcore.io](https://flasher.meshcore.io)
   an Chrome oder Edge op. Hie benotzt Web Serial, an dat hunn aner Browser net.
3. Wiel däin Apparat, dann d'**Companion**-Firmware fir **Bluetooth** (oder
   USB, wann s du en nëmme mat engem Computerkabel benotz).
4. Flash. Verschidde Boards musse fir d'éischt an den Update-Modus; de Flasher
   seet dir, wéi dat geet.

Benotz *erase* nëmme fir en Neiufank: dat läscht d'Identitéit vum Apparat an deng
Kontakter. Bei spéideren Updates flashs du ouni ze läschen. Wann s du deng
Identitéit no engem Erase behale wëlls, exportéier virdrun de private Schlëssel
vun dengem Companion aus der App an importéier en duerno.

## 3. Installéier d'App {#app}

D'offiziell MeshCore-App gëtt et fir Android, iOS, Windows a macOS;
[meshcore.io](https://meshcore.io) verlinkt op all Versiounen. Et gëtt och eng
Web-App op [app.meshcore.nz](https://app.meshcore.nz), déi op engem Computer an
Chrome oder Edge leeft. Op [MeshCore-Apps](/apps/) fënns du all Versiounen a
wat se kaschten.

## 4. Verbann däin Node {#pair}

Schalt däin Node un, maach d'App op a verbann dech iwwer Bluetooth domat. Wann
d'App no engem PIN freet:

- en Node **mat** Schierm weist e PIN; gëff deen an;
- en Node **ouni** Schierm benotzt `123456`.

Wann d'Verbindung net klappt, läsch den Apparat an de Bluetooth-Astellunge vun
dengem Telefon a probéier et nach eng Kéier. Gëff dengem Node duerno en Numm.
Anerer gesinn dësen Numm, also benotz däi ganzen Numm oder deng Adress nëmmen,
wann s du dat wëlls.

## 5. Wiel de Radio-Preset vun denger Géigend {#preset}

All Radio an enger Géigend benotzt déi selwecht Frequenz an déi selwecht
Astellungen, soss héiere si sech net. An de Radio-Astellunge vun der App
wiels du de Preset, deen deng Géigend benotzt. Ausserhalb vun de Géigenden hei
ënnendrënner benotzt Europa **EU/UK (Narrow)**. D'Nidderlanden, Tschechien, Ungarn,
d'Slowakei, Portugal an d'Schwäiz hunn en eegene Preset, a Limburg an den
Nidderlanden huet eng Variant:

{{< presets >}}

Bitt däin Apparat de Preset vun denger Géigend net un? Da gëff déi 4 Wäerter aus
der Tabell vun Hand an de Radio-Astellunge vun der App an: Frequenz, Bandbreet,
Spreading Factor a Coding Rate. En Node mat anere Wäerter héiert de Mesh net.

Net sécher? Deng [lokal Grupp](/community/) weess, wat fir e Preset deng Géigend
benotzt. D'App lued dës Lëscht vum MeshCore-Projet erof, also brauch en neie
Preset keen App-Update.

## 6. So Moien {#hello}

1. **Mell dech un.** Schéck en *Advert* aus der App. En "Flood"-Advert
   geet duerch d'Repeater (Nodes, déi Noriichte weiderginn), sou datt jiddereen
   um Mesh dech derbäisetze kann.
   Companions mellen sech ni automatesch un.
2. **Fann anerer.** Leit erschéngen an denge Kontakter, soubal hir Adverts
   bei dech ukommen. Repeater schécken standardméisseg all 47 Stonnen e
   Flood-Advert, also kann et 2 Deeg daueren, bis deng Lëscht voll ass.
3. **Schéck eng Noriicht.** Maach e Kontakt op a schreif. Déi éischt Noriicht
   gëtt als Flood duerch de Mesh geschéckt. Den Empfänger mellt de Wee zréck,
   dee se geholl huet, a spéider Noriichte huelen dee Wee.
4. **Tritt Kanäl bäi.** De **Public**-Kanal ass schonn ageriicht; alles, wat s du
   do schreifs, erreecht jiddereen um Mesh. Setz den *Hashtag-Kanal* vun denger
   Regioun derbäi (en Numm, deen mat `#` ufänkt), andeems du säin Numm agëss.
   Deng [lokal Grupp](/community/) seet dir, wéi eng Kanäl aktiv sinn.
   Wëlls du se perséinlech kennenléieren? Kuck d'[Treffen](/meetings/) no bei dir.

## Wann eppes net funktionéiert {#troubleshooting}

**D'App fënnt mäin Apparat net iwwer Bluetooth.**
Wahrscheinlech hues du de USB-Companion geflasht. Flash nach eng Kéier a wiel
d'Bluetooth-Versioun. Beim Heltec V3 huet déi kleng agebaute Bluetooth-Antenn eng
kuerz Reechwäit; halt den Telefon no derbäi.

**D'Verbindung klappt ëmmer erëm net.**
Läsch den Apparat an de Bluetooth-Astellunge vun dengem Telefon, start Bluetooth
nei a verbann dech nach eng Kéier mam PIN um Schierm oder mat `123456`.

**Keen erschéngt a menge Kontakter.**
Kuck, ob däi Preset zu denger Géigend passt. Schéck e Flood-Advert. Wann
kee Repeater a Reechwäit ass, héiers du nëmme Radioen no bei dir; op
der [Kaartesäit](/map/) gesäis du, wou Repeater sinn.

**E Kontakt weist "last seen" virun e puer Deeg, obwuel déi Persoun aktiv ass.**
Ee vun den zwee Noden huet déi falsch Zäit. E Companion hëlt d'Zäit vun dengem
Telefon; bei Repeateren a room serveren (Noden, déi Noriichte fir eng Grupp
späicheren) muss de Besëtzer d'Zäit astellen.

**Eng direkt Noriicht kënnt ni un.**
Du muss déi aner Persoun als Kontakt hunn, an déi aner Persoun dech. En Node verwerft
eng Noriicht vun engem, deen en net kennt, an de Sender erfiert dovunner näischt.
Schéck e flood-Advert a fro déi aner Persoun, ob se och ee schéckt. Kontrolléier an
der App, ob se nei Kontakter automatesch derbäisetzt; si setzt nëmmen Noden
bannent hirem Hop-Limit derbäi.

**Al Kontakter funktionéieren, nei verbanne sech ni.**
Eng éischt Noriicht geet als flood duerch d'Netz, an e Repeater gëtt se nëmme
weider, wann en d'Regioun vun der Noriicht huet. Spéider Noriichte huelen e
geléierte Wee, an deen hält keng Regiounskontroll op. Fro deng
[lokal Grupp](/community/), wéi eng Regiounen d'Repeateren ronderëm dech hunn, a
kuck [d'Astellunge fir deng Géigend](/guides/settings/#traffic).

**D'App verbënnt sech net méi mat dengem Companion.**
Verschidde Boards hunn e Benotzer-Knäppchen, zum Beispill e puer RAK-Boards an
den Heltec T114. Hal en an den éischten 8 Sekonnen gedréckt, nodeems de Board
gestart ass. De Companion mécht dann eng Rettungskonsol iwwer USB op. An der Konsol
op [flasher.meshcore.io](https://flasher.meshcore.io) setzt `set pin <pin>` en
neie Bluetooth-PIN, an `erase` läscht den Apparat.

**De Flasher kann de serielle Port op Linux net opmaachen.**
Däi Benotzer brauch Zougrëff op de Port, zum Beispill mat
`sudo setfacl -m u:$USER:rw /dev/ttyUSB0`, oder muss Member vun der Grupp `dialout`
sinn.

**Eppes anescht.** An der
[MeshCore FAQ](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md)
geet et ëm nach vill aner Problemer.
