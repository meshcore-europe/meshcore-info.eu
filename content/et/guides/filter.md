---
title: Pakettfilter
lead: 'Ära lase oma kordajal rämpsu edasi saata: kaugelt tulevaid üleujutusi, lõputult postitavat botti, lärmakat kanalit. Proovi seadistust kõigepealt järele, seejärel lülita see sisse.'
description: 'DMC kordaja püsivara pakettfilter: mida see ära viskab, valmis seadistused tavalisele ja koormatud kordajale, kõik filtri käsud koos vaikeväärtustega ja kuidas näha, mida filter ära viskas.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', '', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Repiiter (sõlm, mis sõnumeid edasi saadab) kordab kõike, mida ta kuuleb.
Koormatud võrgus on selle hulgas ka rämpsu. Üks bot postitab iga minut. Üks sõlm saadab
iga paari minuti järel uuesti oma kuulutuse, tervituse, mille abil teised ta leiavad.
Kohale jõuavad sõnumid, mis on läbinud pool riiki. Iga kordamine võtab
eetriaega kõigilt su ümbruses. Paketifilter laseb su repiitril selle liikluse
maha visata, selle asemel et seda edasi saata. Kui tahad kõigepealt teada, mis su võrku
üle ujutab ja mis peale filtri veel aitab, vaata juhendit
[Tee võrk vastupidavaks](/guides/resilient/).

{{< callout type="warning" >}}
Paketifilter on osa **DMC repiitri püsivarast**, mis on
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore) repiitri versioon.
Tavalisel MeshCore'il paketifiltrit pole. Seal on käsud `region denyf *` ja
`set flood.max.unscoped`, need leiad lehelt [CLI käsud](/guides/cli/). See
juhend põhineb 5. detsembri 2026 arendusversioonil 1.19.0.1 (`99e4f96`).
Stabiilses versioonis 1.19.0 pole käske `filter snr` ja `filter allow`. Seal ei saa
ka privaatseid kanaleid jälgimisnimekirja panna.
{{< /callout >}}

## Mida filter teeb {#what}

Filter vaatab ainult pakette, mida sinu kordaja üleujutusega edasi saadab (ehk saadab
need igale levialas olevale sõlmele). See ei puuduta kunagi seda, mida sinu kordaja ise saadab,
ega pakette, mis liiguvad tuntud teed pidi ühele sõlmele. Otsesõnumid ja
päringud sinu enda kontaktidele ja kontaktidelt pääsevad samuti läbi. Filter saab ära visata:

- pakette, mis on juba läbinud nii palju repiitreid (hüppeid), kui sa lubad,
  iga paketitüübi jaoks eraldi;
- ühte tüüpi pakette rohkem, kui sa minutis lubad;
- kuulutust sõlmelt, mis on viimastel tundidel juba ühe saatnud;
- üleujutusi, mida su repiiter kuulis liiga nõrgalt, et neil oleks tähtsust;
- sõnumeid kanalil, mille sa blokeerid;
- kõike, mis tuli ühe repiitri kaudu, mille sa blokeerid;
- grupisõnumeid ühelt saatjalt või ühe sõna või mustriga, kas kõiki või
  ainult osa neist;
- grupisõnumeid, mis on vigased või mille kuupäev on minevikus või tulevikus
  kaugemal, kui sa lubad.

