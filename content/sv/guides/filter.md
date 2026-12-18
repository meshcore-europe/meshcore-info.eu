---
title: Paketfilter
lead: 'Hindra din repeater från att skicka vidare skräp: flood från långt bort, en bot som aldrig slutar, en bullrig kanal. Testa en inställning först och slå sedan på den.'
description: 'Paketfiltret i DMC:s repeater-firmware: vad det slänger, färdiga inställningar för en vanlig och en hårt belastad repeater, alla filterkommandon med standardvärden och hur du ser vad det har slängt.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

En repeater (en nod som skickar meddelanden vidare) upprepar allt den hör.
På en livlig mesh finns det också skräp. En bot postar varje minut. En nod skickar
om sin advert, hälsningen som gör att andra hittar den, med några minuters mellanrum.
Det kommer meddelanden som har färdats över halva landet. Varje upprepning tar
sändtid från alla omkring dig. Med paketfiltret låter du din repeater slänga
den trafiken i stället för att skicka den vidare. Om du först vill ta reda på vad som
floodar din mesh, och vad som hjälper utöver filtret, läs
[Gör meshen motståndskraftig](/guides/resilient/).

{{< callout type="warning" >}}
Paketfiltret ingår i **DMC repeater firmware**, repeaterversionen
av [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Vanlig
MeshCore har inget paketfilter. Där finns `region denyf *` och
`set flood.max.unscoped`, som du hittar på sidan [CLI-kommandon](/guides/cli/). Den
här guiden följer dev-bygget 1.19.0.1 från 5 december 2026 (`99e4f96`). Det
stabila bygget 1.19.0 har inget `filter snr`, inget `filter allow` och inga privata
kanaler på bevakningslistan.
{{< /callout >}}

## Vad filtret gör {#what}

Filtret granskar bara paket som din repeater skickar vidare med flood (till
alla noder inom räckhåll). Det rör aldrig det som din repeater själv skickar.
Det rör inte heller paket som följer en känd väg till en enda nod.
Direktmeddelanden och förfrågningar till och från dina egna kontakter går
också igenom. Filtret kan slänga:

- paket som redan har passerat så många repeatrar (hopp) som du tillåter, per
  pakettyp;
- fler paket av en typ än du tillåter per minut;
- en advert från en nod som redan har skickat en under de senaste timmarna;
- floods som den hörde för svagt för att spela någon roll;
- meddelanden på en kanal som du blockerar;
- allt som kom via en repeater som du blockerar;
- gruppmeddelanden från en viss avsändare eller med ett visst ord eller mönster, eller bara
  en del av dem;
- gruppmeddelanden som är trasiga, eller som är daterade längre bakåt eller framåt än du
  tillåter.

Filtret är **avstängt** tills du slår på det. Du ställer in det med kommandon.
Skriv dem via USB i [seriekonsolen](/firmware/console/) här på sajten. Du kan
också skicka dem från MeshCore-appen, som i
[repeaterguiden](/repeater-guide/#config).

## Skaffa firmware {#firmware}

Flasha **DutchMeshCore Repeater** med flashverktyget i
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Observer-firmwaren
från [MQTT på din observer](/guides/mqtt/) har samma filter.

## Testa först {#dryrun}

I dry-run-läge räknar filtret varje paket som det skulle kasta, men skickar ändå det vidare. Testa en inställning så här innan den kastar något:

```text
filter on
filter dryrun on
```

Medan dry-run är på slutar statusraden för `filter` med `(dry-run)`. Siffrorna
visar vad filtret skulle ha slängt. Låt det gå i ett dygn och titta sedan på
dem (se [Vad filtret slängde](#stats)). När siffrorna ser rimliga ut slår du
på filtret på riktigt:

```text
filter dryrun off
```

## Rekommenderade inställningar {#configs}

### En vanlig repeater {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Upp till 20 gruppmeddelanden i minuten går igenom, och upp till 5
direktmeddelanden i minuten. Trasiga gruppmeddelanden slängs. Firmwarens egen
standardinställning tillåter 20 direktmeddelanden i minuten. Den här sidan
följer i stället rådet om 5, efter en flood av direktmeddelanden i juli 2026.

### En hårt belastad repeater {#busy}

För en repeater på en hög plats som hör en hel region, eller en som
översvämmas:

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

Det här halverar gruppmeddelandena och adverts. Varje nods advert går igenom
en gång per dygn. Meddelanden som redan har passerat 16 repeatrar slängs.
Efter en omstart får varje nod igenom en advert. Firmwarens egen dokumentation
sätter också `filter hash 2` här. Den här sidan utelämnar det (se
[Alla inställningar](#settings) för varför).

### Blockera en bullrig kanal {#channel}

```text
filter channel add #bot
```

Din repeater hör fortfarande kanalen. Den skickar inte längre kanalen vidare till andra
repeatrar och companions (noderna som folk skickar meddelanden från). Upp till 16 kanaler.
Ett kanalnamn börjar med `#` eller är `Public`.

Kanalernas hash är på 1 byte, så ungefär 1 kanal av 256 har samma hash som
`#bot`. Filtret kontrollerar också kanalnyckeln, så de andra kanalerna släpps
ändå igenom. `filter channel add hash #bot` blockerar enbart utifrån hashen och
stoppar därför även de andra kanalerna.

### Bromsa en avsändare {#sender}

En bot som skriver för ofta på en kanal som du vill behålla:

```text
filter watch add #test
filter sender add Bob 60
```

Bobs meddelanden på kanalen Public och `#test` går nu igenom en gång i minuten. Resten slängs. Filtret går efter namnet i meddelandet, så en avsändare som byter namn tar sig förbi det.

En regel som fångar för mycket, till exempel `filter sender add *` för alla,
kan undanta en avsändare:

```text
filter allow add PA1XYZ Public
```

PA1XYZ passerar nu alla regler för avsändare och text på Public. Upp till 8 undantag.
Ange ingen kanal om du vill täcka alla kanaler som reglerna läser.

### En avsändare som byter namn {#changing-name}

Viss spam dyker upp under ett nytt namn i varje meddelande. Titta på det som inte
ändras och skriv regeln för det.

Början av namnet är densamma och bara siffran ändras, till exempel `Spammer278`
och sedan `Spammer540`. Matcha mot början:

```text
filter sender add Spammer*
```

Namnet ser likadant ut varje gång, men stavas med snarlika bokstäver
från andra alfabet. Din app visar ett namn; filtret ser dussintals. När
texten är densamma matchar du ett ord ur texten:

```text
filter text add #SpamSlogan
```

Välj ett ord som vanliga meddelanden inte innehåller och testa regeln med
`filter dryrun on` först. En regel för ett vanligt ord stoppar även riktiga meddelanden.

### Blockera en repeater uppströms {#path}

När skräpet kommer in via en enda repeater blockerar du dess prefix: den första
delen av dess ID, i hexadecimal form (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` visar prefixen du blockerar. `filter stats path` visar hur
mycket varje prefix har slängt. Med `filter path remove a1b2` släpper du
igenom repeatern igen. Ett kort prefix som `a1` blockerar också alla andra
repeatrar vars ID börjar med `a1`. Använd så långt prefix som möjligt. Du kan
blockera upp till 8 prefix.

## Alla inställningar {#settings}

Pakettyper anges med nummer. På repeatern visar `filter types` samma nummer
med firmwarens namn, till exempel `TXT_MSG` och `GRP_TXT`:

| Nummer | Typ | Nummer | Typ |
| --- | --- | --- | --- |
| `00` | förfrågan | `06` | gruppdata |
| `01` | svar | `07` | anonym förfrågan |
| `02` | direktmeddelande | `08` | väg |
| `03` | kvittens | `09` | spårning |
| `04` | advert | `10` | flerdelat |
| `05` | gruppmeddelande | `11` | styrning |

| Kommando | Vad det gör | Startvärde |
| --- | --- | --- |
| `filter on` / `filter off` | Slår på eller stänger av filtret. | av |
| `filter dryrun on` / `off` | Räknar det som skulle slängas men skickar ändå allt vidare. | av |
| `filter hops <type> <max>` | Slänger en typ som redan har passerat detta antal repeatrar, 0 till 64. | 32 för gruppmeddelanden, 8 för resten |
| `filter rate <type> <limit> <secs> [soft]` | Skickar vidare högst `limit` av en typ per `secs`. Med `soft` minskar andelen som går igenom gradvis från `soft` till `limit`. `0` stänger av gränsen. | 20 per 60 s för direktmeddelanden och gruppmeddelanden, 10 för adverts, 5 för resten |
| `filter advert <hours>` | Skickar vidare varje nods advert en gång per detta antal timmar, upp till 720. `filter advert clear` glömmer vilka noder som redan har gått igenom. | 0 (av) |
| `filter snr <dB>` / `off` | Skickar inte vidare en flood som hördes med ett signal-brusförhållande under detta värde, -30 till 20. | av |
| `filter channel add <#name>` | Slutar skicka vidare en kanal. `filter channel add hash <#name>` blockerar alla kanaler med samma hash. | ingen |
| `filter path add <hex>` | Slänger allt som kom via en repeater med detta prefix, 2 till 8 hexsiffror. | inget |
| `filter sender add <name> [secs] [prob]` | Slänger gruppmeddelanden från en avsändare, på Public och bevakade kanaler. `Bot*` matchar alla namn som börjar med Bot. | ingen |
| `filter text add <word> [secs] [prob]` | Slänger gruppmeddelanden som innehåller ett ord, på Public och bevakade kanaler. `^word` matchar bara i början, `word$` bara i slutet. | inget |
| `filter allow add <sender> [channel]` | Släpper en avsändare förbi alla regler för avsändare och text, upp till 8. | inget |
| `filter watch add <#name>` | Låter reglerna för avsändare och text läsa även denna kanal, upp till 4. Public läses alltid. `filter watch add <name> <key>` lägger till en privat kanal via dess nyckel, i hex. | Public |
| `filter malformed on` / `off` | Slänger meddelanden på Public som är tomma, trasiga eller har ett datum som avviker mer än en vecka (datumkontrollen väntar tills klockan är inställd). | av |
| `filter age <minutes>` / `off` | Slänger gruppmeddelanden med ett datum längre bakåt eller framåt i tiden än detta, på Public och bevakade kanaler, 1 till 10080. | av |
| `filter hash <bytes>` | Slänger paket med kortare väg-ID än detta, 1 till 3. | 1 |
| `filter reset` | Återställer alla inställningar till standardvärdena. | |

Varje `add` har en `remove` och en `list`, till exempel
`filter channel remove #bot`. I regler för avsändare och text släpper `secs`
igenom ett meddelande per så många sekunder. `prob` tillämpar regeln på bara
den andelen av träffarna, 1 till 100. Du kan ha upp till 8 avsändarregler och
8 textregler. Namn och ord är skiftlägeskänsliga. Ett namn får vara upp till
15 tecken och ett ord upp till 23.

Ett namn eller ord kan vara ett mönster. `[0-9]` matchar en siffra, `{2,4}` upprepar
det som står före 2 till 4 gånger och `a|b` matchar det ena eller det andra. `.{0,6}` matchar
upp till 6 valfria tecken. Så `Bot[0-9]{2,4}` fångar Bot12, Bot123 och Bot1234.
Ett mönster kan inte innehålla mellanslag: repeatern delar upp ett kommando vid varje mellanslag.
Använd `.{1}` för ett mellanslag, som i `buy.{1}now`.

De här inställningarna kastar mer än du kanske räknar med:

- `filter hash 2` slänger nästan all trafik. Noder skickar väg-ID på 1 byte som
  standard.
- `filter age` litar på klockan i din repeater. Ställ in den med `clock sync` från
  appen, kontrollera den med `clock` och börja med ett generöst värde: `filter age 60`.
  En repeater som du inte kan nå kan hämta tiden från de adverts den hör, med
  `clock mesh on`.

Alla inställningar finns kvar efter en omstart.

## Vad filtret slängde {#stats}

`filter` visar summorna per orsak:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` visar detaljerna för en inställning. Ämnena är
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` och `age`. `filter stats top` visar första byten i nod-ID:n
bakom flest kastade paket. Många noder delar den byten.
`filter stats air` visar hur mycket sändtid din repeater sparade genom att inte skicka
dessa paket vidare.

Räknarna börjar om från 0 efter en omstart och efter `clear stats`.
