---
title: Gosodiadau a argymhellir
layout: settings
lead: Y rhagosodiad radio mae dy ardal yn ei ddefnyddio, a'r gosodiadau a newidiodd dy gymdogion. Dewisa dy wlad, gosoda'r rhagosodiad a chopïa'r gorchmynion.
description: Rhagosodiad radio MeshCore fesul ardal yn Ewrop, ei rhanbarthau, a'r gosodiadau ailadroddydd a chydymaith a newidiodd grwpiau lleol, gyda'r gorchmynion.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Mae pob ardal isod yn defnyddio ei rhagosodiad radio ei hun, neu'n newid rhai o
osodiadau diofyn MeshCore. Mae popeth sydd heb ei restru yn aros ar y gwerth diofyn,
felly dim ond yr hyn a newidiodd dy ardal di rwyt ti'n ei newid. Mae ailadroddydd
yn trosglwyddo negeseuon ymlaen ar gyfer pawb. Cydymaith yw'r nod rwyt ti'n anfon
negeseuon ohono: wedi'i baru â dy ffôn neu dy liniadur dros Bluetooth neu USB,
neu â'i sgrin ei hun.

Mae'r [canllaw ailadroddydd](/repeater-guide/#config) yn dangos sut i gyrraedd llinell orchymyn
dy ailadroddydd. Yn y [consol cyfresol](/firmware/console/) ar y wefan hon, rwyt ti'n
teipio gorchmynion dy hun. O dan bob ardal, gelli di hefyd anfon ei gosodiadau dros USB,
a gweld y [terfynau cyfreithiol](/repeater-guide/#legal) ar 868 MHz.

**Dim ond companion sydd gen ti?** Yna mae angen 2 beth arnat ti o'r dudalen hon: y rhagosodiad ar gyfer dy ardal a'i rhanbarth, os yw'n defnyddio un. Mae'r gweddill ar gyfer pobl sy'n rhedeg ailadroddydd.

## Cadw'r traffig yn isel {#traffic}

Mae'r gosodiadau hyn yn berthnasol i bob ardal. Mae pob ailadroddydd yn anfon
ymlaen bob neges gorlif mae'n ei chlywed. Un trosglwyddiad yw cost un neges gen ti,
ac un arall am bob ailadroddydd sy'n ei chlywed. O dan y cylch gwaith 10%, caiff
ailadroddydd drosglwyddo am 360 eiliad yr awr. Mae neges sianel fer yn cymryd tua 0.5
eiliad ar y rhagosodiad EU/UK (Narrow). Ar ragosodiad SF7 fel Netherlands, mae'n cymryd
0.23 eiliad. Felly gall ailadroddydd anfon tua 650 neu 1,500 ohonyn nhw bob awr,
ac mae pawb o'i gwmpas yn rhannu'r nifer hwnnw. Mae neges sy'n teithio ymhellach nag
sydd raid yn defnyddio rhan ohono.

**Anfona at y rhanbarth lleiaf sy'n cyrraedd y bobl rwyt ti'n ysgrifennu atyn nhw.**
Mae rhanbarthau'n ffitio o fewn ei gilydd: gwlad, talaith, grŵp lleol, pob un â'i
god ei hun, fel `nl`, `nl-ov` a `nl-ov-zwo`. Mae neges i `nl-ov-zwo` yn aros gyda'r
ailadroddyddion yn y grŵp hwnnw. Dim ond y rhanbarthau sydd ganddo ei hun mae
ailadroddydd yn eu hanfon ymlaen: dydy cael `nl` ddim yn golygu ei fod yn anfon
`nl-ov` ymlaen. Rho bob ailadroddydd ym mhob rhanbarth mae'n ei wasanaethu, a
dim ond y rheini; mae dy [grŵp lleol](/community/) yn gwybod pa rai ydyn nhw.

**Ger ffin, cytuna ar ranbarthau gyda dy gymdogion.** Gall ailadroddydd sy'n agos
at wlad arall ddal rhanbarth y wlad honno hefyd, fel `fr` ar ochr yr Almaen i
afon Rhein. Wedyn mae'n trosglwyddo negeseuon y rhanbarth hwnnw dros y
ffin. Cytuna ar hyn gyda'r grŵp ar yr ochr arall yn gyntaf.

**Cyfynga'r hyn mae dy ailadroddydd yn ei basio ymlaen.** Mae'r gosodiadau hyn
yn cadw traffig nad oes angen iddo deithio'n bell yn agos at adref:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: mae hysbysiadau (adverts), sy'n cyhoeddi nod i'r rhwyll,
  yn teithio 3 naid ar y mwyaf.
- `flood.max.unscoped 1`: mae neges heb ranbarth yn mynd drwy un ailadroddydd ar
  y mwyaf.

**Gwela beth mae adverts yn ei gostio.** Yn rhwyll Montreal, roedd mwy nag 1 o bob 6 phecyn
yn advert: 188,927 o 1,051,112 mewn 30 diwrnod, wedi'u cyfrif ar 20 Medi 2026.
Mae ei gweithredwyr bellach yn cynghori
[llai o adverts a therfyn naid is](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Gwerthoedd ar gyfer Montreal yw'r rheini. Os newidiodd dy ardal y gosodiadau hyn, mae ei
gwerthoedd ei hun yn y rhestr isod.

## Rhagosodiad cyflymach neu lai o draffig? {#faster}

Ar rwyll brysur, mae pecynnau'n gwrthdaro ac mae negeseuon yn mynd ar goll. Mae rhai grwpiau wedyn yn newid i ragosodiad cyflymach. Mae ffactor lledaenu (SF) is yn anfon pob pecyn mewn llai o amser, ond dydy e ddim yn cyrraedd cweit mor bell.

Mesurodd y gymuned Iseldiraidd hyn rhwng 6 ac 8 Mawrth 2026, gyda 138 pâr o nodau
gan 24 o weithredwyr. Dyma ganfyddiadau eu
[hadroddiad prawf SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF):

- Ar yr un parau, cyrhaeddodd 33.5% o'r olrheiniadau y pen arall ar SF8, 59.6% ar
  SF7 a 51.5% ar SF6.
- Yn ôl amcangyfrif yr adroddiad, mae SF7 yn clywed 3 dB yn llai na SF8.
- Tagfeydd oedd prif achos yr olrheiniadau a fethodd. Y ffactor lledaenu oedd yr
  ail achos.

Yn y rhwyll honno, gwnaeth y pecynnau byrrach iawn am y 3 dB. Mae'r Iseldiroedd
bellach yn defnyddio SF7, ac mae [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) yn rhoi'r
gosodiadau gam wrth gam.

Dewisodd Portiwgal SF7 ar gyfer 868 MHz ym mis Hydref 2025. Mae ei
[hastudiaeth](https://www.meshcore.pt/en/docs/articles/estudo868) yn cyfrifo'r
amser mae pob pecyn yn ei gymryd. Mae'r
[erthygl ddilynol](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
yn dangos pam mae sianel gul ar 869.618 MHz yn cadw'n glir o LoRaWAN, rhwydwaith
mae llawer o synwyryddion yn ei ddefnyddio.

Profodd grwpiau yn Hamburg a Kiel SF7 ar 14 Tachwedd 2026, a mesurodd y MeshCore
Analyzer y prawf. Treuliodd arsylwyr a newidiodd i SF7 lai o amser yn derbyn.
Arhosodd cyfran y cysylltiadau a barhaodd o fewn ystod diwrnodau cyffredin.
Mae'r [canlyniadau](https://meshcore-analyzer.eu/#sf7-hamburg-results) yn Almaeneg.
Wedyn pleidleisiodd gweithredwyr ailadroddyddion HanseMesh 16 i 2 dros SF7. Mae Hamburg
a'r cyffiniau
[wedi ei ddefnyddio ers 6 Rhagfyr 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Rho gynnig ar lai o draffig yn gyntaf.** Dydy'r gosodiadau o dan
[cadw'r traffig yn isel](#traffic) ddim yn lleihau'r ystod. Newidia i ragosodiad newydd gyda
phob nod yn yr ardal ar yr un pryd: dydy nod ond yn clywed nodau ar ei ragosodiad ei hun.
Cytunwch arno yn dy [grŵp lleol](/community/).
