---
title: Darba sākšana
lead: No jauna radio līdz pirmajai ziņai mesh tīklā. Tev vajag nelielu LoRa radio, datoru, ar ko tajā instalēt MeshCore, un tālruni vai klēpjdatoru lietotnei.
description: Instalē MeshCore savā radio no pārlūka, savieno pārī lietotni, iestati radio priekšiestatījumu un reģionu, ko lieto tavā apkārtnē, un nosūti pirmo ziņu.
eyebrow: 6 soļi · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Šie soļi ir rakstīti MeshCore programmaparatūrai 1.19.0. Tavā lietotnes versijā izvēlnes var saukties mazliet citādi.

Šie vārdi atkārtojas katrā solī:

- **Plate** ir maza LoRa ierīce, ko nopērc. LoRa ir radio tehnika, kas sūta īsas ziņas lielā attālumā un patērē maz enerģijas.
- **Programmaparatūra** ir programmatūra, kas darbojas platē. To tur instalēt sauc par **ierakstīt** (flash).
- **Mezgls** ir plate ar MeshCore. Mezglu, no kura sūti savas ziņas, sauc par **companion**.
- **Retranslators** ir mezgls, kas pārsūta citu ziņas.

## 1. Izvēlies plati {#device}

[Ierīču lapā](/devices/) pie katras plates rakstīts, kam tā der. Izvēlies tādu, pie kuras rakstīts companion. To savieno pārī ar tālruni vai klēpjdatoru, izmantojot Bluetooth vai USB. Ir arī plates ar savu ekrānu un tastatūru, un tām tālrunis nav vajadzīgs.

Ņem versiju, kas paredzēta 868 MHz. Ar komplektā esošo antenu vari droši sākt.

Vai tavā platē tagad ir Meshtastic? Tad nomaini to pret MeshCore. Pēc tam ar Meshtastic mezgliem vairs nevarēsi sazināties.

{{< callout type="warning" >}}
Vienmēr vispirms pievieno antenu un tikai tad ieslēdz plati. Kad LoRa radio raida bez antenas, mikroshēma var sabojāties.
{{< /callout >}}

## 2. Instalē tajā MeshCore {#flash}

1. Pievieno plati datoram ar USB kabeli. Ja dators plati neredz, pamēģini citu kabeli. Daži kabeļi var tikai lādēt.
2. Atver [flasher](/firmware/flasher/) pārlūkā Chrome, Edge vai Opera.
3. Izvēlies savu plati un pēc tam lomu **Pavadonis, Bluetooth**. Ja to lietosi tikai ar kabeli, izvēlies **Pavadonis, USB**.
4. Jaunai platei izvēlies **Jauna instalēšana** un nospied **Pievienot un ierakstīt**. Dažām platēm failu platē iekopē tu. Tad flasher parāda, kā to izdarīt.

Ja vēlāk gribi jaunāku versiju, izvēlies **Atjaunināšana**. Tad tev paliek kontakti un arī atslēga, pēc kuras citi atpazīst tavu mezglu. Ar jaunu instalēšanu pazūd abi.

Ja neizdodas, skati [tīmekļa flasher nedarbojas](/support/flasher/).

## 3. Instalē lietotni {#app}

