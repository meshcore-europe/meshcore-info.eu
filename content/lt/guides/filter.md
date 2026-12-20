---
title: Paketų filtras
lead: 'Neleisk savo retransliatoriui perduoti šiukšlių: užtvindymų iš toli, nesustojančio boto, triukšmingo kanalo. Pirma išbandyk nustatymą, tada jį įjunk.'
description: 'DMC retransliatoriaus programinės įrangos paketų filtras: ką jis atmeta, paruošti nustatymai įprastam ir apkrautam retransliatoriui, visos filtro komandos su numatytosiomis reikšmėmis ir kaip pamatyti, ką jis atmetė.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-19'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Retransliatorius (mazgas, kuris perduoda žinutes toliau) kartoja viską, ką girdi.
Užimtame mesh tinkle tarp to būna ir šiukšlių. Botas rašo kas minutę. Vienas
mazgas kas kelias minutes iš naujo siunčia savo skelbimą, t. y. pasisveikinimą,
pagal kurį kiti jį randa. Ateina žinutės, nukeliavusios per pusę šalies. Kiekvienas
pakartojimas atima eterio laiką iš visų aplink tave. Paketų filtras leidžia tavo
retransliatoriui tokį srautą atmesti, užuot jį perdavus toliau. Kas pirmiausia
užtvindo tavo mesh tinklą ir kas padeda be filtro, rasi vadove
[Padaryk mesh tinklą atsparų](/guides/resilient/).

{{< callout type="warning" >}}
Paketų filtras yra **DMC retransliatoriaus programinės įrangos** dalis. Tai
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore) retransliatoriaus
versija. Standartiniame MeshCore paketų filtro nėra. Jame yra `region denyf *`
ir `set flood.max.unscoped`, jie aprašyti puslapyje [CLI komandos](/guides/cli/).
Šis vadovas remiasi 2026 m. gruodžio 5 d. 1.19.0.1 dev versija (`99e4f96`).
Stabilioje 1.19.0 versijoje nėra `filter snr`, nėra `filter allow`, o stebėjimo
sąraše negali būti privačių kanalų.
{{< /callout >}}

## Ką daro filtras {#what}

Filtras tikrina tik tuos paketus, kuriuos tavo retransliatorius perduoda užtvindymu
(siunčia visiems mazgams ryšio zonoje). Jis neliečia to, ką tavo retransliatorius siunčia
pats, ir paketų, keliaujančių žinomu maršrutu iki vieno mazgo. Tiesioginės žinutės ir
užklausos tavo kontaktams ir iš jų taip pat praeina. Filtras gali atmesti:

- paketus, kurie jau praėjo tiek retransliatorių (šuolių), kiek leidi tam
  paketo tipui;
- daugiau vieno tipo paketų per minutę, nei leidi;
- skelbimą iš mazgo, kuris per pastarąsias kelias valandas jau siuntė skelbimą;
- flood paketus, kuriuos jis girdėjo taip silpnai, kad jie nebeturi reikšmės;
- žinutes kanale, kurį blokuoji;
- viską, kas atėjo per vieną retransliatorių, kurį blokuoji;
- grupės žinutes iš vieno siuntėjo arba su vienu žodžiu ar šablonu, arba tik
  dalį jų;
- sugadintas grupės žinutes arba žinutes, kurių data nutolusi į praeitį ar
  ateitį labiau, nei leidi.

