---
title: Darba sākšana
lead: No jauna radio līdz pirmajai ziņai mesh tīklā. Tev vajag nelielu LoRa radio, datoru, ar ko tajā instalēt MeshCore, un tālruni vai klēpjdatoru lietotnei.
description: Instalē MeshCore savā radio no pārlūka, savieno pārī lietotni, iestati radio priekšiestatījumu un reģionu, ko lieto tavā apkārtnē, un nosūti pirmo ziņu.
eyebrow: 6 soļi · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Šie soļi atbilst MeshCore programmaparatūrai 1.19.0. Izvēļņu nosaukumi lietotnē dažādās versijās var nedaudz atšķirties.

Šie vārdi atkārtojas katrā solī:

- **Plate** ir mazais LoRa radio, ko nopērc. LoRa pārraida īsas ziņas tālu ar mazu enerģijas patēriņu.
- **Programmaparatūra** ir programmatūra platē. **Ierakstīt** (flash) nozīmē to tur instalēt.
- **Mezgls** ir plate, kurā darbojas MeshCore. Tavējais kļūst par **companion**: mezglu, no kura raksti.
- **Retranslators** ir mezgls, kas pārsūta citu ziņas.

## 1. Izvēlies plati {#device}

Izvēlies [ierīču lapā](/devices/) plati, pie kuras rakstīts companion. To savieno pārī ar tālruni vai klēpjdatoru, izmantojot Bluetooth vai USB. Dažām platēm ir savs ekrāns un tastatūra, un tās darbojas bez tālruņa.

Ņem 868 MHz versiju. Ar komplektā esošo antenu pietiek.

Tavā platē tagad darbojas Meshtastic? MeshCore to aizstāj, un šie 2 nevar sazināties savā starpā.

{{< callout type="warning" >}}
Pievieno antenu, pirms ieslēdz radio. LoRa radio, kas raida bez antenas,
var sabojāt pats savu mikroshēmu.
{{< /callout >}}

## 2. Instalē tajā MeshCore {#flash}

1. Pievieno plati datoram ar USB datu kabeli. Daži kabeļi tikai lādē, un tad dators plati neredz.
2. Atver [flasher](/firmware/flasher/) pārlūkā Chrome, Edge vai Opera.
3. Izvēlies savu plati un lomu **Pavadonis, Bluetooth**. Izvēlies **Pavadonis, USB**, ja to lietosi tikai ar kabeli.
4. Jaunai platei izvēlies **Jauna instalēšana** un nospied **Pievienot un ierakstīt**. Dažām platēm tā vietā iekopē failu platē; flasher parāda, kā.

Izvēlies **Atjaunināšana**, kad vēlāk instalē jaunāku versiju. Tā saglabā tavus kontaktus un tavu atslēgu, pēc kuras citi atpazīst tavu mezglu. Jauna instalēšana izdzēš abus.

Apstājas pusceļā? Skati [tīmekļa flasher nedarbojas](/support/flasher/).

## 3. Instalē lietotni {#app}

