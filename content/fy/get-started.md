---
title: Begjinne
lead: Fan in nije radio oant dyn earste berjocht op it mesh. Do hast in lytse LoRa-radio nedich, in kompjûter om der MeshCore op te ynstallearjen en in tillefoan of laptop foar de app.
description: Ynstallearje MeshCore op dyn radio út de browser wei, keppelje de app, stel de radiopreset en de regio yn dy't dyn omkriten brûkt, en stjoer dyn earste berjocht.
eyebrow: 6 stappen · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Dizze stappen binne skreaun foar MeshCore-firmware 1.19.0. Yn dyn ferzje fan de app kinne de menu's krekt wat oars hjitte.

Dizze wurden komme yn elke stap werom:

- In **board** is it lytse LoRa-apparaat datsto keapest. LoRa is in radiotechnyk dy't koarte berjochten oer in grutte ôfstân ferstjoert en net folle stroom brûkt.
- **Firmware** is de software dy't op it board draait. Dy der op sette hjit **flashe**.
- In **node** is in board mei MeshCore derop. De node dêr'tsto sels berjochten mei stjoerst, hjit in **companion**.
- In **repeater** is in node dy't berjochten fan oaren trochjout.

## 1. Kies in board {#device}

Op de [apparatenside](/devices/) stiet by elk board wêr't it geskikt foar is. Kies ien dêr't companion by stiet. Do keppelest it fia Bluetooth of USB oan dyn tillefoan of laptop. Der binne ek boards mei in eigen skerm en toetseboerd, en dêr hasto gjin tillefoan by nedich.

Nim de ferzje foar 868 MHz. Mei de antenne dy't derby sit kinsto gewoan begjinne.

Stiet der no Meshtastic op dyn board? Dan ferfangsto dat troch MeshCore. Mei Meshtastic-nodes kinsto dêrnei net mear prate.

{{< callout type="warning" >}}
Slút altyd earst de antenne oan en set it board dan pas oan. As in LoRa-radio sûnder antenne útstjoert, kin de chip stikken gean.
{{< /callout >}}

## 2. Ynstallearje der MeshCore op {#flash}

1. Slút it board mei in USB-kabel oan op dyn kompjûter. Sjocht dyn kompjûter it board net, besykje dan in oare kabel. Mei guon kabels kinsto allinnich lade.
2. Iepenje de [flasher](/firmware/flasher/) yn Chrome, Edge of Opera.
3. Kies dyn board en dêrnei de rol **Companion, Bluetooth**. Brûksto it aanst allinnich mei in kabel, kies dan **Companion, USB**.
4. Kies by in nij board foar **Nije ynstallaasje** en druk op **Ferbyn en flash**. By guon boards kopiearresto sels in bestân nei it board. De flasher lit dan sjen hoe't dat giet.

Wolsto letter in nijere ferzje, kies dan **Bywurkje**. Do hâldst dan dyn kontakten, en ek de kaai dêr't oaren dyn node oan werkenne. By in nije ynstallaasje bisto beide kwyt.

Slagget it net, sjoch dan by [de webflasher wurket net](/support/flasher/).

## 3. Ynstallearje de app {#app}

