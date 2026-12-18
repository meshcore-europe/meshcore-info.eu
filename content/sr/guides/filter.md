---
title: Filter paketa
lead: 'Spreči da tvoj repetitor prosleđuje smeće: poplave iz daljine, bota koji nikad ne staje, bučan kanal. Prvo isprobaj podešavanje, pa ga onda uključi.'
description: 'Filter paketa u DMC firmveru za repetitore: šta odbacuje, gotova podešavanja za običan i opterećen repetitor, sve komande filtera s početnim vrednostima i kako da vidiš šta je odbačeno.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Repetitor (čvor koji prosleđuje poruke dalje) ponavlja sve što čuje.
Na zauzetoj mesh mreži među tim ima i smeća. Neki bot šalje poruku svakog minuta. Jedan čvor ponovo šalje
svoj advert, pozdrav po kome ga drugi pronalaze, na svakih nekoliko minuta.
Stižu poruke koje su prešle pola zemlje. Svako ponavljanje oduzima
vreme u etru svima oko tebe. Filterom paketa tvoj repetitor odbacuje
taj saobraćaj umesto da ga prosledi. Kako da prvo otkriješ šta preplavljuje tvoju mesh mrežu
i šta pomaže pored filtera, pročitaj u vodiču
[Učini mesh mrežu otpornom](/guides/resilient/).

{{< callout type="warning" >}}
Filter paketa je deo **DMC firmvera za repetitor**, verzije za repetitor iz projekta
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Standardni
MeshCore nema filter paketa. Ima `region denyf *` i
`set flood.max.unscoped`, opisane na stranici [CLI komande](/guides/cli/). Ovaj
vodič prati dev build 1.19.0.1 od 5. decembra 2026. (`99e4f96`). Stabilni
build 1.19.0 nema `filter snr`, nema `filter allow` i nema privatne
kanale na listi praćenja.
{{< /callout >}}

## Šta filter radi {#what}

Filter proverava samo pakete koje tvoj repetitor prosleđuje plavljenjem (šalje ih
svim čvorovima u dometu). Nikad ne dira ono što tvoj repetitor sam šalje,
niti pakete koji poznatom rutom idu do jednog čvora. Prolaze i direktne poruke
i zahtevi od tvojih kontakata i ka njima. Filter može da odbaci:

- pakete koji su već prošli onoliko repetitora (hopova) koliko dozvoliš, po
  tipu paketa;
- više paketa jednog tipa u minutu nego što dozvoliš;
- advert čvora koji je već poslao advert u poslednjih nekoliko sati;
- flood pakete koje je primio preslabo da bi bili bitni;
- poruke na kanalu koji blokiraš;
- sve što je stiglo preko jednog repetitora koji blokiraš;
- grupne poruke jednog pošiljaoca ili sa određenom reči ili šablonom, ili
  samo neke od njih;
- grupne poruke koje su oštećene ili imaju datum dalje u prošlosti ili
  budućnosti nego što dozvoliš.

