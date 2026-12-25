---
title: Recommandéiert Astellungen
layout: settings
lead: De Radio-Preset vun denger Géigend an d'Astellungen, déi deng Noperen geännert hunn. Wiel däi Land, setz de Preset a kopéier d'Kommandoen.
description: De MeshCore Radio-Preset fir all Géigend an Europa, hir Regiounen an d'Repeater- a Companion-Astellungen, déi lokal Gruppen geännert hunn, mat de Commanden.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Jidder Regioun hei ënnendrënner benotzt hiren eegene Radio-Preset, oder se ännert e puer vun de Standardastellunge vu MeshCore. Alles, wat net opgelëscht ass, bleift op dem Standardwäert, du ännert also nëmmen dat, wat deng Regioun geännert huet. E Repeater gëtt Messagë fir jiddereen weider. E Companion ass den Node, vun deem aus s du Messagë schécks: iwwer Bluetooth oder USB mat dengem Handy oder Laptop gekoppelt, oder mat engem eegenen Ecran.

Am [Repeater-Guide](/repeater-guide/#config) gesäis du, wéi s du op d'Kommandozeil vun dengem
Repeater kënns, an op der [serieller Konsol](/firmware/console/) op dëser
Websäit tippst du d'Befeeler selwer an. Ënner all Beräich kanns du och seng
Astellungen iwwer USB schécken an d'[gesetzlech Limitten](/repeater-guide/#legal)
op 868 MHz gesinn.

**Hues du nëmmen e Companion?** Da brauchs du 2 Saache vun dëser Säit: de Preset vun denger Géigend an hir Regioun, wann se eng benotzt. De Rescht ass fir Leit, déi e Repeater bedreiwen.

## Haal den Trafic niddreg {#traffic}

Dës Astellunge gëlle fir all Beräich. All Repeater gëtt all Flood-Message weider, déi en héiert. Eng Message vun dir kascht eng Sendung, plus eng fir all Repeater, deen se héiert. Bei engem Duty Cycle vun 10 % däerf e Repeater 360 Sekonnen an der Stonn senden. Eng kuerz Kanal-Message brauch ongeféier 0,5 Sekonnen mam EU/UK (Narrow)-Preset an 0,23 Sekonnen mat engem SF7-Preset wéi Netherlands. E Repeater kann där dann ongeféier 650 oder 1.500 an der Stonn weiderginn, a jidderee ronderëm en deelt dës Zuel. Eng Message, déi méi wäit geet wéi néideg, verbraucht en Deel dovun.

**Schéck un déi klengst Regioun, déi d'Leit erreecht, deene s du schreifs.**
Regioune leien anenee: e Land, eng Provënz, eng lokal Grupp, all mat hirem eegene Code,
wéi `nl`, `nl-ov` an `nl-ov-zwo`. Eng Message fir `nl-ov-zwo` bleift bei de Repeateren
an där Grupp. E Repeater gëtt nëmmen d'Regioune weider, déi e selwer huet: mat `nl`
gëtt en `nl-ov` nach net weider. Setz all Repeater an all Regioun, déi e bedéngt, an
nëmmen an déi. Deng [lokal Grupp](/community/) weess, wéi eng dat sinn.

**No bei enger Grenz, maach d'Regioune mat dengen Noperen of.** E Repeater no
bei engem anere Land kann och d'Regioun vun deem Land hunn, z. B. `fr` op der
däitscher Säit vum Rhäin. Dann gëtt en d'Messagë fir dës Regioun iwwer d'Grenz
weider. Maach dat als éischt mat der Grupp op der anerer Säit of.

**Limitéier, wat däi Repeater weidergëtt.** Dës Astellungen halen Trafic, deen net
wäit muss goen, no bei doheem:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: Adverts, déi en Node am Mesh ukënnegen, reese maximal 3 Hops.
- `flood.max.unscoped 1`: eng Message ouni Regioun geet duerch maximal ee Repeater.

**Kuck, wat Adverts kaschten.** Am Mesh vu Montreal war méi wéi 1 vu 6 Paketen en Advert:
188.927 vun 1.051.112 an 30 Deeg, gezielt den 20. September 2026.
Seng Bedreiwer roden elo zu
[manner Adverts an enger méi niddreger Hop-Limitt](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Dës Wäerter gëlle fir Montreal. Wann deng Regioun dës Astellungen geännert huet,
stinn hir eege Wäerter an der Lëscht hei drënner.

## Méi séiere Preset oder manner Trafic? {#faster}

Op engem Mesh mat vill Traffic kollidéieren d'Paketen a Messagë ginn verluer. Verschidde Gruppe wiesselen dann op e méi séiere Preset. E méi niddrege Spreading Factor (SF) brauch fir all Paket manner Zäit, mee e reecht net ganz esou wäit.

D'hollännesch Communautéit huet dat vum 6. bis den 8. Mäerz 2026 gemooss, mat 138 Node-Puer
vu 24 Bedreiwer. Hire
[SF-Testrapport](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) huet festgestallt:

- Op deene selwechte Puer koum 33.5% vun den Traces op SF8 um aneren Enn un, 59.6% op
  SF7 an 51.5% op SF6.
- Laut der Schätzung am Rapport héiert SF7 3 dB manner wéi SF8.
- D'Haaptursaach fir feelgeschloen Traces war d'Iwwerlaaschtung. De Spreading Factor stoung
  op der zweeter Plaz.

An deem Mesh hunn déi méi kuerz Paketen déi 3 dB erëm wettgemaach. Holland benotzt elo SF7, an [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) weist seng Astellungen Schrëtt fir Schrëtt.

Portugal huet am Oktober 2025 SF7 fir 868 MHz gewielt. Seng
[Studie](https://www.meshcore.pt/en/docs/articles/estudo868) rechent aus, wéi vill
Zäit all Paket brauch. De
[Folgeartikel](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
weist, firwat e schmuele Kanal op 869.618 MHz LoRaWAN net an d'Quer kënnt. LoRaWAN ass
en Netz, dat vill Sensoren benotzen.

Gruppen zu Hamburg an zu Kiel hunn SF7 de 14. November 2026 getest, an de MeshCore
Analyzer huet et gemooss. Observeren, déi op SF7 gewiesselt hunn, hu manner Zäit mam Empfang verbruecht.
Den Undeel vun de Verbindungen, déi gehalen hunn, blouf an der Streeung vun normalen Deeg.
D'[Resultater](https://meshcore-analyzer.eu/#sf7-hamburg-results) sinn op Däitsch.
D'Repeater-Bedreiwer vun HanseMesh hunn duerno mat 16 zu 2 fir SF7 gestëmmt. Hamburg a
seng Ëmgéigend
[benotze et zënter dem 6. Dezember 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Prouf et fir d'éischt mat manner Trafic.** D'Astellungen ënner
[Haal den Trafic niddreg](#traffic) kaschten dech keng Reechwäit. Wiessel mat
alle Noden an der Géigend gläichzäiteg op en neie Preset: en Node héiert nëmmen Noden op sengem eegene Preset.
Maach dat an denger [lokaler Grupp](/community/) of.
