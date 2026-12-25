---
title: Gomendatutako ezarpenak
layout: settings
lead: Zure eremuak erabiltzen duen irrati-aurrezarpena, eta zure bizilagunek aldatutako ezarpenak. Aukeratu zure herrialdea, ezarri aurrezarpena eta kopiatu komandoak.
description: Europako eremu bakoitzeko MeshCore irrati-preset-a, bere eskualdeak, eta tokiko taldeek aldatutako errepikagailu eta companion ezarpenak, komandoekin.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Behean dagoen eremu bakoitzak bere irrati preseta erabiltzen du, edo MeshCore-ren
lehenetsitako balio batzuk aldatzen ditu. Zerrendan ez dagoen guztia balio lehenetsian
geratzen da, beraz zure eremuak aldatu duena baino ez duzu aldatzen. Errepikagailu batek
mezuak denontzat birbidaltzen ditu. Companion bat mezuak bidaltzeko erabiltzen duzun
nodoa da: zure telefonoarekin edo ordenagailu eramangarriarekin parekatzen duzu,
Bluetooth edo USB bidez, edo bere pantaila propioa du.

[Errepikagailuen gidak](/repeater-guide/#config) zure errepikagailuaren komando-lerrora nola iritsi erakusten du. Webgune honetako [serieko kontsolan](/firmware/console/) komandoak zuk zeuk idazten dituzu. Eremu bakoitzaren azpian, haren ezarpenak USB bidez ere bidal ditzakezu. 868 MHz-eko [lege-mugak](/repeater-guide/#legal) ere ikus ditzakezu.

**Companion bat bakarrik duzu?** Orduan 2 gauza behar dituzu orri honetatik: zure inguruko preseta eta haren eskualdea, bat erabiltzen badu. Gainerakoa errepikagailu bat kudeatzen dutenentzat da.

## Murriztu trafikoa {#traffic}

Ezarpen hauek eremu guztietan balio dute. Errepikagailu bakoitzak entzuten duen flood
mezu oro birbidaltzen du. Zuk bidaltzen duzun mezu batek transmisio bat eskatzen du, gehi bat
mezua entzuten duen errepikagailu bakoitzeko. % 10eko lan-zikloarekin, errepikagailu batek
360 segundoz igor dezake orduko. Kanal-mezu labur batek 0,5 segundo inguru behar ditu
EU/UK (Narrow) presetean, eta 0,23 segundo Netherlands bezalako SF7 preset batean.
Beraz, errepikagailu batek 650 edo 1.500 mezu inguru birbidal ditzake orduko, eta inguruko
guztiek kopuru hori partekatzen dute. Behar baino urrunago doan mezu batek kopuru horren
zati bat jaten du.

**Bidali mezua idazten diezun pertsonengana iristen den eskualderik txikienera.**
Eskualdeak bata bestearen barruan daude: herrialdea, probintzia eta tokiko
taldea, bakoitza bere kodearekin, adibidez `nl`, `nl-ov` eta `nl-ov-zwo`.
`nl-ov-zwo` eskualderako mezua talde horretako errepikagailuetan geratzen da.
Errepikagailuak berak dituen eskualdeak bakarrik birbidaltzen ditu: `nl` izateak
ez dio `nl-ov` birbidalarazten. Sartu errepikagailu bakoitza zerbitzatzen duen
eskualde guztietan, eta horietan bakarrik; zure [tokiko taldeak](/community/)
badaki zein diren.

**Muga batetik gertu bazaude, adostu eskualdeak auzokoekin.** Beste herrialde
batetik gertu dagoen errepikagailuak herrialde horren eskualdea ere eduki dezake,
adibidez `fr` Rhin ibaiaren Alemaniako aldean. Orduan eskualde horretako mezuak
mugaz bestaldera birbidaltzen ditu. Lehenik, adostu hori beste aldeko taldearekin.

**Mugatu zure errepikagailuak zer birbidaltzen duen.** Ezarpen hauek urrutira
joan beharrik ez duen trafikoa etxetik gertu mantentzen dute:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: iragarkiek (adverts), nodo bat sareari iragartzen
  diotenek, gehienez 3 jauzi egiten dituzte.
- `flood.max.unscoped 1`: eskualderik gabeko mezua gehienez errepikagailu
  batetik igarotzen da.

**Ikusi zenbat kostatzen diren iragarkiak.** Montrealgo mesh sarean, 6 paketetik 1
baino gehiago iragarkiak ziren: 1.051.112tik 188.927, 30 egunetan, 2026ko irailaren 20an
zenbatuta. Bertako operadoreek orain
[iragarki gutxiago eta jauzi-muga txikiagoa](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/)
gomendatzen dituzte. Balio horiek Montrealerako dira. Zure eremuak ezarpen horiek aldatu
baditu, haren balioak beheko zerrendan dituzu.

## Preset azkarragoa ala trafiko gutxiago? {#faster}

Mesh sare lanpetu batean, paketeek talka egiten dute eta mezuak galdu egiten dira. Orduan, talde batzuk preset azkarrago batera pasatzen dira. Spreading factor (SF) txikiagoak pakete bakoitza denbora laburragoan bidaltzen du, baina ez da hain urrun iristen.

Herbehereetako komunitateak hau 2026ko martxoaren 6tik 8ra neurtu zuen,
24 operadoreren 138 nodo-bikoterekin. Haien
[SF proba-txostenak](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) honako hau aurkitu zuen:

- Bikote berberetan, trazen %33,5 iritsi zen beste muturrera SF8-n, %59,6 SF7-n
  eta %51,5 SF6-n.
- Txostenaren kalkuluen arabera, SF7-k SF8-k baino 3 dB gutxiago entzuten du.
- Huts egindako trazen kausa nagusia pilaketa izan zen. Spreading factor-a
  bigarrena izan zen.

Mesh sare horretan, pakete laburragoek 3 dB horiek konpentsatu zituzten. Herbehereek SF7
erabiltzen dute orain, eta [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/)-ek
bertako ezarpenak urratsez urrats azaltzen ditu.

Portugalek 2025eko urrian SF7 aukeratu zuen 868 MHz-erako. Haren
[azterketak](https://www.meshcore.pt/en/docs/articles/estudo868) pakete bakoitzak
behar duen denbora kalkulatzen du.
[Jarraipen-artikuluak](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
erakusten du zergatik geratzen den 869.618 MHz-eko kanal estu bat LoRaWAN-etik
urrun. LoRaWAN sentsore askok erabiltzen duten sarea da.

Hanburgoko eta Kielgo taldeek SF7 probatu zuten 2026ko azaroaren 14an, eta MeshCore
Analyzer-ek neurtu zuen. SF7ra aldatu ziren behatzaileek denbora gutxiago eman zuten jasotzen.
Iraun zuten konexioen proportzioa egun arrunten ohiko aldakortasunaren barruan geratu zen.
[Emaitzak](https://meshcore-analyzer.eu/#sf7-hamburg-results) alemanez daude.
Ondoren, HanseMesh-eko errepikagailuen operadoreek SF7ren alde bozkatu zuten, 16 boto 2ren aurka. Hanburgok eta haren
inguruek
[2026ko abenduaren 6tik erabiltzen dute](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Lehenik, saiatu trafikoa murrizten.** [Murriztu trafikoa](#traffic) ataleko
ezarpenek ez dute irismenik kentzen. Aldatu preset berrira eremuko nodo
guztiekin aldi berean: nodo batek bere preset bereko nodoak baino ez ditu entzuten.
Adostu aldaketa zure [tokiko taldean](/community/).
