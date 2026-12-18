---
title: Pakketfilter
lead: 'Zorg dat je repeater geen rommel doorgeeft: floods van ver weg, een bot die nooit stopt, een druk kanaal. Probeer een instelling eerst uit en zet hem dan aan.'
description: 'Het pakketfilter van de DMC-repeaterfirmware: wat het weggooit, kant-en-klare instellingen voor een normale en een drukke repeater, elk filtercommando met zijn standaardwaarde, en hoe je ziet wat het weggooide.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b27c1f6b'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '1a2eb65d', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', 'b49260bb', '9662f282', 'c8c1deba', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Een repeater (een node die berichten doorgeeft) herhaalt alles wat hij hoort.
Op een drukke mesh zit daar ook rommel tussen. Een bot plaatst elke minuut een bericht. Een node
verstuurt om de paar minuten opnieuw zijn advert, de groet waarmee anderen hem vinden.
Er komen berichten binnen die het halve land door zijn gereisd. Elke herhaling gaat ten koste van
de zendtijd van iedereen om je heen. Met het pakketfilter laat je je repeater dat
verkeer weggooien in plaats van doorgeven. Wat je mesh eerst overspoelt en wat er
naast het filter helpt, lees je in
[Maak de mesh weerbaar](/guides/resilient/).