Oficiālā MeshCore lietotne darbojas sistēmās Android, iOS, Windows, macOS un Linux. [MeshCore lietotnes](/apps/) ir saites uz katru versiju un norādīts, cik tā maksā. Datorā vari lietot arī [app.meshcore.nz](https://app.meshcore.nz) pārlūkā Chrome vai Edge, ar USB kabeli.

Mums patīk arī [KiekR](https://kiekr.app/), ziņapmaiņas lietotne tālrunim, kas arī kartē pārklājumu. Tā ir beta versijā. Nākamie soļi atbilst oficiālajai lietotnei.

## 4. Savieno savu mezglu {#pair}

Ieslēdz mezglu, atver lietotni un savienojies ar mezglu pa Bluetooth. Kad
lietotne prasa PIN:

- mezgls **ar** ekrānu parāda PIN, ievadi to;
- mezgls **bez** ekrāna izmanto `123456`.

Pēc tam dod savam mezglam nosaukumu. To redz visi tīklā, tāpēc neraksti pilnu vārdu un adresi, ja nevēlies tos kopīgot.

## 5. Iestati savas apkārtnes priekšiestatījumu un reģionu {#preset}

**Priekšiestatījums ir obligāts.** Tas iestata frekvenci un vēl 3 radio vērtības. Ar vērtībām, kas atšķiras no apkārtējo mezglu vērtībām, tu neko nedzirdi. Lietotnes radio iestatījumos izvēlies priekšiestatījumu, ko lieto tavā apkārtnē:

{{< presets >}}

Tavas valsts nav sarakstā? Tad lieto **EU/UK (Narrow)**. Tava priekšiestatījuma nav lietotnē? Ievadi tā vērtības ar roku.

**Iestati reģionu, ja tavā apkārtnē tādu lieto.** Reģions ir īss kods apvidum, kam ziņa domāta, piemēram, `nl` Nīderlandei. Jaunam companion reģiona nav, un dažviet retranslatori atmet ziņu bez reģiona. Tad tu lasi citus, bet tavas ziņas netiek cauri.

1. Atrodi savu apkārtni [ieteicamajos iestatījumos](/guides/settings/) vai pajautā savai [vietējai grupai](/community/), kuru kodu lietot.
2. Ievadi to kā noklusējuma reģionu lietotnes eksperimentālajos iestatījumos.

Tavā apkārtnē reģionus nelieto? Atstāj lauku tukšu.

## 6. Sasveicinies {#hello}

1. **Piesakies.** Nospied lietotnē advert pogu un izvēlies *flood*. *Advert* ir īsa ziņa ar tava mezgla nosaukumu. Retranslatori pārsūta flood advert tālāk, lai tevi varētu pievienot arī cilvēki, kas atrodas tālāk.
2. **Raksti kanālā Public.** Šis kanāls jau ir lietotnē, un tā lietošanai kontakti nav vajadzīgi. Ikviens, kas saņem tavu ziņu, var to izlasīt.
3. **Dod laiku savam kontaktu sarakstam.** Kāds tur parādās, kad viņa advert sasniedz tevi. Retranslatori pēc noklusējuma sūta flood advert ik pēc 47 stundām, tāpēc tukšs saraksts pirmajā dienā ir normāli.
4. **Pievieno kādu ar roku.** Advert nav jāgaida: noskenē ar lietotni viņa mezgla QR kodu. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) to rāda katra dzirdētā mezgla lapā.
5. **Nosūti privātu ziņu.** Atver kontaktu un raksti. Arī otram cilvēkam tev jābūt kontaktos.
6. **Pievieno kanālu.** Lietotnē augšā pa labi pieskaries 3 punktiem, izvēlies *Add Channel*, tad *Join a Hashtag Channel* un ieraksti nosaukumu. Izmēģināšanai izmanto `#test`. Tava [vietējā grupa](/community/) zina, kuri kanāli tavā tuvumā ir aktīvi, piemēram, `#nl`.

Gribi satikt pārējos klātienē? Skati [tikšanās](/meetings/) savā tuvumā.

## Ja kaut kas nedarbojas {#troubleshooting}

- **Lietotne neatrod tavu mezglu, vai savienošana pārī neizdodas.** Platē, iespējams, ir USB versija. Skati [Bluetooth un savienošana pārī](/support/bluetooth/).
- **Kontaktu saraksts ir tukšs arī pēc 2 dienām.** Skati [nav mezglu vai kontaktu](/support/no-nodes/).
- **Tu lasi citus, bet neviens neatbild.** Vispirms pārbaudi savu reģionu. Skati [ziņas nepienāk](/support/messages/#reach).
- **Kas cits.** [Palīdzība](/support/) ir lapa katrai problēmai, un tava [vietējā grupa](/community/) pazīst tīklu tev apkārt.
