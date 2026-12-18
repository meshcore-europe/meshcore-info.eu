---
title: 'Canolbwynt ac adenydd: asgwrn cefn i''r rhwyll?'
lead: Ychydig o ailadroddyddion uchel fel asgwrn cefn, gyda chelloedd bach o gymdeithion o'u cwmpas. Dyma beth fyddai hynny'n ei ddatrys, pam na all MeshCore wneud hyn heddiw, a beth sy'n dy gael di'r rhan fwyaf o'r ffordd nawr.
description: 'Canolbwynt ac adenydd i MeshCore: asgwrn cefn ar ei amledd ei hun neu ar 2.4 GHz, gyda chelloedd lleol. Beth y byddai''n ei ddatrys, beth sy''n ei rwystro yng nghadarnwedd 1.19.0, a beth sy''n gweithio heddiw.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Mae'r syniad yn codi bob tro y bydd rhwyll leol yn llenwi. Ni all MeshCore
wneud hyn heddiw. Mae rhanbarthau, llai o ailadroddyddion a mwy o gymdeithion yn rhoi'r
rhan fwyaf o'r hyn mae'r syniad yn ei addo i ti, gyda'r gadarnwedd rwyt ti eisoes yn ei rhedeg. Mae'r dudalen hon yn dilyn
cadarnwedd MeshCore 1.19.0.

## Y syniad {#idea}

Mae trefn hwb a sbôc yn rhannu'r rhwyll yn ddwy haen, fel pwyntiau mynediad Wi-Fi mewn
swyddfa:

- **Yr asgwrn cefn.** Mae ychydig o ailadroddyddion ar safleoedd uchel yn cludo traffig rhwng
  ardaloedd, ar eu hamledd eu hunain neu ar 2.4 GHz.
- **Y celloedd.** O gwmpas pob safle asgwrn cefn, mae cell o tua 10 km gydag 1 i
  3 ailadroddydd. Mae celloedd cyfagos yn defnyddio amleddau gwahanol, felly dydyn nhw ddim yn
  dwyn amser darlledu oddi ar ei gilydd.

Mae ailadroddydd yn trosglwyddo negeseuon ymlaen i bawb. Cydymaith yw'r nod rwyt ti'n anfon
negeseuon ohono, wedi'i baru â dy ffôn. Mewn cell, mae cymdeithion yn siarad drwy
eu hailadroddyddion eu hunain, a dim ond traffig i lefydd pellach sy'n mynd dros yr
asgwrn cefn.

## Pam mae'n apelio {#why}

