---
title: Pakkefilter
lead: 'Hindre at repeateren din sender videre søppel: flood fra langt unna, en bot som aldri stopper, en støyende kanal. Prøv en innstilling først, og slå den så på.'
description: 'Pakkefilteret i DMC-repeaterfirmwaren: hva det forkaster, ferdige innstillinger for en vanlig og en travel repeater, alle filterkommandoer med standardverdi, og hvordan du ser hva det forkastet.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-19'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

En repeater (en node som sender meldinger videre) gjentar alt den hører.
På et travelt mesh er noe av dette søppel. En bot legger ut noe hvert minutt. En node sender
advert-en sin, hilsenen som lar andre finne den, på nytt med noen minutters mellomrom.
Det kommer meldinger som har reist over halve landet. Hver gjentakelse tar
sendetid fra alle rundt deg. Med pakkefilteret kan repeateren din forkaste
denne trafikken i stedet for å sende den videre. Se
[Gjør meshet robust](/guides/resilient/) for å finne ut hva som flooder meshet ditt
først, og hva som hjelper i tillegg til filteret.

{{< callout type="warning" >}}
Pakkefilteret er en del av **DMC repeater firmware**, repeater-utgaven
av [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Vanlig
MeshCore har ikke noe pakkefilter. Den har `region denyf *` og
`set flood.max.unscoped`, som du finner på siden [CLI-kommandoer](/guides/cli/). Denne
guiden følger dev-utgaven 1.19.0.1 fra 5. desember 2026 (`99e4f96`). Den
stabile utgaven 1.19.0 har ikke `filter snr`, ikke `filter allow` og ingen private
kanaler på overvåkingslisten.
{{< /callout >}}

## Hva filteret gjør {#what}

Filteret ser bare på pakker som repeateren din sender videre med flood (til
alle noder innen rekkevidde). Det rører aldri det repeateren selv sender,
eller pakker som følger en kjent rute til én node. Direktemeldinger og
forespørsler til og fra dine egne kontakter slipper også gjennom. Filteret kan forkaste:

- pakker som allerede har gått gjennom så mange repeatere (hopp) som du tillater,
  per pakketype;
- flere pakker av én type per minutt enn du tillater;
- en advert fra en node som allerede har sendt én de siste timene;
- flood-pakker den hørte for svakt til at de betyr noe;
- meldinger på en kanal du blokkerer;
- alt som kom gjennom én repeater du blokkerer;
- gruppemeldinger fra én avsender eller med ett ord eller mønster, eller bare
  noen av dem;
- gruppemeldinger som er ødelagte, eller som er datert lenger tilbake eller
  frem i tid enn du tillater.

Filteret er **av** til du slår det på. Du stiller det inn med kommandoer.
Skriv dem over USB i [seriekonsollen](/firmware/console/) her på nettstedet.
Du kan også sende dem fra MeshCore-appen, som i
[repeaterveiledningen](/repeater-guide/#config).

## Skaff firmwaren {#firmware}

Flash **DutchMeshCore Repeater** med flasheren i
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Observer-firmwaren
fra [MQTT på observeren din](/guides/mqtt/) har det samme filteret.

## Prøv det først {#dryrun}

I dry-run-modus teller filteret hver pakke det ville ha forkastet, men sender den likevel videre. Test en innstilling på denne måten før den forkaster noe:

```text
filter on
filter dryrun on
```

Mens dry-run er på, slutter statuslinjen til `filter` med `(dry-run)`.
Tellerne viser hva filteret ville ha forkastet. La det stå på i et døgn, og
se så på tallene (se [Hva det forkastet](#stats)). Når tallene ser riktige
ut, slår du filteret på for alvor:

```text
filter dryrun off
```

## Anbefalte oppsett {#configs}

### En vanlig repeater {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Opptil 20 gruppemeldinger i minuttet slipper gjennom, og opptil 5
direktemeldinger i minuttet. Ødelagte gruppemeldinger blir forkastet. Firmwarens eget
vanlige oppsett tillater 20 direktemeldinger i minuttet. Denne siden bruker
de 5 som firmwaren har anbefalt siden en flood av direktemeldinger i juli 2026.

### En travel repeater {#busy}

For en repeater på et høyt punkt som hører en hel region, eller en som blir
oversvømt:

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

Dette halverer gruppemeldingene og advertene, og slipper gjennom advert fra
hver node én gang i døgnet. Meldinger som allerede har gått gjennom 16
repeatere, blir forkastet. Etter en omstart får hver node én advert gjennom.
Firmwarens egen dokumentasjon setter også `filter hash 2` her. Denne siden
utelater den (se [Alle innstillinger](#settings) for hvorfor).

### Blokker en støyende kanal {#channel}

```text
filter channel add #bot
```

Repeateren din hører fortsatt kanalen. Den sender den ikke lenger videre til andre
repeatere og companions (nodene folk sender meldinger fra). Opptil 16 kanaler.
Et kanalnavn begynner med `#`, eller er `Public`.

Kanaler deler en hash på 1 byte, så omtrent 1 kanal av 256 har samme hash som
`#bot`. Filteret sjekker også kanalnøkkelen, så de andre kanalene slipper
fortsatt gjennom. `filter channel add hash #bot` blokkerer bare på hashen, og
forkaster derfor også de andre kanalene.

### Brems én avsender {#sender}

En bot som poster for ofte på en kanal du vil beholde:

```text
filter watch add #test
filter sender add Bob 60
```

Meldingene fra Bob på Public-kanalen og `#test` slipper nå gjennom én gang i minuttet. Resten blir forkastet. Filteret ser på navnet i meldingen, så en avsender som bytter navn, slipper forbi.

En regel som fanger for mye, for eksempel `filter sender add *` for alle,
kan gjøre unntak for én avsender:

```text
filter allow add PA1XYZ Public
```

PA1XYZ slipper nå gjennom alle avsender- og tekstregler på Public. Opptil 8 unntak.
Utelat kanalen for å gjelde alle kanalene reglene leser.

### En avsender som bytter navn {#changing-name}

Noe spam kommer med et nytt navn i hver melding. Se på det som ikke
endrer seg, og skriv regelen for det.

Navnet beholder begynnelsen, og bare tallet endrer seg, for eksempel `Spammer278`
og så `Spammer540`. Sjekk begynnelsen:

```text
filter sender add Spammer*
```

Navnet ser likt ut hver gang, men er skrevet med bokstaver fra andre alfabeter
som ligner. Appen din viser ett navn, mens filteret ser dusinvis. Når
teksten er den samme, filtrerer du på et ord fra teksten:

```text
filter text add #SpamSlogan
```

Velg et ord som vanlige meldinger ikke bruker, og test regelen først med
`filter dryrun on`. En regel for et vanlig ord forkaster også ekte meldinger.

### Blokker én repeater lenger opp {#path}

Når søppelet kommer inn via én repeater, blokkerer du prefikset til den: den første
delen av ID-en, skrevet heksadesimalt (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` viser prefiksene du blokkerer, og `filter stats path` hvor
mye hvert av dem har forkastet. `filter path remove a1b2` slipper repeateren
gjennom igjen. Et kort prefiks som `a1` blokkerer også alle andre repeatere
med ID som begynner på `a1`. Bruk så langt prefiks du kan. Opptil 8 prefikser.

## Alle innstillinger {#settings}

Pakketyper angis med nummer. På repeateren viser `filter types` de samme
numrene med firmwarens navn, for eksempel `TXT_MSG` og `GRP_TXT`:

| Nummer | Type | Nummer | Type |
| --- | --- | --- | --- |
| `00` | forespørsel | `06` | gruppedata |
| `01` | svar | `07` | anonym forespørsel |
| `02` | direktemelding | `08` | sti |
| `03` | kvittering | `09` | trace |
| `04` | advert | `10` | flerdelt |
| `05` | gruppemelding | `11` | kontroll |

| Kommando | Hva den gjør | Startverdi |
| --- | --- | --- |
| `filter on` / `filter off` | Slår filteret på eller av. | av |
| `filter dryrun on` / `off` | Teller det som ville blitt forkastet, men sender alt videre. | av |
| `filter hops <type> <max>` | Forkaster en type som allerede har gått gjennom så mange repeatere, 0 til 64. | 32 for gruppemeldinger, 8 for resten |
| `filter rate <type> <limit> <secs> [soft]` | Slipper gjennom høyst `limit` av en type per `secs`. Med `soft` avtar andelen som slipper gjennom fra `soft` til `limit`. `0` slår grensen av. | 20 per 60 s for direktemeldinger og gruppemeldinger, 10 for adverts, 5 for resten |
| `filter advert <hours>` | Slipper gjennom hver nodes advert én gang per så mange timer, opptil 720. `filter advert clear` glemmer hvilke noder som allerede har sluppet gjennom. | 0 (av) |
| `filter snr <dB>` / `off` | Sender ikke videre en flood som er hørt med lavere signal-støy-forhold enn dette, -30 til 20. | av |
| `filter channel add <#name>` | Slutter å videresende en kanal. `filter channel add hash <#name>` blokkerer alle kanaler med samme hash. | ingen |
| `filter path add <hex>` | Forkaster alt som kom gjennom en repeater med dette prefikset, 2 til 8 hex-sifre. | ingen |
| `filter sender add <name> [secs] [prob]` | Forkaster gruppemeldinger fra en avsender, på Public og overvåkede kanaler. `Bot*` treffer alle navn som begynner på Bot. | ingen |
| `filter text add <word> [secs] [prob]` | Forkaster gruppemeldinger som inneholder et ord, på Public og overvåkede kanaler. `^word` treffer bare i starten, `word$` bare på slutten. | ingen |
| `filter allow add <sender> [channel]` | Slipper en avsender forbi alle avsender- og tekstregler, opptil 8. | ingen |
| `filter watch add <#name>` | Lar avsender- og tekstreglene også lese denne kanalen, opptil 4. Public blir alltid lest. `filter watch add <name> <key>` legger til en privat kanal via nøkkelen i hex. | Public |
| `filter malformed on` / `off` | Forkaster Public-meldinger som er tomme, ødelagte eller har en dato som er mer enn en uke feil (datosjekken venter til klokken er stilt). | av |
| `filter age <minutes>` / `off` | Forkaster gruppemeldinger datert lenger tilbake eller frem i tid enn dette, på Public og overvåkede kanaler, 1 til 10080. | av |
| `filter hash <bytes>` | Forkaster pakker med kortere sti-ID enn dette, 1 til 3. | 1 |
| `filter reset` | Setter alle innstillinger tilbake til standardverdiene. | |

Hver `add` har en `remove` og en `list`, for eksempel `filter channel remove #bot`.
I avsender- og tekstregler slipper `secs` gjennom én melding per så mange
sekunder. `prob` bruker regelen bare på den andelen av treffene, 1 til 100.
Opptil 8 avsenderregler og 8 tekstregler. Navn og ord skiller mellom store og
små bokstaver. Et navn kan være opptil 15 tegn, et ord opptil 23.

Et navn eller ord kan være et mønster. `[0-9]` treffer ett siffer, `{2,4}` gjentar
det som står foran 2 til 4 ganger, og `a|b` treffer det ene eller det andre. `.{0,6}` treffer
opptil 6 vilkårlige tegn. Dermed fanger `Bot[0-9]{2,4}` Bot12, Bot123 og Bot1234.
Et mønster kan ikke inneholde mellomrom: repeateren deler en kommando ved hvert mellomrom.
Bruk `.{1}` for ett mellomrom, som i `buy.{1}now`.

Disse innstillingene forkaster mer enn du kanskje tror:

- `filter hash 2` forkaster nesten all trafikk. Noder sender sti-ID-er på 1 byte som
  standard.
- `filter age` stoler på klokken til repeateren din. Still den med `clock sync` fra
  appen, sjekk den med `clock`, og begynn romslig: `filter age 60`. En repeater
  du ikke når, kan hente tiden fra advertene den hører, med
  `clock mesh on`.

Alle innstillinger blir lagret over en omstart.

## Hva det forkastet {#stats}

`filter` viser totalene per årsak:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` viser detaljene for én innstilling. Emnene er
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` og `age`. `filter stats top` viser den første byten i node-ID-ene
som står bak flest forkastede pakker. Mange noder deler den byten.
`filter stats air` viser sendetiden repeateren din sparte fordi den ikke sendte disse
pakkene videre.

Tellerne starter på 0 igjen etter en omstart og etter `clear stats`.
