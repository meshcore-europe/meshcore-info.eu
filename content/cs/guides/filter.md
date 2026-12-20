---
title: Filtr paketů
lead: 'Zabraň svému repeateru, aby šířil balast: floody z velké dálky, bota, který nikdy nepřestane, hlučný kanál. Nastavení si nejdřív vyzkoušej a pak ho zapni.'
description: 'Filtr paketů ve firmwaru DMC pro repeatery: co zahazuje, hotová nastavení pro běžný a vytížený repeater, všechny příkazy filtru s výchozími hodnotami a jak zjistíš, co zahodil.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-19'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Repeater (uzel, který předává zprávy dál) opakuje všechno, co zachytí.
Na vytíženém meshi je mezi tím i balast. Bot posílá zprávu každou minutu.
Jeden uzel každých pár minut znovu vysílá svůj advert, pozdrav, podle kterého ho ostatní najdou.
Přicházejí zprávy, které urazily cestu přes půlku země. Každé opakování bere
vysílací čas všem kolem tebe. Díky paketovému filtru tvůj repeater takový provoz zahodí, místo aby ho předal dál.
Co tvůj mesh zahlcuje a co kromě filtru pomáhá, nejdřív zjisti v návodu
[Odolný mesh](/guides/resilient/).

{{< callout type="warning" >}}
Paketový filtr je součástí **DMC repeater firmware**, tedy sestavení pro repeater
od [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Standardní
MeshCore paketový filtr nemá. Má `region denyf *` a
`set flood.max.unscoped`, které popisuje stránka [Příkazy CLI](/guides/cli/). Tento
návod vychází z vývojového sestavení 1.19.0.1 z 5. prosince 2026 (`99e4f96`).
Stabilní sestavení 1.19.0 nemá `filter snr`, `filter allow` ani soukromé
kanály na seznamu sledovaných.
{{< /callout >}}

## Co filtr dělá {#what}

Filtr kontroluje jen pakety, které tvůj repeater předává floodem (rozesílá
je všem uzlům v dosahu). Nikdy se nedotkne toho, co tvůj repeater vysílá
sám, ani paketů, které jdou známou cestou k jednomu uzlu. Projdou i přímé
zprávy a požadavky od tvých kontaktů a k nim. Filtr umí zahodit:

- pakety, které už prošly tolika repeatery (skoky), kolik povolíš, zvlášť
  pro každý typ paketu;
- víc paketů jednoho typu za minutu, než povolíš;
- advert od uzlu, který už jeden poslal během posledních hodin;
- floody, které zachytil tak slabě, že na nich nezáleží;
- zprávy na kanálu, který blokuješ;
- všechno, co přišlo přes jeden repeater, který blokuješ;
- skupinové zprávy od jednoho odesílatele nebo s určitým slovem či vzorem,
  případně jen některé z nich;
- skupinové zprávy, které jsou poškozené nebo datované dál do minulosti či
  budoucnosti, než povolíš.

Filtr je **vypnutý**, dokud ho nezapneš. Nastavuješ ho příkazy. Zadáš je
přes USB v [sériové konzoli](/firmware/console/) na tomto webu. Nebo je
pošleš z aplikace MeshCore, jak popisuje
[návod k repeateru](/repeater-guide/#config).

## Jak získat firmware {#firmware}

Nahraj **DutchMeshCore Repeater** z flasheru v
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Firmware pro
observer z návodu [MQTT na tvém observeru](/guides/mqtt/) má stejný filtr.

## Nejdřív to vyzkoušej {#dryrun}

V režimu dry-run filtr započítá každý paket, který by zahodil, ale přesto ho předá dál. Takto si nastavení vyzkoušej, než začne cokoli zahazovat:

```text
filter on
filter dryrun on
```

Když je dry-run zapnutý, stavový řádek příkazu `filter` končí `(dry-run)`.
Počty ukazují, co by filtr zahodil. Nech ho běžet jeden den a pak se na ně
podívej (viz [Co filtr zahodil](#stats)). Až budou čísla vypadat správně,
zapni ho naostro:

```text
filter dryrun off
```

## Doporučená nastavení {#configs}

### Běžný repeater {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Skupinové zprávy projdou až 20 za minutu, přímé zprávy až 5 za minutu.
Poškozené skupinové zprávy filtr zahodí. Vlastní běžné nastavení firmwaru
povoluje 20 přímých zpráv za minutu. Tato stránka používá 5, které firmware
doporučuje od floodu přímých zpráv v červenci 2026.

### Vytížený repeater {#busy}

Pro repeater na vysokém místě, který slyší celý region, nebo pro zahlcený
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

Toto nastavení sníží skupinové zprávy a adverty na polovinu. Advert každého
uzlu projde jednou denně. Zprávy, které už prošly 16 repeatery, filtr zahodí.
Po restartu projde od každého uzlu jeden advert. Dokumentace firmwaru tu
nastavuje i `filter hash 2`. Tato stránka ho vynechává (proč, viz
[Všechna nastavení](#settings)).

### Zablokuj hlučný kanál {#channel}

```text
filter channel add #bot
```

Tvůj repeater kanál dál slyší. Už ho ale nepředává dalším repeaterům a companionům (uzlům, ze kterých lidé píšou zprávy). Nejvýš 16 kanálů. Název kanálu začíná `#`, nebo je to `Public`.

Kanály používají 1bajtový hash, takže zhruba 1 kanál z 256 má stejný jako
`#bot`. Filtr kontroluje i klíč kanálu, proto tyto ostatní kanály dál projdou.
`filter channel add hash #bot` blokuje jen podle hashe, a tak zahodí i
ostatní kanály.

### Přibrzdi jednoho odesílatele {#sender}

Bot, který píše příliš často na kanálu, o který nechceš přijít:

```text
filter watch add #test
filter sender add Bob 60
```

Bobovy zprávy v kanálu Public a v `#test` teď projdou jednou za minutu. Zbytek filtr zahodí. Filtr porovnává jméno ve zprávě, takže odesílatel, který si změní jméno, jím projde.

Pravidlo, které zachytí příliš mnoho, třeba `filter sender add *` pro všechny,
může mít výjimku pro jednoho odesílatele:

```text
filter allow add PA1XYZ Public
```

PA1XYZ teď projde všemi pravidly pro odesílatele a text na kanálu Public. Nejvýš 8 výjimek.
Když kanál vynecháš, výjimka platí pro všechny kanály, které pravidla sledují.

### Odesílatel, který mění své jméno {#changing-name}

Část spamu chodí s každou zprávou pod jiným jménem. Podívej se, co zůstává
stejné, a na to napiš pravidlo.

Začátek jména zůstává stejný a mění se jen číslo, třeba `Spammer278`
a pak `Spammer540`. Zachyť začátek:

```text
filter sender add Spammer*
```

Jméno vypadá pokaždé stejně, ale je napsané stejně vyhlížejícími písmeny
z jiných abeced. Tvoje aplikace ukazuje jedno jméno, filtr jich vidí desítky.
Když se text nemění, filtruj podle slova z textu:

```text
filter text add #SpamSlogan
```

Vyber slovo, které běžné zprávy nepoužívají, a pravidlo nejdřív vyzkoušej
s `filter dryrun on`. Pravidlo na běžné slovo zahodí i skutečné zprávy.

### Zablokuj jeden repeater před sebou {#path}

Když smetí přichází přes jeden repeater, zablokuj jeho prefix: první
část jeho ID v šestnáctkové soustavě (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` ukáže prefixy, které blokuješ, a `filter stats path`, kolik
každý z nich zahodil. Příkazem `filter path remove a1b2` ho zase pustíš.
Krátký prefix jako `a1` zablokuje i každý další repeater, jehož ID začíná
na `a1`. Použij co nejdelší prefix. Nejvýš 8 prefixů.

## Všechna nastavení {#settings}

Typy paketů se zadávají číslem. Na repeateru ukáže `filter types` stejná
čísla s názvy z firmwaru, například `TXT_MSG` a `GRP_TXT`:

| Číslo | Typ | Číslo | Typ |
| --- | --- | --- | --- |
| `00` | požadavek | `06` | skupinová data |
| `01` | odpověď | `07` | anonymní požadavek |
| `02` | přímá zpráva | `08` | cesta |
| `03` | potvrzení | `09` | trasování |
| `04` | advert | `10` | vícedílná zpráva |
| `05` | skupinová zpráva | `11` | řízení |

| Příkaz | Co dělá | Výchozí hodnota |
| --- | --- | --- |
| `filter on` / `filter off` | Zapne nebo vypne filtr. | vypnuto |
| `filter dryrun on` / `off` | Počítá zahozené pakety, ale dál předává všechno. | vypnuto |
| `filter hops <type> <max>` | Zahodí pakety daného typu, které už prošly tolika repeatery, 0 až 64. | 32 pro skupinové zprávy, 8 pro ostatní |
| `filter rate <type> <limit> <secs> [soft]` | Předá nejvýš `limit` paketů daného typu za `secs`. Se `soft` předávání od `soft` postupně ubývá až k `limit`. `0` limit vypne. | 20 za 60 s pro přímé a skupinové zprávy, 10 pro adverty, 5 pro ostatní |
| `filter advert <hours>` | Předá advert každého uzlu jednou za tolik hodin, nejvýš 720. `filter advert clear` zapomene, které uzly už prošly. | 0 (vypnuto) |
| `filter snr <dB>` / `off` | Nepředá flood zachycený s odstupem signálu od šumu pod touto hodnotou, -30 až 20. | vypnuto |
| `filter channel add <#name>` | Přestane předávat kanál. `filter channel add hash <#name>` blokuje každý kanál se stejným hashem. | žádné |
| `filter path add <hex>` | Zahodí všechno, co přišlo přes repeater s tímto prefixem, 2 až 8 hex číslic. | žádné |
| `filter sender add <name> [secs] [prob]` | Zahodí skupinové zprávy od odesílatele v kanálu Public a ve sledovaných kanálech. `Bot*` odpovídá každému jménu, které začíná na Bot. | žádné |
| `filter text add <word> [secs] [prob]` | Zahodí skupinové zprávy obsahující dané slovo v kanálu Public a ve sledovaných kanálech. `^word` odpovídá jen na začátku, `word$` jen na konci. | žádné |
| `filter allow add <sender> [channel]` | Nechá odesílatele projít všemi pravidly pro odesílatele a text, nejvýš 8. | žádné |
| `filter watch add <#name>` | Pravidla pro odesílatele a text čtou i tento kanál, nejvýš 4. Public čtou vždy. `filter watch add <name> <key>` přidá soukromý kanál podle jeho klíče zapsaného v hex. | Public |
| `filter malformed on` / `off` | Zahodí zprávy v kanálu Public, které jsou prázdné, poškozené nebo mají datum posunuté o víc než týden (kontrola data čeká, až budou nastavené hodiny). | vypnuto |
| `filter age <minutes>` / `off` | Zahodí skupinové zprávy s datem dál v minulosti nebo budoucnosti, než je tato hodnota, v kanálu Public a ve sledovaných kanálech, 1 až 10080. | vypnuto |
| `filter hash <bytes>` | Zahodí pakety s kratším ID cesty, než je tato hodnota, 1 až 3. | 1 |
| `filter reset` | Vrátí všechna nastavení na výchozí hodnoty. | |

Každé `add` má i `remove` a `list`, například `filter channel remove #bot`.
V pravidlech pro odesílatele a text propustí `secs` jednu zprávu za tolik
sekund. `prob` použije pravidlo jen na takový podíl shod, 1 až 100. Nejvýš 8
pravidel pro odesílatele a 8 pro text. Jména a slova rozlišují velká a malá
písmena. Jméno má nejvýš 15 znaků, slovo nejvýš 23.

Jméno nebo slovo může být vzor. `[0-9]` odpovídá jedné číslici, `{2,4}` opakuje
to, co stojí před ním, 2 až 4krát, a `a|b` odpovídá jednomu, nebo druhému. `.{0,6}` odpovídá
až 6 libovolným znakům. Takže `Bot[0-9]{2,4}` zachytí Bot12, Bot123 i Bot1234.
Vzor nemůže obsahovat mezeru: repeater rozdělí příkaz na každé mezeře.
Místo jedné mezery použij `.{1}`, třeba `buy.{1}now`.

Tato nastavení zahodí víc, než možná čekáš:

- `filter hash 2` zahodí skoro všechen provoz. Uzly ve výchozím nastavení posílají
  1bajtová ID cesty.
- `filter age` spoléhá na hodiny tvého repeateru. Nastav je z aplikace příkazem
  `clock sync`, zkontroluj je příkazem `clock` a začni velkoryse: `filter age 60`.
  Repeater, ke kterému se nedostaneš, může převzít čas z advertů, které slyší,
  příkazem `clock mesh on`.

Všechna nastavení zůstanou zachovaná i po restartu.

## Co filtr zahodil {#stats}

`filter` ukáže součty podle důvodu:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` ukáže podrobnosti k jednomu nastavení. Témata jsou
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` a `age`. `filter stats top` ukáže první bajt ID uzlů,
kvůli kterým filtr zahodil nejvíc paketů. Tento bajt sdílí mnoho uzlů.
`filter stats air` ukáže vysílací čas, který tvůj repeater ušetřil tím, že tyto
pakety nepředal dál.

Počítadla začínají znovu od 0 po restartu a po příkazu `clear stats`.