Filtras yra **išjungtas**, kol pats jo neįjungi. Jį nustatai komandomis. Rašyk jas per USB
šios svetainės [nuosekliojoje konsolėje](/firmware/console/). Arba siųsk jas iš
MeshCore programėlės, kaip aprašyta [retransliatoriaus vadove](/repeater-guide/#config).

## Kur gauti programinę įrangą {#firmware}

Įrašyk **DutchMeshCore Repeater** įrašymo įrankiu, kurį rasi
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Tokį patį filtrą turi ir
stebėtojo programinė įranga iš puslapio [MQTT tavo stebėtojui](/guides/mqtt/).

## Pirma išbandyk {#dryrun}

Bandomuoju režimu (dry-run) filtras skaičiuoja kiekvieną paketą, kurį atmestų, bet vis tiek jį perduoda. Taip išbandyk nustatymą, kol filtras dar nieko neatmeta:

```text
filter on
filter dryrun on
```

Kol bandomasis režimas įjungtas, komandos `filter` būsenos eilutė baigiasi `(dry-run)`. Skaitikliai
rodo, ką filtras būtų atmetęs. Palik jį veikti parą, tada peržiūrėk skaičius
(žr. [Ką jis atmetė](#stats)). Kai skaičiai atrodo tinkami, įjunk tikrą atmetimą:

```text
filter dryrun off
```

## Rekomenduojami nustatymai {#configs}

### Įprastas retransliatorius {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Praeina iki 20 grupinių žinučių per minutę ir iki 5 tiesioginių žinučių per minutę.
Sugadintos grupinės žinutės atmetamos. Pačios programinės įrangos įprasti nustatymai
leidžia 20 tiesioginių žinučių per minutę. Šiame puslapyje naudojame 5: tiek
programinė įranga pataria nuo tiesioginių žinučių užtvindymo 2026 m. liepą.

### Apkrautas retransliatorius {#busy}

Šie nustatymai skirti retransliatoriui aukštoje vietoje, kuris girdi visą regioną, arba
užtvindytam retransliatoriui:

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

Taip perpus sumažini grupinių žinučių ir skelbimų skaičių, o kiekvieno mazgo skelbimą
perduodi kartą per parą. Filtras atmeta žinutes, jau perėjusias 16 retransliatorių. Po
paleidimo iš naujo praeina po vieną kiekvieno mazgo skelbimą. Pačios programinės įrangos
dokumentacijoje čia dar nustatoma `filter hash 2`. Šiame puslapyje to nenaudojame
(priežastį rasi skyriuje [Visi nustatymai](#settings)).

### Užblokuok triukšmingą kanalą {#channel}

```text
filter channel add #bot
```

Tavo retransliatorius kanalą vis tiek girdi. Tik jo nebeperduoda kitiems
retransliatoriams ir kompanionams (mazgams, iš kurių žmonės rašo žinutes). Iki 16 kanalų.
Kanalo pavadinimas prasideda simboliu `#` arba yra `Public`.

Kanalų maišos reikšmė yra 1 baito ilgio, todėl maždaug 1 kanalas iš 256 turi tokią pačią kaip
`#bot`. Filtras tikrina ir kanalo raktą, todėl tie kiti kanalai
vis tiek praeina. `filter channel add hash #bot` blokuoja tik pagal maišos reikšmę,
todėl atmeta ir tuos kitus kanalus.

### Pristabdyk vieną siuntėją {#sender}

Tai tinka botui, kuris per dažnai rašo kanale, kurį nori palikti:

```text
filter watch add #test
filter sender add Bob 60
```

Bobo žinutės kanaluose Public ir `#test` dabar praeina kartą per minutę, o kitos atmetamos.
Filtras tikrina žinutėje esantį vardą, todėl siuntėjas, pasikeitęs vardą, filtrą apeina.

Taisyklė, kuri sugauna per daug, pavyzdžiui, `filter sender add *` visiems,
gali padaryti išimtį vienam siuntėjui:

```text
filter allow add PA1XYZ Public
```

PA1XYZ dabar apeina visas siuntėjų ir teksto taisykles kanale Public. Iki 8 išimčių.
Nenurodyk kanalo, ir išimtis galios visiems kanalams, kuriuos tikrina taisyklės.

### Siuntėjas, kuris keičia vardą {#changing-name}

Dalis šlamšto kiekvienoje žinutėje ateina vis nauju vardu. Žiūrėk, kas nesikeičia,
ir pagal tai rašyk taisyklę.

Vardo pradžia nesikeičia, keičiasi tik skaičius, pavyzdžiui, `Spammer278`,
o paskui `Spammer540`. Lygink pagal pradžią:

```text
filter sender add Spammer*
```

Vardas kaskart atrodo toks pat, bet parašytas panašiomis kitų abėcėlių raidėmis.
Tavo programėlė rodo vieną vardą, o filtras mato dešimtis. Kai tekstas nesikeičia,
taisyklę rašyk pagal žodį iš teksto:

```text
filter text add #SpamSlogan
```

Rinkis žodį, kurio įprastose žinutėse nebūna, ir pirma išbandyk taisyklę su
`filter dryrun on`. Taisyklė pagal dažną žodį atmeta ir tikras žinutes.

### Užblokuok vieną retransliatorių maršrute {#path}

Kai šlamštas ateina per vieną retransliatorių, užblokuok jo prefiksą: pirmąją jo ID dalį šešioliktaine forma (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` rodo tavo blokuojamus prefiksus, o `filter stats path` rodo, kiek atmetė
kiekvienas iš jų. Su `filter path remove a1b2` srautą vėl praleidi.
Trumpas prefiksas, pavyzdžiui, `a1`, blokuoja ir visus kitus retransliatorius, kurių ID
prasideda `a1`. Naudok kuo ilgesnį prefiksą. Gali užblokuoti iki 8 prefiksų.

## Visi nustatymai {#settings}

Paketų tipus nurodai numeriais. Retransliatoriuje komanda `filter types` rodo tuos pačius
numerius su programinės įrangos pavadinimais, pavyzdžiui, `TXT_MSG` ir `GRP_TXT`:

| Numeris | Tipas | Numeris | Tipas |
| --- | --- | --- | --- |
| `00` | užklausa | `06` | grupiniai duomenys |
| `01` | atsakymas | `07` | anoniminė užklausa |
| `02` | tiesioginė žinutė | `08` | maršrutas |
| `03` | patvirtinimas | `09` | sekimas |
| `04` | skelbimas | `10` | kelių dalių paketas |
| `05` | grupinė žinutė | `11` | valdymas |

| Komanda | Ką ji daro | Pradinė reikšmė |
| --- | --- | --- |
| `filter on` / `filter off` | Įjungia arba išjungia filtrą. | išjungta |
| `filter dryrun on` / `off` | Skaičiuoja atmestus paketus, bet vis tiek viską perduoda. | išjungta |
| `filter hops <type> <max>` | Atmeta šio tipo paketus, jau praėjusius pro tiek retransliatorių, nuo 0 iki 64. | 32 grupinėms žinutėms, 8 kitiems |
| `filter rate <type> <limit> <secs> [soft]` | Perduoda ne daugiau kaip `limit` vieno tipo paketų per `secs`. Su `soft` perdavimas palaipsniui retėja nuo `soft` iki `limit`. `0` išjungia ribą. | 20 per 60 s tiesioginėms ir grupinėms žinutėms, 10 skelbimams, 5 kitiems |
| `filter advert <hours>` | Perduoda kiekvieno mazgo skelbimą kartą per tiek valandų, iki 720. `filter advert clear` pamiršta, kurių mazgų skelbimai jau perduoti. | 0 (išjungta) |
| `filter snr <dB>` / `off` | Neperduoda flood paketo, jei jo signalo ir triukšmo santykis mažesnis už šį, nuo -30 iki 20. | išjungta |
| `filter channel add <#name>` | Nebeperduoda kanalo. `filter channel add hash <#name>` blokuoja visus kanalus su ta pačia maišos reikšme. | nėra |
| `filter path add <hex>` | Atmeta viską, kas atėjo per retransliatorių su šiuo prefiksu, nuo 2 iki 8 hex skaitmenų. | nėra |
| `filter sender add <name> [secs] [prob]` | Atmeta siuntėjo grupines žinutes kanale Public ir stebimuose kanaluose. `Bot*` tinka visiems vardams, prasidedantiems Bot. | nėra |
| `filter text add <word> [secs] [prob]` | Atmeta grupines žinutes su žodžiu kanale Public ir stebimuose kanaluose. `^word` tinka tik pradžioje, `word$` tik pabaigoje. | nėra |
| `filter allow add <sender> [channel]` | Leidžia siuntėjui apeiti visas siuntėjų ir teksto taisykles, iki 8. | nėra |
| `filter watch add <#name>` | Leidžia siuntėjų ir teksto taisyklėms skaityti ir šį kanalą, iki 4. Public skaitomas visada. `filter watch add <name> <key>` prideda privatų kanalą pagal jo raktą hex forma. | Public |
| `filter malformed on` / `off` | Atmeta kanalo Public žinutes, kurios tuščios, sugadintos arba kurių data skiriasi daugiau nei savaite (data tikrinama tik nustačius laikrodį). | išjungta |
| `filter age <minutes>` / `off` | Atmeta grupines žinutes, kurių data į praeitį ar ateitį nutolusi daugiau nei tiek, kanale Public ir stebimuose kanaluose, nuo 1 iki 10080. | išjungta |
| `filter hash <bytes>` | Atmeta paketus, kurių maršruto ID trumpesnis už šį, nuo 1 iki 3. | 1 |
| `filter reset` | Atkuria visų nustatymų numatytąsias reikšmes. | |

Kiekviena `add` komanda turi `remove` ir `list`, pavyzdžiui, `filter channel remove #bot`.
Siuntėjų ir teksto taisyklėse `secs` praleidžia vieną žinutę per tiek sekundžių.
`prob` taiko taisyklę tik tokiai atitikčių daliai, nuo 1 iki 100. Gali turėti iki 8
siuntėjų ir 8 teksto taisyklių. Varduose ir žodžiuose didžiosios ir mažosios raidės skiriasi.
Vardas gali turėti iki 15 ženklų, žodis iki 23.

Vardas arba žodis gali būti šablonas. `[0-9]` atitinka vieną skaitmenį, `{2,4}` kartoja
tai, kas yra prieš jį, nuo 2 iki 4 kartų, o `a|b` atitinka vieną arba kitą. `.{0,6}` atitinka
iki 6 bet kokių ženklų. Taigi `Bot[0-9]{2,4}` pagauna Bot12, Bot123 ir Bot1234.
Šablone negali būti tarpo: retransliatorius skaido komandą ties kiekvienu tarpu.
Vienam tarpui pakeisti naudok `.{1}`, pavyzdžiui, `buy.{1}now`.

Šie nustatymai atmeta daugiau, nei galėtum tikėtis:

- `filter hash 2` atmeta beveik visą srautą. Mazgai pagal nutylėjimą siunčia 1 baito
  maršruto ID.
- `filter age` pasikliauja tavo retransliatoriaus laikrodžiu. Nustatyk jį programėlėje
  komanda `clock sync`, patikrink komanda `clock` ir pradėk nuo didelės reikšmės:
  `filter age 60`. Retransliatorius, kurio negali pasiekti, gali imti laiką iš
  girdimų skelbimų, kai įjungta `clock mesh on`.

Visi nustatymai išlieka ir po paleidimo iš naujo.

## Ką jis atmetė {#stats}

`filter` rodo sumas pagal priežastį:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` rodo vieno nustatymo detales. Galimos temos:
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` ir `age`. `filter stats top` rodo pirmąjį ID baitą
tų mazgų, dėl kurių atmesta daugiausia paketų. Tą baitą turi daug mazgų.
`filter stats air` rodo, kiek eterio laiko sutaupė tavo retransliatorius, neperduodamas
šių paketų toliau.

Po paleidimo iš naujo ir po `clear stats` skaitikliai vėl pradeda nuo 0.
