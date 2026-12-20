---
title: Paketfilter
lead: 'Verhënner, datt däi Repeater Knascht weiderschéckt: Floods vu wäit ewech, e Bot, deen ni ophält, e Kanal mat vill Kaméidi. Test eng Astellung als éischt, schalt se dann un.'
description: 'De Paketfilter vun der DMC-Repeater-Firmware: wat e verwerft, fäerdeg Astellunge fir en normalen an e vollen Repeater, all Filterbefehl mat sengem Standardwäert, a wéi s du gesäis, wat e verworf huet.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-19'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

En Repeater (en Node, dee Messagen weiderschéckt) widderhëlt alles, wat en héiert.
Op engem Mesh mat vill Traffic ass do och Dreck derbäi. E Bot postt all Minutt. En Node
schéckt säin Advert, d'Hallo, mat deem anerer e fannen, all puer Minutten nei.
Et komme Messagen un, déi duerch d'halleft Land gereest sinn. All Widderhuelung
hëlt jidderengem ronderëm dech Sendezäit. Mam Paketfilter léisst däi Repeater dësen
Traffic falen, amplaz e weiderzeschécken. Fir als éischt erauszefannen, wat däi Mesh
iwwerflut, a wat nieft dem Filter hëlleft, kuck
[Maach de Mesh robust](/guides/resilient/).