De offisjele MeshCore-app is der foar Android, iOS, Windows, macOS en Linux. By [MeshCore-apps](/apps/) steane alle ferzjes, en wat se kostje. Op in kompjûter hoechsto neat te ynstallearjen: iepenje [app.meshcore.nz](https://app.meshcore.nz) yn Chrome of Edge en slút dyn node oan mei in USB-kabel.

Wy binne ek wiis mei [KiekR](https://kiekr.app/). Mei dy app stjoersto berjochten en sjochsto op in kaart wêr'tsto dekking hast. KiekR is noch yn bèta en allinnich foar dyn tillefoan. De folgjende stappen geane oer de offisjele app.

## 4. Keppelje dyn node {#pair}

Set dyn node oan, iepenje de app en meitsje ferbining fia Bluetooth. Freget de app om in PIN, dan stiet dy op it skerm fan dyn node. Hat dyn node gjin skerm, dan is it `123456`.

Jou dyn node dêrnei in namme. Elkenien op it mesh sjocht dy namme, dus brûk leaver net dyn folsleine namme of dyn adres.

## 5. Stel dyn preset en regio yn {#preset}

Dyn radio moat op deselde wearden stean as de nodes om dy hinne, oars hearsto neat. Dêr binne **presets** foar: 1 kar set alle wearden goed. Kies yn de radioynstellings fan de app de preset dy't se by dy yn de buert brûke.

{{< presets >}}

Stiet dyn lân der net by, kies dan **EU/UK (Narrow)**. Mist dyn preset yn de app, dan kinsto de wearden ek sels ynfolje.

Yn guon gebieten hasto ek in **regio** nedich. Dat is in koarte koade foar it gebiet dêr't dyn berjocht hinne moat, lykas `nl` foar Nederlân. Op in nije companion stiet der noch gjinien. Do kinst dan wol lêze wat oaren skriuwe, mar repeaters dy't op de regio lette jouwe dyn berjochten net troch.

1. Sykje dyn gebiet op by de [oanrikkemandearre ynstellings](/guides/settings/), of freegje dyn [lokale groep](/community/) hokker koade ast nedich hast.
2. Folje dy koade yn de app yn as standertregio. Dat fjild stiet by de eksperimintele ynstellings.

Brûke se by dy gjin regio's, lit it fjild dan leech.

## 6. Sis goeie {#hello}

1. **Lit witte datsto der bist.** Druk yn de app op de advertknop en kies *flood*. In *advert* is in koart berjocht mei de namme fan dyn node. Repeaters jouwe it troch, sadat ek minsken fierderop dy tafoegje kinne.
2. **Skriuw wat yn Public.** Dat kanaal sit al yn dyn app. Do hast der gjin kontakten foar nedich, en elkenien dy't dyn berjocht ûntfangt kin it lêze.
3. **Wachtsje efkes op dyn kontaktelist.** Do sjochst immen pas asto in advert fan dy node ûntfongen hast. Repeaters stjoere der standert elke 47 oeren ien, dus de earste dei kin dyn list noch leech wêze.
4. **Foegje sels immen ta.** Dat kin ek sûnder advert: scan mei de app de QR-koade fan de node. Op [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) stiet dy op de side fan elke node dy't dêr heard is.
5. **Stjoer in priveeberjocht.** Iepenje in kontakt en typ dyn berjocht. De oar moat dy ek as kontakt hawwe.
6. **Foegje in kanaal ta.** Tik rjochts boppe op de 3 puntsjes, kies *Add Channel* en dan *Join a Hashtag Channel*, en typ de namme. Foar in test brûksto `#test`. Dyn [lokale groep](/community/) wit hokker kanalen der by dy yn de buert binne, lykas `#nl`.

Wolsto de oaren ek ris yn it echt moetsje? Sjoch dan oft der in [gearkomste](/meetings/) by dy yn de buert is.

## As eat net wurket {#troubleshooting}

- **De app fynt dyn node net, of it keppeljen mislearret.** Miskien hasto de USB-ferzje op dyn board set. Lês fierder by [Bluetooth en keppeljen](/support/bluetooth/).
- **Dyn kontaktelist is nei 2 dagen noch leech.** Lês fierder by [gjin nodes of kontakten](/support/no-nodes/).
- **Do lêst oaren, mar nimmen antwurdet.** Sjoch earst oft dyn regio kloppet. Lês fierder by [berjochten komme net oan](/support/messages/#reach).
- **Wat oars.** By [Help](/support/) fynsto per probleem in side, en dyn [lokale groep](/community/) ken it mesh by dy yn de buert.