Mae'r holl nodau sy'n clywed ei gilydd yn rhannu un sianel. Dim ond un ohonyn nhw sy'n gallu anfon
ar y tro. Mae pob ailadroddydd yn anfon am 360 eiliad yr awr ar y mwyaf: y
[cylch dyletswydd](/repeater-guide/#duty-cycle) o 10%. Ar ragosodiad SF7 fel
Netherlands, mae neges sianel fer yn cymryd tua 0.23 eiliad, felly mae un
ailadroddydd yn trosglwyddo tua 1,500 ohonyn nhw ymlaen bob awr.

Mae pob gorlif yn costio un darllediad am bob ailadroddydd sy'n ei glywed. Gyda 5
ailadroddydd o fewn cyrraedd ei gilydd, mae un neges yn mynd allan 6 gwaith. Dychmyga
dref lle mae 10,000 o bobl yn anfon un neges yr un. Ar 1,500 yr awr, mae hynny'n
fwy na 6 awr o anfon i bob ailadroddydd.

Mae hwb a sbôc yn mynd i'r afael â'r ddau rif. Mae pob cell yn cael ei sianel ei hun, ac
mae neges yn aros yn ei chell oni bai ei bod i fod i fynd ymhellach.

## Pam na all MeshCore wneud hyn heddiw {#why-not}

**Mae gan nod un radio ar un amledd.** Mae ailadroddydd yn gwrando ac yn anfon ar
yr amledd rwyt ti'n ei osod. I symud traffig rhwng cell ac asgwrn cefn ar
amledd arall, mae angen 2 fwrdd arnat ti a phont rhyngddyn nhw. Mae gan MeshCore bont o'r fath:
dros gebl cyfresol neu dros ESP-NOW, dolen Wi-Fi Espressif rhwng byrddau ESP32
(`get bridge.type`).

**Mae pont yn trosglwyddo popeth ymlaen.** Mae'r bont yn anfon i'r ochr draw beth bynnag mae ei
hailadroddydd yn ei anfon. Mae'r ochr arall yn ei orlifo eto. Heb
[ranbarthau](/guides/settings/#traffic), mae pob gorlif o bob cell yn cyrraedd
pob cell arall, a dydy'r asgwrn cefn yn arbed dim. Y rhanbarthau sy'n gwneud y gwaith yma,
nid yr amledd ar wahân.

**Dydy cymdeithion ddim yn newid cell.** Mae cydymaith yn defnyddio un amledd yn unig,
sef yr un rwyt ti'n ei osod yn yr ap. Does gan MeshCore ddim ffordd o roi cydymaith mewn
cell, na'i symud i'r gell nesaf pan fyddi di'n teithio. Byddai'r ddau angen cadarnwedd
newydd ar bob cydymaith, ac ap sy'n cymryd rhan.

**Mae lle i 4 sianel yn y band.** Mae rhagosodiadau Ewropeaidd MeshCore rhwng
869.40 a 869.65 MHz, 250 kHz o led. Mae hynny'n ddigon i 4 sianel o 62.5 kHz.
Mae pob nod ar bob sianel yn cadw at y cylch dyletswydd o 10%. Mae dau radio mewn un bocs,
ar sianeli cyfagos, hefyd yn byddaru ei gilydd: tra mae un yn anfon, ychydig iawn mae'r
llall yn ei glywed.

**Mae 2.4 GHz yn cyrraedd llai o bellter.** Yn y band 2.4 GHz, caiff nod belydru 100 mW
e.i.r.p. ar y mwyaf, gan gynnwys enillion yr antena. Ar 869 MHz, caiff ailadroddydd
belydru 500 mW e.r.p., ar amledd sy'n cyrraedd ymhellach. Dros 10 km, mae angen llinell
olwg glir a dysgl ar y ddau ben ar ddolen 2.4 GHz: dolen sefydlog rhwng 2 fast, nid
grid sy'n newid ohono'i hun.

**Does neb yn rhedeg y rhwyll.** Caiff unrhyw un godi ailadroddydd, ar unrhyw do, gydag
unrhyw osodiad. Dim ond os yw perchnogion y safleoedd uchel yn cytuno ar amleddau,
rhanbarthau a phwy sy'n cysylltu â phwy y mae asgwrn cefn yn gweithio. Mae angen grŵp lleol
i wneud hynny, nid nodwedd yn y gadarnwedd.

## Beth sy'n gweithio heddiw {#today}

Gyda chadarnwedd 1.19.0, mae'r camau hyn yn rhoi'r rhan fwyaf o'r hyn mae hwb a sbôc yn ei addo i ti:

- **Llai o ailadroddyddion, mwy o gymdeithion.** Lle mae'r rhwyll eisoes yn dy gyrraedd,
  dydy cydymaith wrth ffenest yr atig ddim yn ychwanegu traffig. Mae ailadroddydd yno'n ychwanegu
  darllediad at bob gorlif. Gwela [oes angen un arnat ti?](/repeater-guide/#need)
- **Rhanbarthau fel celloedd.** Rho bob ailadroddydd yn y rhanbarthau mae'n eu gwasanaethu yn unig.
  Wedyn mae neges ar gyfer `nl-ov-zwo` yn aros gyda'r ailadroddyddion yn y grŵp hwnnw.
  Dyma'r gell, heb ei hamledd ei hun.
- **Terfynau neidiau.** Mae `set flood.max.unscoped 1` a `set flood.max.advert 3`
  yn cadw traffig heb ranbarth yn agos at adref. Mae'r
  [gosodiadau a argymhellir](/guides/settings/#traffic) yn eu rhestru fesul ardal.
- **Safleoedd uchel, trwy gytundeb.** Cynllunia'r ychydig ailadroddyddion sy'n cysylltu ardaloedd
  gyda dy [grŵp lleol](/community/): ble maen nhw'n sefyll, pa ranbarthau maen nhw'n
  eu dal, faint o bŵer maen nhw'n ei anfon.
- **Cadw gorlifoedd allan.** Mae [Gwna'r rhwyll yn wydn](/guides/resilient/) yn dangos
  sut i adnabod gorlif a pha osodiad sy'n ei atal.

## Ffynonellau {#sources}

- Cyfeirnod gorchmynion MeshCore 1.19.0:
  [pont, rhanbarthau a therfynau neidiau](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 i 869.65 MHz: [Argymhelliad CEPT ERC 70-03](https://docdb.cept.org/document/845),
  Atodiad 1, band h1.7. Gwela'r [terfynau cyfreithiol](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  cymal 4.3.2.2: uchafswm o 20 dBm (100 mW) e.i.r.p. Gwiriwyd ar 15 Rhagfyr 2026.