{{< callout type="warning" >}}
Het pakketfilter zit in de **DMC-repeaterfirmware**, de repeaterversie
van [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Standaard
MeshCore heeft geen pakketfilter. Wel heeft het `region denyf *` en
`set flood.max.unscoped`, beschreven op de pagina [CLI-commando's](/guides/cli/). Deze
gids volgt de dev-build 1.19.0.1 van 5 december 2026 (`99e4f96`). De
stabiele build 1.19.0 heeft geen `filter snr`, geen `filter allow` en geen privékanalen
op de volglijst.
{{< /callout >}}

## Wat het filter doet {#what}

Het filter kijkt alleen naar pakketten die je repeater via flood doorgeeft
(naar elke node binnen bereik). Wat je repeater zelf verstuurt, blijft
ongemoeid. Dat geldt ook voor pakketten die een bekende route naar één node
volgen. Directe berichten en verzoeken van en naar je eigen contacten komen
ook door. Het filter kan dit weggooien:

- pakketten die al zoveel repeaters (hops) zijn gepasseerd als je toestaat, per
  pakkettype;
- meer pakketten van één type dan je per minuut toestaat;
- een advert van een node die de afgelopen uren al een advert stuurde;
- floods die je repeater te zwak hoorde om ertoe te doen;
- berichten op een kanaal dat je blokkeert;
- alles wat binnenkwam via een repeater die je blokkeert;
- groepsberichten van één afzender of met één woord of patroon, of maar een
  deel daarvan;
- groepsberichten die beschadigd zijn, of met een datum die verder terug of
  vooruit ligt dan je toestaat.

Het filter staat **uit** tot je het aanzet. Je stelt het in met commando's.
Typ ze via USB in de [seriële console](/firmware/console/) op deze site. Of
stuur ze vanuit de MeshCore-app, zoals in de
[repeatergids](/repeater-guide/#config).

## De firmware installeren {#firmware}

Flash **DutchMeshCore Repeater** met de flasher in de
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). De
observerfirmware uit [MQTT op je observer](/guides/mqtt/) heeft hetzelfde
filter.

## Eerst uitproberen {#dryrun}

In dry-run telt het filter elk pakket dat het zou weggooien, maar laat het pakket
toch door. Test zo een instelling voordat het filter iets weggooit:

```text
filter on
filter dryrun on
```

Zolang dry-run aanstaat, eindigt de statusregel van `filter` op `(dry-run)`.
De tellingen laten zien wat het filter zou hebben weggegooid. Laat het een
dag draaien en bekijk dan de cijfers (zie [Wat het weggooide](#stats)). Als
de cijfers kloppen, zet je het filter echt aan:

```text
filter dryrun off
```

## Aanbevolen instellingen {#configs}

### Een normale repeater {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Groepsberichten gaan door tot 20 per minuut, directe berichten tot 5 per
minuut. Kapotte groepsberichten gooit de repeater weg. De normale instelling
van de firmware zelf staat 20 directe berichten per minuut toe. Sinds een
flood van directe berichten in juli 2026 neemt deze pagina de 5 over die de
firmware aanraadt.

### Een drukke repeater {#busy}

Voor een repeater op een hoge plek die een hele regio hoort, of een repeater
die overspoeld wordt:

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

Dit halveert de groepsberichten en de adverts. De advert van elke
node gaat nog één keer per dag door. Berichten die al 16 repeaters zijn
gepasseerd, gooit het filter weg. Na een herstart krijgt elke node één
advert door. De eigen documentatie van de firmware zet hier ook
`filter hash 2`. Deze pagina laat dat weg (zie [Alle instellingen](#settings)
voor de reden).

### Een druk kanaal blokkeren {#channel}

```text
filter channel add #bot
```

Je repeater hoort het kanaal nog steeds. Hij geeft het niet meer door aan andere
repeaters en companions (de nodes waarmee mensen berichten sturen). Maximaal 16 kanalen.
Een kanaalnaam begint met `#`, of is `Public`.

Kanalen hebben een hash van 1 byte. Daardoor heeft ongeveer 1 kanaal op de 256 dezelfde hash als
`#bot`. Het filter controleert ook de kanaalsleutel, dus die andere kanalen
komen nog steeds door. `filter channel add hash #bot` blokkeert alleen op basis van de hash. Daardoor
houdt het filter ook die andere kanalen tegen.

### Eén afzender afremmen {#sender}

Een bot post te vaak op een kanaal dat je wilt houden:

```text
filter watch add #test
filter sender add Bob 60
```

De berichten van Bob op het kanaal Public en op `#test` gaan nu één keer per minuut door. De rest gooit het filter weg. Het filter kijkt naar de naam in het bericht. Een afzender die zijn naam verandert, komt er dus langs.

Bij een regel die te veel tegenhoudt, zoals `filter sender add *` voor iedereen,
kun je één afzender uitzonderen:

```text
filter allow add PA1XYZ Public
```

PA1XYZ komt nu door elke afzender- en tekstregel op Public. Maximaal 8 uitzonderingen.
Laat je het kanaal weg, dan geldt de uitzondering voor elk kanaal dat de regels lezen.

### Een afzender die van naam wisselt {#changing-name}

Sommige spam komt bij elk bericht onder een nieuwe naam. Kijk wat gelijk
blijft, en schrijf de regel daarvoor.

De naam houdt zijn begin en alleen het getal verandert, zoals `Spammer278`
en daarna `Spammer540`. Filter op het begin:

```text
filter sender add Spammer*
```

De naam ziet er elke keer hetzelfde uit, maar is gespeld met letters uit
andere alfabetten die erop lijken. Je app toont één naam; het filter ziet er
tientallen. Blijft de tekst gelijk, filter dan op een woord uit de tekst:

```text
filter text add #SpamSlogan
```

Kies een woord dat gewone berichten niet gebruiken, en probeer de regel eerst
met `filter dryrun on`. Een regel op een gewoon woord houdt ook echte berichten tegen.

### Eén repeater stroomopwaarts blokkeren {#path}

Komt de rommel via één repeater binnen, blokkeer dan zijn prefix: het eerste
deel van zijn ID, in hexadecimaal (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` toont de prefixen die je blokkeert. `filter stats path`
toont hoeveel elke prefix heeft weggegooid. Met `filter path remove a1b2` laat
je hem weer door. Een korte prefix zoals `a1` blokkeert ook elke andere
repeater met een ID dat met `a1` begint. Kies de langste prefix die je kunt.
Maximaal 8 prefixen.

## Alle instellingen {#settings}

Pakkettypen hebben een nummer. Op de repeater toont `filter types` dezelfde
nummers met de namen uit de firmware, zoals `TXT_MSG` en `GRP_TXT`:

| Nummer | Type | Nummer | Type |
| --- | --- | --- | --- |
| `00` | verzoek | `06` | groepsdata |
| `01` | antwoord | `07` | anoniem verzoek |
| `02` | direct bericht | `08` | pad |
| `03` | bevestiging | `09` | trace |
| `04` | advert | `10` | multipart |
| `05` | groepsbericht | `11` | besturing |

| Commando | Wat het doet | Standaard |
| --- | --- | --- |
| `filter on` / `filter off` | Zet het filter aan of uit. | uit |
| `filter dryrun on` / `off` | Telt wat het filter zou weggooien, maar geeft alles door. | uit |
| `filter hops <type> <max>` | Gooit een type weg dat al zoveel repeaters is gepasseerd, 0 tot 64. | 32 voor groepsberichten, 8 voor de rest |
| `filter rate <type> <limit> <secs> [soft]` | Geeft maximaal `limit` van een type door per `secs`. Met `soft` neemt het doorgeven geleidelijk af van `soft` naar `limit`. `0` zet de limiet uit. | 20 per 60 s voor directe berichten en groepsberichten, 10 voor adverts, 5 voor de rest |
| `filter advert <hours>` | Geeft de advert van elke node één keer per zoveel uur door, tot 720. `filter advert clear` vergeet welke nodes al zijn doorgekomen. | 0 (uit) |
| `filter snr <dB>` / `off` | Geeft geen flood door die onder deze signaal-ruisverhouding binnenkwam, -30 tot 20. | uit |
| `filter channel add <#name>` | Geeft een kanaal niet meer door. `filter channel add hash <#name>` blokkeert elk kanaal met dezelfde hash. | geen |
| `filter path add <hex>` | Gooit alles weg wat binnenkwam via een repeater met deze prefix, 2 tot 8 hex-cijfers. | geen |
| `filter sender add <name> [secs] [prob]` | Gooit groepsberichten van een afzender weg, op Public en gevolgde kanalen. `Bot*` past op elke naam die met Bot begint. | geen |
| `filter text add <word> [secs] [prob]` | Gooit groepsberichten met een bepaald woord weg, op Public en gevolgde kanalen. `^word` past alleen aan het begin, `word$` alleen aan het eind. | geen |
| `filter allow add <sender> [channel]` | Laat een afzender langs alle afzender- en tekstregels, tot 8. | geen |
| `filter watch add <#name>` | Laat de afzender- en tekstregels ook dit kanaal lezen, tot 4. Public lezen ze altijd. `filter watch add <name> <key>` voegt een privékanaal toe via de sleutel, in hex. | Public |
| `filter malformed on` / `off` | Gooit Public-berichten weg die leeg of kapot zijn, of met een datum die meer dan een week afwijkt (de datumcontrole wacht tot de klok is ingesteld). | uit |
| `filter age <minutes>` / `off` | Gooit groepsberichten weg met een datum die verder terug of vooruit ligt dan dit, op Public en gevolgde kanalen, 1 tot 10080. | uit |
| `filter hash <bytes>` | Gooit pakketten weg met een korter pad-ID dan dit, 1 tot 3. | 1 |
| `filter reset` | Zet elke instelling terug naar de standaardwaarde. | |

Bij elke `add` hoort een `remove` en een `list`, zoals
`filter channel remove #bot`. In afzender- en tekstregels laat `secs` één
bericht per zoveel seconden door. Met `prob` geldt de regel maar voor dat
deel van de treffers, 1 tot 100. Maximaal 8 afzenderregels en 8 tekstregels.
Namen en woorden zijn hoofdlettergevoelig. Een naam is maximaal 15 tekens
lang, een woord maximaal 23.

Een naam of woord kan een patroon zijn. `[0-9]` past op één cijfer, `{2,4}` herhaalt
wat ervoor staat 2 tot 4 keer, en `a|b` past op a of b. `.{0,6}` past op
maximaal 6 willekeurige tekens. Zo vang je met `Bot[0-9]{2,4}` Bot12, Bot123 en Bot1234.
Een patroon kan geen spatie bevatten: de repeater knipt een commando op bij elke spatie.
Gebruik `.{1}` voor één teken, zoals in `buy.{1}now`.

Deze instellingen gooien meer weg dan je misschien verwacht:

- `filter hash 2` gooit bijna al het verkeer weg. Nodes sturen standaard pad-ID's van 1 byte.
- `filter age` vertrouwt op de klok van je repeater. Stel hem in vanuit de app met
  `clock sync`, controleer hem met `clock` en begin ruim: `filter age 60`. Een repeater
  die je niet kunt bereiken, kan met `clock mesh on` zijn tijd halen uit de
  adverts die hij hoort.

Elke instelling blijft bewaard na een herstart.

## Wat het weggooide {#stats}

`filter` toont de totalen per reden:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` toont de details van één instelling. De onderwerpen zijn
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` en `age`. `filter stats top` toont de eerste byte van de node-ID's
waar de meeste weggegooide pakketten vandaan komen. Veel nodes delen die byte.
`filter stats air` toont de zendtijd die je repeater bespaarde door deze
pakketten niet door te geven.

De tellers beginnen weer bij 0 na een herstart en na `clear stats`.
