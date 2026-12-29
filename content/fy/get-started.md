---
title: Begjinne
lead: Fan in nije radio oant dyn earste berjocht op it mesh. Do hast in lytse LoRa-radio nedich, in kompjûter om der MeshCore op te ynstallearjen en in tillefoan of laptop foar de app.
description: Ynstallearje MeshCore op dyn radio út de browser wei, keppelje de app, stel de radiopreset en de regio yn dy't dyn omkriten brûkt, en stjoer dyn earste berjocht.
eyebrow: 6 stappen · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Dizze stappen folgje firmware MeshCore 1.19.0. De menunammen yn de app kinne per ferzje in bytsje ferskille.

Dizze wurden komme yn elke stap werom:

- In **board** is de lytse LoRa-radio dy'tsto keapest. LoRa bringt koarte berjochten fier mei in bytsje stroom.
- **Firmware** is de software op it board. **Flashe** is dy der op ynstallearje.
- In **node** is in board dêr't MeshCore op draait. Dines wurdt in **companion**: de node dêr'tsto mei berjochtest.
- In **repeater** is in node dy't berjochten fan oaren trochjout.

## 1. Kies in board {#device}

Kies op de [apparatenside](/devices/) in board dêr't companion by stiet. Do keppelest it mei dyn tillefoan of laptop oer Bluetooth of USB. Guon boards hawwe in eigen skerm en toetseboerd, en wurkje sûnder tillefoan.

Nim de 868 MHz-ferzje. De antenne út de doaze is goed.

Draait dyn board no Meshtastic? MeshCore ferfangt it, en de 2 kinne net meiinoar prate.

{{< callout type="warning" >}}
Set de antenne derop foardatst de radio oansetst. In LoRa-radio dy't sûnder
antenne útstjoert, kin syn eigen chip skansearje.
{{< /callout >}}

## 2. Ynstallearje der MeshCore op {#flash}

1. Slút it board oan op de kompjûter mei in USB-datakabel. Guon kabels lade allinnich, en dan sjocht de kompjûter it board net.
2. Iepenje de [flasher](/firmware/flasher/) yn Chrome, Edge of Opera.
3. Kies dyn board, en **Companion, Bluetooth** as rol. Kies **Companion, USB** asto it allinnich mei in kabel brûkst.
4. Kies **Nije ynstallaasje** foar in nij board en druk op **Ferbyn en flash**. By guon boards kopiearresto yn stee dêrfan in bestân nei it board; de flasher lit sjen hoe.

Kies **Bywurkje** asto letter in nijere ferzje ynstallearrest. Dy hâldt dyn kontakten en dyn kaai, dêr't oaren dyn node oan werkenne. In nije ynstallaasje wisket beide.

Stoppet it healwei? Sjoch [de webflasher wurket net](/support/flasher/).

## 3. Ynstallearje de app {#app}

De offisjele MeshCore-app draait op Android, iOS, Windows, macOS en Linux. [MeshCore-apps](/apps/) ferwiist nei elke ferzje en seit wat dy kostet. Op in kompjûter kinsto ek [app.meshcore.nz](https://app.meshcore.nz) brûke yn Chrome of Edge, mei in USB-kabel.

Wy binne ek wiis mei [KiekR](https://kiekr.app/), in tillefoanapp foar berjochten dy't ek dekking yn kaart bringt. Dy is yn bèta. De folgjende stappen folgje de offisjele app.

## 4. Keppelje dyn node {#pair}

Set dyn node oan, iepenje de app en meitsje ferbining fia Bluetooth. As de app
om in PIN freget:

- in node **mei** skerm lit in PIN sjen; typ dy yn;
- in node **sûnder** skerm brûkt `123456`.

Jou dyn node dêrnei in namme. Elkenien op it mesh kin dy sjen, dus lit dyn folsleine namme en adres fuort, of do moatst se diele wolle.

## 5. Stel de preset en de regio fan dyn omkriten yn {#preset}

**De preset is ferplichte.** Dy stelt de frekwinsje en 3 oare radiowearden yn. Mei oare wearden as de nodes om dy hinne hearsto neat. Kies yn de radioynstellings fan de app de preset dy't dyn omkriten brûkt:

{{< presets >}}

Stiet dyn lân net yn de list? Brûk dan **EU/UK (Narrow)**. Stiet dyn preset net yn de app? Typ de wearden dan mei de hân yn.

**Stel de regio yn as dyn omkriten ien brûkt.** In regio is in koarte koade foar it gebiet dêr't in berjocht foar bedoeld is, lykas `nl` foar Nederlân. In nije companion hat gjinien, en yn guon gebieten smite repeaters in berjocht sûnder regio fuort. Dan lêsto oaren, mar dyn eigen berjochten komme net troch.

1. Sykje dyn omkriten op yn de [oanrikkemandearre ynstellings](/guides/settings/), of freegje dyn [lokale groep](/community/) hokker koade te brûken.
2. Fier dy yn as standertregio, yn de eksperimintele ynstellings fan de app.

Brûkt dyn omkriten gjin regio's? Lit it fjild leech.

## 6. Sis goeie {#hello}

1. **Meld dysels oan.** Druk op de advertknop yn de app en kies *flood*. In *advert* is in koart berjocht mei de namme fan dyn node. Repeaters jouwe in flood-advert troch, sadat minsken fierderop dy tafoegje kinne.
2. **Skriuw yn Public.** Dit kanaal sit al yn de app, en do hast gjin kontakten nedich om it te brûken. Elkenien dy't dyn berjocht ûntfangt, kin it lêze.
3. **Jou dyn kontaktelist de tiid.** Immen ferskynt dêr as syn advert dy berikt. Repeaters stjoere standert elke 47 oeren in flood-advert, dus in lege list op de earste dei is gewoan.
4. **Foegje immen mei de hân ta.** Do hoechst net op in advert te wachtsjen: scan de QR-koade fan syn node mei de app. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) lit der ien sjen op de side fan elke node dy't er heard hat.
5. **Stjoer in priveeberjocht.** Iepenje in kontakt en skriuw. De oar moat dy ek as kontakt hawwe.
6. **Foegje in kanaal ta.** Tik rjochts boppe yn de app op de 3 puntsjes, kies *Add Channel* en dan *Join a Hashtag Channel*, en typ de namme. Brûk `#test` om wat út te probearjen. Dyn [lokale groep](/community/) wit hokker kanalen by dy yn de buert aktyf binne, lykas `#nl`.

Wolsto de oaren yn it echt moetsje? Sjoch de [gearkomsten](/meetings/) by dy yn de buert.

## As eat net wurket {#troubleshooting}

- **De app fynt dyn node net, of it keppeljen mislearret.** Miskien stiet de USB-ferzje op it board. Sjoch [Bluetooth en keppeljen](/support/bluetooth/).
- **Dyn kontaktelist is nei 2 dagen noch leech.** Sjoch [gjin nodes of kontakten](/support/no-nodes/).
- **Do lêst oaren, en nimmen antwurdet.** Dyn regio is it earste om nei te sjen. Sjoch [berjochten komme net oan](/support/messages/#reach).
- **Wat oars.** [Help](/support/) hat in side per probleem, en dyn [lokale groep](/community/) ken it mesh om dy hinne.
