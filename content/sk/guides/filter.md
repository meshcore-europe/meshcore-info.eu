---
title: Filter paketov
lead: 'Zabráň repeatru, aby šíril nezmysly: floody z veľkej diaľky, bota, ktorý nikdy neprestane, alebo hlučný kanál. Nastavenie najprv vyskúšaj a potom ho zapni.'
description: 'Filter paketov vo firmvéri DMC pre repeatre: čo zahadzuje, hotové nastavenia pre bežný a vyťažený repeater, všetky príkazy filtra s predvolenými hodnotami a spôsob, ako zistíš, čo filter zahodil.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-19'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Repeater (uzol, ktorý posiela správy ďalej) opakuje všetko, čo počuje.
V rušnom meshi to zahŕňa aj nepotrebnú prevádzku. Bot posiela správu každú minútu.
Jeden uzol každých pár minút znova vysiela svoj advert (pozdrav, vďaka ktorému ho ostatní nájdu).
Prichádzajú správy, ktoré prešli cez polovicu krajiny. Každé opakovanie berie
vysielací čas všetkým okolo teba. S paketovým filtrom tvoj repeater takú
prevádzku zahodí a nepošle ju ďalej. Ako najprv zistiť, čo tvoj mesh zahlcuje,
a čo okrem filtra pomáha, nájdeš v návode
[Urob mesh odolný](/guides/resilient/).