Oficiālā MeshCore lietotne ir pieejama Android, iOS, Windows, macOS un Linux. Lapā [MeshCore lietotnes](/apps/) ir visas versijas un to cenas. Datorā nekas nav jāinstalē: atver [app.meshcore.nz](https://app.meshcore.nz) pārlūkā Chrome vai Edge un pievieno mezglu ar USB kabeli.

Mums patīk arī [KiekR](https://kiekr.app/). Ar šo lietotni tu sūti ziņas un kartē redzi, kur tev ir pārklājums. KiekR vēl ir beta versijā un tikai tālrunim. Nākamie soļi ir par oficiālo lietotni.

## 4. Savieno savu mezglu {#pair}

Ieslēdz mezglu, atver lietotni un savienojies pa Bluetooth. Ja lietotne prasa PIN, tu to atradīsi mezgla ekrānā. Ja mezglam nav ekrāna, PIN ir `123456`.

Pēc tam dod mezglam nosaukumu. To redz visi tīklā, tāpēc labāk neizmanto savu pilno vārdu vai adresi.

## 5. Iestati savu priekšiestatījumu un reģionu {#preset}

Tavam radio jābūt ar tādām pašām vērtībām kā mezgliem tev apkārt, citādi tu neko nedzirdi. Tam ir domāti **priekšiestatījumi**: 1 izvēle pareizi iestata visas vērtības. Lietotnes radio iestatījumos izvēlies priekšiestatījumu, ko lieto tavā tuvumā.

{{< presets >}}

Ja tavas valsts nav sarakstā, izvēlies **EU/UK (Narrow)**. Ja tava priekšiestatījuma lietotnē trūkst, vērtības vari ievadīt arī ar roku.

Dažos apvidos tev vajag arī **reģionu**. Tas ir īss kods apvidum, kurā jānonāk tavai ziņai, piemēram, `nl` Nīderlandei. Jaunam companion reģiona vēl nav. Tad vari lasīt, ko raksta citi, bet retranslatori, kas skatās uz reģionu, tavas ziņas nepārsūta.

1. Atrodi savu apkārtni [ieteicamajos iestatījumos](/guides/settings/) vai pajautā savai [vietējai grupai](/community/), kurš kods tev vajadzīgs.
2. Ievadi šo kodu lietotnē kā noklusējuma reģionu. Lauks ir eksperimentālajos iestatījumos.

Ja tavā tuvumā reģionus nelieto, atstāj lauku tukšu.

## 6. Sasveicinies {#hello}

1. **Dod ziņu, ka esi šeit.** Nospied lietotnē advert pogu un izvēlies *flood*. *Advert* ir īsa ziņa ar tava mezgla nosaukumu. Retranslatori to pārsūta tālāk, lai tevi varētu pievienot arī cilvēki, kas atrodas tālāk.
2. **Uzraksti kaut ko kanālā Public.** Šis kanāls jau ir tavā lietotnē. Kontakti tam nav vajadzīgi, un ikviens, kas saņem tavu ziņu, var to izlasīt.
3. **Dod kontaktu sarakstam mazliet laika.** Tu kādu redzi tikai tad, kad pie tevis atnācis advert no viņa mezgla. Retranslatori pēc noklusējuma to sūta ik pēc 47 stundām, tāpēc pirmajā dienā saraksts vēl var būt tukšs.
4. **Pievieno kādu ar roku.** To var arī bez advert: noskenē ar lietotni mezgla QR kodu. Vietnē [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) tas ir katra tur dzirdētā mezgla lapā.
5. **Nosūti privātu ziņu.** Atver kontaktu un uzraksti ziņu. Arī otram cilvēkam tev jābūt kontaktos.
6. **Pievieno kanālu.** Augšā pa labi pieskaries 3 punktiem, izvēlies *Add Channel*, tad *Join a Hashtag Channel* un ieraksti nosaukumu. Izmēģinājumam izmanto `#test`. Tava [vietējā grupa](/community/) zina, kādi kanāli ir tavā tuvumā, piemēram, `#nl`.

Gribi satikt pārējos arī klātienē? Paskaties, vai tavā tuvumā ir kāda [tikšanās](/meetings/).

## Ja kaut kas nedarbojas {#troubleshooting}

- **Lietotne neatrod tavu mezglu, vai savienošana pārī neizdodas.** Varbūt platē ir USB versija. Lasi tālāk lapā [Bluetooth un savienošana pārī](/support/bluetooth/).
- **Kontaktu saraksts ir tukšs arī pēc 2 dienām.** Lasi tālāk lapā [nav mezglu vai kontaktu](/support/no-nodes/).
- **Tu lasi citus, bet neviens neatbild.** Vispirms pārbaudi, vai tavs reģions ir pareizs. Lasi tālāk lapā [ziņas nepienāk](/support/messages/#reach).
- **Kas cits.** Sadaļā [Palīdzība](/support/) ir lapa katrai problēmai, un tava [vietējā grupa](/community/) pazīst tīklu tev apkārt.
