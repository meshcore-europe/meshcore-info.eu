---
title: Pakešu filtrs
lead: 'Neļauj savam retranslatoram pārsūtīt nevajadzīgu trafiku: ziņu plūdus no tālienes, botu, kas nekad neapstājas, trokšņainu kanālu. Vispirms izmēģini iestatījumu, pēc tam ieslēdz to.'
description: 'DMC retranslatora programmaparatūras pakešu filtrs: ko tas atmet, gatavi iestatījumi parastam un noslogotam retranslatoram, visas filtra komandas ar noklusējuma vērtībām un veids, kā redzēt atmestās paketes.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Retranslators (mezgls, kas pārsūta ziņas tālāk) atkārto visu, ko dzird. Noslogotā mesh tīklā daļa no tā ir lieka. Kāds bots publicē ziņu katru minūti. Kāds mezgls ik pēc dažām minūtēm atkārtoti sūta savu advert, sveicienu, pēc kura citi to var atrast. Pienāk ziņas, kas šķērsojušas pusi valsts. Katrs atkārtojums atņem ētera laiku visiem tavā apkārtnē. Ar pakešu filtru tavs retranslators šo datplūsmu izmet, nevis pārsūta tālāk. Lai uzzinātu, kas tavu mesh tīklu pārpludina visvairāk un kas palīdz papildus filtram, skati [Padari mesh tīklu noturīgu](/guides/resilient/).

{{< callout type="warning" >}}
Pakešu filtrs ir **DMC retranslatora programmaparatūras** daļa, proti,
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore) retranslatora
versija. Standarta MeshCore pakešu filtra nav. Tajā ir `region denyf *` un
`set flood.max.unscoped`, tās atradīsi lapā [CLI komandas](/guides/cli/). Šajā
rokasgrāmatā aprakstīta 1.19.0.1 dev versija no 2026. gada 5. decembra
(`99e4f96`). Stabilajā 1.19.0 versijā nav `filter snr`, nav `filter allow` un
novērošanas sarakstā nav privāto kanālu.
{{< /callout >}}

## Ko filtrs dara {#what}

Filtrs pārbauda tikai tās paketes, ko tavs retranslators pārsūta ar pārpludināšanu (sūta
visiem mezgliem darbības zonā). Tas nekad neaiztiek to, ko tavs retranslators sūta
pats, vai paketes, kas pa zināmu maršrutu iet uz vienu mezglu. Tiešās ziņas un
pieprasījumi no taviem kontaktiem un uz tiem arī iet cauri. Filtrs var atmest:

- paketes, kas jau izgājušas caur tik daudz retranslatoriem (lēcieniem), cik tu
  atļauj katram pakešu tipam;
- vairāk viena tipa pakešu minūtē, nekā tu atļauj;
- advert no mezgla, kas pēdējās stundās vienu jau nosūtījis;
- flood paketes, ko tas uztvēris pārāk vāji, lai tām būtu nozīme;
- ziņas kanālā, ko tu bloķē;
- visu, kas atnācis caur vienu retranslatoru, ko tu bloķē;
- grupas ziņas no viena sūtītāja vai ar vienu vārdu vai paraugu, vai tikai
  daļu no tām;
- grupas ziņas, kas ir bojātas vai datētas tālāk pagātnē vai nākotnē, nekā
  tu atļauj.