{{< callout type="warning" >}}
De Paketfilter ass Deel vun der **DMC-Repeater-Firmware**, dem Repeater-Build
vun [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Standard-MeshCore
huet kee Paketfilter. Et huet `region denyf *` an `set flood.max.unscoped`,
op der Säit [CLI-Befeeler](/guides/cli/). Dëse Guide baséiert op dem
1.19.0.1-Dev-Build vum 5. Dezember 2026 (`99e4f96`). De stabile Build 1.19.0
huet kee `filter snr`, kee `filter allow` a keng privat Kanäl op der Watchlëscht.
{{< /callout >}}

## Wat de Filter mécht {#what}

De Filter kuckt sech nëmme Paketen un, déi däi Repeater per Flooding weiderschéckt
(un all Node a Reechwäit). E léisst ëmmer a Rou, wat däi Repeater selwer schéckt,
an och Paketen, déi op enger bekannter Route bei een Node ginn. Direkt Noriichten
an Ufroe vun an un deng eege Kontakter ginn och duerch. De Filter kann dës Saache
verwerfen:

- Paketen, déi schonn duerch esou vill Repeateren (Hops) gaange sinn, wéi
  du pro Pakettyp erlaabs;
- méi Pakete vun engem Typ pro Minutt, wéi du erlaabs;
- en Advert vun engem Node, deen an de leschte Stonnen schonn een geschéckt huet;
- Floods, déi en esou schwaach héiert, datt se net zielen;
- Messagen op engem Kanal, deen du blockéiers;
- alles, wat duerch ee Repeater komm ass, deen du blockéiers;
- Gruppemessage vun engem Sender oder mat engem Wuert oder Muster, oder nëmmen
  en Deel dovun;
- Gruppemessagen, déi futti sinn oder méi wäit zréck oder no vir datéiert
  sinn, wéi du erlaabs.

De Filter ass **aus**, bis s du en unschalts. Du stells e mat Befeeler an. Tipp
se iwwer USB an der [serieller Konsol](/firmware/console/) op dësem Site. Oder
schéck se aus der MeshCore-App, wéi am
[Repeater-Guide](/repeater-guide/#config).

## D'Firmware kréien {#firmware}

Flash **DutchMeshCore Repeater** mam Flasher an der
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). D'Observer-Firmware
vun [MQTT op dengem Observer](/guides/mqtt/) huet dee selwechte Filter.

## Als éischt testen {#dryrun}

Am Dry-Run zielt de Filter all Paket, dat en ewechgeheie géif, mee e schéckt et trotzdem weider.
Test eng Astellung esou, ier se eppes ewechgeheit:

```text
filter on
filter dryrun on
```

Soulaang den Dry-run un ass, hält d'Statuszeil vu `filter` mat `(dry-run)` op.
D'Zuele weisen, wat de Filter verworf hätt. Looss en een Dag lafen, a kontrolléier
dann d'Zuelen (kuck [Wat e verworf huet](#stats)). Wann d'Zuele richteg ausgesinn,
looss de Filter wierklech verwerfen:

```text
filter dryrun off
```

## Recommandéiert Konfiguratiounen {#configs}

### En normale Repeater {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Bis zu 20 Gruppennoriichten d'Minutt ginn duerch, bis zu 5 direkt Noriichten
d'Minutt, a futtis Gruppennoriichte verwerft de Filter. Déi normal Konfiguratioun
vun der Firmware selwer erlaabt 20 direkt Noriichten d'Minutt. Dës Säit hëlt déi
5, déi d'Firmware recommandéiert, zënter engem Flood vun direkten Noriichten am
Juli 2026.

### E Repeater mat vill Traffic {#busy}

Fir e Repeater op enger héijer Plaz, deen eng ganz Regioun héiert, oder een, deen
iwwerschwemmt gëtt:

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

Dat halbéiert d'Gruppennoriichten an d'Adverten, a schéckt den Advert vun all Node
eemol den Dag weider. E verwerft Noriichten, déi schonn 16 Repeater passéiert hunn.
No engem Reboot kënnt vun all Node een Advert duerch. D'Dokumentatioun vun der
Firmware setzt hei och `filter hash 2`. Dës Säit léisst dat ewech (firwat, steet
ënner [All Astellungen](#settings)).

### E Kanal mat vill Kaméidi spären {#channel}

```text
filter channel add #bot
```

Däi Repeater héiert de Kanal nach ëmmer. E gëtt en net méi un aner
Repeateren a Companions weider (d'Noden, vun deenen d'Leit Messagë schécken). Bis zu 16 Kanäl.
E Kanalnumm fänkt mat `#` un, oder en heescht `Public`.

Kanäl deele sech en Hash vun 1 Byte. Dofir huet ongeféier 1 Kanal vun 256 deeselwechten
Hash wéi `#bot`. De Filter kontrolléiert och de Kanalschlëssel, dofir kommen déi aner
Kanäl weider duerch. `filter channel add hash #bot` spärt nëmmen no dem Hash.
Esou verwerft en och déi aner Kanäl.

### Ee Sender bremsen {#sender}

E Bot, deen ze dacks op engem Kanal postt, deen s du behale wëlls:

```text
filter watch add #test
filter sender add Bob 60
```

Dem Bob seng Messagen um Public-Kanal an op `#test` ginn elo eemol d'Minutt duerch.
De Rescht gëtt verworf. De Filter vergläicht den Numm an der Message. Wann
e Sender säin Numm ännert, kënnt hien also laanscht de Filter.

Eng Regel, déi ze vill erfaasst, wéi `filter sender add *` fir jiddereen,
kann een eenzege Sender dovun ausnamen:

```text
filter allow add PA1XYZ Public
```

PA1XYZ kënnt elo um Public-Kanal laanscht all Sender- an Textregel. Bis zu 8 Ausnamen.
Looss de Kanal ewech, da gëllt d'Ausnam fir all Kanal, deen d'Regele liesen.

### E Sender, deen säin Numm ännert {#changing-name}

Munche Spam kënnt bei all Message mat engem neien Numm. Kuck, wat
gläich bleift, a schreif d'Regel dofir.

De Numm behält säin Ufank, nëmmen d'Zuel ännert sech, zum Beispill `Spammer278`
an dann `Spammer540`. Préif op den Ufank:

```text
filter sender add Spammer*
```

De Numm gesäit all Kéier gläich aus, mee en ass mat Buschtawen aus aneren
Alphabeten geschriwwen, déi esou ausgesinn wéi eis. Deng App weist een Numm. De Filter
gesäit Dosende Nimm. Wann den Text gläich bleift, sich no engem Wuert aus dem Text:

```text
filter text add #SpamSlogan
```

Sich dir e Wuert eraus, dat gewéinlech Messagen net benotzen. Test d'Regel als Éischt mat
`filter dryrun on`. Eng Regel op engem gängege Wuert filtert och richteg Messagen eraus.

### Ee Repeater virdrun op der Route spären {#path}

Wann den Dreck iwwer ee Repeater erakënnt, spär säi Präfix: den éischten
Deel vu senger ID, hexadezimal geschriwwen (Hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` weist d'Prefixen, déi s du spärs, `filter stats path` wéi
vill all Prefix verworf huet. Mat `filter path remove a1b2` léisst du en erëm
duerch. E kuerze Prefix wéi `a1` spärt och all anere Repeater, deem seng ID mat
`a1` ufänkt. Benotz esou e laange Prefix wéi méiglech. Bis zu 8 Prefixen.

## All Astellungen {#settings}

Pakettypen hunn eng Nummer. Um Repeater weist `filter types` déi selwecht Nummere
mat den Nimm vun der Firmware, wéi `TXT_MSG` a `GRP_TXT`:

| Nummer | Typ | Nummer | Typ |
| --- | --- | --- | --- |
| `00` | Ufro | `06` | Gruppendaten |
| `01` | Äntwert | `07` | anonym Ufro |
| `02` | direkt Noriicht | `08` | Path |
| `03` | Bestätegung | `09` | Trace |
| `04` | Advert | `10` | Multipart |
| `05` | Gruppennoriicht | `11` | Kontroll |

| Befeel | Wat e mécht | Ufanksastellung |
| --- | --- | --- |
| `filter on` / `filter off` | Schalt de Filter un oder aus. | aus |
| `filter dryrun on` / `off` | Zielt, wat verworf géif ginn, mee schéckt alles weider. | aus |
| `filter hops <type> <max>` | Verwerft en Typ, deen schonn duerch esou vill Repeateren gaangen ass, 0 bis 64. | 32 fir Gruppennoriichten, 8 fir de Rescht |
| `filter rate <type> <limit> <secs> [soft]` | Léisst héchstens `limit` vun engem Typ pro `secs` duerch. Mat `soft` léisst en tëscht `soft` a `limit` lues ëmmer manner duerch. `0` schalt d'Limit aus. | 20 pro 60 s fir Direktmessagen a Gruppennoriichten, 10 fir Adverten, 5 fir de Rescht |
| `filter advert <hours>` | Léisst den Advert vun all Node eemol pro esou vill Stonnen duerch, bis 720. `filter advert clear` vergësst, wéi eng Noden schonn duerchkomm sinn. | 0 (aus) |
| `filter snr <dB>` / `off` | Schéckt kee Flood weider, deen ënner dësem Signal-Rausch-Verhältnis ukënnt, -30 bis 20. | aus |
| `filter channel add <#name>` | Schéckt e Kanal net méi weider. `filter channel add hash <#name>` spärt all Kanal mat deemselwechten Hash. | keen |
| `filter path add <hex>` | Verwerft alles, wat duerch e Repeater mat dësem Prefix komm ass, 2 bis 8 Hex-Zifferen. | keen |
| `filter sender add <name> [secs] [prob]` | Verwerft Gruppennoriichte vun engem Sender, op Public an op de Kanäl op der Watchlëscht. `Bot*` erfaasst all Numm, deen mat Bot ufänkt. | keen |
| `filter text add <word> [secs] [prob]` | Verwerft Gruppennoriichten, déi e Wuert enthalen, op Public an op de Kanäl op der Watchlëscht. `^word` erfaasst et nëmmen um Ufank, `word$` nëmmen um Enn. | keen |
| `filter allow add <sender> [channel]` | Léisst e Sender laanscht all Sender- an Textregel, bis zu 8. | keen |
| `filter watch add <#name>` | Léisst d'Sender- an Textregelen och dëse Kanal liesen, bis zu 4. Public liesen se ëmmer. `filter watch add <name> <key>` setzt e private Kanal iwwer säi Schlëssel an Hex derbäi. | Public |
| `filter malformed on` / `off` | Verwerft Public-Messagen, déi eidel oder futti sinn, oder ëm méi wéi eng Woch falsch datéiert (d'Kontroll vum Datum waart, bis d'Auer gestallt ass). | aus |
| `filter age <minutes>` / `off` | Verwerft Gruppennoriichten, déi méi wäit zréck oder no vir datéiert sinn, op Public an op de Kanäl op der Watchlëscht, 1 bis 10080. | aus |
| `filter hash <bytes>` | Verwerft Paketen, deenen hir Wee-ID méi kuerz ass wéi dat, 1 bis 3. | 1 |
| `filter reset` | Setzt all Astellung op hire Standardwäert zréck. | |

All `add` huet e `remove` an e `list`, wéi `filter channel remove #bot`. A Sender- an Textreegele léisst `secs` eng Noriicht pro esou vill Sekonnen duerch. `prob`
wennt d'Reegel nëmmen op dësen Undeel vun den Treffer un, 1 bis 100. Bis zu 8
Sender- an 8 Textreegelen. Bei Nimm a Wierder zielt d'Grouss- a Klengschreiwung.
En Numm huet bis zu 15 Zeechen, e Wuert bis zu 23.

En Numm oder e Wuert kann e Muster sinn. `[0-9]` erfaasst eng Zifer. `{2,4}` widderhëlt dat, wat virdru steet, 2 bis 4 Mol. `a|b` erfaasst dat eent oder dat anert. `.{0,6}` erfaasst bis zu 6 beléiweg Zeechen. Esou fänkt `Bot[0-9]{2,4}` Bot12, Bot123 a Bot1234. E Muster kann keen Espace enthalen: de Repeater deelt e Befeel bei all Espace op. Benotz `.{1}` fir een, wéi bei `buy.{1}now`.

Dës Astellunge verwerfe méi, wéi s du vläicht erwaarts:

- `filter hash 2` verwerft bal de ganzen Traffic. Noden schécken standardméisseg Wee-IDe vun 1 Byte.
- `filter age` vertraut der Auer vun dengem Repeater. Stell se an der App mat `clock sync`,
  kontrolléier se mat `clock` a fänk grosszügeg un: `filter age 60`. E Repeater, deen s du
  net erreechs, kann mat `clock mesh on` seng Zäit aus den Adverten huelen, déi en héiert.

All Astellung bleift no engem Neistart erhalen.

## Wat e verworf huet {#stats}

`filter` weist d'Zomme pro Grond:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` weist d'Detailer fir eng Astellung. D'Themen sinn
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` an `age`. `filter stats top` weist den éischte Byte vun den Node-IDen,
op déi déi meeschte verworfe Pakete zréckginn. Vill Noden deelen dee Byte.
`filter stats air` weist d'Sendezäit, déi däi Repeater gespuert huet, well en dës
Paketen net weidergeschéckt huet.

D'Zieler fänken no engem Reboot an no `clear stats` erëm bei 0 un.
