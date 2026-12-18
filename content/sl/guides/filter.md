---
title: Filter paketov
lead: 'Prepreči, da bi tvoj repetitor posredoval smeti: poplave od daleč, bota, ki se nikoli ne ustavi, in hrupen kanal. Nastavitev najprej preizkusi, nato jo vklopi.'
description: 'Filter paketov v vdelani programski opremi DMC za repetitorje: kaj zavrže, pripravljene nastavitve za običajen in zelo obremenjen repetitor, vsi ukazi filtra s privzetimi vrednostmi in pregled zavrženih paketov.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Repetitor (vozlišče, ki sporočila posreduje naprej) ponovi vse, kar sliši.
V zasedeni mreži je vmes tudi odvečen promet. Bot objavi sporočilo vsako minuto.
Eno vozlišče vsakih nekaj minut znova pošlje svojo najavo, pozdrav, po katerem ga drugi najdejo.
Prispejo sporočila, ki so prepotovala pol države. Vsaka ponovitev vsem okrog tebe odvzame čas oddajanja.
S filtrom paketov tvoj repetitor tak promet zavrže, namesto da bi ga posredoval naprej.
Kaj tvojo mrežo najprej poplavlja in kaj poleg filtra še pomaga, preberi v
[Naredi mrežo odporno](/guides/resilient/).

{{< callout type="warning" >}}
Filter paketov je del **vdelane programske opreme DMC repeater**, različice
za repetitorje iz [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore).
Običajni MeshCore filtra paketov nima. Ima pa `region denyf *` in
`set flood.max.unscoped`, ki sta opisana na strani [Ukazi CLI](/guides/cli/). Ta
vodnik opisuje razvojno različico 1.19.0.1 z dne 5. decembra 2026 (`99e4f96`).
Stabilna različica 1.19.0 nima `filter snr`, nima `filter allow` in na
seznamu za spremljanje nima zasebnih kanalov.
{{< /callout >}}

## Kaj filter počne {#what}

Filter pregleduje samo pakete, ki jih tvoj repetitor posreduje s poplavljanjem (pošilja jih vsem vozliščem v dosegu). Nikoli se ne dotakne tega, kar tvoj repetitor pošlje sam, ali paketov, ki po znani poti potujejo do enega vozlišča. Prepusti tudi neposredna sporočila in zahteve, ki so namenjeni tvojim stikom ali prihajajo od njih. Zavrže lahko:

- pakete, ki so že prešli toliko repetitorjev (skokov), kot jih dovoliš,
  za vsako vrsto paketa posebej;
- več paketov ene vrste na minuto, kot jih dovoliš;
- najavo vozlišča, ki je najavo že poslalo v zadnjih urah;
- pakete s poplavljanjem, ki jih je slišal prešibko, da bi bili pomembni;
- sporočila na kanalu, ki ga blokiraš;
- vse, kar je prišlo skozi en repetitor, ki ga blokiraš;
- skupinska sporočila enega pošiljatelja ali z eno besedo ali vzorcem, ali
  samo nekatera od njih;
- skupinska sporočila, ki so pokvarjena ali imajo datum dlje v preteklosti
  ali prihodnosti, kot dovoliš.

