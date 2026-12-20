---
title: Filtar paketa
lead: 'Spriječi da tvoj repetitor prosljeđuje smeće: poplave izdaleka, bota koji nikad ne staje, bučan kanal. Prvo isprobaj postavku, a zatim je uključi.'
description: 'Filtar paketa u DMC firmwareu za repetitore: što odbacuje, gotove postavke za običan i opterećen repetitor, sve naredbe filtra sa zadanim vrijednostima i kako vidjeti što je odbacio.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-19'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Repetitor (čvor koji prosljeđuje poruke dalje) ponavlja sve što čuje.
Na prometnom meshu među tim ima i smeća. Neki bot objavljuje poruku svake minute. Jedan čvor
svakih nekoliko minuta ponovno šalje svoj advert, pozdrav po kojem ga drugi pronalaze.
Stižu poruke koje su prošle pola zemlje. Svako ponavljanje oduzima
vrijeme u eteru svima oko tebe. S filtrom paketa tvoj repetitor odbacuje
takav promet umjesto da ga proslijedi. Da prvo otkriješ što preplavljuje tvoj mesh
i što osim filtra pomaže, pročitaj
[Učini mesh otpornim](/guides/resilient/).

{{< callout type="warning" >}}
Filtar paketa dio je **DMC firmwarea za repetitore**, verzije projekta
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore) za repetitore. Standardni
MeshCore nema filtar paketa. Ima `region denyf *` i
`set flood.max.unscoped`, koje nalaziš na stranici [CLI naredbe](/guides/cli/). Ovaj
vodič prati dev verziju 1.19.0.1 od 5. prosinca 2026. (`99e4f96`). Stabilna
verzija 1.19.0 nema `filter snr`, nema `filter allow` i nema privatnih
kanala na popisu za praćenje.
{{< /callout >}}

## Što filtar radi {#what}

Filtar gleda samo pakete koje tvoj repetitor prosljeđuje preplavljivanjem (šalje ih
svim čvorovima u dometu). Nikad ne dira ono što tvoj repetitor sam šalje
ni pakete koji poznatom rutom idu do jednog čvora. Prolaze i izravne poruke
te zahtjevi prema tvojim kontaktima i od njih. Filtar može odbaciti:

- pakete koji su već prošli onoliko repetitora (skokova) koliko dopuštaš, po
  vrsti paketa;
- više paketa jedne vrste u minuti nego što dopuštaš;
- advert čvora koji je već poslao jedan u zadnjih nekoliko sati;
- flood pakete koje je čuo preslabo da bi bili važni;
- poruke na kanalu koji blokiraš;
- sve što je stiglo preko jednog repetitora koji blokiraš;
- grupne poruke jednog pošiljatelja ili s jednom riječju ili uzorkom, ili samo
  neke od njih;
- grupne poruke koje su oštećene ili im je datum dalje u prošlosti ili budućnosti
  nego što dopuštaš.

