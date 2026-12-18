---
title: Scagaire paicéad
lead: 'Ná lig do d''athsheoltóir dramhthrácht a chur ar aghaidh: tuilte ó áiteanna i bhfad uait, bot nach stopann choíche, cainéal callánach. Bain triail as socrú ar dtús, ansin cuir ar siúl é.'
description: 'Scagaire paicéad na ndochtearraí athsheoltóra DMC: cad a chaitheann sé amach, socruithe réamhdhéanta d''athsheoltóir gnáth agus d''athsheoltóir gnóthach, gach ordú scagaire lena luach réamhshocraithe, agus conas a fheiceann tú cad a caitheadh amach.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Athsheolann athsheoltóir (nód a sheolann teachtaireachtaí ar aghaidh) gach rud a chloiseann sé.
Ar mhogalra gnóthach, bíonn bruscar ina measc sin. Postálann bota gach nóiméad. Seolann nód amháin
a fhógra arís gach cúpla nóiméad, an beannú a ligeann do nóid eile é a aimsiú.
Tagann teachtaireachtaí isteach a thaistil trasna leath na tíre. Baineann gach athsheoladh
am craolta de gach duine timpeall ort. Ligeann an scagaire paicéad do d'athsheoltóir
an trácht sin a chaitheamh uaidh in ionad é a sheoladh ar aghaidh. Chun a fháil amach ar dtús cad a chuireann tuile ar do mhogalra,
agus cad a chabhraíonn chomh maith leis an scagaire, féach
[Déan an mogalra athléimneach](/guides/resilient/).

{{< callout type="warning" >}}
Is cuid de **dhochtearraí athsheoltóra DMC** an scagaire paicéad. Is é sin an leagan
athsheoltóra de [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Níl scagaire
paicéad ag MeshCore caighdeánach. Tá `region denyf *` agus `set flood.max.unscoped` aige,
atá le fáil ar an leathanach [orduithe CLI](/guides/cli/). Leanann an treoir seo leagan forbartha 1.19.0.1
ó 5 Nollaig 2026 (`99e4f96`). Níl `filter snr` ná `filter allow` sa leagan cobhsaí 1.19.0.
Níl cainéil phríobháideacha ar an liosta faire ann ach an oiread.
{{< /callout >}}

## Cad a dhéanann an scagaire {#what}

Ní scrúdaíonn an scagaire ach paicéid a chuireann d'athsheoltóir ar aghaidh trí thuile (iad a sheoladh
chuig gach nód i raon). Ní bhaineann sé riamh leis an méid a sheolann d'athsheoltóir féin, ná le paicéid
a leanann conair aitheanta chuig nód amháin. Téann teachtaireachtaí díreacha agus iarratais
chuig do theagmhálaithe féin agus uathu tríd freisin. Is féidir leis na nithe seo a chaitheamh amach:

- paicéid a chuaigh cheana tríd an oiread athsheoltóirí (léimeanna) agus a cheadaíonn tú, do gach
  cineál paicéid;
- níos mó paicéad de chineál amháin ná mar a cheadaíonn tú in aghaidh an nóiméid;
- fógra ó nód a sheol ceann cheana le roinnt uaireanta anuas;
- tuilte a chuala sé rólag le go mbeadh tábhacht leo;
- teachtaireachtaí ar chainéal a bhlocálann tú;
- gach rud a tháinig trí athsheoltóir amháin a bhlocálann tú;
- teachtaireachtaí grúpa ó sheoltóir amháin nó le focal nó patrún amháin, nó cuid acu sin
  amháin;
- teachtaireachtaí grúpa atá briste, nó a bhfuil dáta orthu níos faide siar nó níos faide chun
  tosaigh ná mar a cheadaíonn tú.

