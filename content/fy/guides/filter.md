---
title: Pakketfilter
lead: 'Hâld dyn repeater derfan om rommel troch te jaan: floods fan fier fuort, in bot dy''t nea ophâldt, in lawaaierich kanaal. Probearje earst in ynstelling, set it filter dan oan.'
description: 'It pakketfilter fan de DMC-repeaterfirmware: wat it weismyt, klearmakke ynstellingen foar in gewoane en in drokke repeater, alle filterkommando''s mei harren standertwearde, en hoe''tsto sjochst wat it weismiten hat.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', '', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

In repeater (in node dy't berjochten trochjout) werhellet alles wat er heart.
Op in drokke mesh heart dêr ek rommel by. In bot pleatst elke minút wat. Ien node stjoert
syn advert, de groet dêr't oaren him mei fine, elke pear minuten op 'e nij.
Der komme berjochten oan dy't troch it heale lân reizge hawwe. Elke werhelling kostet
stjoertiid foar elkenien om dy hinne. Mei it pakketfilter lit dyn repeater dat
ferkear falle, ynstee fan it troch te jaan. Om earst út te finen wat dyn mesh oerspielt,
en wat neist it filter helpt, sjoch
[Meitsje de mesh bestindich](/guides/resilient/).

{{< callout type="warning" >}}
It pakketfilter is diel fan de **DMC repeater firmware**, de repeaterbuild
fan [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). De standert
MeshCore hat gjin pakketfilter. Dy hat `region denyf *` en
`set flood.max.unscoped`, op de side [CLI-kommando's](/guides/cli/). Dizze
gids folget de 1.19.0.1 dev build fan 5 desimber 2026 (`99e4f96`). De
stabile 1.19.0 build hat gjin `filter snr`, gjin `filter allow` en gjin privee
kanalen op de wachtlist.
{{< /callout >}}

## Wat it filter docht {#what}

It filter sjocht allinne nei pakketten dy't dyn repeater trochjout troch flooding (dêrby
stjoert er se nei elke node binnen berik). It komt nea oan wat dyn repeater sels
stjoert, of oan pakketten dy't in bekende rûte nei ien node folgje. Direkte berjochten en
fersiken fan en nei dyn eigen kontakten geane ek troch. It kin weismite:

- pakketten dy't al lâns safolle repeaters (hops) gien binne as do tastiest, per
  pakkettype;
- mear pakketten fan ien type as do per minút tastiest;
- in advert fan in node dy't yn 'e lêste oeren al ien stjoerd hat;
- floods dy't er te swak hearde om fan belang te wêzen;
- berjochten op in kanaal dat do blokkearrest;
- alles wat troch ien repeater kaam dy't do blokkearrest;
- groepsberjochten fan ien stjoerder of mei ien wurd of patroan, of mar in
  part dêrfan;
- groepsberjochten dy't stikken binne, of dy't fierder werom of foarút datearre
  binne as do tastiest.

It filter stiet **út** oantsto it oansetst. Do stelst it yn mei kommando's. Typ
se oer USB yn 'e [seriële konsole](/firmware/console/) op dizze side. Of
stjoer se fanút de MeshCore-app, lykas yn 'e
[repeaterhantlieding](/repeater-guide/#config).

## De firmware krije {#firmware}

Flash **DutchMeshCore Repeater** mei de flasher yn 'e
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). De observerfirmware
fan [MQTT op dyn observer](/guides/mqtt/) hat itselde filter.

## Probearje it earst {#dryrun}

Yn dry-run telt it filter elk pakket dat it weismite soe, mar it jout it dochs troch. Test in ynstelling op dizze manier foardat it filter wat weismyt:

```text
filter on
filter dryrun on
```

Salang't dry-run oan stiet, einiget de statusrigel fan `filter` op `(dry-run)`. De
tellingen litte sjen wat it weismiten hawwe soe. Lit it in dei rinne, sjoch dan
nei de tellingen (sjoch [Wat it weismiten hat](#stats)). Lykje de getallen goed, set it
filter dan echt oan it wurk:

```text
filter dryrun off
```

## Oanrekommandearre ynstellingen {#configs}

### In gewoane repeater {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Groepsberjochten geane troch oant 20 per minút, direkte berjochten oant 5 per minút,
en stikkene groepsberjochten smyt it filter wei. De eigen gewoane ynstelling fan
de firmware lit 20 direkte berjochten per minút ta. Dizze side nimt de 5 dy't
de firmware oanrikt sûnt in flood fan direkte berjochten yn july 2026.

### In drokke repeater {#busy}

Foar in repeater op in hege lokaasje dy't in hiele regio heart, of ien dy't
oerstreamd wurdt:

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

Hjirmei giet it oantal groepsberjochten en adverts nei de helte, en it advert fan elke node giet ien kear deis troch. It filter smyt berjochten wei dy't al 16 repeaters passearre binne. Nei in
herstart komt fan elke node ien advert troch. De eigen dokumintaasje fan de firmware set hjir ek
`filter hash 2`. Dizze side lit dat wei (sjoch
[Alle ynstellingen](#settings) foar it wêrom).

### In lawaaierich kanaal blokkearje {#channel}

```text
filter channel add #bot
```

Dyn repeater heart it kanaal noch. Hy jout it net mear troch oan oare
repeaters en companions (de nodes dêr't minsken berjochten mei stjoere). Oant 16 kanalen.
In kanaalnamme begjint mei `#`, of is `Public`.

Kanalen diele in hash fan 1 byte, dus sawat 1 kanaal op 256 hat deselde as
`#bot`. It filter kontrolearret ek de kanaalkaai, dus dy oare kanalen
komme noch altyd troch. `filter channel add hash #bot` blokkearret allinne op 'e hash
en smyt dêrmei de oare kanalen ek wei.

### Ien stjoerder ôfremje {#sender}

In bot dy't te faak pleatst op in kanaal datsto hâlde wolst:

```text
filter watch add #test
filter sender add Bob 60
```

Berjochten fan Bob op it kanaal Public en `#test` geane no ien kear yn 'e minút troch. De rest smyt it filter wei. It filter sjocht nei de namme yn it berjocht, dus in stjoerder dy't syn namme feroaret, komt der lâns.

In regel dy't te folle fangt, lykas `filter sender add *` foar elkenien,
kin foar ien stjoerder in útsûndering meitsje:

```text
filter allow add PA1XYZ Public
```

PA1XYZ komt no op Public troch elke regel foar stjoerders en tekst hinne. Oant 8 útsûnderingen.
Lit it kanaal wei, dan jildt it foar elk kanaal dat de regels lêze.

### In stjoerder dy't syn namme feroaret {#changing-name}

Some spam comes under a new name with every message. Look at what stays the
same, and write the rule for that.

De namme hâldt itselde begjin, en allinne it nûmer feroaret, bygelyks `Spammer278`
en dêrnei `Spammer540`. Lit it begjin oerienkomme:

```text
filter sender add Spammer*
```

De namme sjocht der elke kear itselde út, mar is skreaun mei letters út oare alfabetten dy't der itselde útsjogge. Dyn app lit ien namme sjen; it filter sjocht der tsientallen. Bliuwt de tekst itselde, filterje dan op in wurd út de tekst:

```text
filter text add #SpamSlogan
```

Kies in wurd dat gewoane berjochten net brûke, en probearje de regel earst mei
`filter dryrun on`. In regel op in faak brûkt wurd smyt ek echte berjochten wei.

### Ien repeater streamop blokkearje {#path}

As de rommel troch ien repeater binnenkomt, blokkearje dan syn prefix: it earste diel fan syn ID, yn heksadesimaal (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

Mei `filter path list` sjochsto de prefixen dy'tsto blokkearrest, mei `filter stats path` hoefolle
elk derfan weismiten hat. Mei `filter path remove a1b2` litsto him wer troch.
In koarte prefix lykas `a1` blokkearret ek elke oare repeater mei in ID dy't begjint
mei `a1`. Brûk de langste prefix dy'tsto kinst. Oant 8 prefixen.

## Alle ynstellingen {#settings}

Pakkettypen hawwe in nûmer. Op 'e repeater lit `filter types` deselde
nûmers sjen mei de nammen fan de firmware, lykas `TXT_MSG` en `GRP_TXT`:

| Nûmer | Type | Nûmer | Type |
| --- | --- | --- | --- |
| `00` | fersyk | `06` | groepsdata |
| `01` | antwurd | `07` | anonym fersyk |
| `02` | direkt berjocht | `08` | paad |
| `03` | befêstiging | `09` | trace |
| `04` | advert | `10` | multipart |
| `05` | groepsberjocht | `11` | kontrôle |

| Kommando | Wat it docht | Begjint op |
| --- | --- | --- |
| `filter on` / `filter off` | Set it filter oan of út. | út |
| `filter dryrun on` / `off` | Tel wat it weismite soe, mar jou alles dochs troch. | út |
| `filter hops <type> <max>` | Smyt in type wei dat al safolle repeaters passearre is, 0 oant 64. | 32 foar groepsberjochten, 8 foar de rest |
| `filter rate <type> <limit> <secs> [soft]` | Jou per `secs` op syn heechst `limit` fan in type troch. Mei `soft` nimt it trochjaan stadich ôf fan `soft` nei `limit`. `0` set de limyt út. | 20 per 60 s foar direkte berjochten en groepsberjochten, 10 foar adverts, 5 foar de rest |
| `filter advert <hours>` | Jou it advert fan elke node ien kear yn safolle oeren troch, oant 720. Mei `filter advert clear` ferjit it filter hokker nodes al trochkommen binne. | 0 (út) |
| `filter snr <dB>` / `off` | Jou gjin flood troch dy't ûnder dizze sinjaal-rûsferhâlding ynkaam, -30 oant 20. | út |
| `filter channel add <#name>` | Hâld op mei it trochjaan fan in kanaal. `filter channel add hash <#name>` blokkearret elk kanaal mei deselde hash. | gjin |
| `filter path add <hex>` | Smyt alles wei dat troch in repeater mei dizze prefix kaam, 2 oant 8 hex-sifers. | gjin |
| `filter sender add <name> [secs] [prob]` | Smyt groepsberjochten fan in stjoerder wei, op Public en kanalen dy't it filter yn 'e gaten hâldt. `Bot*` past op elke namme dy't mei Bot begjint. | gjin |
| `filter text add <word> [secs] [prob]` | Smyt groepsberjochten dy't in wurd befetsje wei, op Public en kanalen dy't it filter yn 'e gaten hâldt. `^word` past allinne oan it begjin, `word$` allinne oan 'e ein. | gjin |
| `filter allow add <sender> [channel]` | Lit in stjoerder foarby elke regel foar stjoerders en tekst, oant 8. | gjin |
| `filter watch add <#name>` | Lit de regels foar stjoerders en tekst dit kanaal ek lêze, oant 4. Public lêze se altyd. `filter watch add <name> <key>` foeget in privee kanaal ta oan de hân fan syn kaai, yn hex. | Public |
| `filter malformed on` / `off` | Smyt berjochten op Public wei dy't leech of stikken binne, of dêr't de datum mear as in wike fan ôfwykt (de datumkontrôle wachtet oant de klok ynsteld is). | út |
| `filter age <minutes>` / `off` | Smyt groepsberjochten wei dy't fierder werom of foarút datearre binne as dit, op Public en kanalen dy't it filter yn 'e gaten hâldt, 1 oant 10080. | út |
| `filter hash <bytes>` | Smyt pakketten wei mei in koartere paad-ID as dit, 1 oant 3. | 1 |
| `filter reset` | Set elke ynstelling werom nei de standertwearde. | |

Elke `add` hat in `remove` en in `list`, lykas `filter channel remove #bot`.
Yn stjoerder- en tekstregels lit `secs` ien berjocht per safolle sekonden troch.
Mei `prob` jildt de regel foar mar dat part fan de treffers, 1 oant 100. Oant 8
stjoerderregels en 8 tekstregels. Nammen en wurden binne gefoelich foar haadletters. In namme hat op syn heechst
15 tekens, in wurd 23.

In namme of wurd kin in patroan wêze. `[0-9]` past op ien sifer, `{2,4}` werhellet
wat derfoar stiet 2 oant 4 kear, en `a|b` past op it iene of it oare. `.{0,6}` past op
oant 6 willekeurige tekens. Sa fangt `Bot[0-9]{2,4}` Bot12, Bot123 en Bot1234.
In patroan kin gjin spaasje befetsje: de repeater knipt in kommando by elke spaasje op.
Brûk `.{1}` foar ien spaasje, lykas yn `buy.{1}now`.

Dizze ynstellingen smite mear wei as do miskien ferwachtest:

- `filter hash 2` smyt hast al it ferkear wei. Nodes stjoere standert paad-ID's fan 1 byte.
- `filter age` fertrout op 'e klok fan dyn repeater. Set him mei `clock sync` út
  de app, kontrolearje him mei `clock` en begjin rom: `filter age 60`. In repeater
  dêr'tst net by kinst, kin mei `clock mesh on` syn tiid helje út de adverts dy't er
  heart.

Elke ynstelling bliuwt bewarre nei in herstart.

## Wat it weismiten hat {#stats}

`filter` lit de totalen per reden sjen:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` lit de details fan ien ynstelling sjen. De ûnderwerpen binne
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` en `age`. `filter stats top` lit de earste byte fan de node-ID's sjen
dy't de measte fuortsmiten pakketten feroarsaakje. In soad nodes hawwe deselde byte.
`filter stats air` lit de stjoertiid sjen dy't dyn repeater besparre hat, omdat er dizze
pakketten net trochstjoerde.

De tellers begjinne wer by 0 nei in herstart en nei `clear stats`.
