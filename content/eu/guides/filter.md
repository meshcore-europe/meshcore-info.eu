---
title: Pakete-iragazkia
lead: 'Eragotzi zure errepikagailuak zaborra birbidaltzea: urrutiko uholdeak, inoiz gelditzen ez den bot bat, kanal zaratatsu bat. Probatu ezarpen bat lehenik, eta aktibatu gero.'
description: 'DMC errepikagailu-firmwarearen pakete-iragazkia: zer baztertzen duen, ezarpen prestatuak errepikagailu arrunt baterako eta lanpetu baterako, iragazki-komando guztiak lehenetsitako balioekin, eta baztertutakoa nola ikusi.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-19'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Errepikagailu batek (mezuak aurrera bidaltzen dituen nodo batek) entzuten duen guztia errepikatzen du. Mesh sare lanpetu batean, horren artean zaborra ere badago. Bot batek minuturo mezu bat argitaratzen du. Nodo batek bere iragarkia (besteek hura aurkitzeko erabiltzen duten agurra) minutu batzuetan behin birbidaltzen du. Herrialde erdia zeharkatu duten mezuak iristen dira. Errepikapen bakoitzak emisio-denbora kentzen die zure inguruko guztiei. Pakete-iragazkiari esker, zure errepikagailuak trafiko hori bazter dezake, aurrera bidali beharrean. Zure mesh sarea zerk betetzen duen lehenik jakiteko, eta iragazkiaz gain zerk laguntzen duen jakiteko, ikusi [Egin mesh sarea erresilientea](/guides/resilient/).

{{< callout type="warning" >}}
Pakete-iragazkia **DMC repeater firmware**-aren parte da. Hori [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore)
proiektuaren errepikagailu-bertsioa da. MeshCore estandarrak ez du pakete-iragazkirik.
`region denyf *` eta `set flood.max.unscoped` ditu, [CLI komandoak](/guides/cli/)
orrian. Gida hau 2026ko abenduaren 5eko 1.19.0.1 dev bertsioan oinarritzen da (`99e4f96`).
1.19.0 bertsio egonkorrak ez ditu `filter snr` eta `filter allow` komandoak.
Zaintza-zerrendan ez du kanal pribaturik onartzen ere.
{{< /callout >}}

## Zer egiten duen iragazkiak {#what}

Iragazkiak zure errepikagailuak flooding bidez (irismeneko nodo guztietara bidalita) birbidaltzen dituen paketeak baino ez ditu aztertzen.
Ez du inoiz ukitzen zure errepikagailuak berak bidaltzen duena, ezta nodo baterako bide ezagun bat jarraitzen duten paketeak ere.
Zure kontaktuetara doazen eta haietatik datozen mezu zuzenak eta eskaerak ere pasatzen dira. Hauek bazter ditzake:

- zuk pakete-mota bakoitzeko onartzen duzun adina errepikagailutatik (jauzi) dagoeneko igaro diren paketeak;
- zuk minutuko onartzen duzuna baino mota bateko pakete gehiago;
- azken orduetan dagoeneko iragarki bat bidali duen nodo baten iragarkia;
- kontuan hartzeko ahulegi entzun dituen flood-ak;
- zuk blokeatzen duzun kanal bateko mezuak;
- zuk blokeatzen duzun errepikagailu batetik pasatu den guztia;
- igorle bakar batenak diren edo hitz edo eredu jakin bat duten talde-mezuak,
  edo horietako batzuk baino ez;
- talde-mezu hautsiak, edo zuk onartzen duzuna baino atzerago edo aurrerago
  datatutakoak.

Iragazkia **itzalita** dago zuk piztu arte. Komandoekin konfiguratzen duzu.
Idatzi USB bidez, webgune honetako [serieko kontsolan](/firmware/console/).
Bestela, bidali MeshCore aplikaziotik, [errepikagailuaren gidan](/repeater-guide/#config) azaltzen den moduan.

## Eskuratu firmwarea {#firmware}

Instalatu **DutchMeshCore Repeater**
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/) tresnako flasherraren bidez.
[MQTT zure observerrean](/guides/mqtt/) orriko observer firmwareak iragazki bera du.