Filtar je **isključen** dok ga ne uključiš. Postavljaš ga naredbama. Upiši
ih preko USB-a u [serijsku konzolu](/firmware/console/) na ovom webu. Ili
ih pošalji iz aplikacije MeshCore, kao u
[vodiču za repetitore](/repeater-guide/#config).

## Nabavi firmware {#firmware}

Flashaj **DutchMeshCore Repeater** pomoću flashera u
[DutchMeshCore Toolboxu](https://toolbox.dutchmeshcore.nl/). Firmware za observer
iz vodiča [MQTT na tvojem observeru](/guides/mqtt/) ima isti filtar.

## Prvo isprobaj {#dryrun}

U dry-run načinu filtar broji svaki paket koji bi odbacio, ali ga ipak prosljeđuje. Ovako isprobaj postavku prije nego što filtar išta odbaci:

```text
filter on
filter dryrun on
```

Dok je dry-run uključen, statusni redak naredbe `filter` završava s `(dry-run)`.
Brojači pokazuju što bi filtar odbacio. Pusti ga da radi jedan dan, a zatim ih
pogledaj (vidi [Što je odbacio](#stats)). Kad ti brojke izgledaju dobro, uključi
stvarno odbacivanje:

```text
filter dryrun off
```

## Preporučene postavke {#configs}

### Običan repetitor {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Prolazi do 20 grupnih poruka u minuti i do 5 izravnih poruka u minuti,
a neispravne grupne poruke filtar odbacuje. Obične postavke samog firmwarea
dopuštaju 20 izravnih poruka u minuti. Ova stranica uzima 5, vrijednost koju
firmware savjetuje od poplave izravnih poruka u srpnju 2026.

### Opterećen repetitor {#busy}

Za repetitor na visokoj lokaciji koji čuje cijelu regiju ili za onaj koji je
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

Ove postavke prepolovljuju grupne poruke i adverte, a advert svakog čvora propuštaju
jednom dnevno. Odbacuju poruke koje su već prošle 16 repetitora. Nakon
ponovnog pokretanja svakom čvoru prolazi jedan advert. Dokumentacija firmwarea ovdje
postavlja i `filter hash 2`. Ova stranica to izostavlja (razlog pročitaj u odjeljku
[Sve postavke](#settings)).

### Blokiraj bučan kanal {#channel}

```text
filter channel add #bot
```

Tvoj repetitor i dalje čuje kanal. Više ga ne prosljeđuje drugim
repetitorima ni companionima (čvorovima s kojih ljudi šalju poruke). Najviše 16 kanala.
Naziv kanala počinje s `#` ili glasi `Public`.

Kanali dijele hash od 1 bajta, pa otprilike 1 kanal od 256 ima isti hash kao
`#bot`. Filtar provjerava i ključ kanala, pa ti drugi kanali i dalje
prolaze. `filter channel add hash #bot` blokira samo po hashu, pa
odbacuje i te druge kanale.

### Uspori jednog pošiljatelja {#sender}

Za bota koji prečesto objavljuje na kanalu koji želiš zadržati:

```text
filter watch add #test
filter sender add Bob 60
```

Bobove poruke na kanalu Public i na `#test` sada prolaze jednom u minuti. Ostale
se odbacuju. Filtar provjerava ime u poruci, pa ga pošiljatelj koji promijeni
ime zaobilazi.

Pravilo koje obuhvaća previše, poput `filter sender add *` za sve,
može izuzeti jednog pošiljatelja:

```text
filter allow add PA1XYZ Public
```

PA1XYZ sada na kanalu Public prolazi sva pravila za pošiljatelje i tekst. Najviše 8 izuzetaka.
Izostavi kanal da izuzetak vrijedi na svim kanalima koje pravila provjeravaju.

### Pošiljatelj koji mijenja ime {#changing-name}

Neki spam stiže sa svakom porukom pod drugim imenom. Pogledaj što ostaje
isto i za to napiši pravilo.

Početak imena ostaje isti, a mijenja se samo broj, npr. `Spammer278`
pa `Spammer540`. Traži podudaranje po početku:

```text
filter sender add Spammer*
```

Ime svaki put izgleda isto, ali je napisano slovima iz drugih pisama
koja samo nalikuju našima. Aplikacija ti prikazuje jedno ime, a filtar vidi desetke. Kad
tekst ostaje isti, filtriraj po riječi iz teksta:

```text
filter text add #SpamSlogan
```

Odaberi riječ koju obične poruke ne koriste i pravilo prvo isprobaj s
`filter dryrun on`. Pravilo za čestu riječ odbacuje i stvarne poruke.

### Blokiraj jedan repetitor na putu {#path}

Kad smeće stiže preko jednog repetitora, blokiraj njegov prefiks: prvi
dio njegova ID-a, u heksadecimalnom zapisu (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` prikazuje prefikse koje blokiraš, a `filter stats path` koliko
je koji odbacio. `filter path remove a1b2` ponovno ga propušta.
Kratki prefiks poput `a1` blokira i svaki drugi repetitor čiji ID počinje
s `a1`. Koristi najdulji prefiks koji možeš. Možeš blokirati do 8 prefiksa.

## Sve postavke {#settings}

Vrste paketa imaju brojeve. Na repetitoru `filter types` prikazuje iste
brojeve s nazivima iz firmwarea, kao što su `TXT_MSG` i `GRP_TXT`:

| Broj | Vrsta | Broj | Vrsta |
| --- | --- | --- | --- |
| `00` | zahtjev | `06` | grupni podaci |
| `01` | odgovor | `07` | anonimni zahtjev |
| `02` | izravna poruka | `08` | putanja |
| `03` | potvrda | `09` | praćenje |
| `04` | advert | `10` | višedijelni paket |
| `05` | grupna poruka | `11` | kontrola |

| Naredba | Što radi | Početno |
| --- | --- | --- |
| `filter on` / `filter off` | Uključuje ili isključuje filtar. | isključeno |
| `filter dryrun on` / `off` | Broji odbačene pakete, ali ipak sve prosljeđuje. | isključeno |
| `filter hops <type> <max>` | Odbacuje pakete te vrste koji su već prošli kroz toliko repetitora, od 0 do 64. | 32 za grupne poruke, 8 za ostale |
| `filter rate <type> <limit> <secs> [soft]` | Propušta najviše `limit` paketa jedne vrste u `secs` sekundi. Uz `soft` propuštanje postupno slabi od `soft` do `limit`. `0` isključuje ograničenje. | 20 u 60 s za izravne i grupne poruke, 10 za adverte, 5 za ostale |
| `filter advert <hours>` | Propušta advert svakog čvora jednom u toliko sati, do 720. `filter advert clear` briše popis čvorova koji su već prošli. | 0 (isključeno) |
| `filter snr <dB>` / `off` | Ne prosljeđuje flood primljen ispod ovog omjera signala i šuma, od -30 do 20. | isključeno |
| `filter channel add <#name>` | Prestaje prosljeđivati kanal. `filter channel add hash <#name>` blokira svaki kanal s istim hashom. | nema |
| `filter path add <hex>` | Odbacuje sve što je stiglo preko repetitora s ovim prefiksom, od 2 do 8 hex znamenki. | nema |
| `filter sender add <name> [secs] [prob]` | Odbacuje grupne poruke jednog pošiljatelja na kanalu Public i praćenim kanalima. `Bot*` obuhvaća svako ime koje počinje s Bot. | nema |
| `filter text add <word> [secs] [prob]` | Odbacuje grupne poruke koje sadrže riječ, na kanalu Public i praćenim kanalima. `^word` pogađa riječ samo na početku, `word$` samo na kraju. | nema |
| `filter allow add <sender> [channel]` | Propušta pošiljatelja mimo svih pravila za pošiljatelje i tekst, najviše 8. | nema |
| `filter watch add <#name>` | Pravila za pošiljatelje i tekst čitaju i ovaj kanal, najviše 4. Public se uvijek čita. `filter watch add <name> <key>` dodaje privatni kanal prema njegovu ključu, u hex zapisu. | Public |
| `filter malformed on` / `off` | Odbacuje poruke na kanalu Public koje su prazne, oštećene ili im datum odstupa više od tjedan dana (provjera datuma čeka dok se ne postavi sat). | isključeno |
| `filter age <minutes>` / `off` | Odbacuje grupne poruke kojima datum odstupa u prošlost ili budućnost više od ovoga, na kanalu Public i praćenim kanalima, od 1 do 10080. | isključeno |
| `filter hash <bytes>` | Odbacuje pakete s kraćim ID-om puta od ovoga, od 1 do 3. | 1 |
| `filter reset` | Vraća svaku postavku na zadanu vrijednost. | |

Svaki `add` ima svoj `remove` i `list`, na primjer `filter channel remove #bot`.
U pravilima za pošiljatelje i tekst `secs` propušta jednu poruku u toliko sekundi.
`prob` primjenjuje pravilo samo na taj udio podudaranja, od 1 do 100. Možeš imati do 8
pravila za pošiljatelje i 8 pravila za tekst. Imena i riječi razlikuju velika i mala slova. Ime ima
do 15 znakova, a riječ do 23.

Ime ili riječ može biti uzorak. `[0-9]` odgovara jednoj znamenki, `{2,4}` ponavlja
ono što stoji ispred njega 2 do 4 puta, a `a|b` odgovara jednom ili drugom. `.{0,6}` odgovara
nizu do 6 bilo kojih znakova. Tako `Bot[0-9]{2,4}` hvata Bot12, Bot123 i Bot1234.
Uzorak ne može sadržavati razmak: repetitor razdvaja naredbu kod svakog razmaka.
Za jedan znak koristi `.{1}`, kao u `buy.{1}now`.

Ove postavke odbacuju više nego što možda očekuješ:

- `filter hash 2` odbacuje gotovo sav promet. Čvorovi po zadanom šalju ID-ove puta duljine 1 bajta.
- `filter age` oslanja se na sat tvojeg repetitora. Namjesti ga naredbom `clock sync` iz
  aplikacije, provjeri ga naredbom `clock` i počni s blagom vrijednošću: `filter age 60`. Repetitor
  do kojeg ne možeš doći može preuzeti vrijeme iz adverta koje čuje, naredbom
  `clock mesh on`.

Svaka postavka ostaje sačuvana i nakon ponovnog pokretanja.

## Što je odbacio {#stats}

`filter` prikazuje ukupne brojke po razlogu:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` prikazuje pojedinosti za jednu postavku. Teme su
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` i `age`. `filter stats top` prikazuje prvi bajt ID-ova čvorova
od kojih dolazi najviše odbačenih paketa. Isti bajt ima mnogo čvorova.
`filter stats air` prikazuje vrijeme u eteru koje je tvoj repetitor uštedio jer te
pakete nije proslijedio.

Brojači ponovno kreću od 0 nakon ponovnog pokretanja i nakon naredbe `clear stats`.
