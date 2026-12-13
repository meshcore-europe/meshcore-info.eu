---
title: Däin Repeater héiert näischt
lead: Däin Repeater leeft, mee keen Node an der Géigend steet a senger Lëscht. Kontrolléier de Preset, de Récepissgain, d'Antenn, de Rauschpegel an d'Interferenzen, an där Reiefolleg.
description: Däin MeshCore-Repeater héiert näischt? Kontrolléier säi Radio-Preset, de verstäerkte Récepissgain, d'Antenn, de Rauschpegel an d'Interferenzen no bei senger Frequenz, mat de Commanden dofir. Gepréift mat der Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-13'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Dës Säit baséiert op der MeshCore-Firmware 1.19.0. Tipp d'Commanden an der
[serieller Konsol](/firmware/console/) iwwer USB an, oder iwwer e Remote-Login vun
dengem Companion aus. Op der Säit [CLI-Commanden](/guides/cli/) fënns du all Command erkläert.

## 1. Kuck, wat e héiert {#check}

`neighbors` weist d'Repeateren, déi e direkt héieren huet, aus hire leschten 8 Adverten.
`stats-radio` funktionéiert nëmmen iwwer USB. Do gesäis du de Rauschpegel, déi lescht
Signalstäerkt an d'Empfangsfeeler.

## 2. De Preset passt zu denger Regioun {#preset}

```
get radio
```

Déi 4 Wäerter (Frequenz, Bandbreet, Spreading Factor a Coding Rate) mussen
mam Preset aus den [Astellunge fir deng Regioun](/guides/settings/) iwwereneestëmmen. Wann
een dovun anescht ass, héiert de Repeater näischt.

## 3. De verstäerkten Empfangsgain ass un {#rxgain}

```
get radio.rxgain
```

Do sollt `on` stoen. Wann s du e Repeater op 1.14.1 oder méi nei aktualiséiert hues,
ouni de Flash ze läschen, kann en op `off` stoen. Schalt en mat `set radio.rxgain on` un.

## 4. D'Antenn {#antenna}

Kontrolléier, ob d'Antenn fest ugeschrauft ass an zu 868 MHz passt. Kuck och,
ob hire Kabel net agequetscht oder naass ass. Am [Antennen-Guide](/guides/antenna/) fënns du
méi iwwer Stecker a Kabelverloscht.

## 5. Liess de Rauschpegel {#noise}

`stats-radio` weist de Rauschpegel an dBm: dat ass d'Radiorauschen, dat däi Repeater
héiert, wa keen sendt. Wat méi déif, wat méi roueg. Den 2. Dezember 2026 huet
d'Hallschent vun den 1.543 Observeren um [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
-109 dBm oder manner gemooss. De rouegste Véierel louch bei -115 oder manner, de
lautsten Zéngtel bei -91 oder méi.

- **-110 oder manner:** e rouege Standuert. Wann de Repeater trotzdeem näischt héiert,
  läit d'Ursaach an de Schrëtt 2 bis 4.
- **Iwwer -100:** däi Repeater ass hallef daf. All dB iwwer -110 heescht, datt
  en Node een dB méi Signal brauch, fir en z'erreechen. Dofir verpasst e déi schwaach
  Noden, déi e rouege Repeater héiert. Sich no engem staarke Sender no bei der
  Antenn, zum Beispill engem Handysmast um selwechten Daach. Probéier dann Schrëtt 6,
  an e Filter, wann dat net hëlleft.

**Wiel de Filter.** E Filter tëscht dem Radio an der Antenn léisst däi Band
duerch a blockéiert de Rescht. Fir en Node mat gerénger Leeschtung geet e klenge SAW-Filter duer.
Op engem Mast mat Handysantennen, oder iwwer der Nennleeschtung vum SAW-Filter, hëls du
e Cavity-Filter: e verléiert manner a verdréit e puer Watt. Am
[Antennen-Guide](/guides/antenna/#filters) fënns du déi zwee am Verglach, an och wat
s du am Datebliet kontrolléiere solls.

Wann däi Repeater och en Observer ass, weist seng Säit um MeshCore Analyzer
säi Rauschpegel pro Stonn an enger Grafik. Spréngt de Pegel zu feste Stonnen, deit dat op
e Sender hin, deen zu deenen Zäiten un ass.

## 6. Stéierunge maachen de Radio daf {#agc}

E staarke Sender no bei der Frequenz vun dengem Repeater ka säi Radio daf fir
schwaach Signaler maachen. Et hëlleft, d'Gainreegelung vum Radio all puer Sekonnen zeréckzesetzen:

```
set agc.reset.interval 4
```

De Wäert ass a Sekonnen a gëtt op e Multipel vu 4 ofgeronnt. `0` schalt et aus,
dat ass d'Standardastellung.

**Kënns de net weider?** Fro deng [lokal Grupp](/community/), oder kuck déi aner
[Problemer](/support/).
