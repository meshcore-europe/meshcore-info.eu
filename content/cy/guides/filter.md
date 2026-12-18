---
title: Hidlydd pecynnau
lead: 'Cadw dy ailadroddydd rhag trosglwyddo sothach: llifogydd o bell, bot sydd byth yn stopio, sianel swnllyd. Rho gynnig ar osodiad yn gyntaf, yna rho''r hidlydd ar waith.'
description: 'Hidlydd pecynnau cadarnwedd ailadroddydd DMC: beth mae''n ei ollwng, gosodiadau parod ar gyfer ailadroddydd arferol ac un prysur, pob gorchymyn hidlo gyda''i werth diofyn, a sut i weld beth mae wedi''i ollwng.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Mae ailadroddydd (nod sy'n trosglwyddo negeseuon ymlaen) yn ailadrodd popeth mae'n ei glywed.
Ar rwyll brysur, mae hynny'n cynnwys sothach. Mae bot yn postio bob munud. Mae un nod yn anfon
ei advert eto, y cyfarchiad sy'n gadael i eraill ddod o hyd iddo, bob ychydig o funudau.
Mae negeseuon yn cyrraedd ar ôl teithio ar draws hanner y wlad. Mae pob ailadroddiad yn cymryd
amser darlledu oddi wrth bawb o'th gwmpas. Mae'r hidlydd pecynnau yn gadael i'th ailadroddydd ollwng
y traffig hwnnw yn lle ei anfon ymlaen. I ddarganfod yn gyntaf beth sy'n gorlifo dy rwyll,
a beth sy'n helpu heblaw'r hidlydd, gwela
[Gwneud y rwyll yn wydn](/guides/resilient/).

{{< callout type="warning" >}}
Mae'r hidlydd pecynnau yn rhan o **gadarnwedd ailadroddydd DMC**, fersiwn ailadroddydd
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Does gan MeshCore safonol
ddim hidlydd pecynnau. Mae ganddo `region denyf *` a `set flood.max.unscoped`, ar y
dudalen [Gorchmynion CLI](/guides/cli/). Mae'r canllaw hwn yn dilyn fersiwn datblygu
1.19.0.1 o 5 Rhagfyr 2026 (`99e4f96`). Does gan y fersiwn sefydlog 1.19.0 ddim
`filter snr`, dim `filter allow` a dim sianeli preifat ar y rhestr wylio.
{{< /callout >}}

## Beth mae'r hidlydd yn ei wneud {#what}

Dim ond ar y pecynnau mae dy ailadroddydd yn eu trosglwyddo drwy orlifo (eu hanfon at bob nod
o fewn cyrraedd) mae'r hidlydd yn edrych. Dydy o byth yn cyffwrdd â'r hyn mae dy ailadroddydd
yn ei anfon ei hun, nac â phecynnau sy'n dilyn llwybr hysbys at un nod. Mae negeseuon uniongyrchol
a cheisiadau at dy gysylltiadau di ac oddi wrthyn nhw hefyd yn mynd drwodd. Gall yr hidlydd ollwng:

- pecynnau sydd eisoes wedi mynd drwy gymaint o ailadroddwyr (neidiau) ag rwyt ti'n ei ganiatáu, fesul
  math o becyn;
- mwy o becynnau o un math nag rwyt ti'n ei ganiatáu y funud;
- advert gan nod sydd eisoes wedi anfon un yn yr oriau diwethaf;
- gorlifau a glywodd yn rhy wan i fod o bwys;
- negeseuon ar sianel rwyt ti'n ei rhwystro;
- popeth a ddaeth drwy un ailadroddydd rwyt ti'n ei rwystro;
- negeseuon grŵp gan un anfonwr neu gydag un gair neu batrwm, neu rai
  ohonyn nhw yn unig;
- negeseuon grŵp sy'n ddiffygiol, neu sydd â dyddiad pellach yn ôl neu ymlaen nag
  rwyt ti'n ei ganiatáu.