{{< callout type="warning" >}}
Paketový filter je súčasťou **DMC repeater firmvéru**, teda repeater
verzie [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Štandardný
MeshCore paketový filter nemá. Má `region denyf *` a
`set flood.max.unscoped`, ktoré nájdeš na stránke [CLI príkazy](/guides/cli/).
Tento návod vychádza z dev verzie 1.19.0.1 z 5. decembra 2026 (`99e4f96`).
Stabilná verzia 1.19.0 nemá `filter snr`, nemá `filter allow` a nemá
súkromné kanály v zozname sledovaných.
{{< /callout >}}

## Čo filter robí {#what}

Filter kontroluje iba pakety, ktoré tvoj repeater posúva floodingom (vysiela ich
všetkým uzlom v dosahu). Nikdy sa nedotkne toho, čo tvoj repeater vysiela sám,
ani paketov, ktoré idú známou trasou k jednému uzlu. Prejdú aj priame správy a
požiadavky od tvojich kontaktov a pre ne. Filter môže zahodiť:

- pakety, ktoré už prešli cez toľko repeaterov (hopov), koľko povolíš, pre
  každý typ paketu zvlášť;
- viac paketov jedného typu za minútu, než povolíš;
- advert od uzla, ktorý už jeden poslal v posledných hodinách;
- floody, ktoré počul tak slabo, že na nich nezáleží;
- správy na kanáli, ktorý blokuješ;
- všetko, čo prišlo cez jeden repeater, ktorý blokuješ;
- skupinové správy od jedného odosielateľa alebo s jedným slovom či vzorom,
  alebo iba niektoré z nich;
- skupinové správy, ktoré sú poškodené alebo majú dátum posunutý ďalej do
  minulosti či budúcnosti, než povolíš.

Filter je **vypnutý**, kým ho nezapneš. Nastavuješ ho príkazmi. Zadaj ich cez USB
v [sériovej konzole](/firmware/console/) na tomto webe. Alebo ich pošli
z aplikácie MeshCore podľa [návodu na repeater](/repeater-guide/#config).

## Získaj firmvér {#firmware}

Nahraj **DutchMeshCore Repeater** pomocou flashera v
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Rovnaký filter má aj firmvér
pre observer z návodu [MQTT na tvojom observeri](/guides/mqtt/).

## Najprv to vyskúšaj {#dryrun}

V režime dry-run filter započíta každý paket, ktorý by zahodil, ale aj tak ho
pošle ďalej. Takto nastavenie vyskúšaš skôr, než niečo zahodí:

```text
filter on
filter dryrun on
```

Keď je dry-run zapnutý, stavový riadok príkazu `filter` končí textom `(dry-run)`. Počítadlá
ukazujú, čo by filter zahodil. Nechaj ho bežať jeden deň a potom si ich prezri
(pozri [Čo filter zahodil](#stats)). Keď budú čísla vyzerať správne, filter naostro zapni:

```text
filter dryrun off
```

## Odporúčané konfigurácie {#configs}

### Bežný repeater {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Prejde najviac 20 skupinových správ za minútu a najviac 5 priamych správ za minútu.
Poškodené skupinové správy filter zahodí. Bežná konfigurácia samotného firmvéru povoľuje
20 priamych správ za minútu. Táto stránka používa hodnotu 5, ktorú firmvér odporúča
od záplavy priamych správ v júli 2026.

### Vyťažený repeater {#busy}

Pre repeater na vysokom mieste, ktorý počuje celý región, alebo pre zaplavený
repeater:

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

Toto nastavenie znižuje počet skupinových správ a advertov na polovicu a advert každého uzla
posunie raz denne. Zahadzuje správy, ktoré už prešli 16 repeatrami. Po reštarte
prejde od každého uzla jeden advert. Dokumentácia samotného firmvéru tu nastavuje aj
`filter hash 2`. Táto stránka ho vynecháva (dôvod nájdeš v časti
[Všetky nastavenia](#settings)).

### Zablokuj hlučný kanál {#channel}

```text
filter channel add #bot
```

Tvoj repeater ten kanál stále počuje. Už ho ale neposiela ďalej iným
repeaterom a companionom (uzlom, z ktorých ľudia píšu správy). Najviac 16 kanálov.
Názov kanála začína znakom `#` alebo je to `Public`.

Kanály používajú 1-bajtový hash, takže približne 1 kanál z 256 má rovnaký hash ako
`#bot`. Filter kontroluje aj kľúč kanála, takže tieto ostatné kanály
prejdú. `filter channel add hash #bot` blokuje iba podľa hashu, a preto
zahodí aj tieto ostatné kanály.

### Spomaľ jedného odosielateľa {#sender}

Bot píše príliš často na kanáli, ktorý si chceš nechať:

```text
filter watch add #test
filter sender add Bob 60
```

Bobove správy na kanáli Public a `#test` teraz prejdú raz za minútu. Zvyšok filter
zahodí. Filter porovnáva meno v správe, takže odosielateľ, ktorý si zmení meno,
ho obíde.

Z pravidla, ktoré zachytí príliš veľa, napríklad `filter sender add *` pre všetkých,
môžeš jedného odosielateľa vyňať:

```text
filter allow add PA1XYZ Public
```

PA1XYZ teraz na kanáli Public prejde všetkými pravidlami pre odosielateľov a text. Najviac 8 výnimiek.
Kanál vynechaj, ak má výnimka platiť pre všetky kanály, ktoré pravidlá sledujú.

### Odosielateľ, ktorý si mení meno {#changing-name}

Niektorý spam prichádza pri každej správe pod novým menom. Všimni si, čo sa nemení,
a napíš pravidlo naň.

Začiatok mena zostáva rovnaký a mení sa iba číslo, napríklad `Spammer278`
a potom `Spammer540`. Porovnávaj podľa začiatku:

```text
filter sender add Spammer*
```

Meno vyzerá zakaždým rovnako, ale je napísané podobne vyzerajúcimi písmenami
z iných abecied. Tvoja aplikácia zobrazuje jedno meno, filter vidí desiatky. Ak
sa text nemení, hľadaj zhodu so slovom z textu:

```text
filter text add #SpamSlogan
```

Vyber slovo, ktoré sa v bežných správach nevyskytuje, a pravidlo najprv vyskúšaj s
`filter dryrun on`. Pravidlo s bežným slovom zahodí aj skutočné správy.

### Zablokuj jeden repeater na trase {#path}

Keď nevyžiadaná prevádzka prichádza cez jeden repeater, zablokuj jeho prefix: prvú
časť jeho ID v šestnástkovej sústave (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` zobrazí prefixy, ktoré blokuješ, a `filter stats path` ukáže,
koľko každý z nich zahodil. `filter path remove a1b2` tento prefix znova prepustí.
Krátky prefix ako `a1` zablokuje aj každý ďalší repeater, ktorého ID začína na `a1`.
Použi čo najdlhší prefix. Zablokovať môžeš najviac 8 prefixov.

## Všetky nastavenia {#settings}

Typy paketov sa zadávajú číslom. Na repeatri `filter types` zobrazí rovnaké
čísla s názvami z firmvéru, napríklad `TXT_MSG` a `GRP_TXT`:

| Číslo | Typ | Číslo | Typ |
| --- | --- | --- | --- |
| `00` | požiadavka | `06` | skupinové dáta |
| `01` | odpoveď | `07` | anonymná požiadavka |
| `02` | priama správa | `08` | trasa |
| `03` | potvrdenie | `09` | trasovanie |
| `04` | advert | `10` | viacdielny paket |
| `05` | skupinová správa | `11` | riadiaci paket |

| Príkaz | Čo robí | Predvolene |
| --- | --- | --- |
| `filter on` / `filter off` | Zapne alebo vypne filter. | vypnutý |
| `filter dryrun on` / `off` | Počíta zahodené pakety, ale aj tak všetko pošle ďalej. | vypnutý |
| `filter hops <type> <max>` | Zahodí pakety daného typu, ktoré už prešli cez toľko repeaterov, 0 až 64. | 32 pre skupinové správy, 8 pre ostatné |
| `filter rate <type> <limit> <secs> [soft]` | Prepustí najviac `limit` paketov daného typu za `secs` sekúnd. So `soft` prepúšťanie postupne klesá od `soft` po `limit`. `0` limit vypne. | 20 za 60 s pre priame a skupinové správy, 10 pre adverty, 5 pre ostatné |
| `filter advert <hours>` | Prepustí advert každého uzla raz za daný počet hodín, najviac 720. `filter advert clear` zabudne, ktoré uzly už prešli. | 0 (vypnuté) |
| `filter snr <dB>` / `off` | Neposiela ďalej flood prijatý s nižším odstupom signálu od šumu, -30 až 20. | vypnutý |
| `filter channel add <#name>` | Prestane posielať ďalej správy kanála. `filter channel add hash <#name>` blokuje každý kanál s rovnakým hashom. | žiadne |
| `filter path add <hex>` | Zahodí všetko, čo prišlo cez repeater s týmto prefixom, 2 až 8 hex číslic. | žiadne |
| `filter sender add <name> [secs] [prob]` | Zahodí skupinové správy od odosielateľa na kanáli Public a sledovaných kanáloch. `Bot*` zachytí každé meno, ktoré začína na Bot. | žiadne |
| `filter text add <word> [secs] [prob]` | Zahodí skupinové správy so slovom na kanáli Public a sledovaných kanáloch. `^word` zachytí slovo iba na začiatku, `word$` iba na konci. | žiadne |
| `filter allow add <sender> [channel]` | Pustí odosielateľa cez všetky pravidlá pre odosielateľov a text, najviac 8. | žiadne |
| `filter watch add <#name>` | Pravidlá pre odosielateľov a text budú čítať aj tento kanál, najviac 4. Kanál Public čítajú vždy. `filter watch add <name> <key>` pridá súkromný kanál podľa jeho kľúča v hexadecimálnom tvare. | Public |
| `filter malformed on` / `off` | Zahodí správy na kanáli Public, ktoré sú prázdne, poškodené alebo majú dátum posunutý o viac než týždeň (kontrola dátumu čaká, kým nie sú nastavené hodiny). | vypnutý |
| `filter age <minutes>` / `off` | Zahodí skupinové správy s dátumom posunutým do minulosti alebo budúcnosti o viac, než je táto hodnota, na kanáli Public a sledovaných kanáloch, 1 až 10080. | vypnutý |
| `filter hash <bytes>` | Zahodí pakety s kratším ID cesty, než je táto hodnota, 1 až 3. | 1 |
| `filter reset` | Vráti všetky nastavenia na predvolené hodnoty. | |

Každé `add` má aj `remove` a `list`, napríklad `filter channel remove #bot`.
V pravidlách pre odosielateľov a text `secs` prepustí jednu správu za daný počet sekúnd.
`prob` použije pravidlo iba na tento podiel zhôd, 1 až 100. Môžeš mať najviac 8
pravidiel pre odosielateľov a 8 pravidiel pre text. V menách a slovách sa rozlišujú malé a veľké
písmená. Meno má najviac 15 znakov, slovo najviac 23.

Meno alebo slovo môže byť vzor. `[0-9]` zachytí jednu číslicu, `{2,4}` zopakuje
to, čo je pred ním, 2 až 4-krát, a `a|b` zachytí jedno alebo druhé. `.{0,6}` zachytí
najviac 6 ľubovoľných znakov. Vzor `Bot[0-9]{2,4}` teda zachytí Bot12, Bot123 aj Bot1234.
Vzor nemôže obsahovať medzeru: repeater rozdelí príkaz pri každej medzere.
Namiesto medzery použi `.{1}`, ako v `buy.{1}now`.

Tieto nastavenia zahodia viac, než možno čakáš:

- `filter hash 2` zahodí takmer všetku prevádzku. Uzly predvolene posielajú 1-bajtové ID cesty.
- `filter age` sa spolieha na hodiny tvojho repeatra. Nastav ich príkazom `clock sync` z aplikácie a skontroluj príkazom `clock`. Začni s veľkorysou hodnotou: `filter age 60`. Repeater, ku ktorému sa nedostaneš, môže brať čas z advertov, ktoré počuje, ak mu zadáš `clock mesh on`.

Každé nastavenie zostane zachované aj po reštarte.

## Čo filter zahodil {#stats}

`filter` zobrazí súčty podľa dôvodu:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` zobrazí podrobnosti k jednému nastaveniu. Témy sú
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` a `age`. `filter stats top` zobrazí prvý bajt ID uzlov,
od ktorých filter zahodil najviac paketov. Tento bajt má spoločný veľa uzlov.
`filter stats air` zobrazí vysielací čas, ktorý tvoj repeater ušetril tým, že
tieto pakety neposlal ďalej.

Počítadlá začnú znova od 0 po reštarte a po príkaze `clear stats`.
