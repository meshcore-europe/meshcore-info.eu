---
title: Zure errepikagailuak ez du ezer entzuten
lead: Zure errepikagailua martxan dago, baina inguruko nodorik ez da agertzen bere zerrendan. Egiaztatu presetak, harrera-irabazia, antena, zarata-maila eta interferentziak, ordena horretan.
description: MeshCore errepikagailuak ez du ezer entzuten? Egiaztatu irrati-presetak, harrera-irabazi indartua, antena, zarata-maila eta maiztasunaren inguruko interferentziak, bakoitzaren komandoekin. Firmware 1.19.0 bertsioarekin egiaztatua.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-13'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Orri hau MeshCore firmware 1.19.0 bertsioan oinarritzen da. Idatzi komandoak
[serie-kontsolan](/firmware/console/) USB bidez, edo urrutitik saioa hasita zure
companion-etik. [CLI komandoak](/guides/cli/) orriak bakoitza azaltzen du.

## 1. Egiaztatu zer entzuten duen {#check}

`neighbors` komandoak zuzenean entzun dituen errepikagailuak zerrendatzen ditu,
haien azken 8 iragarkien arabera. `stats-radio` komandoak, USB bidez soilik,
zarata-maila, azken seinalearen indarra eta harrera-erroreak erakusten ditu.

## 2. Presetak zure eremuarekin bat dator {#preset}

```
get radio
```

4 balioek (maiztasuna, banda-zabalera, hedapen-faktorea eta kodetze-tasa)
[zure eremurako ezarpenetako](/guides/settings/) presetarekin bat etorri behar
dute. Bat desberdina bada, errepikagailuak ez du ezer entzuten.

## 3. Harrera-irabazi indartua piztuta dago {#rxgain}

```
get radio.rxgain
```

`on` agertu behar du. Flasha ezabatu gabe 1.14.1 edo berriagora eguneratutako
errepikagailu batek `off` izan dezake. Piztu `set radio.rxgain on` komandoarekin.

## 4. Antena {#antenna}

Egiaztatu antena ondo torlojututa dagoela eta 868 MHz-erako egokia dela.
Egiaztatu kablea zapalduta edo bustita ez dagoela. [Antenen gidak](/guides/antenna/)
konektoreak eta kablearen galerak azaltzen ditu.

## 5. Irakurri zarata-maila {#noise}

`stats-radio` komandoak zarata-maila dBm-tan erakusten du: inor igortzen ari
ez denean zure errepikagailuak entzuten duen irrati-zarata. Zenbat eta baxuagoa,
orduan eta isilagoa. 2026ko abenduaren 2an, [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
zerbitzuko 1.543 behatzaileen erdiek -109 dBm edo gutxiago neurtu zuten.
Laurden isilenak -115 edo gutxiago neurtu zuen, hamarren zaratatsuenak -91 edo gehiago.

- **-110 edo gutxiago:** leku isila. Hala ere ezer entzuten ez badu,
  arrazoia 2. urratsetik 4.era bitartean dago.
- **-100 baino gehiago:** zure errepikagailua erdi gor dago. -110etik gorako
  dB bakoitzeko, nodo batek dB bat seinale gehiago behar du harengana iristeko.
  Beraz, errepikagailu isil batek entzuten dituen nodo ahulak galtzen ditu.
  Bilatu antenatik gertu dagoen igorle indartsu bat, adibidez teilatu
  berean dagoen telefonia mugikorreko dorre bat. Gero probatu 6. urratsa,
  eta horrek laguntzen ez badu, jarri iragazki bat.

**Aukeratu iragazkia.** Irratiaren eta antenaren artean jarritako iragazki batek
zure banda pasatzen uzten du eta gainerakoa blokeatzen du. Potentzia baxuko
nodo baterako SAW iragazki txiki bat nahikoa da. Telefonia mugikorreko antenak
dituen dorre batean, edo SAW iragazkiaren potentzia nominaletik gora, erabili
barrunbe-iragazki bat: gutxiago galtzen du eta zenbait watt jasaten ditu.
[Antenen gidak](/guides/antenna/#filters) biak alderatzen ditu eta datu-orrian
zer egiaztatu azaltzen du.

Zure errepikagailua behatzaile ere baldin bada, MeshCore Analyzer-eko bere orriak
zarata-maila orduka erakusten du grafiko batean. Ordu jakinetan igotzen den
mailak ordu horietan piztuta dagoen igorle bat adierazten du.

## 6. Interferentziek irratia gortzen dute {#agc}

Zure errepikagailuaren maiztasunetik gertu dagoen igorle indartsu batek bere
irratia seinale ahulekiko gor utz dezake. Irratiaren irabazi-kontrola segundo
batzuetan behin berrabiarazteak laguntzen du:

```
set agc.reset.interval 4
```

Balioa segundotan ematen da, 4ren multiplo batera beherantz biribilduta. `0`
balioak desaktibatzen du, eta hori da lehenetsitakoa.

**Oraindik trabatuta?** Galdetu zure [tokiko taldeari](/community/), edo ikusi
beste [arazoak](/support/).
