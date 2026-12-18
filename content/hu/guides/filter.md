---
title: Csomagszűrő
lead: 'Ne engedd, hogy az átjátszód továbbadja a szemetet: a messziről jövő floodot, a soha le nem álló botot, a zajos csatornát. Előbb próbálj ki egy beállítást, aztán kapcsold be.'
description: 'A DMC átjátszó-firmware csomagszűrője: mit dob el, kész beállítások egy átlagos és egy forgalmas átjátszóhoz, minden szűrőparancs az alapértékével, és hogyan nézheted meg, mit dobott el.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Az átjátszó (egy csomópont, amely továbbadja az üzeneteket) mindent megismétel, amit hall. Egy forgalmas mesh-en ebbe a szemét is beletartozik. Egy bot percenként posztol. Egy csomópont néhány percenként újraküldi az advertjét, azt a köszönést, amelyből a többiek megtalálják. Olyan üzenetek is érkeznek, amelyek fél országot bejártak. Minden ismétlés a körülötted lévőktől vesz el adásidőt. A csomagszűrővel az átjátszód eldobhatja ezt a forgalmat, ahelyett hogy továbbadná. Ha tudni szeretnéd, mi árasztja el elsőként a mesh-edet, és mi segít még a szűrőn kívül, olvasd el ezt: [A mesh ellenállóvá tétele](/guides/resilient/).

{{< callout type="warning" >}}
A csomagszűrő a **DMC átjátszó firmware** része. Ez a
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore) átjátszó buildje.
A gyári MeshCore-ban nincs csomagszűrő. Van benne `region denyf *` és
`set flood.max.unscoped`, ezeket a [CLI parancsok](/guides/cli/) oldalon
találod. Ez az útmutató a 2026. december 5-i 1.19.0.1 dev buildet követi
(`99e4f96`). A stabil 1.19.0 buildben nincs `filter snr`, nincs `filter allow`,
és a figyelőlistára nem vehetsz fel privát csatornákat.
{{< /callout >}}

## Mit csinál a szűrő {#what}

A szűrő csak azokat a csomagokat nézi, amelyeket az átjátszód flooddal ad tovább (vagyis
minden hatótávon belüli csomópontnak elküldi). Soha nem nyúl ahhoz, amit az átjátszód maga
küld. Azokhoz a csomagokhoz sem, amelyek ismert útvonalon mennek egy csomóponthoz. A saját
kapcsolataidtól jövő és nekik szóló közvetlen üzenetek és kérések is átmennek. Ezeket dobhatja el:

- azokat a csomagokat, amelyek már annyi átjátszón (ugráson) mentek át, amennyit csomagtípusonként
  megengedsz;
- egy típusból percenként több csomagot, mint amennyit megengedsz;
- egy csomópont advertjét, ha az már küldött egyet az elmúlt órákban;
- azokat a floodokat, amelyeket túl gyengén hallott ahhoz, hogy számítsanak;
- az általad tiltott csatorna üzeneteit;
- mindent, ami egy általad tiltott átjátszón keresztül érkezett;
- egy adott feladó csoportüzeneteit, vagy az adott szót vagy mintát tartalmazókat, vagy
  csak ezek egy részét;
- a hibás csoportüzeneteket, vagy azokat, amelyek dátuma a megengedettnél
  régebbi vagy későbbi.

A szűrő **ki van kapcsolva**, amíg be nem kapcsolod. Parancsokkal állítod be. Ezeket USB-n
gépelheted be az oldal [soros konzoljában](/firmware/console/). Vagy elküldheted őket a
MeshCore appból, ahogy az [átjátszó-útmutatóban](/repeater-guide/#config) látod.

## A firmware beszerzése {#firmware}

Flasheld a **DutchMeshCore Repeater** firmware-t a
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/) flasherével. Az
[MQTT az observereden](/guides/mqtt/) oldal observer-firmware-ében ugyanez a szűrő van.

## Előbb próbáld ki {#dryrun}

Próbaüzemben a szűrő minden csomagot megszámol, amelyet eldobna, de mégis továbbadja őket. Így tesztelj egy beállítást, mielőtt az bármit eldobna:

```text
filter on
filter dryrun on
```