## Probatu lehenik {#dryrun}

Dry-run moduan, iragazkiak baztertuko lukeen pakete bakoitza zenbatzen du, baina hala ere aurrera bidaltzen du.
Probatu ezarpen bat horrela, ezarpenak ezer baztertu aurretik:

```text
filter on
filter dryrun on
```

Dry-run piztuta dagoen bitartean, `filter` komandoaren egoera-lerroa `(dry-run)` testuarekin amaitzen da.
Zenbaketek erakusten dute iragazkiak zer baztertuko zukeen. Utzi martxan egun batez, eta gero begiratu zenbaketei
(ikusi [Zer baztertu duen](#stats)). Zenbakiek itxura ona dutenean, jarri iragazkia benetan martxan:

```text
filter dryrun off
```

## Gomendatutako konfigurazioak {#configs}

### Errepikagailu arrunta {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Minutuan 20 talde-mezu eta 5 mezu zuzen pasatzen dira gehienez, eta iragazkiak talde-mezu akastunak baztertzen ditu.
Firmwarearen beraren konfigurazio arruntak minutuan 20 mezu zuzen baimentzen ditu.
Orri honek 5 erabiltzen ditu, firmwareak 2026ko uztaileko mezu zuzenen uholdetik hona gomendatzen duen kopurua.

### Errepikagailu lanpetua {#busy}

Eskualde oso bat entzuten duen leku garai bateko errepikagailurako, edo uholdea jasaten ari den baterako:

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

Ezarpen honek talde-mezuak eta iragarkiak erdira murrizten ditu, eta nodo bakoitzaren iragarkia egunean behin birbidaltzen du.
Dagoeneko 16 errepikagailu igaro dituzten mezuak baztertzen ditu.
Berrabiarazi ondoren, nodo bakoitzak iragarki bat pasarazten du.
Firmwarearen beraren dokumentazioak `filter hash 2` ere ezartzen du hemen. Orri honek kanpoan uzten du (arrazoia ikusteko, irakurri [Ezarpen guztiak](#settings)).

### Blokeatu kanal zaratatsu bat {#channel}

```text
filter channel add #bot
```

Zure errepikagailuak oraindik entzuten du kanala. Ez die jada beste errepikagailuei eta companion-ei (jendeak mezuak bidaltzeko erabiltzen dituen nodoei) birbidaltzen. Gehienez 16 kanal. Kanal baten izena `#` ikurrarekin hasten da, edo `Public` da.

Kanalek 1 byteko hash bat erabiltzen dute, beraz, gutxi gorabehera 256 kanaletik 1ek du
`#bot` kanalaren hash bera. Iragazkiak kanalaren gakoa ere egiaztatzen du, beraz, beste kanal horiek
igaro egiten dira. `filter channel add hash #bot` komandoak hash-a soilik hartzen du kontuan blokeatzeko, eta, beraz,
beste kanal horiek ere baztertzen ditu.

### Moteldu igorle bat {#sender}

Mantendu nahi duzun kanal batean gehiegi argitaratzen duen bot baterako:

```text
filter watch add #test
filter sender add Bob 60
```

Orain, Bobek Public kanalean eta `#test` kanalean bidaltzen dituen mezuetatik bat pasatzen da minuturo. Gainerakoak baztertu egiten dira. Iragazkiak mezuko izena hartzen du kontuan, beraz izena aldatzen duen igorleak iragazkia saihesten du.

Gehiegi harrapatzen duen arau batek, adibidez guztientzako `filter sender add *` arauak,
igorle bat salbuets dezake:

```text
filter allow add PA1XYZ Public
```

PA1XYZ-k orain igorle- eta testu-arau guztiak gainditzen ditu Public kanalean. Gehienez 8 salbuespen.
Ez zehaztu kanala, arauek irakurtzen dituzten kanal guztiak hartzeko.

### Izena aldatzen duen igorlea {#changing-name}

Spam batzuk izen berri batekin datoz mezu bakoitzean. Begiratu zer ez den aldatzen, eta idatzi horretarako araua.

Izenak hasiera bera gordetzen du, eta zenbakia bakarrik aldatzen da, adibidez `Spammer278`
eta gero `Spammer540`. Bilatu hasieraren arabera:

```text
filter sender add Spammer*
```

Izenak itxura bera du beti, baina beste alfabeto batzuetako antzeko letrekin idatzita dago.
Zure aplikazioak izen bat erakusten du. Iragazkiak dozenaka ikusten ditu. Testua
beti berdina denean, iragazi testuko hitz baten bidez:

```text
filter text add #SpamSlogan
```

Aukeratu mezu arruntetan agertzen ez den hitz bat, eta probatu araua lehenik
`filter dryrun on` komandoarekin. Hitz arrunt baten gaineko arau batek benetako mezuak ere baztertzen ditu.

### Blokeatu aurreko errepikagailu bat {#path}

Zaborra errepikagailu bakar batetik sartzen denean, blokeatu haren aurrizkia: bere IDaren lehen zatia, hamaseitarrean (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` komandoak blokeatzen dituzun aurrizkiak erakusten ditu, eta `filter stats path` komandoak bakoitzak zenbat baztertu duen.
`filter path remove a1b2` komandoarekin berriro pasatzen uzten duzu.
`a1` bezalako aurrizki labur batek `a1`-ekin hasten den IDa duten beste errepikagailu guztiak ere blokeatzen ditu.
Erabili ahalik eta aurrizki luzeena. Gehienez 8 aurrizki.

## Ezarpen guztiak {#settings}

Pakete-motek zenbaki bana dute. Errepikagailuan, `filter types` komandoak zenbaki berak erakusten ditu firmwarearen izenekin, hala nola `TXT_MSG` eta `GRP_TXT`:

| Zenbakia | Mota | Zenbakia | Mota |
| --- | --- | --- | --- |
| `00` | eskaera | `06` | talde-datuak |
| `01` | erantzuna | `07` | eskaera anonimoa |
| `02` | mezu zuzena | `08` | bidea |
| `03` | berrespena | `09` | trazadura |
| `04` | iragarkia | `10` | zati anitzekoa |
| `05` | talde-mezua | `11` | kontrola |

| Komandoa | Zer egiten duen | Hasierako balioa |
| --- | --- | --- |
| `filter on` / `filter off` | Iragazkia piztu edo itzali. | itzalita |
| `filter dryrun on` / `off` | Baztertutakoak zenbatu, baina dena birbidali. | itzalita |
| `filter hops <type> <max>` | Mota bateko paketeak baztertu, dagoeneko hainbeste errepikagailutatik igaro badira, 0tik 64ra. | 32 talde-mezuentzat, 8 gainerakoentzat |
| `filter rate <type> <limit> <secs> [soft]` | Mota bateko gehienez `limit` pakete birbidali `secs` segundo bakoitzeko. `soft` erabiltzen baduzu, birbidaltzea pixkanaka murrizten da `soft` balioetik `limit` baliora. `0` balioak muga kentzen du. | 20 60 s-an mezu zuzenentzat eta talde-mezuentzat, 10 iragarkientzat, 5 gainerakoentzat |
| `filter advert <hours>` | Nodo bakoitzaren iragarkia hainbeste ordutan behin birbidali, 720 arte. `filter advert clear` komandoak ahazten du zein nodo igaro diren dagoeneko. | 0 (itzalita) |
| `filter snr <dB>` / `off` | Seinale-zarata erlazioa hau baino txikiagoa duten flood-ak ez birbidali, -30etik 20ra. | itzalita |
| `filter channel add <#name>` | Kanal bateko mezuak birbidaltzeari utzi. `filter channel add hash <#name>` komandoak hash bera duten kanal guztiak blokeatzen ditu. | bat ere ez |
| `filter path add <hex>` | 2tik 8ra digitu hamaseitarreko aurrizki hau duen errepikagailu batetik igarotako guztia baztertu. | bat ere ez |
| `filter sender add <name> [secs] [prob]` | Igorle baten talde-mezuak baztertu, Public kanalean eta zaindutako kanaletan. `Bot*` ereduak Bot-ekin hasten diren izen guztiak hartzen ditu. | bat ere ez |
| `filter text add <word> [secs] [prob]` | Hitz bat duten talde-mezuak baztertu, Public kanalean eta zaindutako kanaletan. `^word` ereduak hasieran bakarrik egiten du bat, `word$` ereduak amaieran bakarrik. | bat ere ez |
| `filter allow add <sender> [channel]` | Igorle bati igorle- eta testu-arau guztiak gainditzen utzi, 8 arte. | bat ere ez |
| `filter watch add <#name>` | Igorle- eta testu-arauei kanal hau ere irakurtzen utzi, 4 arte. Public beti irakurtzen da. `filter watch add <name> <key>` komandoak kanal pribatu bat gehitzen du bere gakoaren bidez, hamaseitarrez. | Public |
| `filter malformed on` / `off` | Public mezu hutsak, hautsiak edo datan astebete baino gehiagoko aldea dutenak baztertu (data-egiaztapena ez da abiatzen erlojua ezarri arte). | itzalita |
| `filter age <minutes>` / `off` | Minutu kopuru hau baino gehiago atzera edo aurrera datatutako talde-mezuak baztertu, Public kanalean eta zaindutako kanaletan, 1etik 10080ra. | itzalita |
| `filter hash <bytes>` | Byte kopuru hau baino bide-ID laburragoa duten paketeak baztertu, 1etik 3ra. | 1 |
| `filter reset` | Ezarpen guztiei balio lehenetsia itzuli. | |

`add` bakoitzak `remove` eta `list` ditu, adibidez `filter channel remove #bot`.
Igorle- eta testu-arauetan, `secs` balioak mezu bat pasatzen uzten du hainbeste segundotan behin.
`prob` balioarekin, araua bat datozenen ehuneko horri bakarrik aplikatzen zaio, 1etik 100era.
Gehienez 8 igorle-arau eta 8 testu-arau. Izenek eta hitzek maiuskulak eta minuskulak bereizten dituzte.
Izen batek gehienez 15 karaktere ditu, eta hitz batek gehienez 23.

Izen edo hitz bat eredu bat izan daiteke. `[0-9]` ereduak zifra bat hartzen du, `{2,4}` ereduak aurrekoa 2 eta 4 aldiz bitartean errepikatzen du,
eta `a|b` ereduak bietako edozein hartzen du. `.{0,6}` ereduak gehienez
6 karaktere hartzen ditu, edozein motatakoak. Beraz, `Bot[0-9]{2,4}` ereduak Bot12, Bot123 eta Bot1234 harrapatzen ditu.
Eredu batek ezin du zuriunerik izan: errepikagailuak komandoa zuriune bakoitzean zatitzen du.
Zuriune baterako, erabili `.{1}`, `buy.{1}now` adibidean bezala.

Ezarpen hauek espero duzuna baino gehiago baztertzen dute:

- `filter hash 2` ezarpenak ia trafiko guztia baztertzen du. Nodoek 1 byteko bide-IDak bidaltzen dituzte modu lehenetsian.
- `filter age` ezarpena zure errepikagailuaren erlojuaz fidatzen da. Ezarri ordua aplikaziotik `clock sync` komandoarekin, egiaztatu `clock` komandoarekin, eta hasi balio zabal batekin: `filter age 60`. Iritsi ezin zatzaion errepikagailu batek entzuten dituen iragarkietatik har dezake ordua, `clock mesh on` komandoarekin.

Ezarpen guztiek berrabiarazi ondoren irauten dute.

## Zer baztertu duen {#stats}

`filter` komandoak arrazoi bakoitzeko guztizkoak erakusten ditu:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` komandoak ezarpen baten xehetasunak erakusten ditu. Gaiak hauek dira:
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` eta `age`. `filter stats top` komandoak baztertze gehien eragiten dituzten nodoen IDen lehen bytea erakusten du.
Nodo askok dute byte hori bera.
`filter stats air` komandoak erakusten du zure errepikagailuak zenbat aire-denbora aurreztu duen pakete horiek birbidali gabe.

Kontagailuak 0tik hasten dira berriro berrabiarazi ondoren eta `clear stats` komandoaren ondoren.