Bíonn an scagaire **as** go dtí go gcuirfidh tú ar siúl é. Socraíonn tú é le horduithe. Clóscríobh iad thar USB
sa [chonsól sraitheach](/firmware/console/) ar an suíomh seo. Nó seol iad ón aip MeshCore, mar atá sa
[treoir athsheoltóra](/repeater-guide/#config).

## Faigh na dochtearraí {#firmware}

Flaiseáil **DutchMeshCore Repeater** ón bhflaiseálaí sa
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Tá an scagaire céanna sna dochtearraí breathnóra
ó [MQTT ar do bhreathnóir](/guides/mqtt/).

## Bain triail as ar dtús {#dryrun}

I mód dry-run, comhaireann an scagaire gach paicéad a chaithfeadh sé uaidh, ach seolann sé ar aghaidh fós é. Tástáil socrú mar seo sula gcaitheann sé aon rud uaidh:

```text
filter on
filter dryrun on
```

Fad atá dry-run ar siúl, críochnaíonn líne stádais `filter` le `(dry-run)`. Is é atá sna háirimh ná
an méid a chaithfeadh sé amach. Fág ag rith é ar feadh lae, ansin breathnaigh orthu (féach
[Cad a caitheadh amach](#stats)). Nuair is cosúil go bhfuil na huimhreacha ceart, cuir i bhfeidhm é:

```text
filter dryrun off
```

## Cumraíochtaí molta {#configs}

### Gnáth-athsheoltóir {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Téann suas le 20 teachtaireacht ghrúpa tríd in aghaidh an nóiméid, agus suas le 5 theachtaireacht dhíreach
in aghaidh an nóiméid. Caitear teachtaireachtaí grúpa briste amach. Ceadaíonn gnáthchumraíocht na ndochtearraí féin
20 teachtaireacht dhíreach in aghaidh an nóiméid. Glacann an leathanach seo leis an 5 a mholann na dochtearraí
ó tharla tuile teachtaireachtaí díreacha i mí Iúil 2026.

### Athsheoltóir gnóthach {#busy}

D'athsheoltóir ar shuíomh ard a chloiseann réigiún iomlán, nó d'athsheoltóir atá faoi thuile:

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

Laghdaíonn sé seo na teachtaireachtaí grúpa agus na fógraí faoi leath, agus cuireann sé fógra gach nóid
ar aghaidh uair sa lá. Caitheann sé amach teachtaireachtaí a chuaigh cheana féin trí 16 athsheoltóir. Tar éis
atosaithe, faigheann gach nód fógra amháin tríd. Socraíonn doiciméid na ndochtearraí féin `filter hash 2` anseo freisin.
Fágann an leathanach seo ar lár é (féach [Gach socrú](#settings) le fáil amach cén fáth).

### Blocáil cainéal callánach {#channel}

```text
filter channel add #bot
```

Cloiseann d'athsheoltóir an cainéal fós. Ní sheolann sé ar aghaidh é a thuilleadh chuig athsheoltóirí eile
ná chuig compánaigh (na nóid óna seolann daoine teachtaireachtaí). Suas le 16 chainéal.
Tosaíonn ainm cainéil le `#`, nó is é `Public` an t-ainm.

Bíonn hais 1 bheart ag cainéil, mar sin tá an hais chéanna le `#bot` ag thart ar 1 chainéal as 256.
Seiceálann an scagaire eochair an chainéil freisin, mar sin téann na cainéil eile sin tríd fós.
Blocálann `filter channel add hash #bot` de réir an haise amháin, agus mar sin caitheann sé amach na cainéil eile freisin.

### Cuir moill ar sheoltóir amháin {#sender}

Bot a phostálann rómhinic ar chainéal ar mhaith leat a choinneáil:

```text
filter watch add #test
filter sender add Bob 60
```

Téann teachtaireachtaí Bob ar an gcainéal Public agus ar `#test` tríd anois uair sa nóiméad. Caitear an chuid eile amach. Cuardaíonn an scagaire an t-ainm sa teachtaireacht, mar sin éalaíonn seoltóir a athraíonn a ainm thairis.

Is féidir le riail a ghabhann an iomarca, ar nós `filter sender add *` do chách,
seoltóir amháin a dhíolmhú:

```text
filter allow add PA1XYZ Public
```

Tá PA1XYZ saor anois ó gach riail seoltóra agus téacs ar Public. Suas le 8 eisceacht.
Fág an cainéal ar lár chun gach cainéal a léann na rialacha a chlúdach.

### Seoltóir a athraíonn a ainm {#changing-name}

Tagann roinnt turscair faoi ainm nua le gach teachtaireacht. Féach ar an rud nach n-athraíonn, agus scríobh an riail dó sin.

Coinníonn an t-ainm a thús agus ní athraíonn ach an uimhir, mar shampla `Spammer278`
agus ansin `Spammer540`. Cuir an tús i gcomparáid:

```text
filter sender add Spammer*
```

Is cosúil gurb é an t-ainm céanna é gach uair, ach tá sé litrithe le litreacha
atá cosúil leo ó aibítrí eile. Taispeánann d'aip ainm amháin; feiceann an scagaire dosaenacha. Nuair
a fhanann an téacs mar an gcéanna, déan meaitseáil ar fhocal ón téacs:

```text
filter text add #SpamSlogan
```

Roghnaigh focal nach mbíonn i ngnáththeachtaireachtaí, agus bain triail as an riail le
`filter dryrun on` ar dtús. Caitheann riail ar fhocal coitianta fíortheachtaireachtaí amach freisin.

### Blocáil athsheoltóir amháin in aghaidh srutha {#path}

Nuair a thagann an bruscar isteach trí athsheoltóir amháin, blocáil a réimír: an chéad
chuid dá ID, i bhfoirm heicsidheachúlach (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

Taispeánann `filter path list` na réimíreanna a bhlocálann tú, agus `filter stats path` an méid a chaith gach ceann acu amach.
Ligeann `filter path remove a1b2` tríd arís é.
Blocálann réimír ghearr mar `a1` freisin gach athsheoltóir eile a dtosaíonn a aitheantas le `a1`.
Úsáid an réimír is faide is féidir leat. Suas le 8 réimír.

## Gach socrú {#settings}

Tá uimhir ag gach cineál paicéid. Ar an athsheoltóir, taispeánann `filter types` na huimhreacha céanna le hainmneacha na ndochtearraí, mar `TXT_MSG` agus `GRP_TXT`:

| Uimhir | Cineál | Uimhir | Cineál |
| --- | --- | --- | --- |
| `00` | iarratas | `06` | sonraí grúpa |
| `01` | freagra | `07` | iarratas gan ainm |
| `02` | teachtaireacht dhíreach | `08` | conair |
| `03` | admháil | `09` | rianú |
| `04` | fógra | `10` | ilchodach |
| `05` | teachtaireacht ghrúpa | `11` | rialú |

| Ordú | Cad a dhéanann sé | Luach tosaigh |
| --- | --- | --- |
| `filter on` / `filter off` | Cuir an scagaire ar siúl nó as. | as |
| `filter dryrun on` / `off` | Comhair na paicéid a chaithfí amach, ach seol gach rud ar aghaidh fós. | as |
| `filter hops <type> <max>` | Caith amach cineál a chuaigh trí an líon seo athsheoltóirí cheana, 0 go 64. | 32 do theachtaireachtaí grúpa, 8 don chuid eile |
| `filter rate <type> <limit> <secs> [soft]` | Seol `limit` ar a mhéad de chineál ar aghaidh in aghaidh `secs`. Le `soft`, laghdaíonn an méid a théann tríd de réir a chéile ó `soft` go `limit`. Múchann `0` an teorainn. | 20 in aghaidh 60 s do theachtaireachtaí díreacha agus grúpa, 10 d'fhógraí, 5 don chuid eile |
| `filter advert <hours>` | Seol fógra gach nóid ar aghaidh uair amháin i ngach tréimhse den líon uaireanta seo, suas le 720. Déanann `filter advert clear` dearmad ar na nóid a chuaigh tríd cheana. | 0 (as) |
| `filter snr <dB>` / `off` | Ná seol ar aghaidh tuile a chloistear faoi bhun an chóimheasa comhartha le torann seo, -30 go 20. | as |
| `filter channel add <#name>` | Ná seol cainéal ar aghaidh a thuilleadh. Blocálann `filter channel add hash <#name>` gach cainéal a bhfuil an hais chéanna aige. | dada |
| `filter path add <hex>` | Caith amach gach rud a tháinig trí athsheoltóir a bhfuil an réimír seo aige, 2 go 8 ndigit heicsidheachúla. | dada |
| `filter sender add <name> [secs] [prob]` | Caith amach teachtaireachtaí grúpa ó sheoltóir, ar Public agus ar chainéil faoi fhaire. Meaitseálann `Bot*` gach ainm a thosaíonn le Bot. | dada |
| `filter text add <word> [secs] [prob]` | Caith amach teachtaireachtaí grúpa ina bhfuil focal, ar Public agus ar chainéil faoi fhaire. Meaitseálann `^word` ag an tús amháin, agus `word$` ag an deireadh amháin. | dada |
| `filter allow add <sender> [channel]` | Lig do sheoltóir dul thar gach riail seoltóra agus téacs, suas le 8. | dada |
| `filter watch add <#name>` | Lig do na rialacha seoltóra agus téacs an cainéal seo a léamh freisin, suas le 4. Léann siad Public i gcónaí. Cuireann `filter watch add <name> <key>` cainéal príobháideach leis lena eochair, i bhfoirm heicsidheachúlach. | Public |
| `filter malformed on` / `off` | Caith amach teachtaireachtaí Public atá folamh nó briste, nó a bhfuil a ndáta níos mó ná seachtain as (fanann seiceáil an dáta go dtí go mbíonn an clog socraithe). | as |
| `filter age <minutes>` / `off` | Caith amach teachtaireachtaí grúpa a bhfuil a ndáta níos faide siar nó chun tosaigh ná seo, ar Public agus ar chainéil faoi fhaire, 1 go 10080. | as |
| `filter hash <bytes>` | Caith amach paicéid a bhfuil ID conaire níos giorra ná seo acu, 1 go 3. | 1 |
| `filter reset` | Cuir gach socrú ar ais ar a luach bunaidh. | |

Tá `remove` agus `list` ag gach `add`, mar `filter channel remove #bot`.
I rialacha seoltóra agus téacs, ligeann `secs` teachtaireacht amháin tríd sa líon sin soicindí.
Cuireann `prob` an riail i bhfeidhm ar an sciar sin de na meaitseálacha amháin, 1 go 100. Suas le 8 riail seoltóra
agus 8 riail téacs. Bíonn ainmneacha agus focail cásíogair. Is féidir le hainm a bheith suas le 15 charachtar, agus focal suas le 23.

Is féidir le hainm nó focal a bheith ina phatrún. Meaitseálann `[0-9]` digit amháin. Athdhéanann `{2,4}`
an rud roimhe 2 go 4 huaire, agus meaitseálann `a|b` ceachtar acu. Meaitseálann `.{0,6}`
suas le 6 charachtar ar bith. Mar sin, aimsíonn `Bot[0-9]{2,4}` Bot12, Bot123 agus Bot1234.
Ní féidir spás a bheith i bpatrún: roinneann an t-athsheoltóir ordú ag gach spás.
Úsáid `.{1}` in áit spáis amháin, mar atá i `buy.{1}now`.

Cailleann na socruithe seo níos mó ná mar a cheapfá:

- Caitheann `filter hash 2` beagnach an trácht ar fad amach. De réir réamhshocraithe, seolann nóid aitheantais conaire de 1 bheart.
- Bíonn muinín ag `filter age` as clog d'athsheoltóra. Socraigh é le `clock sync` ón aip, seiceáil é le `clock`, agus tosaigh go fial: `filter age 60`. Má tá athsheoltóir ann nach féidir leat a shroicheadh, is féidir leis a am a fháil ó na fógraí a chloiseann sé, le `clock mesh on`.

Fanann gach socrú i bhfeidhm tar éis atosaithe.

## Cad a caitheadh amach {#stats}

Taispeánann `filter` na hiomláin de réir cúise:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

Taispeánann `filter stats <topic>` na sonraí do shocrú amháin. Is iad seo na topaicí:
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` agus `age`. Taispeánann `filter stats top` an chéad bheart d'aitheantais na nód
is mó ar caitheadh a bpaicéid amach. Bíonn an beart sin ag go leor nód.
Taispeánann `filter stats air` an t-am craolta a shábháil d'athsheoltóir trí gan na
paicéid seo a sheoladh ar aghaidh.

Tosaíonn na háiritheoirí arís ag 0 tar éis atosaithe agus tar éis `clear stats`.