Amíg a dry-run be van kapcsolva, a `filter` állapotsora `(dry-run)` végződésű. A
számlálók azt mutatják, mit dobott volna el. Hagyd futni egy napig, aztán nézd meg
őket (lásd [Mit dobott el](#stats)). Ha a számok rendben vannak, élesítsd a szűrőt:

```text
filter dryrun off
```

## Ajánlott beállítások {#configs}

### Átlagos átjátszó {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

A csoportüzenetekből percenként legfeljebb 20, a közvetlen üzenetekből legfeljebb 5
megy át, a hibás csoportüzeneteket pedig a szűrő eldobja. A firmware saját átlagos beállítása
percenként 20 közvetlen üzenetet enged. Ez az oldal az 5-öt használja, amelyet a firmware
a 2026 júliusi közvetlenüzenet-áradat óta javasol.

### Forgalmas átjátszó {#busy}

Magaslaton álló átjátszóhoz, amely egy egész régiót hall, vagy amelyet elárasztanak:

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

Ez megfelezi a csoportüzeneteket és az advertöket, és minden csomópont advertjét naponta
egyszer engedi át. Eldobja azokat az üzeneteket, amelyek már 16 átjátszón mentek át.
Újraindítás után minden csomópontnak egy advertje átjut. A firmware saját dokumentációja itt
a `filter hash 2` parancsot is beállítja. Ez az oldal kihagyja (az okát lásd a
[Minden beállítás](#settings) részben).

### Zajos csatorna tiltása {#channel}

```text
filter channel add #bot
```

Az átjátszód továbbra is hallja a csatornát. Más átjátszóknak és companionöknek viszont már nem adja tovább (ezekről a csomópontokról üzennek az emberek). Legfeljebb 16 csatorna. A csatorna neve `#` jellel kezdődik, vagy `Public`.

A csatornák hashe 1 bájtos, így körülbelül 256 csatornából 1-nek ugyanaz a hashe, mint a
`#bot` csatornáé. A szűrő a csatornakulcsot is ellenőrzi, így ezek a csatornák
továbbra is átjutnak. A `filter channel add hash #bot` csak a hash alapján tilt, ezért
a többi csatornát is eldobja.

### Egy feladó lassítása {#sender}

Egy bot túl gyakran posztol egy csatornán, amelyet meg akarsz tartani:

```text
filter watch add #test
filter sender add Bob 60
```

Bob üzenetei a Public és a `#test` csatornán mostantól percenként egyszer mennek át. A többit a szűrő eldobja. A szűrő az üzenetben szereplő nevet figyeli. Ha a feladó megváltoztatja a nevét, átjut rajta.

Ha egy szabály túl sokat fog meg, például a mindenkire érvényes `filter sender add *`, egy feladót kivehetsz alóla:

```text
filter allow add PA1XYZ Public
```

A PA1XYZ a Public csatornán mostantól minden feladó- és szövegszabályon átjut. Legfeljebb 8 kivétel.
Ha kihagyod a csatornát, a kivétel minden csatornára érvényes, amelyet a szabályok figyelnek.

### Feladó, amely megváltoztatja a nevét {#changing-name}

Némelyik spam minden üzenetnél új néven érkezik. Figyeld meg, mi marad változatlan, és arra írd meg a szabályt.

A név eleje marad, csak a szám változik, például `Spammer278`, aztán
`Spammer540`. Az elejére szűrj:

```text
filter sender add Spammer*
```

A név minden alkalommal ugyanúgy néz ki, de más ábécék hasonló kinézetű
betűivel írják. Az appod egy nevet mutat, a szűrő tucatnyit lát. Ha a
szöveg ugyanaz marad, szűrj a szöveg egyik szavára:

```text
filter text add #SpamSlogan
```

Válassz olyan szót, amelyet a hétköznapi üzenetek nem használnak, és a szabályt
előbb a `filter dryrun on` paranccsal próbáld ki. Egy gyakori szóra írt szabály a valódi üzeneteket is eldobja.

### Egy korábbi átjátszó tiltása {#path}

Ha a szemét egyetlen átjátszón keresztül érkezik, tiltsd le az előtagját: az azonosítója első részét, hexadecimális (hex) alakban.

```text
filter path add a1b2
filter path list
filter stats path
```

A `filter path list` megmutatja a tiltott előtagokat, a `filter stats path` pedig azt,
mennyit dobott el mindegyik. A `filter path remove a1b2` újra átengedi. Egy rövid
előtag, például az `a1`, minden más átjátszót is letilt, amelynek az azonosítója
`a1`-gyel kezdődik. A lehető leghosszabb előtagot használd. Legfeljebb 8 előtag.

## Minden beállítás {#settings}

A csomagtípusokat szám jelöli. Az átjátszón a `filter types` ugyanezeket a számokat
mutatja a firmware neveivel, például `TXT_MSG` és `GRP_TXT`:

| Szám | Típus | Szám | Típus |
| --- | --- | --- | --- |
| `00` | kérés | `06` | csoportadat |
| `01` | válasz | `07` | névtelen kérés |
| `02` | közvetlen üzenet | `08` | útvonal |
| `03` | nyugtázás | `09` | trace |
| `04` | advert | `10` | többrészes |
| `05` | csoportüzenet | `11` | vezérlés |

| Parancs | Mit csinál | Kezdőérték |
| --- | --- | --- |
| `filter on` / `filter off` | Be- vagy kikapcsolja a szűrőt. | ki |
| `filter dryrun on` / `off` | Megszámolja az eldobásokat, de mindent továbbad. | ki |
| `filter hops <type> <max>` | Eldobja az adott típust, ha már ennyi átjátszón ment át, 0 és 64 között. | csoportüzeneteknél 32, a többinél 8 |
| `filter rate <type> <limit> <secs> [soft]` | Egy típusból legfeljebb `limit` csomagot ad tovább `secs` másodpercenként. A `soft` értékkel az átengedés `soft`-tól `limit`-ig fokozatosan csökken. A `0` kikapcsolja a korlátot. | közvetlen üzeneteknél és csoportüzeneteknél 20 / 60 s, advertöknél 10, a többinél 5 |
| `filter advert <hours>` | Minden csomópont advertjét ennyi óránként egyszer adja tovább, legfeljebb 720. A `filter advert clear` elfelejti, mely csomópontok jutottak már át. | 0 (ki) |
| `filter snr <dB>` / `off` | Nem adja tovább azt a floodot, amelyet ennél kisebb jel-zaj viszonnyal hallott, -30 és 20 között. | ki |
| `filter channel add <#name>` | Leállítja egy csatorna továbbadását. A `filter channel add hash <#name>` minden azonos hashű csatornát letilt. | nincs |
| `filter path add <hex>` | Eldob mindent, ami ilyen előtagú átjátszón át érkezett, 2–8 hex számjegy. | nincs |
| `filter sender add <name> [secs] [prob]` | Eldobja egy feladó csoportüzeneteit a Public és a figyelt csatornákon. A `Bot*` minden Bot kezdetű névre illeszkedik. | nincs |
| `filter text add <word> [secs] [prob]` | Eldobja az adott szót tartalmazó csoportüzeneteket a Public és a figyelt csatornákon. A `^word` csak az elején, a `word$` csak a végén illeszkedik. | nincs |
| `filter allow add <sender> [channel]` | Egy feladót minden feladó- és szövegszabályon átenged, legfeljebb 8-at. | nincs |
| `filter watch add <#name>` | A feladó- és szövegszabályok ezt a csatornát is olvassák, legfeljebb 4-et. A Public csatornát mindig olvassák. A `filter watch add <name> <key>` egy privát csatornát vesz fel a kulcsa alapján, hex alakban. | Public |
| `filter malformed on` / `off` | Eldobja az üres, hibás vagy több mint egy héttel eltérő dátumú Public üzeneteket (a dátumellenőrzés megvárja az óra beállítását). | ki |
| `filter age <minutes>` / `off` | Eldobja a Public és a figyelt csatornákon azokat a csoportüzeneteket, amelyek dátuma ennél többel van a múltban vagy a jövőben, 1 és 10080 között. | ki |
| `filter hash <bytes>` | Eldobja azokat a csomagokat, amelyek útvonal-azonosítója ennél rövidebb, 1 és 3 között. | 1 |
| `filter reset` | Minden beállítást visszaállít az alapértékre. | |

Minden `add` parancsnak van `remove` és `list` párja, például `filter channel remove #bot`.
A feladó- és szövegszabályokban a `secs` ennyi másodpercenként egy üzenetet átenged.
A `prob` a szabályt csak a találatok ekkora részére alkalmazza, 1 és 100 között.
Legfeljebb 8 feladó- és 8 szövegszabály lehet. A nevek és szavak kis- és nagybetűérzékenyek.
Egy név legfeljebb 15, egy szó legfeljebb 23 karakter.

Egy név vagy szó minta is lehet. A `[0-9]` egy számjegyre illeszkedik. A `{2,4}` az előtte álló részt 2–4-szer ismétli. Az `a|b` a kettő közül bármelyikre illeszkedik. A `.{0,6}` legfeljebb 6 tetszőleges karakterre illeszkedik. Így a `Bot[0-9]{2,4}` elkapja a Bot12, a Bot123 és a Bot1234 nevet.
A minta nem tartalmazhat szóközt: az átjátszó minden szóköznél kettévágja a parancsot.
Egy szóköz helyett írd ezt: `.{1}`, például `buy.{1}now`.

Ezek a beállítások többet dobnak el, mint gondolnád:

- A `filter hash 2` szinte minden forgalmat eldob. A csomópontok alapértelmezésben 1 bájtos útvonal-azonosítót
  küldenek.
- A `filter age` az átjátszód órájára támaszkodik. Állítsd be az appból a `clock sync`
  paranccsal, ellenőrizd a `clock` paranccsal, és kezdj bő értékkel: `filter age 60`. Ha egy
  átjátszót nem érsz el, az a `clock mesh on` paranccsal a hallott advertekből is
  veheti az időt.

Újraindítás után is minden beállítás megmarad.

## Mit dobott el {#stats}

A `filter` okonként mutatja az összesítést:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

A `filter stats <topic>` egy beállítás részleteit mutatja. A témák:
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` és `age`. A `filter stats top` azoknak a csomópont-azonosítóknak az első bájtját mutatja,
amelyekhez a legtöbb eldobott csomag tartozik. Ezen a bájton sok csomópont osztozik.
A `filter stats air` azt az adásidőt mutatja, amelyet az átjátszód megspórolt azzal, hogy ezeket
a csomagokat nem adta tovább.

Újraindítás és a `clear stats` után a számlálók újra 0-ról indulnak.
