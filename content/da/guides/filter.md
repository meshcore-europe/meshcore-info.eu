---
title: Pakkefilter
lead: 'Undgå, at din repeater sender skrald videre: flood fra langt væk, en bot, der aldrig stopper, en støjende kanal. Prøv en indstilling først, og slå den så til.'
description: 'Pakkefilteret i DMC-repeaterfirmwaren: hvad det smider væk, færdige indstillinger til en normal og en travl repeater, alle filterkommandoer med standardværdi, og hvordan du ser, hvad det smed væk.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

En repeater (en node, der sender beskeder videre) gentager alt, den hører.
På et travlt mesh er der også skrald imellem. En bot poster hvert minut. En node
sender sit advert, den hilsen, der lader andre finde den, igen med få minutters
mellemrum. Der kommer beskeder, som har rejst over halvdelen af landet. Hver
gentagelse tager sendetid fra alle omkring dig. Med pakkefilteret kan din
repeater smide den trafik væk i stedet for at sende den videre. Hvis du først vil
finde ud af, hvad der oversvømmer dit mesh, og hvad der hjælper ud over
filteret, så læs [Gør mesh'et robust](/guides/resilient/).

{{< callout type="warning" >}}
Pakkefilteret er en del af **DMC repeater-firmwaren**, repeater-buildet af
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Standard-MeshCore
har intet pakkefilter. Den har `region denyf *` og `set flood.max.unscoped`,
som står på siden [CLI-kommandoer](/guides/cli/). Denne guide følger
dev-buildet 1.19.0.1 fra 5. december 2026 (`99e4f96`). Det stabile build 1.19.0
har ingen `filter snr`, ingen `filter allow` og ingen private kanaler på
overvågningslisten.
{{< /callout >}}

## Hvad filteret gør {#what}

Filteret ser kun på pakker, som din repeater sender videre med flood (til alle
noder inden for rækkevidde). Det rører aldrig det, din repeater selv sender,
eller pakker, der følger en kendt rute til én node. Direkte beskeder og
forespørgsler til og fra dine egne kontakter slipper også igennem. Filteret kan
smide følgende væk:

- pakker, der allerede er gået gennem så mange repeatere (hop), som du tillader,
  for hver pakketype;
- flere pakker af én type pr. minut, end du tillader;
- et advert fra en node, der allerede har sendt et inden for de seneste timer;
- floods, som den hørte for svagt til at have betydning;
- beskeder på en kanal, du blokerer;
- alt, der kom gennem én repeater, du blokerer;
- gruppebeskeder fra én afsender eller med ét ord eller mønster, eller kun
  nogle af dem;
- gruppebeskeder, der er ødelagte, eller som er dateret længere tilbage eller
  frem, end du tillader.

Filteret er **slået fra**, indtil du slår det til. Du indstiller det med
kommandoer. Skriv dem over USB i [den serielle konsol](/firmware/console/) her
på siden. Eller send dem fra MeshCore-appen, som beskrevet i
[repeaterguiden](/repeater-guide/#config).

## Hent firmwaren {#firmware}

Flash **DutchMeshCore Repeater** med flasheren i
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Observer-firmwaren
fra [MQTT på din observer](/guides/mqtt/) har det samme filter.

## Prøv det først {#dryrun}

I tørkørsel tæller filteret hver pakke, det ville smide væk, men sender den stadig videre. Test en indstilling på den måde, før den smider noget væk:

```text
filter on
filter dryrun on
```

Mens dry-run er slået til, slutter statuslinjen fra `filter` med `(dry-run)`.
Tallene viser, hvad filteret ville have smidt væk. Lad det køre et døgn, og se
så på tallene (se [Hvad det smed væk](#stats)). Når tallene ser rigtige ud,
gør du filteret aktivt:

```text
filter dryrun off
```

## Anbefalede opsætninger {#configs}

### En normal repeater {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Op til 20 gruppebeskeder pr. minut slipper igennem, og op til 5 direkte
beskeder pr. minut. Ødelagte gruppebeskeder bliver smidt væk. Firmwarens egen
normale opsætning tillader 20 direkte beskeder pr. minut. Denne side bruger de
5, som firmwaren har anbefalet siden en flood af direkte beskeder i juli 2026.

### En travl repeater {#busy}

Til en repeater på et højt sted, der hører en hel region, eller en, der bliver
oversvømmet:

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

Det halverer gruppebeskederne og adverts, og hver nodes advert slipper igennem
én gang i døgnet. Beskeder, der allerede er gået gennem 16 repeatere, bliver
smidt væk. Efter en genstart får hver node én advert igennem. Firmwarens egen
dokumentation sætter også `filter hash 2` her. Denne side udelader den (se
[Alle indstillinger](#settings) for hvorfor).

### Bloker en støjende kanal {#channel}

```text
filter channel add #bot
```

Din repeater hører stadig kanalen. Den sender den ikke længere videre til andre
repeatere og companions (de noder, folk sender beskeder fra). Op til 16 kanaler.
Et kanalnavn begynder med `#` eller er `Public`.

Kanaler deler en hash på 1 byte, så cirka 1 kanal ud af 256 har den samme som
`#bot`. Filteret tjekker også kanalens nøgle, så de andre kanaler slipper
stadig igennem. `filter channel add hash #bot` blokerer kun på hashen og smider
derfor også de andre kanaler væk.

### Sæt farten ned for én afsender {#sender}

En bot, der poster for tit på en kanal, du gerne vil beholde:

```text
filter watch add #test
filter sender add Bob 60
```

Bobs beskeder på kanalen Public og `#test` slipper nu igennem én gang i minuttet.
Resten bliver smidt væk. Filteret går efter navnet i beskeden. En afsender, der
skifter navn, slipper derfor forbi.

En regel, der fanger for meget, for eksempel `filter sender add *` for alle, kan undtage én afsender:

```text
filter allow add PA1XYZ Public
```

PA1XYZ slipper nu igennem alle afsender- og tekstregler på Public. Op til 8 undtagelser.
Udelad kanalen for at dække alle kanaler, som reglerne læser.

### En afsender, der skifter navn {#changing-name}

Noget spam kommer med et nyt navn i hver besked. Se på det, der ikke ændrer
sig, og skriv reglen ud fra det.

Navnet beholder sin begyndelse, og kun tallet skifter, for eksempel `Spammer278`
og derefter `Spammer540`. Gå efter begyndelsen:

```text
filter sender add Spammer*
```

Navnet ser ens ud hver gang, men er stavet med forvekslelige bogstaver fra andre
alfabeter. Din app viser ét navn, men filteret ser dusinvis. Når teksten ikke
ændrer sig, så gå efter et ord i teksten:

```text
filter text add #SpamSlogan
```

Vælg et ord, som almindelige beskeder ikke bruger, og test reglen først med
`filter dryrun on`. En regel for et almindeligt ord smider også rigtige
beskeder væk.

### Bloker én repeater længere oppe {#path}

Kommer skraldet ind gennem én repeater, så bloker dens præfiks: den første
del af dens ID, skrevet hexadecimalt (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` viser de præfikser, du blokerer, og `filter stats path`
viser, hvor meget hvert præfiks har smidt væk. Med `filter path remove a1b2`
slipper repeateren igennem igen. Et kort præfiks som `a1` blokerer også alle
andre repeatere, hvis ID starter med `a1`. Brug det længste præfiks, du kan.
Op til 8 præfikser.

## Alle indstillinger {#settings}

Pakketyper angives med tal. På repeateren viser `filter types` de samme tal med
firmwarens navne, fx `TXT_MSG` og `GRP_TXT`:

| Tal | Type | Tal | Type |
| --- | --- | --- | --- |
| `00` | forespørgsel | `06` | gruppedata |
| `01` | svar | `07` | anonym forespørgsel |
| `02` | direkte besked | `08` | sti |
| `03` | kvittering | `09` | trace |
| `04` | advert | `10` | flerdelt |
| `05` | gruppebesked | `11` | kontrol |

| Kommando | Hvad den gør | Starter på |
| --- | --- | --- |
| `filter on` / `filter off` | Slå filteret til eller fra. | fra |
| `filter dryrun on` / `off` | Tæl, hvad der ville blive smidt væk, men send stadig alt videre. | fra |
| `filter hops <type> <max>` | Smid en type væk, når den allerede er gået gennem så mange repeatere, 0 til 64. | 32 for gruppebeskeder, 8 for resten |
| `filter rate <type> <limit> <secs> [soft]` | Send højst `limit` af en type videre pr. `secs`. Med `soft` aftager videresendelsen gradvist fra `soft` til `limit`. `0` slår grænsen fra. | 20 pr. 60 s for direkte beskeder og gruppebeskeder, 10 for adverts, 5 for resten |
| `filter advert <hours>` | Send hver nodes advert videre én gang pr. så mange timer, op til 720. `filter advert clear` glemmer, hvilke noder der allerede er sluppet igennem. | 0 (fra) |
| `filter snr <dB>` / `off` | Send ikke en flood videre, hvis den blev hørt under dette signal-støj-forhold, -30 til 20. | fra |
| `filter channel add <#name>` | Stop med at sende en kanal videre. `filter channel add hash <#name>` blokerer alle kanaler med samme hash. | ingen |
| `filter path add <hex>` | Smid alt væk, der kom gennem en repeater med dette præfiks, 2 til 8 hex-cifre. | ingen |
| `filter sender add <name> [secs] [prob]` | Smid gruppebeskeder fra en afsender væk på Public og overvågede kanaler. `Bot*` matcher alle navne, der starter med Bot. | ingen |
| `filter text add <word> [secs] [prob]` | Smid gruppebeskeder, der indeholder et ord, væk på Public og overvågede kanaler. `^word` matcher kun i starten, `word$` kun i slutningen. | ingen |
| `filter allow add <sender> [channel]` | Lad en afsender slippe forbi alle afsender- og tekstregler, op til 8. | ingen |
| `filter watch add <#name>` | Lad afsender- og tekstreglerne også læse denne kanal, op til 4. Public bliver altid læst. `filter watch add <name> <key>` tilføjer en privat kanal ud fra dens nøgle i hex. | Public |
| `filter malformed on` / `off` | Smid Public-beskeder væk, hvis de er tomme, ødelagte eller dateret mere end en uge forkert (datotjekket venter, til uret er indstillet). | fra |
| `filter age <minutes>` / `off` | Smid gruppebeskeder væk, hvis de er dateret længere tilbage eller frem end dette, på Public og overvågede kanaler, 1 til 10080. | fra |
| `filter hash <bytes>` | Smid pakker med et kortere sti-ID end dette væk, 1 til 3. | 1 |
| `filter reset` | Sæt alle indstillinger tilbage til standard. | |

Hver `add` har en `remove` og en `list`, fx `filter channel remove #bot`.
I afsender- og tekstregler lader `secs` én besked pr. det antal sekunder slippe
igennem. `prob` anvender kun reglen på den andel af træfferne, 1 til 100. Op til
8 afsenderregler og 8 tekstregler. Navne og ord skelner mellem store og små
bogstaver. Et navn er højst 15 tegn, et ord højst 23.

Et navn eller ord kan være et mønster. `[0-9]` matcher ét ciffer, `{2,4}`
gentager det, der står foran, 2 til 4 gange, og `a|b` matcher det ene eller det
andet. `.{0,6}` matcher op til 6 vilkårlige tegn. Så `Bot[0-9]{2,4}` fanger
Bot12, Bot123 og Bot1234. Et mønster kan ikke indeholde et mellemrum: repeateren
deler en kommando ved hvert mellemrum. Brug `.{1}` for et mellemrum, som i `buy.{1}now`.

Disse indstillinger smider mere væk, end du måske forventer:

- `filter hash 2` smider næsten al trafik væk. Noder sender som standard sti-ID'er
  på 1 byte.
- `filter age` stoler på din repeaters ur. Indstil det med `clock sync` fra
  appen, tjek det med `clock`, og start med en rummelig grænse: `filter age 60`.
  En repeater, du ikke kan nå, kan hente tiden fra de adverts, den hører, med
  `clock mesh on`.

Alle indstillinger overlever en genstart.

## Hvad det smed væk {#stats}

`filter` viser totalerne pr. årsag:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` viser detaljerne for én indstilling. Emnerne er
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` og `age`. `filter stats top` viser den første byte af de node-ID'er,
der står bag flest frasorterede pakker. Mange noder deler den byte.
`filter stats air` viser den sendetid, din repeater sparede ved ikke at sende
disse pakker videre.

Tællerne starter forfra ved 0 efter en genstart og efter `clear stats`.