Filter je **izklopljen**, dokler ga ne vklopiš. Nastaviš ga z ukazi. Vnesi jih prek USB v [serijski konzoli](/firmware/console/) na tem spletnem mestu. Lahko pa jih pošlješ iz aplikacije MeshCore, kot opisuje [vodnik za repetitorje](/repeater-guide/#config).

## Pridobi vdelano programsko opremo {#firmware}

**DutchMeshCore Repeater** naloži s programatorjem v orodju [DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Enak filter ima tudi vdelana programska oprema za opazovalce iz vodnika [MQTT na tvojem opazovalcu](/guides/mqtt/).

## Najprej preizkusi {#dryrun}

V načinu dry-run filter prešteje vsak paket, ki bi ga zavrgel, a ga vseeno posreduje naprej. Tako preizkusi nastavitev, preden filter karkoli zavrže:

```text
filter on
filter dryrun on
```

Dokler je dry-run vklopljen, se vrstica stanja ukaza `filter` konča z `(dry-run)`. Števci kažejo, kaj bi filter zavrgel. Filter pusti teči en dan, nato si števce oglej (glej [Kaj je filter zavrgel](#stats)). Ko so številke videti prave, vklopi pravo zavračanje:

```text
filter dryrun off
```

## Priporočene nastavitve {#configs}

### Običajen repetitor {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Filter prepusti do 20 skupinskih sporočil na minuto in do 5 neposrednih sporočil na minuto, pokvarjena skupinska sporočila pa zavrže. Običajna nastavitev same vdelane programske opreme dovoljuje 20 neposrednih sporočil na minuto. Ta stran uporablja vrednost 5, ki jo vdelana programska oprema priporoča od poplave neposrednih sporočil julija 2026.

### Zelo obremenjen repetitor {#busy}

Za repetitor na visoki lokaciji, ki sliši celo regijo, ali za repetitor, ki ga preplavlja promet:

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

Tako prepoloviš skupinska sporočila in oglase, oglas vsakega vozlišča pa prepustiš enkrat na dan. Sporočila, ki so šla že skozi 16 repetitorjev, repetitor zavrže. Po ponovnem zagonu filter od vsakega vozlišča prepusti en oglas. Dokumentacija vdelane programske opreme tukaj nastavi še `filter hash 2`, ta stran pa to nastavitev izpušča (razlog najdeš v razdelku [Vse nastavitve](#settings)).

### Blokiraj hrupen kanal {#channel}

```text
filter channel add #bot
```

Tvoj repetitor kanal še vedno sliši. Ne posreduje pa ga več drugim repetitorjem in companionom (vozliščem, s katerih ljudje pošiljajo sporočila). Največ 16 kanalov. Ime kanala se začne z `#` ali pa je `Public`.

Kanali si delijo 1-bajtni hash, zato ima približno 1 kanal od 256 enak hash kot
`#bot`. Filter preveri tudi ključ kanala, zato ti drugi kanali še vedno
gredo skozi. `filter channel add hash #bot` blokira samo na podlagi hasha, zato
zavrže tudi te druge kanale.

### Upočasni enega pošiljatelja {#sender}

Za bota, ki prepogosto objavlja na kanalu, ki ga želiš obdržati:

```text
filter watch add #test
filter sender add Bob 60
```

Filter zdaj Bobova sporočila na kanalu Public in v `#test` prepusti enkrat na minuto, ostala zavrže. Filter preverja ime v sporočilu, zato ga pošiljatelj, ki spremeni ime, obide.

Pravilo, ki zajame preveč, na primer `filter sender add *` za vse,
lahko izvzame enega pošiljatelja:

```text
filter allow add PA1XYZ Public
```

PA1XYZ zdaj obide vsa pravila za pošiljatelje in besedilo na kanalu Public. Največ 8 izjem.
Če kanala ne navedeš, izjema velja za vse kanale, ki jih pravila preverjajo.

### Pošiljatelj, ki spremeni ime {#changing-name}

Nekatera neželena sporočila prihajajo vsakič pod drugim imenom. Poglej, kaj ostaja enako, in pravilo napiši za to.

Začetek imena ostane enak, spreminja se samo številka, na primer `Spammer278`
in nato `Spammer540`. Ujemanje nastavi na začetek imena:

```text
filter sender add Spammer*
```

Ime je vsakič videti enako, a je zapisano z enako videčimi črkami
iz drugih abeced. Tvoja aplikacija pokaže eno ime, filter pa jih vidi na desetine. Kadar
se besedilo ne spreminja, nastavi ujemanje na besedo iz besedila:

```text
filter text add #SpamSlogan
```

Izberi besedo, ki je običajna sporočila ne uporabljajo, in pravilo najprej preizkusi
z `filter dryrun on`. Pravilo s pogosto besedo zavrže tudi prava sporočila.

### Blokiraj en repetitor na poti {#path}

Če smeti prihajajo prek enega repetitorja, blokiraj njegovo predpono: prvi
del njegovega ID-ja v šestnajstiškem zapisu (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` pokaže predpone, ki jih blokiraš, `filter stats path` pa, koliko je zavrgla vsaka od njih. Z ukazom `filter path remove a1b2` predpono spet prepustiš. Kratka predpona, kot je `a1`, blokira tudi vsak drug repetitor, katerega ID se začne z `a1`. Uporabi čim daljšo predpono. Blokiraš lahko do 8 predpon.

## Vse nastavitve {#settings}

Vrste paketov imajo številke. Na repetitorju ukaz `filter types` pokaže iste številke z imeni iz vdelane programske opreme, kot sta `TXT_MSG` in `GRP_TXT`:

| Številka | Vrsta | Številka | Vrsta |
| --- | --- | --- | --- |
| `00` | zahteva | `06` | skupinski podatki |
| `01` | odgovor | `07` | anonimna zahteva |
| `02` | neposredno sporočilo | `08` | pot |
| `03` | potrditev | `09` | sled |
| `04` | oglas | `10` | večdelni paket |
| `05` | skupinsko sporočilo | `11` | nadzor |

| Ukaz | Kaj naredi | Začetna vrednost |
| --- | --- | --- |
| `filter on` / `filter off` | Vklopi ali izklopi filter. | izklopljeno |
| `filter dryrun on` / `off` | Šteje zavržene pakete, a vseeno vse posreduje naprej. | izklopljeno |
| `filter hops <type> <max>` | Zavrže pakete te vrste, ki so šli že skozi toliko repetitorjev, od 0 do 64. | 32 za skupinska sporočila, 8 za ostale |
| `filter rate <type> <limit> <secs> [soft]` | Prepusti največ `limit` paketov ene vrste na `secs` sekund. S `soft` filter prepuščanje postopno zmanjšuje od `soft` do `limit`. `0` izklopi omejitev. | 20 na 60 s za neposredna in skupinska sporočila, 10 za najave, 5 za ostale |
| `filter advert <hours>` | Najavo vsakega vozlišča prepusti enkrat na toliko ur, največ 720. `filter advert clear` pozabi, katera vozlišča so že šla skozi. | 0 (izklopljeno) |
| `filter snr <dB>` / `off` | Ne posreduje paketov s poplavljanjem, ki jih sliši pod tem razmerjem signal/šum, od -30 do 20. | izklopljeno |
| `filter channel add <#name>` | Neha posredovati sporočila s tega kanala. `filter channel add hash <#name>` blokira vsak kanal z enakim hashem. | brez |
| `filter path add <hex>` | Zavrže vse, kar je prišlo skozi repetitor s to predpono, od 2 do 8 šestnajstiških števk. | brez |
| `filter sender add <name> [secs] [prob]` | Zavrže skupinska sporočila enega pošiljatelja na kanalu Public in kanalih na seznamu za spremljanje. `Bot*` zajame vsako ime, ki se začne z Bot. | brez |
| `filter text add <word> [secs] [prob]` | Zavrže skupinska sporočila z določeno besedo na kanalu Public in kanalih na seznamu za spremljanje. `^word` zajame besedo samo na začetku, `word$` samo na koncu. | brez |
| `filter allow add <sender> [channel]` | Pošiljatelja spusti mimo vseh pravil za pošiljatelje in besedilo, največ 8. | brez |
| `filter watch add <#name>` | Pravilom za pošiljatelje in besedilo dovoli brati tudi ta kanal, največ 4. Kanal Public pravila berejo vedno. `filter watch add <name> <key>` doda zasebni kanal z njegovim ključem v šestnajstiškem zapisu. | Public |
| `filter malformed on` / `off` | Zavrže sporočila na kanalu Public, ki so prazna, pokvarjena ali imajo datum, ki odstopa za več kot en teden (preverjanje datuma počaka, dokler ura ni nastavljena). | izklopljeno |
| `filter age <minutes>` / `off` | Zavrže skupinska sporočila na kanalu Public in kanalih na seznamu za spremljanje, katerih datum je dlje v preteklosti ali prihodnosti od te vrednosti, od 1 do 10080. | izklopljeno |
| `filter hash <bytes>` | Zavrže pakete s krajšim ID-jem poti od te vrednosti, od 1 do 3. | 1 |
| `filter reset` | Vse nastavitve vrne na privzete vrednosti. | |

Vsak `add` ima tudi `remove` in `list`, na primer `filter channel remove #bot`.
V pravilih za pošiljatelje in besedilo `secs` prepusti eno sporočilo na toliko sekund. `prob` uporabi pravilo samo za ta delež ujemanj, od 1 do 100. Nastaviš lahko do 8 pravil za pošiljatelje in 8 pravil za besedilo. Pri imenih in besedah se velike in male črke razlikujejo. Ime ima lahko do 15 znakov, beseda do 23.

Ime ali beseda je lahko vzorec. `[0-9]` zajame eno števko, `{2,4}` ponovi
to, kar stoji pred njim, 2- do 4-krat, `a|b` pa zajame eno ali drugo. `.{0,6}` zajame
do 6 poljubnih znakov. Tako `Bot[0-9]{2,4}` ujame Bot12, Bot123 in Bot1234.
Vzorec ne more vsebovati presledka: repetitor ukaz razdeli pri vsakem presledku.
Za en presledek uporabi `.{1}`, kot v `buy.{1}now`.

Te nastavitve zavržejo več, kot morda pričakuješ:

- `filter hash 2` zavrže skoraj ves promet. Vozlišča privzeto pošiljajo 1-bajtne ID-je poti.
- `filter age` se zanaša na uro tvojega repetitorja. Nastavi jo z ukazom `clock sync` v
  aplikaciji, preveri jo z `clock` in začni z ohlapno vrednostjo: `filter age 60`. Repetitor,
  ki ga ne moreš doseči, lahko čas prevzame iz najav, ki jih sliši, z ukazom `clock mesh on`.

Vsaka nastavitev ostane shranjena tudi po ponovnem zagonu.

## Kaj je filter zavrgel {#stats}

`filter` pokaže seštevke po razlogih:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` pokaže podrobnosti za eno nastavitev. Teme so
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` in `age`. `filter stats top` pokaže prvi bajt ID-jev vozlišč,
zaradi katerih je zavrženih največ paketov. Ta bajt si deli veliko vozlišč.
`filter stats air` pokaže čas oddajanja, ki ga je tvoj repetitor prihranil, ker teh
paketov ni posredoval naprej.

Števci začnejo znova pri 0 po ponovnem zagonu in po ukazu `clear stats`.
