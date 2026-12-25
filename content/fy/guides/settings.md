---
title: Oanrikkemandearre ynstellingen
layout: settings
lead: It radiopreset dat dyn gebiet brûkt, en de ynstellingen dy't dyn buorlju feroare hawwe. Kies dyn lân, stel it preset yn en kopiearje de kommando's.
description: De MeshCore radio-preset per gebiet yn Europa, de regio's dêrfan, en de repeater- en companion-ynstellings dy't pleatslike groepen feroare hawwe, mei de kommando's.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Elk gebiet hjirûnder brûkt in eigen radiopreset, of feroaret in pear
standertynstellingen fan MeshCore. Alles wat net neamd wurdt, bliuwt standert,
dus do feroarest allinnich wat dyn gebiet feroare hat. In repeater stjoert
berjochten foar elkenien troch. In companion is de node dêr't do mei berjochten
stjoerst: keppele oan dyn telefoan of laptop fia Bluetooth of USB, of mei in
eigen skerm.

De [repeater-hantlieding](/repeater-guide/#config) lit sjen hoe'tst by de
kommandorigel fan dyn repeater komst. Op de [seriële konsole](/firmware/console/)
op dizze side typest do sels kommando's. Under elk gebiet kinst do ek de
ynstellingen dêrfan fia USB stjoere, en de [wetlike grinzen](/repeater-guide/#legal)
op 868 MHz besjen.

**Hasto allinnich in companion?** Dan hasto 2 dingen fan dizze side nedich: de preset fan dyn omkriten, en de regio derfan as dy ien brûkt. De rest is foar minsken dy't in repeater beheare.

## Hâld it ferkear leech {#traffic}

Dizze ynstellingen jilde foar elk gebiet. Elke repeater stjoert elk flood-berjocht troch dat er heart. Ien berjocht fan dy kostet ien útstjoering, plus ien foar elke repeater dy't it heart. Ûnder de duty cycle fan 10% mei in repeater 360 sekonden per oere útstjoere. In koart kanaalberjocht duorret sa'n 0,5 sekonden op de EU/UK (Narrow)-preset en 0,23 sekonden op in SF7-preset lykas Netherlands. In repeater kin dêr dan sa'n 650 of 1.500 fan per oere trochstjoere, en elkenien om him hinne dielt dat oantal. In berjocht dat fierder giet as it hoecht, brûkt dêr in diel fan op.

**Stjoer nei de lytste regio dy't de minsken berikt dêr'tst nei skriuwst.**
Regio's sitte yn inoar: in lân, in provinsje, in pleatslike groep, elk mei in eigen koade,
lykas `nl`, `nl-ov` en `nl-ov-zwo`. In berjocht foar `nl-ov-zwo` bliuwt by
de repeaters yn dy groep. In repeater stjoert allinnich de regio's troch dy't er sels hat.
Hat er `nl`, dan stjoert er `nl-ov` noch net troch. Set elke repeater yn elke regio dy't er betsjinnet, en allinnich yn dy regio's.
Dyn [pleatslike groep](/community/) wit hokker regio's dat binne.

**Meitsje by in grins ôfspraken oer regio's mei dyn buorlju.** In repeater tichtby
in oar lân kin ek de regio fan dat lân hawwe, lykas `fr` oan de
Dútske kant fan de Ryn. Hy stjoert dan berjochten foar dy regio oer de
grins troch. Meitsje der earst ôfspraken oer mei de groep oan de oare kant.

**Beheine wat dyn repeater trochstjoert.** Dizze ynstellingen hâlde ferkear dat net fier hoecht, tichtby hûs:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: adverts, dy't in node oan it mesh bekend meitsje, geane
  maksimaal 3 hops.
- `flood.max.unscoped 1`: in berjocht sûnder regio komt by maksimaal ien
  repeater lâns.

**Sjoch wat adverts kostje.** Yn it mesh fan Montreal wie mear as 1 op de 6 pakketten
in advert: 188.927 fan 1.051.112 yn 30 dagen, teld op 20 septimber 2026.
De behearders dêrfan riede no
[minder adverts en in legere hop-limyt](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/) oan.
Dy wearden binne foar Montreal. Hat dyn gebiet dizze ynstellingen feroare, dan
stean de wearden fan dyn gebiet yn de list hjirûnder.

## In fluggere preset of minder ferkear? {#faster}

Op in drok mesh botse pakketten en berjochten reitsje kwyt. Guon groepen
stappe dan oer op in fluggere preset. In legere spreading factor (SF) stjoert elk
pakket yn minder tiid, mar komt net hielendal sa fier.

De Nederlânske mienskip hat dit fan 6 oant 8 maart 2026 mjitten, mei 138 node-pearen
fan 24 operators. Harren
[SF-testrapport](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) liet dit sjen:

- Op deselde pearen kaam op SF8 33,5% fan de traces by de oare kant oan, op
  SF7 59,6% en op SF6 51,5%.
- Neffens de skatting fan it rapport heart SF7 3 dB minder as SF8.
- Drokte wie de wichtichste oarsaak fan mislearre traces. De spreading
  factor kaam op it twadde plak.

Yn dat mesh wogen de koartere pakketten op tsjin de 3 dB. Nederlân brûkt no
SF7, en [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) lit de
ynstellingen dêrfan stap foar stap sjen.

Portugal keas yn oktober 2025 foar SF7 op 868 MHz. De
[stúdzje](https://www.meshcore.pt/en/docs/articles/estudo868) berekkenet de
tiid dy't elk pakket nedich hat. It
[ferfolch](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
lit sjen wêrom't in smel kanaal op 869.618 MHz LoRaWAN net yn 'e wei sit.
Dat is in netwurk dat in protte sensors brûke.

Groepen yn Hamburg en Kiel testen op 14 novimber 2026 SF7, en de MeshCore
Analyzer mjitte it. Observers dy't op SF7 oerstapten, wiene minder lang
dwaande mei ûntfangen. It oandiel ferbiningen dat oerein bleau, bleau binnen
de skommeling fan gewoane dagen. De [resultaten](https://meshcore-analyzer.eu/#sf7-hamburg-results)
binne yn it Dútsk. De repeaterbehearders fan HanseMesh stimden dêrnei mei 16 tsjin 2
foar SF7. Hamburg en omkriten
[brûke it sûnt 6 desimber 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Besykje earst mei minder ferkear.** De ynstellingen ûnder
[hâld it ferkear leech](#traffic) kostje dy gjin berik. Gean mei alle nodes yn it
gebiet tagelyk oer op in nije preset: in node heart allinnich nodes op syn eigen preset.
Sprek dat ôf yn dyn [pleatslike groep](/community/).