Filter on **väljas**, kuni sa selle sisse lülitad. Seadistad seda käskudega. Sisesta
need USB kaudu selle saidi [jadakonsoolis](/firmware/console/). Või
saada need MeshCore'i rakendusest, nagu kirjeldab
[kordaja juhend](/repeater-guide/#config).

## Hangi püsivara {#firmware}

Laadi **DutchMeshCore Repeater** seadmesse välkijaga, mille leiad
[DutchMeshCore Toolboxist](https://toolbox.dutchmeshcore.nl/). Lehel [MQTT sinu vaatlejal](/guides/mqtt/)
kirjeldatud vaatleja püsivaras on sama filter.

## Proovi kõigepealt {#dryrun}

Dry-run-režiimis loendab filter iga paketi, mille ta ära viskaks, kuid saadab selle siiski edasi. Proovi seadistus nii järele, enne kui see midagi ära viskab:

```text
filter on
filter dryrun on
```

Kui dry-run on sees, lõpeb käsu `filter` olekurida märkega `(dry-run)`. Loendurid
näitavad, mida filter oleks ära visanud. Jäta see ööpäevaks tööle ja vaata siis
loendurid üle (vaata [Mida filter ära viskas](#stats)). Kui numbrid tunduvad õiged, rakenda
filter päriselt:

```text
filter dryrun off
```

## Soovitatud seadistused {#configs}

### Tavaline kordaja {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Grupisõnumeid läheb läbi kuni 20 minutis, otsesõnumeid kuni 5 minutis
ja katkised grupisõnumid visatakse ära. Püsivara enda tavaseadistus lubab
20 otsesõnumit minutis. See leht kasutab väärtust 5, mida püsivara soovitab
alates otsesõnumite üleujutusest 2026. aasta juulis.

### Koormatud kordaja {#busy}

Kordajale, mis asub kõrges kohas ja kuuleb tervet piirkonda, või kordajale, mis on
üle ujutatud:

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

See seadistus vähendab grupisõnumeid ja kuulutusi poole võrra ning laseb iga sõlme
kuulutuse läbi kord ööpäevas. Sõnumid, mis on juba läbinud 16 kordajat, viskab see ära. Pärast
taaskäivitust pääseb iga sõlme üks kuulutus läbi. Püsivara enda dokumentatsioon lisab siia ka
`filter hash 2`. See leht jätab selle välja (põhjuse leiad jaotisest
[Kõik seadistused](#settings)).

### Blokeeri lärmakas kanal {#channel}

```text
filter channel add #bot
```

Su repiiter kuuleb kanalit endiselt. See ei edasta seda enam teistele
repiitritele ja companion'idele (sõlmedele, millelt inimesed sõnumeid saadavad). Kuni 16 kanalit.
Kanali nimi algab märgiga `#` või on `Public`.

Kanalitel on 1-baidine räsi, seega on umbes 1 kanalil 256-st sama räsi kui
`#bot`. Filter kontrollib ka kanali võtit, seega pääsevad need teised kanalid
ikkagi läbi. `filter channel add hash #bot` blokeerib ainult räsi põhjal
ja viskab seetõttu ära ka need teised kanalid.

### Aeglusta ühte saatjat {#sender}

Bott, kes postitab liiga tihti kanalil, mida tahad alles hoida:

```text
filter watch add #test
filter sender add Bob 60
```

Bobi sõnumid kanalil Public ja `#test` pääsevad nüüd läbi kord minutis, ülejäänud
visatakse ära. Filter võrdleb sõnumis olevat nime, nii et saatja, kes oma nime
muudab, pääseb sellest mööda.

Liiga palju tabavast reeglist, näiteks `filter sender add *` kõigi jaoks,
saab ühe saatja välja arvata:

```text
filter allow add PA1XYZ Public
```

PA1XYZ pääseb nüüd kanalil Public läbi kõigist saatja- ja tekstireeglitest. Kuni 8 erandit.
Jäta kanal välja, et erand kehtiks igal kanalil, mida reeglid loevad.

### Saatja, kes muudab oma nime {#changing-name}

Some spam comes under a new name with every message. Look at what stays the
same, and write the rule for that.

Nime algus jääb samaks ja muutub ainult number, näiteks `Spammer278`
ja seejärel `Spammer540`. Võrdle nime algust:

```text
filter sender add Spammer*
```

Nimi näeb iga kord sama välja, kuid see on kirjutatud teistest tähestikest
pärit sarnaste tähtedega. Sinu rakendus näitab ühte nime, filter näeb kümneid. Kui
tekst jääb samaks, otsi vastet mõnele tekstis olevale sõnale:

```text
filter text add #SpamSlogan
```

Vali sõna, mida tavalistes sõnumites ei esine, ja proovi reeglit kõigepealt käsuga
`filter dryrun on`. Levinud sõnaga reegel viskab minema ka tegelikud sõnumid.

### Blokeeri üks kordaja ülesvoolus {#path}

Kui rämps saabub ühe repiitri kaudu, blokeeri selle prefiks: selle ID esimene
osa kuueteistkümnendsüsteemis (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` näitab sinu blokeeritud prefikseid, `filter stats path` seda, kui
palju iga prefiks ära viskas. `filter path remove a1b2` laseb selle jälle läbi.
Lühike prefiks nagu `a1` blokeerib ka iga teise kordaja, mille ID algab
väärtusega `a1`. Kasuta võimalikult pikka prefiksit. Kuni 8 prefiksit.

## Kõik seadistused {#settings}

Paketitüüpe tähistavad numbrid. Kordajal näitab `filter types` samu
numbreid koos püsivara nimedega, näiteks `TXT_MSG` ja `GRP_TXT`:

| Number | Tüüp | Number | Tüüp |
| --- | --- | --- | --- |
| `00` | päring | `06` | grupiandmed |
| `01` | vastus | `07` | anonüümne päring |
| `02` | otsesõnum | `08` | tee |
| `03` | kinnitus | `09` | jälitus |
| `04` | kuulutus | `10` | mitmeosaline |
| `05` | grupisõnum | `11` | juhtimine |

| Käsk | Mida see teeb | Algväärtus |
| --- | --- | --- |
| `filter on` / `filter off` | Lülitab filtri sisse või välja. | väljas |
| `filter dryrun on` / `off` | Loendab äraviskamised, kuid saadab kõik edasi. | väljas |
| `filter hops <type> <max>` | Viskab ära seda tüüpi paketi, mis on juba läbinud nii mitu repiitrit, 0 kuni 64. | 32 grupisõnumitele, 8 ülejäänutele |
| `filter rate <type> <limit> <secs> [soft]` | Laseb ühest tüübist läbi kõige rohkem `limit` paketti `secs` sekundi kohta. Kui lisad `soft`, väheneb läbilaskmine järk-järgult `soft` väärtuselt `limit` väärtuseni. `0` lülitab piirangu välja. | 20 / 60 s otse- ja grupisõnumitele, 10 kuulutustele, 5 ülejäänutele |
| `filter advert <hours>` | Laseb iga sõlme kuulutuse läbi kord nii mitme tunni jooksul, kuni 720. `filter advert clear` unustab, millised sõlmed on juba läbi pääsenud. | 0 (väljas) |
| `filter snr <dB>` / `off` | Ei saada edasi üleujutust, mille signaali-müra suhe oli sellest madalam, -30 kuni 20. | väljas |
| `filter channel add <#name>` | Lõpetab kanali edasisaatmise. `filter channel add hash <#name>` blokeerib kõik sama räsiga kanalid. | puudub |
| `filter path add <hex>` | Viskab ära kõik, mis tuli läbi selle prefiksiga repiitri, 2 kuni 8 kuueteistkümnendnumbrit. | puudub |
| `filter sender add <name> [secs] [prob]` | Viskab ära ühe saatja grupisõnumid kanalil Public ja jälgitavatel kanalitel. `Bot*` vastab igale nimele, mis algab tähtedega Bot. | puudub |
| `filter text add <word> [secs] [prob]` | Viskab ära grupisõnumid, mis sisaldavad sõna, kanalil Public ja jälgitavatel kanalitel. `^word` leiab sõna ainult alguses, `word$` ainult lõpus. | puudub |
| `filter allow add <sender> [channel]` | Laseb saatja mööda kõigist saatja- ja tekstireeglitest, kuni 8. | puudub |
| `filter watch add <#name>` | Laseb saatja- ja tekstireeglitel lugeda ka seda kanalit, kuni 4. Kanalit Public loetakse alati. `filter watch add <name> <key>` lisab privaatse kanali tema võtme järgi, kuueteistkümnendkujul. | Public |
| `filter malformed on` / `off` | Viskab ära kanali Public sõnumid, mis on tühjad, katkised või mille kuupäev erineb rohkem kui nädala võrra (kuupäeva kontroll ootab, kuni kell on seatud). | väljas |
| `filter age <minutes>` / `off` | Viskab ära grupisõnumid, mille kuupäev on sellest kaugemal minevikus või tulevikus, kanalil Public ja jälgitavatel kanalitel, 1 kuni 10080. | väljas |
| `filter hash <bytes>` | Viskab ära paketid, mille teekonna ID on sellest lühem, 1 kuni 3. | 1 |
| `filter reset` | Taastab kõigi seadistuste vaikeväärtused. | |

Igal käsul `add` on ka `remove` ja `list`, näiteks `filter channel remove #bot`.
Saatja- ja tekstireeglites laseb `secs` läbi ühe sõnumi nii mitme sekundi kohta.
`prob` rakendab reeglit ainult sellele osale vastetest, 1 kuni 100. Kuni 8
saatjareeglit ja 8 tekstireeglit. Nimedes ja sõnades eristatakse suur- ja väiketähti. Nimi on kuni
15 märki, sõna kuni 23 märki.

Nimi või sõna võib olla muster. `[0-9]` vastab ühele numbrile, `{2,4}` kordab
sellele eelnevat 2 kuni 4 korda ja `a|b` vastab kummalegi. `.{0,6}` vastab
kuni 6 suvalisele märgile. Seega püüab `Bot[0-9]{2,4}` kinni Bot12, Bot123 ja Bot1234.
Muster ei saa sisaldada tühikut: repiiter jagab käsu iga tühiku kohalt osadeks.
Tühiku asemel kasuta `.{1}`, näiteks `buy.{1}now`.

Need seaded viskavad ära rohkem, kui võiksid arvata:

- `filter hash 2` viskab ära peaaegu kogu liikluse. Sõlmed saadavad vaikimisi
  1-baidiseid teekonna ID-sid.
- `filter age` usaldab su repiiteri kella. Sea see rakendusest käsuga
  `clock sync`, kontrolli käsuga `clock` ja alusta rohke varuga:
  `filter age 60`. Repiiter, millele sa ligi ei pääse, võib aja võtta kuuldud
  kuulutustest käsuga `clock mesh on`.

Iga seadistus jääb alles ka pärast taaskäivitust.

## Mida filter ära viskas {#stats}

`filter` näitab kogusummasid põhjuste kaupa:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` näitab ühe seadistuse üksikasju. Teemad on
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` ja `age`. `filter stats top` näitab nende sõlmede ID esimest baiti,
mille pakette visati kõige rohkem ära. Seda baiti jagavad paljud sõlmed.
`filter stats air` näitab eetriaega, mille su repiiter säästis, kui jättis need
paketid edasi saatmata.

Loendurid alustavad uuesti 0-st pärast taaskäivitust ja pärast käsku `clear stats`.