Filtrs ir **izslēgts**, līdz tu to ieslēdz. Tu to iestati ar komandām. Ievadi
tās pa USB šīs vietnes [seriālajā konsolē](/firmware/console/). Vari arī
sūtīt tās no MeshCore lietotnes, kā aprakstīts
[retranslatora rokasgrāmatā](/repeater-guide/#config).

## Iegūsti programmaparatūru {#firmware}

Ieraksti ierīcē **DutchMeshCore Repeater** ar programmaparatūras ierakstīšanas rīku no
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Novērotāja programmaparatūrā no lapas
[MQTT tavā novērotājā](/guides/mqtt/) ir tāds pats filtrs.

## Vispirms izmēģini {#dryrun}

Dry-run režīmā filtrs saskaita katru paketi, ko tas atmestu, taču tik un tā
pārsūta to tālāk. Šādi pārbaudi iestatījumu, pirms tas sāk kaut ko atmest:

```text
filter on
filter dryrun on
```

Kamēr dry-run ir ieslēgts, `filter` statusa rindas beigās ir `(dry-run)`. Skaitītāji
rāda, ko filtrs būtu atmetis. Ļauj tam darboties vienu dienu, tad apskati
skaitļus (skaties [Ko filtrs atmeta](#stats)). Kad skaitļi izskatās pareizi, ieslēdz
īstu atmešanu:

```text
filter dryrun off
```

## Ieteicamās konfigurācijas {#configs}

### Parasts retranslators {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Filtrs izlaiž līdz 20 grupas ziņām minūtē un līdz 5 tiešajām ziņām minūtē.
Bojātās grupas ziņas tas atmet. Pašas programmaparatūras parastā konfigurācija
atļauj 20 tiešās ziņas minūtē. Šī lapa izmanto skaitli 5, ko programmaparatūra iesaka
kopš tiešo ziņu plūdiem 2026. gada jūlijā.

### Noslogots retranslators {#busy}

Retranslatoram augstā vietā, kas dzird visu reģionu, vai retranslatoram, ko
pārpludina:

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

Šie iestatījumi uz pusi samazina grupas ziņas un paziņojumus un izlaiž katra mezgla
paziņojumu reizi dienā. Filtrs atmet ziņas, kas jau izgājušas caur 16 retranslatoriem. Pēc
pārstartēšanas katram mezglam cauri tiek viens paziņojums. Pašas programmaparatūras dokumentācijā šeit
ir arī `filter hash 2`. Šajā lapā tā nav (iemeslu skaties sadaļā
[Visi iestatījumi](#settings)).

### Bloķē trokšņainu kanālu {#channel}

```text
filter channel add #bot
```

Tavs retranslators kanālu joprojām dzird. Tas vairs nepārsūta to citiem retranslatoriem un companion ierīcēm (mezgliem, no kuriem cilvēki sūta ziņas). Līdz 16 kanāliem. Kanāla nosaukums sākas ar `#` vai ir `Public`.

Kanāliem ir 1 baita hash, tāpēc aptuveni 1 kanālam no 256 tas ir tāds pats kā
`#bot`. Filtrs pārbauda arī kanāla atslēgu, tāpēc šie citi kanāli tik un tā
tiek cauri. `filter channel add hash #bot` bloķē tikai pēc hash, tāpēc atmet
arī šos citus kanālus.

### Palēnini vienu sūtītāju {#sender}

Bots pārāk bieži publicē ziņas kanālā, ko gribi paturēt:

```text
filter watch add #test
filter sender add Bob 60
```

Boba ziņas kanālos Public un `#test` tagad tiek cauri reizi minūtē; pārējās tiek atmestas. Filtrs atpazīst ziņu pēc tajā norādītā vārda, tāpēc sūtītājs, kurš nomaina vārdu, paslīd tam garām.

No noteikuma, kas aptver pārāk daudz, piemēram, `filter sender add *` visiem,
var izņemt vienu sūtītāju:

```text
filter allow add PA1XYZ Public
```

PA1XYZ tagad iziet cauri visiem sūtītāju un teksta noteikumiem kanālā Public. Līdz 8 izņēmumiem.
Ja kanālu nenorādi, izņēmums attiecas uz katru kanālu, ko noteikumi pārbauda.

### Sūtītājs, kurš maina vārdu {#changing-name}

Daļa surogātziņu katru reizi pienāk ar jaunu vārdu. Paskaties, kas paliek nemainīgs, un noteikumu uzraksti tieši tam.

Vārda sākums paliek nemainīgs, mainās tikai skaitlis, piemēram, `Spammer278`
un pēc tam `Spammer540`. Atlasi pēc vārda sākuma:

```text
filter sender add Spammer*
```

Vārds katru reizi izskatās vienāds, taču tas rakstīts ar līdzīga izskata burtiem
no citiem alfabētiem. Tava lietotne rāda vienu vārdu, filtrs redz desmitiem.
Ja teksts nemainās, atlasi pēc vārda no teksta:

```text
filter text add #SpamSlogan
```

Izvēlies vārdu, ko parastās ziņās nelieto, un vispirms izmēģini noteikumu ar
`filter dryrun on`. Noteikums ar bieži lietotu vārdu atmet arī īstas ziņas.

### Bloķē vienu retranslatoru ceļā uz tevi {#path}

Kad nevajadzīgā datplūsma ienāk caur vienu retranslatoru, bloķē tā prefiksu: tā ID pirmo daļu heksadecimālā pierakstā (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` rāda tevis bloķētos prefiksus, bet `filter stats path` rāda, cik
daudz atmests katra prefiksa dēļ. Ar `filter path remove a1b2` tu to atkal izlaid cauri.
Īss prefikss, piemēram, `a1`, bloķē arī visus citus retranslatorus, kuru ID sākas
ar `a1`. Izmanto garāko prefiksu, kādu vari. Vari bloķēt līdz 8 prefiksiem.

## Visi iestatījumi {#settings}

Pakešu tipiem ir numuri. Retranslatorā `filter types` rāda tos pašus
numurus ar programmaparatūras nosaukumiem, piemēram, `TXT_MSG` un `GRP_TXT`:

| Numurs | Tips | Numurs | Tips |
| --- | --- | --- | --- |
| `00` | pieprasījums | `06` | grupas dati |
| `01` | atbilde | `07` | anonīms pieprasījums |
| `02` | tiešā ziņa | `08` | ceļš |
| `03` | apstiprinājums | `09` | izsekošana |
| `04` | paziņojums | `10` | vairākdaļu pakete |
| `05` | grupas ziņa | `11` | vadība |

| Komanda | Ko tā dara | Sākotnēji |
| --- | --- | --- |
| `filter on` / `filter off` | Ieslēdz vai izslēdz filtru. | izslēgts |
| `filter dryrun on` / `off` | Saskaita atmetamās paketes, taču tik un tā visu pārsūta tālāk. | izslēgts |
| `filter hops <type> <max>` | Atmet tipu, kas jau izgājis caur tik daudziem retranslatoriem, no 0 līdz 64. | 32 grupas ziņām, 8 pārējiem |
| `filter rate <type> <limit> <secs> [soft]` | Izlaiž ne vairāk kā `limit` viena tipa paketes `secs` sekundēs. Ar `soft` izlaišana pakāpeniski samazinās no `soft` līdz `limit`. `0` izslēdz ierobežojumu. | 20 uz 60 s tiešajām un grupas ziņām, 10 advertiem, 5 pārējiem |
| `filter advert <hours>` | Izlaiž katra mezgla advert reizi norādītajā stundu skaitā, līdz 720. `filter advert clear` aizmirst, kuri mezgli jau izlaisti. | 0 (izslēgts) |
| `filter snr <dB>` / `off` | Nepārsūta flood, kas uztverts ar zemāku signāla un trokšņa attiecību par šo, no -30 līdz 20. | izslēgts |
| `filter channel add <#name>` | Pārtrauc kanāla pārsūtīšanu. `filter channel add hash <#name>` bloķē katru kanālu ar tādu pašu hash. | nav |
| `filter path add <hex>` | Atmet visu, kas atnācis caur retranslatoru ar šo prefiksu, no 2 līdz 8 hex cipariem. | nav |
| `filter sender add <name> [secs] [prob]` | Atmet sūtītāja grupas ziņas kanālā Public un uzraudzītajos kanālos. `Bot*` atbilst katram vārdam, kas sākas ar Bot. | nav |
| `filter text add <word> [secs] [prob]` | Atmet grupas ziņas ar noteiktu vārdu kanālā Public un uzraudzītajos kanālos. `^word` atbilst tikai sākumā, `word$` tikai beigās. | nav |
| `filter allow add <sender> [channel]` | Ļauj sūtītājam apiet visus sūtītāju un teksta noteikumus, līdz 8. | nav |
| `filter watch add <#name>` | Ļauj sūtītāju un teksta noteikumiem lasīt arī šo kanālu, līdz 4. Public tie lasa vienmēr. `filter watch add <name> <key>` pievieno privātu kanālu pēc tā atslēgas hex pierakstā. | Public |
| `filter malformed on` / `off` | Atmet Public ziņas, kas ir tukšas, bojātas vai kuru datums atšķiras vairāk nekā par nedēļu (datuma pārbaude gaida, līdz pulkstenis ir iestatīts). | izslēgts |
| `filter age <minutes>` / `off` | Atmet grupas ziņas, kuru datums ir tālāk pagātnē vai nākotnē par šo vērtību, kanālā Public un uzraudzītajos kanālos, no 1 līdz 10080. | izslēgts |
| `filter hash <bytes>` | Atmet paketes, kuru ceļa ID ir īsāks par šo, no 1 līdz 3. | 1 |
| `filter reset` | Atjauno katram iestatījumam noklusējuma vērtību. | |

Katrai `add` komandai ir `remove` un `list`, piemēram, `filter channel remove #bot`.
Sūtītāju un teksta noteikumos `secs` izlaiž vienu ziņu norādītajā sekunžu skaitā.
`prob` piemēro noteikumu tikai šai atbilstību daļai, no 1 līdz 100. Vari izveidot līdz 8
sūtītāju un 8 teksta noteikumiem. Sūtītāju vārdos un teksta vārdos atšķiras lielie un mazie burti. Sūtītāja vārdā var būt līdz
15 rakstzīmēm, teksta vārdā līdz 23.

Nosaukums vai vārds var būt paraugs. `[0-9]` atbilst vienam ciparam, `{2,4}` atkārto
iepriekšējo daļu 2 līdz 4 reizes, un `a|b` atbilst vienam vai otram. `.{0,6}` atbilst
līdz 6 jebkurām rakstzīmēm. Tātad `Bot[0-9]{2,4}` noķer Bot12, Bot123 un Bot1234.
Paraugā nevar būt atstarpes: retranslators sadala komandu pie katras atstarpes.
Vienas atstarpes vietā izmanto `.{1}`, piemēram, `buy.{1}now`.

Šie iestatījumi atmet vairāk, nekā tu varētu gaidīt:

- `filter hash 2` atmet gandrīz visu datplūsmu. Mezgli pēc noklusējuma sūta 1 baita ceļa ID.
- `filter age` paļaujas uz tava retranslatora pulksteni. Iestati to lietotnē ar `clock sync`,
  pārbaudi ar `clock` un sāc ar lielu rezervi: `filter age 60`. Retranslators,
  kuram tu nevari piekļūt, ar `clock mesh on` var ņemt laiku no advert, ko tas
  dzird.

Katrs iestatījums saglabājas arī pēc pārstartēšanas.

## Ko filtrs atmeta {#stats}

`filter` rāda kopsummas pa iemesliem:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` rāda sīkāku informāciju par vienu iestatījumu. Tēmas ir
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` un `age`. `filter stats top` rāda pirmo baitu to mezglu ID,
kuru dēļ atmests visvairāk pakešu. Šis baits ir kopīgs daudziem mezgliem.
`filter stats air` rāda ētera laiku, ko tavs retranslators ietaupīja, nepārsūtot
šīs paketes tālāk.

Skaitītāji atkal sākas no 0 pēc pārstartēšanas un pēc `clear stats`.