Filter je **isključen** dok ga ne uključiš. Podešavaš ga komandama. Možeš da ih
ukucaš preko USB-a u [serijskoj konzoli](/firmware/console/) na ovom sajtu. Možeš i da ih
pošalješ iz MeshCore aplikacije, kao u
[vodiču za repetitore](/repeater-guide/#config).

## Nabavi firmver {#firmware}

Fleširaj **DutchMeshCore Repeater** pomoću flešera u
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Observer
firmver iz vodiča [MQTT na tvom observeru](/guides/mqtt/) ima isti filter.

## Prvo isprobaj {#dryrun}

U probnom režimu (dry-run) filter broji svaki paket koji bi odbacio, ali ga ipak
prosleđuje. Ovako isprobaj podešavanje pre nego što filter išta odbaci:

```text
filter on
filter dryrun on
```

Dok je dry-run uključen, statusni red komande `filter` završava se sa `(dry-run)`. Brojači
pokazuju šta bi filter odbacio. Pusti ga da radi jedan dan, pa ih pogledaj
(vidi [Šta je odbačeno](#stats)). Kad ti brojevi deluju kako treba, uključi
pravo odbacivanje:

```text
filter dryrun off
```

## Preporučena podešavanja {#configs}

### Običan repetitor {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Prolazi do 20 grupnih poruka u minutu i do 5 direktnih poruka u minutu,
a neispravne grupne poruke se odbacuju. Uobičajeno podešavanje samog firmvera dozvoljava
20 direktnih poruka u minutu. Ova stranica koristi 5, koliko firmver savetuje
od poplave direktnih poruka u julu 2026.

### Opterećen repetitor {#busy}

Za repetitor na visokoj lokaciji koji čuje ceo region ili za repetitor koji je
preplavljen:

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

Ovo prepolovljava grupne poruke i adverte i propušta advert svakog čvora jednom dnevno.
Odbacuju se poruke koje su već prošle kroz 16 repetitora. Posle
restarta prolazi po jedan advert svakog čvora. Dokumentacija firmvera ovde navodi i
`filter hash 2`, a ova stranica to izostavlja (razlog je u odeljku
[Sva podešavanja](#settings)).

### Blokiraj bučan kanal {#channel}

```text
filter channel add #bot
```

Tvoj repetitor i dalje čuje taj kanal. Više ga ne prosleđuje drugim
repetitorima i companion čvorovima (čvorovima sa kojih ljudi šalju poruke). Najviše 16 kanala.
Ime kanala počinje sa `#` ili glasi `Public`.

Kanali dele heš od 1 bajta, pa oko 1 kanal od 256 ima isti heš kao
`#bot`. Filter proverava i ključ kanala, pa ti drugi kanali i dalje
prolaze. `filter channel add hash #bot` blokira samo po hešu i zato
odbacuje i te druge kanale.

### Uspori jednog pošiljaoca {#sender}

Za bota koji prečesto objavljuje na kanalu koji želiš da zadržiš:

```text
filter watch add #test
filter sender add Bob 60
```

Bobove poruke na kanalu Public i na `#test` sada prolaze jednom u minutu. Ostale se odbacuju. Filter proverava ime u poruci, pa pošiljalac koji promeni ime prolazi kroz filter.

Pravilo koje obuhvata previše, na primer `filter sender add *` za sve,
može da izuzme jednog pošiljaoca:

```text
filter allow add PA1XYZ Public
```

PA1XYZ sada prolazi sva pravila za pošiljaoce i tekst na kanalu Public. Najviše 8 izuzetaka.
Izostavi kanal da bi izuzetak važio za sve kanale koje pravila čitaju.

### Pošiljalac koji menja ime {#changing-name}

Neki spam stiže sa novim imenom u svakoj poruci. Pogledaj šta se ne
menja i napiši pravilo za to.

Ime zadržava početak, a menja se samo broj, na primer `Spammer278`
pa `Spammer540`. Proveravaj početak:

```text
filter sender add Spammer*
```

Ime svaki put izgleda isto, ali je napisano sličnim slovima
iz drugih pisama. Tvoja aplikacija prikazuje jedno ime, a filter vidi desetine. Kad
tekst ostane isti, filtriraj po reči iz teksta:

```text
filter text add #SpamSlogan
```

Izaberi reč koju obične poruke ne koriste i prvo isprobaj pravilo uz
`filter dryrun on`. Pravilo za čestu reč odbacuje i prave poruke.

### Blokiraj jedan repetitor na putanji {#path}

Kad smeće stiže preko jednog repetitora, blokiraj njegov prefiks: prvi deo njegovog ID-a, u heksadecimalnom zapisu (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` prikazuje prefikse koje blokiraš, a `filter stats path` koliko
je koji odbacio. `filter path remove a1b2` ga ponovo propušta.
Kratak prefiks kao `a1` blokira i svaki drugi repetitor čiji ID počinje
sa `a1`. Koristi najduži prefiks koji možeš. Najviše 8 prefiksa.

## Sva podešavanja {#settings}

Tipove paketa navodiš brojem. Na repetitoru `filter types` prikazuje iste
brojeve s nazivima iz firmvera, kao što su `TXT_MSG` i `GRP_TXT`:

| Broj | Tip | Broj | Tip |
| --- | --- | --- | --- |
| `00` | zahtev | `06` | grupni podaci |
| `01` | odgovor | `07` | anonimni zahtev |
| `02` | direktna poruka | `08` | putanja |
| `03` | potvrda | `09` | praćenje |
| `04` | advert | `10` | višedelni paket |
| `05` | grupna poruka | `11` | kontrolni paket |

| Komanda | Šta radi | Početna vrednost |
| --- | --- | --- |
| `filter on` / `filter off` | Uključuje ili isključuje filter. | isključen |
| `filter dryrun on` / `off` | Broji odbacivanja, ali i dalje prosleđuje sve. | isključen |
| `filter hops <type> <max>` | Odbacuje pakete tog tipa koji su već prošli kroz ovoliko repetitora, od 0 do 64. | 32 za grupne poruke, 8 za ostale |
| `filter rate <type> <limit> <secs> [soft]` | Propušta najviše `limit` paketa jednog tipa na `secs` sekundi. Uz `soft`, propuštanje postepeno opada od `soft` do `limit`. `0` isključuje ograničenje. | 20 na 60 s za direktne i grupne poruke, 10 za adverte, 5 za ostale |
| `filter advert <hours>` | Propušta advert svakog čvora jednom na ovoliko sati, najviše 720. `filter advert clear` briše evidenciju o čvorovima koji su već prošli. | 0 (isključeno) |
| `filter snr <dB>` / `off` | Ne prosleđuje flood primljen sa odnosom signal/šum ispod ove vrednosti, od -30 do 20. | isključen |
| `filter channel add <#name>` | Više ne prosleđuje taj kanal. `filter channel add hash <#name>` blokira svaki kanal sa istim hešom. | nijedan |
| `filter path add <hex>` | Odbacuje sve što je stiglo preko repetitora sa ovim prefiksom, od 2 do 8 hex cifara. | nijedan |
| `filter sender add <name> [secs] [prob]` | Odbacuje grupne poruke jednog pošiljaoca, na kanalu Public i kanalima na listi praćenja. `Bot*` obuhvata svako ime koje počinje sa Bot. | nijedan |
| `filter text add <word> [secs] [prob]` | Odbacuje grupne poruke koje sadrže određenu reč, na kanalu Public i kanalima na listi praćenja. `^word` obuhvata reč samo na početku, `word$` samo na kraju. | nijedan |
| `filter allow add <sender> [channel]` | Izuzima pošiljaoca iz svih pravila za pošiljaoce i tekst, najviše 8. | nijedan |
| `filter watch add <#name>` | Pravila za pošiljaoce i tekst čitaju i ovaj kanal, najviše 4. Public se uvek čita. `filter watch add <name> <key>` dodaje privatni kanal po njegovom ključu, u hex zapisu. | Public |
| `filter malformed on` / `off` | Odbacuje poruke na kanalu Public koje su prazne, oštećene ili im datum odstupa više od nedelju dana (provera datuma čeka da se podesi sat). | isključen |
| `filter age <minutes>` / `off` | Odbacuje grupne poruke čiji datum odstupa više od ove vrednosti, unazad ili unapred, na kanalu Public i kanalima na listi praćenja, od 1 do 10080. | isključen |
| `filter hash <bytes>` | Odbacuje pakete čiji je ID putanje kraći od ove vrednosti, od 1 do 3. | 1 |
| `filter reset` | Vraća sva podešavanja na podrazumevane vrednosti. | |

Svako `add` ima svoje `remove` i `list`, na primer `filter channel remove #bot`.
U pravilima za pošiljaoce i tekst `secs` propušta jednu poruku na toliko sekundi.
`prob` primenjuje pravilo samo na taj udeo poklapanja, od 1 do 100. Najviše 8
pravila za pošiljaoce i 8 pravila za tekst. Imena i reči razlikuju velika i mala slova. Ime ima najviše
15 znakova, a reč najviše 23.

Ime ili reč može biti šablon. `[0-9]` odgovara jednoj cifri, `{2,4}` ponavlja
ono što stoji ispred 2 do 4 puta, a `a|b` odgovara jednom ili drugom. `.{0,6}` odgovara
najviše 6 bilo kojih znakova. Tako `Bot[0-9]{2,4}` hvata Bot12, Bot123 i Bot1234.
Šablon ne sme da sadrži razmak: repetitor deli komandu na svakom razmaku.
Za jedan razmak koristi `.{1}`, kao u `buy.{1}now`.

Ova podešavanja odbacuju više nego što očekuješ:

- `filter hash 2` odbacuje skoro sav saobraćaj. Čvorovi podrazumevano šalju ID putanje od 1 bajta.
- `filter age` se oslanja na sat tvog repetitora. Podesi ga komandom `clock sync` iz
  aplikacije, proveri ga komandom `clock` i počni s izdašnom granicom: `filter age 60`. Repetitor
  kom ne možeš da pristupiš može da preuzme vreme iz adverta koje čuje, uz
  `clock mesh on`.

Svako podešavanje ostaje sačuvano posle restarta.

## Šta je odbačeno {#stats}

`filter` prikazuje zbirove po razlogu:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` prikazuje detalje za jedno podešavanje. Teme su
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` i `age`. `filter stats top` prikazuje prvi bajt ID-a čvorova
koji su izazvali najviše odbacivanja. Taj bajt deli mnogo čvorova.
`filter stats air` prikazuje koliko je vremena u etru tvoj repetitor uštedeo jer ove
pakete nije prosledio dalje.

Brojači ponovo kreću od 0 posle restarta i posle `clear stats`.