Mae'r hidlydd **i ffwrdd** nes i ti ei droi ymlaen. Rwyt ti'n ei osod gyda gorchmynion. Teipia nhw
dros USB yn y [consol cyfresol](/firmware/console/) ar y wefan hon. Neu anfona nhw o ap MeshCore,
fel yn y [canllaw ailadroddydd](/repeater-guide/#config).

## Cael y gadarnwedd {#firmware}

Fflachia **DutchMeshCore Repeater** o'r fflachiwr yn
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Mae gan gadarnwedd yr arsyllwr
o [MQTT ar dy arsyllwr](/guides/mqtt/) yr un hidlydd.

## Rho gynnig arni yn gyntaf {#dryrun}

Yn y modd prawf (dry-run), mae'r hidlydd yn cyfrif pob pecyn y byddai'n ei ollwng, ond mae'n dal i'w anfon ymlaen. Profa osodiad fel hyn cyn iddo ollwng dim:

```text
filter on
filter dryrun on
```

Tra bod dry-run ymlaen, mae llinell statws `filter` yn gorffen gyda `(dry-run)`. Mae'r niferoedd yn
dangos beth fyddai'r hidlydd wedi'i ollwng. Gad iddo redeg am ddiwrnod, yna edrycha arnyn nhw (gweler
[Beth mae wedi'i ollwng](#stats)). Pan fydd y niferoedd yn edrych yn iawn, rho'r hidlydd ar waith:

```text
filter dryrun off
```

## Gosodiadau a argymhellir {#configs}

### Ailadroddydd arferol {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Mae hyd at 20 neges grŵp y funud yn mynd drwodd, a hyd at 5 neges uniongyrchol y funud. Mae negeseuon
grŵp sydd wedi torri yn cael eu gollwng. Mae gosodiad arferol y gadarnwedd ei hun yn caniatáu 20 neges
uniongyrchol y funud. Mae'r dudalen hon yn defnyddio'r 5 mae'r gadarnwedd yn ei argymell ers llif o
negeseuon uniongyrchol ym mis Gorffennaf 2026.

### Ailadroddydd prysur {#busy}

Ar gyfer ailadroddydd ar safle uchel sy'n clywed rhanbarth cyfan, neu un sy'n cael ei orlifo:

```text
filter on
filter malformed on
filter rate 05 10 60
filter rate 02 5 60
filter rate 04 5 60
filter advert 24
filter hops 05 16
filter hops 02 16
filter hops 04 8
```

Mae hyn yn haneru'r negeseuon grŵp a'r hysbysebion, ac yn trosglwyddo hysbyseb pob nod unwaith y dydd.
Mae'n gollwng negeseuon sydd eisoes wedi pasio 16 ailadroddydd. Ar ôl ailgychwyn, mae un hysbyseb gan
bob nod yn mynd drwodd. Mae dogfennau'r gadarnwedd ei hun hefyd yn gosod `filter hash 2` yma; mae'r
dudalen hon yn ei hepgor (gweler [Pob gosodiad](#settings) am y rheswm).

### Rhwystro sianel swnllyd {#channel}

```text
filter channel add #bot
```

Mae dy ailadroddydd yn dal i glywed y sianel. Dydy o ddim yn ei throsglwyddo mwyach i ailadroddwyr a chymdeithion eraill (y nodau mae pobl yn anfon negeseuon ohonyn nhw). Hyd at 16 sianel.
Mae enw sianel yn dechrau gyda `#`, neu `Public` ydy o.

Mae sianeli'n rhannu hash o 1 beit, felly mae gan dua 1 sianel ym mhob 256 yr un hash â
`#bot`. Mae'r hidlydd hefyd yn gwirio allwedd y sianel, felly mae'r sianeli eraill hynny
yn dal i fynd drwodd. Mae `filter channel add hash #bot` yn rhwystro ar sail yr hash yn unig,
ac felly mae'n taflu'r sianeli eraill hefyd.

### Arafu un anfonwr {#sender}

Bot sy'n postio'n rhy aml ar sianel rwyt ti am ei chadw:

```text
filter watch add #test
filter sender add Bob 60
```

Bellach mae negeseuon Bob ar y sianel Public a `#test` yn mynd drwodd unwaith y funud; caiff y
gweddill ei ollwng. Mae'r hidlydd yn edrych ar yr enw yn y neges, felly bydd anfonwr
sy'n newid ei enw yn mynd heibio iddo.

Gall rheol sy'n dal gormod, fel `filter sender add *` i bawb,
eithrio un anfonwr:

```text
filter allow add PA1XYZ Public
```

Bellach mae PA1XYZ yn cael pasio pob rheol anfonwr a thestun ar Public. Hyd at 8 eithriad.
Gad y sianel allan i gwmpasu pob sianel y mae'r rheolau'n ei darllen.

### Anfonwr sy'n newid ei enw {#changing-name}

Mae peth sbam yn cyrraedd dan enw newydd gyda phob neges. Edrycha ar yr hyn sy'n aros
yr un fath, a seilia'r rheol ar hynny.

Mae dechrau'r enw yn aros yr un fath a dim ond y rhif sy'n newid, fel `Spammer278`
ac yna `Spammer540`. Cydwedda â'r dechrau:

```text
filter sender add Spammer*
```

Mae'r enw'n edrych yr un fath bob tro, ond mae wedi'i sillafu â llythrennau
o wyddorau eraill sy'n edrych yn debyg. Mae dy ap yn dangos un enw; mae'r hidlydd yn gweld dwsinau. Pan
fydd y testun yn aros yr un fath, cydwedda â gair o'r testun:

```text
filter text add #SpamSlogan
```

Dewisa air nad yw negeseuon arferol yn ei ddefnyddio, a rho gynnig ar y rheol gyda
`filter dryrun on` yn gyntaf. Mae rheol ar air cyffredin yn taflu negeseuon go iawn hefyd.

### Rhwystro un ailadroddydd yn gynharach ar y llwybr {#path}

Pan ddaw'r sothach i mewn drwy un ailadroddydd, rhwystra ei ragddodiad: rhan gyntaf
ei ID, mewn hecsadegol (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

Mae `filter path list` yn dangos y rhagddodiaid rwyt ti'n eu rhwystro, a `filter stats path` faint mae
pob un wedi'i ollwng. Mae `filter path remove a1b2` yn gadael iddo fynd drwodd eto.
Mae rhagddodiad byr fel `a1` hefyd yn rhwystro pob ailadroddydd arall y mae ei ID yn dechrau gyda `a1`.
Defnyddia'r rhagddodiad hiraf y galli di. Hyd at 8 rhagddodiad.

## Pob gosodiad {#settings}

Mae gan bob math o becyn rif. Ar yr ailadroddydd, mae `filter types` yn dangos yr un rhifau gydag enwau'r
gadarnwedd, fel `TXT_MSG` a `GRP_TXT`:

| Rhif | Math | Rhif | Math |
| --- | --- | --- | --- |
| `00` | cais | `06` | data grŵp |
| `01` | ymateb | `07` | cais dienw |
| `02` | neges uniongyrchol | `08` | llwybr |
| `03` | cydnabyddiaeth | `09` | olrhain |
| `04` | hysbyseb | `10` | aml-ran |
| `05` | neges grŵp | `11` | rheoli |

| Gorchymyn | Beth mae'n ei wneud | Gwerth cychwynnol |
| --- | --- | --- |
| `filter on` / `filter off` | Troi'r hidlydd ymlaen neu i ffwrdd. | i ffwrdd |
| `filter dryrun on` / `off` | Cyfrif y pecynnau a ollyngir, ond anfon popeth ymlaen o hyd. | i ffwrdd |
| `filter hops <type> <max>` | Gollwng math sydd eisoes wedi mynd drwy gymaint â hyn o ailadroddyddion, 0 i 64. | 32 ar gyfer negeseuon grŵp, 8 ar gyfer y gweddill |
| `filter rate <type> <limit> <secs> [soft]` | Anfon `limit` ar y mwyaf o un math ymlaen fesul `secs`. Gyda `soft`, mae'r anfon ymlaen yn lleihau'n raddol o `soft` i `limit`. Mae `0` yn diffodd y terfyn. | 20 fesul 60 s ar gyfer negeseuon uniongyrchol a grŵp, 10 ar gyfer adverts, 5 ar gyfer y gweddill |
| `filter advert <hours>` | Anfon advert pob nod ymlaen unwaith fesul cymaint â hyn o oriau, hyd at 720. Mae `filter advert clear` yn anghofio pa nodau sydd eisoes wedi mynd drwodd. | 0 (i ffwrdd) |
| `filter snr <dB>` / `off` | Peidio ag anfon gorlif ymlaen os cafodd ei glywed yn is na'r gymhareb signal i sŵn hon, -30 i 20. | i ffwrdd |
| `filter channel add <#name>` | Peidio ag anfon sianel ymlaen mwyach. Mae `filter channel add hash <#name>` yn rhwystro pob sianel gyda'r un hash. | dim |
| `filter path add <hex>` | Gollwng popeth a ddaeth drwy ailadroddydd gyda'r rhagddodiad hwn, 2 i 8 digid hex. | dim |
| `filter sender add <name> [secs] [prob]` | Gollwng negeseuon grŵp gan un anfonwr, ar Public ac ar sianeli ar y rhestr wylio. Mae `Bot*` yn cyfateb i bob enw sy'n dechrau gyda Bot. | dim |
| `filter text add <word> [secs] [prob]` | Gollwng negeseuon grŵp sy'n cynnwys gair, ar Public ac ar sianeli ar y rhestr wylio. Mae `^word` yn cyfateb ar y dechrau yn unig, a `word$` ar y diwedd yn unig. | dim |
| `filter allow add <sender> [channel]` | Gadael i anfonwr fynd heibio i bob rheol anfonwr a thestun, hyd at 8. | dim |
| `filter watch add <#name>` | Gadael i'r rheolau anfonwr a thestun ddarllen y sianel hon hefyd, hyd at 4. Mae'r hidlydd bob amser yn darllen Public. Mae `filter watch add <name> <key>` yn ychwanegu sianel breifat yn ôl ei hallwedd, mewn hex. | Public |
| `filter malformed on` / `off` | Gollwng negeseuon Public sy'n wag, wedi torri, neu â dyddiad mwy nag wythnos i ffwrdd (mae'r gwiriad dyddiad yn aros nes bod y cloc wedi'i osod). | i ffwrdd |
| `filter age <minutes>` / `off` | Gollwng negeseuon grŵp sydd â dyddiad pellach yn ôl neu ymlaen na hyn, ar Public ac ar sianeli ar y rhestr wylio, 1 i 10080. | i ffwrdd |
| `filter hash <bytes>` | Gollwng pecynnau gydag ID llwybr byrrach na hyn, 1 i 3. | 1 |
| `filter reset` | Rhoi pob gosodiad yn ôl i'w werth diofyn. | |

Mae gan bob `add` orchymyn `remove` a `list`, fel `filter channel remove #bot`.
Mewn rheolau anfonwr a thestun, mae `secs` yn gadael i un neges fesul y nifer hwnnw o eiliadau fynd drwodd.
Mae `prob` yn cymhwyso'r rheol i'r gyfran honno o'r cyfatebiadau yn unig, 1 i 100. Hyd at 8 rheol anfonwr
ac 8 rheol testun. Mae enwau a geiriau yn sensitif i lythrennau mawr a bach; gall enw fod hyd at 15 cymeriad,
a gair hyd at 23.

Gall enw neu air fod yn batrwm. Mae `[0-9]` yn cyfateb i un digid, mae `{2,4}` yn ailadrodd
yr hyn sy'n dod o'i flaen 2 i 4 gwaith, ac mae `a|b` yn cyfateb i'r naill neu'r llall. Mae `.{0,6}` yn cyfateb
i hyd at 6 o unrhyw gymeriad. Felly mae `Bot[0-9]{2,4}` yn dal Bot12, Bot123 a Bot1234.
Ni all patrwm gynnwys bwlch: mae'r ailadroddydd yn hollti gorchymyn wrth bob bwlch.
Defnyddia `.{1}` ar gyfer un bwlch, fel yn `buy.{1}now`.

Mae'r gosodiadau hyn yn gollwng mwy nag y byddet ti'n ei ddisgwyl efallai:

- Mae `filter hash 2` yn gollwng bron pob traffig. Mae nodau'n anfon IDs llwybr 1 beit
  yn ddiofyn.
- Mae `filter age` yn dibynnu ar gloc dy ailadroddydd. Gosoda'r cloc gyda `clock sync` o'r
  ap, gwiria fe gyda `clock`, a dechreua'n hael: `filter age 60`. Gall ailadroddydd
  na alli di ei gyrraedd gael yr amser o'r adverts mae'n eu clywed, gyda
  `clock mesh on`.

Mae pob gosodiad yn aros ar ôl ailgychwyn.

## Beth mae wedi'i ollwng {#stats}

Mae `filter` yn dangos y cyfansymiau fesul rheswm:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

Mae `filter stats <topic>` yn dangos y manylion am un gosodiad. Y pynciau yw
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` ac `age`. Mae `filter stats top` yn dangos beit cyntaf IDs y nodau
sy'n gyfrifol am y nifer fwyaf o becynnau a ollyngwyd. Mae llawer o nodau'n rhannu'r beit hwnnw.
Mae `filter stats air` yn dangos yr amser darlledu a arbedodd dy ailadroddydd drwy beidio â throsglwyddo'r
pecynnau hyn.

Mae'r cownteri'n dechrau eto ar 0 ar ôl ailgychwyn ac ar ôl `clear stats`.
