---
title: Retranslatora ceļvedis
lead: Augstu novietots retranslators pārsūta ziņas visiem apkārtējiem, pat visā pilsētā vai ielejā. Izvēlies vietu, nodrošini saules enerģiju, iestati ierīci un ievēro likumu.
description: 'Kā Eiropā plānot, darbināt, iestatīt un likumīgi izmantot MeshCore retranslatoru: vietas izvēle, saules sistēmas aprēķins, CLI iestatījumi, 868 MHz jaudas un darba cikla ierobežojumi.'
eyebrow: 868 MHz · līdz 500 mW · bez licences
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Retranslatori uztur mesh tīklu. Companion ierīces ir radioierīces, no kurām tu sūti ziņas. Tās ziņas tālāk nepārsūta, tāpēc bez retranslatoriem tu sasniedz tikai cilvēkus tiešā darbības zonā. Retranslators pareizajā vietā paplašina mesh tīklu visiem apkārtējiem. Šī rokasgrāmata balstās uz MeshCore programmaparatūras versiju 1.19.0.

Pirms sāc, parunā ar savu [vietējo grupu](/community/). Tās dalībnieki zina, kur trūkst pārklājuma, [kuru priekšiestatījumu izmanto tavā apkaimē](/guides/settings/) un kā nosaukt retranslatorus. Apskati [pārklājuma kartēs](/map/), kādi retranslatori ir tev tuvumā, un sasveicinies publiskajos vai vietējos [kanālos](/guides/channels/).

## Vai tev tāds vajadzīgs? {#need}

Retranslators pārsūta tālāk katru flood ziņu, ko tas dzird. Visi retranslatori uztveršanas zonā dala vienu un to pašu ētera laiku. Ja mesh tīkls tevi jau sasniedz, vēl viens retranslators palielina datplūsmu, nevis pārklājumu. Tev var pietikt ar companion ierīci, kas novietota augstu: pie bēniņu loga vai uz balkona.

Vairāk retranslatoru vienā vietā nesadala darbu. Katrs, kas dzird ziņu, pēc īsas nejaušas pauzes to pārraida vēlreiz. Ja 5 retranslatori ir cits cita uztveršanas zonā, viena ziņa ēterā aiziet 6 reizes. Katrs retranslators tam tērē savu [noslodzes ciklu](#duty-cycle). Sestais retranslators tur nelaiž cauri nevienu papildu ziņu. Tas pievieno tikai septīto pārraidi. Retranslatori dod papildu vietu tikai tur, kur tie pārnes dažādas ziņas: kur tie cits citu nedzird vai ir dažādos [reģionos](/guides/settings/#traffic). Kāpēc atsevišķs mugurkaula tīkls ar šūnām apkārt to pagaidām neatrisina, lasi sadaļā [hub and spoke](/guides/hub-and-spoke/).

Uzstādi retranslatoru tur, kur trūkst pārklājuma:

- [pārklājuma kartēs](/map/) tev tuvumā nav neviena retranslatora vai ir tikai tādi, kurus tava companion ierīce nedzird;
- tava vietējā grupa saka, ka apkaimei tāds vajadzīgs.

Karte rāda, kur atrodas retranslatori, bet ne to, vai tava companion ierīce tos sasniedz.
Pirms izlem, pārbaudi to:

- **Atrodi tuvējos mezglus.** Šis MeshCore lietotnes rīks lūdz atbildēt retranslatorus, kas ir tiešā sasniedzamībā. Tas parāda, cik labi katrs no tiem tevi dzird. Tavai companion ierīcei vajag programmaparatūru 1.10.0 vai jaunāku.
- **Apstaigā apkārtni.** Ņem companion ierīci līdzi pa apkārtni, pingo retranslatorus un sūti testa ziņas. Kur tās vairs netiek cauri, tur trūkst pārklājuma.
- **Izseko testa ziņu.** Nosūti ziņu kanālā un atrodi to [analizatorā](/map/). Tur redzams, kuri retranslatori ziņu pārsūtīja tālāk.

Noslogotā apkaimē tavs retranslators dzird daudzus citus. Tad var pietikt ar mazāku
[raidīšanas jaudu](#erp), un tā tavs retranslators nerada papildu datplūsmu tālākos apgabalos.

## Izvēlies vietu {#site}

Augstums ir svarīgāks par jaudu. LoRa signāls 868 MHz joslā vislabāk izplatās pa brīvu redzamības līniju. Pakalni, ēkas un blīvi koki atņem daudz vairāk darbības rādiusa, nekā atgūst daži papildu milivati.

- **Izvēlies augstu vietu.** Jumts, masts, augsta ēka vai pakalns aptver daudz lielāku apgabalu nekā palodze. Palīdz pat daži metri virs apkārtējiem jumtiem. Piemērus atradīsi [DTIS izmantotajās vietās](https://www.dtis.io/locaties) Nīderlandē: 30 retranslatori 10 līdz 208 m augstumā. Drentē retranslators atrodas uz [Hogersmildes TV torņa](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Novieto antenu atklātā vietā.** Uzstādi to virs jumta malām, tālāk no metāla, notekcaurulēm un citām antenām.
- **Pārbaudi redzamību.** Tādi rīki kā [HeyWhatsThat](https://www.heywhatsthat.com/) rāda, kas no konkrētās vietas ir redzams. MeshCore lietotne [aprēķina, ko retranslators tajā vietā var sasniegt](#check-site).
- **Atstāj brīvu telpu.** Radio ceļam vajag brīvu telpu ap tiešo līniju, ne tikai pašu līniju. 868 MHz frekvencē šī telpa ir aptuveni 20 m ap 5 km ceļa vidu. Uz 20 km ceļa tā ir aptuveni 40 m.
- **Palūdz atļauju.** Saņem īpašnieka piekrišanu jumta vai masta izmantošanai un vienojies, kā piekļūsi retranslatoram apkopei. Nosūti īpašniekam rakstu [Retranslators uz tavas ēkas](/guides/host-a-repeater/). Tas atbild uz īpašnieka jautājumiem, un tajā ir īsa parakstāma vienošanās.

### Pārbaudi vietu lietotnē {#check-site}

MeshCore lietotnes 1.33 vai jaunākā versijā šie rīki atrodas izvēlnes sadaļā **Tools**.
Tie darbojas bez pievienota radio.

- **Line of Sight** attēlo zemes profilu starp 2 punktiem un telpu, kas signālam vajadzīga virs tā.
  Kartē ilgi turi nospiestus 2 punktus vai pieskaries retranslatoriem.
- **Antenna Coverage** kartē rāda, ko var sasniegt antena 1 punktā.
  Ilgi turi nospiestu punktu vai pieskaries retranslatoram. Pievieno vēl punktus, lai salīdzinātu vietas.

Datorā rīka izvēlnē izvēlies **Add Point** un ievadi koordinātas.

Abi rīki pēc noklusējuma pieņem, ka antena tavā vietā ir 5 m augstumā, tāpēc rīka iestatījumos norādi plānoto augstumu. Antenna Coverage pēc noklusējuma pieņem, ka uztverošā antena ir 1 m augstumā. Ja radio nav pievienots, Line of Sight pēc noklusējuma izmanto 915 MHz: šī rīka iestatījumos norādi sava [priekšiestatījuma](/guides/settings/) frekvenci.

Rīki rēķina pēc augstuma datiem un tavu radio nepārbauda. Kokus un
jaunas ēkas pārbaudi pats, tad aiznes companion ierīci uz vietu un paskaties, kurus
retranslatorus tā dzird.

[Mērījums Bonnā](https://github.com/mclab-hbrs/lora-bonn) parāda, kāpēc.
Sensori uz atkritumu vedējiem 230 dienas sūtīja LoRa ziņas 9 uztvērējiem uz
jumtiem. Tādā pašā attālumā signāls starp blakus ielām bieži atšķīrās
desmitkārt. Aprēķins ar detalizētiem augstuma datiem to neparedzēja precīzāk
kā vienkārša formula. Lielākā daļa ziņu pienāca no aptuveni 3 km, tālākā no
13 km, turklāt ar LoRaWAN, nevis MeshCore iestatījumiem.

![Line of Sight MeshCore lietotnē: zeme starp 2 punktiem un telpa, kas signālam vajadzīga virs tās](/media/guides/line-of-sight.webp)

![Antenna Coverage MeshCore lietotnē: kartē redzama zona, ko var sasniegt antena uz pakalna](/media/guides/antenna-coverage.webp)

## Aparatūra {#hardware}

- **Plate.** Izvēlies energoefektīvu nRF52 plati, piemēram,
  [Heltec T114](/devices/), RAK WisBlock vai SenseCAP Solar Node. ESP32
  plates patērē vairāk enerģijas (ierīču lapā tās atzīmētas ar High), tāpēc
  ar saules enerģiju tās darbināt ir grūti.
- **Antena.** Izmanto 868 MHz joslai paredzētu antenu un uzstādi to vertikāli;
  [antenu rokasgrāmatā](/guides/antenna/) aplūkoti antenu veidi, savienotāji, kabelis un
  uzstādīšana. Antenas pastiprinājums ietilpst atļautās jaudas robežā; skaties
  [Likumīgie ierobežojumi](#legal).
- **Kabelis.** Lieto īsu koaksiālo kabeli vai kabeli ar maziem zudumiem. 868 MHz frekvencē daži
  metri tieva kabeļa var zaudēt pusi no tavas jaudas.
- **Korpuss.** Ūdensnecaurlaidīga kārba (IP65 vai labāka) ar kabeļa blīvslēgu, ventilācijas
  vai notekas atveri pret kondensātu un gaišā krāsā vai ar saules aizsegu.
  Akumulatori cieš karstumā, un tos nevar uzlādēt temperatūrā zem nulles.
- **Zibens.** Antena uz jumta ir zibens mērķis. Ievēro vietējos zemējuma noteikumus
  vai uzstādi antenu vietā, kur zibens spēriens nesasniegtu ēkas
  elektroinstalāciju.

**Apskati pilnus būvējumus.** Čehu kopiena apkopo
[retranslatoru būvējumus](https://meshcore.cz/en:hardware:stavby) ar to detaļām,
cenām un ugunsbīstamības novērtējumu. Tie ir piemēri, un wiki tos nav pārbaudījusi.
Akumulatori var aizdegties: būvē tādu pats tikai tad, ja pārzini elektroniku.

## Enerģija un saules sistēmas aprēķins {#power}

Saules retranslatoram jāiztur ziemas tumšākās nedēļas. Vispirms ieslēdz enerģijas taupīšanu:
pēc `powersaving on` retranslators starp paketēm guļ. Taupīšana darbojas nRF52 platēs un
ESP32 platēs, kuru programmaparatūrā nav tilta. Tad izvēlies baterijas un paneļa izmēru:

1. **Izmēri patēriņu.** Vienu dienu darbini iestatīto retranslatoru caur USB jaudas mērītāju. Nolasi patērēto enerģiju vatstundās (Wh). Šo skaitli ietekmē datplūsma tavā apkaimē, tāpēc, ja vari, mēri uz vietas.
2. **Pieskaiti rezervi.** Plāno baterijas ietilpību vismaz 5 līdz 7 dienām bez noderīgas saules.
3. **Noskaidro ziemas saules daudzumu.** ES bezmaksas [PVGIS rīks](https://re.jrc.ec.europa.eu/pvg_tools/en/) jebkurai vietai parāda, cik enerģijas panelis saražo mēnesī. Izmanto mēnesi, kurā saules ir vismazāk.
4. **Izvēlies paneļa izmēru.** Panelim šajā sliktākajā mēnesī jāsedz katras dienas patēriņš ar rezervi uzlādes zudumiem.

Aprēķina piemērs ar pieņemtiem skaitļiem: retranslatoram, kas patērē 1 Wh dienā, nedēļas rezervei vajag vismaz 7 Wh bateriju, tas ir, aptuveni 2 Ah izmantojamās ietilpības pie 3.7 V. Ja PVGIS rāda, ka 1 W panelis tavā vietā decembrī dod 0.5 Wh dienā, tev vajag vismaz 2 W paneli. Ar 3 līdz 5 W paliek rezerve mākoņiem, sniegam un novecošanai.

### Sasver paneli {#panel}

Ziemas saule paliek zemu, tāpēc plakaniski novietots panelis uztver maz. Pagriez to
pret dienvidiem un sasver 60 līdz 70° leņķī. Tā arī sniegs noslīd ātrāk.

Lūk, cik katrs paneļa vats saražo vidējā decembra dienā:

| Vieta | Horizontāli | 60° slīpumā |
| --- | --- | --- |
| Roma | 1,34 Wh | 3,13 Wh |
| Minhene | 0,71 Wh | 1,85 Wh |
| Amsterdama | 0,37 Wh | 1,08 Wh |
| Stokholma | 0,08 Wh | 0,54 Wh |
| Tronheima | 0,01 Wh | 0,08 Wh |
| Tromse | 0 Wh | 0 Wh |

Aprēķināts ar PVGIS 5.2 panelim, kas vērsts pret dienvidiem, ar 14% zudumiem. Koki,
ēkas un sniegs šos skaitļus samazina. Pēdējoreiz pārbaudīts: 2026. gada 3. decembrī.

**Tālajos ziemeļos** saule ziemā retranslatoru nespēj uzturēt. Tromses
apkārtnē decembrī un janvārī tā nedod neko, lai kāds būtu leņķis. Izvēlies vietu
ar barošanu no elektrotīkla vai rēķinies, ka retranslators apstāsies, līdz saule atgriezīsies.

### Saskaņo paneli ar plati {#panel-voltage}

Pārāk augsts spriegums var sabojāt plates saules ieeju. Pirms pērc paneli, pārbaudi savas plates sprieguma robežu:

- RAK19007 bāzes platei drīkst pievadīt
  [ne vairāk kā 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Heltec T114 platei Heltec iesaka
  [aptuveni 5 V paneli](https://heltec.org/project/mesh-node-t114/).
- Heltec MeshSolar vajadzīgs panelis ar
  [18 līdz 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

12 V panelim starp paneli un bateriju vajag tam paredzētu lādētāju.

## Iestatīšana {#config}

**Ieraksti programmaparatūru.** Lieto [flasher](/firmware/flasher/) un izvēlies **Retranslators** kā savas plates lomu. Ierakstīšanas soļus skati lapā [Darba sākšana](/get-started/#flash).

**Iestati pa USB.** Kamēr retranslators vēl ir pievienots datoram, atver šīs vietnes [seriālo konsoli](/firmware/console/) vai [config.meshcore.io](https://config.meshcore.io). Vari lietot arī jebkuru seriālo termināli ar 115200 bodiem. Svarīgākās komandas:

| Ko | Komanda |
|---|---|
| Nomaini administratora paroli | `password <new password>` |
| Parole viesiem, kuri var nolasīt tā statusu | `set guest.password <password>` |
| Parole, ar kuru var nolasīt arī tā sensorus, kopš 1.19 | `set ro.password <password>` |
| Piešķir tam nosaukumu | `set name <name>` |
| Radio priekšiestatījums: frekvence, joslas platums, SF, CR (stājas spēkā pēc pārstartēšanas) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Darba cikla ierobežojums procentos | `set dutycycle 10` |
| Radio mikroshēmas raidīšanas jauda dBm | `set tx <dBm>` |
| Atrašanās vieta, lai tas būtu redzams kartēs | `set lat <degrees>` un `set lon <degrees>` |
| Kontaktinformācija citiem operatoriem | `set owner.info <text>` |
| Stundas starp flood advertiem, kurus dzird viss mesh tīkls | `set flood.advert.interval <hours>` |
| Paziņo par to tūlīt | `advert` |
| Pārstartē | `reboot` |

Noklusējuma administratora parole ir `password`, un ikviens, kurš ar to piesakās, kļūst par administratoru. Nomaini to, pirms retranslators sāk raidīt ēterā.

Viesa parole sākumā ir tukša. Tad ikviens var pieteikties kā viesis bez paroles un nolasīt retranslatora statusu un tā kaimiņus. Katrs pieprasījums rada datplūsmu mesh tīklā. Iestati viesa paroli un iedod to tiem, kam tā vajadzīga.

Kopš 1.19 retranslatoram var būt arī parole tikai lasīšanai. Kas ar to piesakās,
var nolasīt arī retranslatora sensorus, bet neko nevar mainīt. Sākumā tā ir tukša,
un tad to nevar izmantot neviens. Visām 3 parolēm jābūt atšķirīgām.

**Lieto advertus reti.** Retranslators maršrutē arī bez advertiem. Tā adverti to tikai ieliek citu cilvēku kontaktu sarakstos. Flood advert izplatās kā pirmā ziņa: katrs retranslators, kas to dzird, to pārraida vēlreiz, pēc noklusējuma līdz 8 lēcieniem. Pēc noklusējuma retranslators to sūta reizi 47 stundās. Izslēdz to ar
`set flood.advert.interval 0`, ja vien tava [vietējā grupa](/community/) to nelūdz. Ja to paturi, garākais intervāls ir 168 stundas. Zero-hop advert sasniedz tikai mezglus tiešā sasniedzamībā un patērē vienu raidījumu. Jauns retranslators to sūta ik pēc 2 minūtēm, līdz tu saglabā kādu iestatījumu. Ja vēlies tos paturēt,
iestati `advert.interval` no 60 līdz 240 minūtēm.

**Izvēlies nosaukumu.** Nosauc to tā, kā tava vietējā grupa nosauc savus retranslatorus.
Ja grupas nav, ieliec nosaukumā valsti, vietu un īsu vārdu, piemēram,
`DE-63477-MUF1`. Tā citi operatori redz, kur retranslators atrodas. Nosaukums
var būt līdz 31 baitam garš, un advert ziņā, kurā ir arī atrašanās vieta, ietilpst 23.

**Lieto savas apkārtnes priekšiestatījumu.** [Ieteicamie iestatījumi](/guides/settings/) uzskaita `set radio` vērtības pa valstīm. Ar citām vērtībām tavs retranslators tīklu nedzird. EU/UK (Narrow) komanda ir `set radio 869.618,62.5,8,8`.

**Iestati pulksteni.** Bez pulksteņa moduļa (RTC) retranslators pie katra strāvas pārrāvuma
zaudē laiku un atkal sāk no 2024. gada maija. Darbības laikā tā pulkstenis arī
nobīdās: tas aizsteidzas vai atpaliek. Tāpēc laiku pa laikam iestati pulksteni: attālināti
piesakies lietotnē un izmanto `clock sync` vai iestati laiku pa USB. Ar
RTC moduli tas būs jādara reti: tas saglabā laiku arī strāvas pārrāvumu laikā un
nobīdās daudz mazāk. Programmaparatūra pati atrod DS3231, RV3028, PCF8563 vai RX8130
moduli.

**Plate ar GPS** iestata abus tavā vietā. Pēc `gps on` retranslators ik pēc 30 minūtēm iegūst laiku no GPS, un `gps setloc` ieraksta tā atrašanās vietu laukos
`lat` un `lon`. GPS patērē enerģiju visu laiku, kamēr tas ir ieslēgts. Ja barošana nāk no saules paneļa, izpildi
`gps setloc` vienreiz uz vietas un izslēdz GPS ar `gps off`. Pēc tam pulkstenis atkal jāsinhronizē ar
`clock sync`. Kopš 1.19 `gps period 1h` pamodina GPS reizi stundā, nevis tur to pastāvīgi
ieslēgtu.

**Pārvaldi attālināti.** Kad retranslators ir tīklā, piesakies no MeshCore lietotnes ar administratora paroli. Tur tu nolasi tā statusu un pa radio izmanto tās pašas komandas. Dažas komandas darbojas tikai caur USB, piemēram, `set freq` un rūpnīcas iestatījumu atjaunošanas komanda `erase`.

**Saglabā identitāti.** Pirms dzēšanas caur USB ievadi `get prv.key` un drošā vietā noglabā parādīto privāto atslēgu. Pēc dzēšanas ar `set prv.key <key>` un `reboot` tu atjauno retranslatora veco identitāti. Tāpēc mezgli, kas to pazīst, atrod to ar to pašu prefiksu.

Pilns komandu saraksts ir [MeshCore CLI rokasgrāmatā](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Bezvadu atjaunināšana {#update}

Kad retranslators ir uzstādīts augstu, tu to atjaunini no zemes. Piesakies
MeshCore lietotnē ar administratora paroli, atver tā komandrindu un ievadi
`start ota`. Tālāk ir soļi nRF52 un ESP32 platēm. Jebkura cita plate atbild `Error`:
atjaunini to pa USB.

**nRF52 plates**, piemēram, RAK, Heltec T114, Seeed XIAO un SenseCAP Solar:

1. No [tīmekļa flešotāja](https://flasher.meshcore.io) lejupielādē savas plates jaunās programmaparatūras **ZIP** failu.
2. Ievadi `start ota`. Retranslators atbild `OK` un pa Bluetooth ir redzams kā `<board>_OTA`, piemēram, `RAK4631_OTA`.
3. Tālrunī atver lietotni nRF Device Firmware Update, izvēlies ZIP failu un retranslatoru, tad augšupielādē. Tas aizņem dažas minūtes.

Uzstādi [OTAFIX sāknētāju](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
nRF52 platē, pirms to novieto augstumā. Ar standarta sāknētāju neizdevušos
atjauninājumu var salabot tikai ar USB. Ar OTAFIX plate atgriežas
atjaunināšanas režīmā, un tu mēģini vēlreiz ar Bluetooth. `get bootloader.ver` parāda,
kurš sāknētājs platē ir: ar OTAFIX atbildē būs `OTAFIX`.

Pēc atjaunināšanas `ver` parāda programmaparatūras versiju, kas pašlaik darbojas.

**ESP32 plates**, piemēram, Heltec V3 un V4:

1. No tīmekļa flešotāja lejupielādē savai platei paredzēto **non-merged** `.bin` failu:
   to, kura nosaukumā nav vārda "merged".
2. Ievadi `start ota`. Retranslators atver Wi-Fi tīklu ar nosaukumu `MeshCore-OTA`
   un atbildē norāda savas augšupielādes lapas adresi.
3. Wi-Fi zonā savieno tālruni vai klēpjdatoru ar šo tīklu, atver
   adresi un augšupielādē failu.

## Juridiskie ierobežojumi {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
MeshCore Eiropas priekšiestatījumi izmanto apakšjoslu **869.40-869.65 MHz**. ES, Apvienotajā Karalistē, Šveicē un Norvēģijā to bez licences drīkst izmantot maza darbības rādiusa ierīces, ievērojot šos ierobežojumus:

- izstarotā jauda nepārsniedz **500 mW e.r.p.**;
- **darba cikls nepārsniedz 10%**: katra ierīce raida ne vairāk kā 360 sekundes jebkurā stundā. Ierīce drīkst tā vietā izmantot klausīšanos pirms raidīšanas (listen-before-talk) ar adaptīvu frekvences maiņu (adaptive frequency agility), kā noteikts ETSI EN 300 220-2;
- visam signālam, kura platums nepārsniedz 250 kHz, jāpaliek apakšjoslas robežās.

Josla ir koplietojama: tu nedrīksti traucēt licencētiem dienestiem, un citi var traucēt tev.
Radio ierīcei jābūt ar CE marķējumu (Lielbritānijā ar CE vai UKCA).
{{< /callout >}}

Avoti: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845), 1. pielikums, josla h1.7; [Komisijas Lēmums 2006/771/EK](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) un tā grozījumi; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), josla O.

### Jauda: e.r.p. un tava antena {#erp}

Ierobežojums attiecas uz *izstaroto* jaudu, ko mēra attiecībā pret vienkāršu dipola antenu (e.r.p.). Antenas pastiprinājums ieskaitās, kabeļa zudumi atskaitās. Ražotāji norāda antenas pastiprinājumu dBi vienībās, un tas ir par 2.15 dB vairāk nekā tas pats pastiprinājums dBd vienībās (attiecībā pret dipolu). Šai summai jābūt 27 dBm (500 mW) vai mazākai:

> raidīšanas jauda (dBm) + antenas pastiprinājums (dBi) − kabeļa zudumi (dB) − 2.15 ≤ 27

- Plate raida 22 dBm 5 dBi antenā caur kabeli ar 1 dB zudumiem: 22 + 5 − 1 − 2.15 = 23.85 dBm, aptuveni 240 mW e.r.p. Tas iekļaujas ierobežojumā.
- Plate ar 30 dBm (1 W) pastiprinātāju raida 3 dBi antenā: 30 + 3 − 2.15 = 30.85 dBm, aptuveni 1.2 W e.r.p. Tas pārsniedz ierobežojumu, tāpēc samazini raidīšanas jaudu.

Ar `set tx` tu iestati LoRa mikroshēmas izejas jaudu dBm vienībās. Pašas SX1262 mikroshēmas maksimums ir 22 dBm, un programmaparatūra ievadīto skaitli nepārbauda. Plates ar papildu pastiprinātāju, piemēram, Heltec V4 vai Station G2, raida daudz lielāku jaudu par iestatīto skaitli. Pirms iestatīšanas apskati ražotāja tabulu un sāc ar mazu vērtību.

### Darba cikls {#duty-cycle}

Retranslators raida visiem apkārtējiem, tāpēc tas iztērē savu ētera laiku ātrāk nekā companion ierīce. MeshCore darba cikla ierobežotāja noklusējuma vērtība ir 50%, kas ir vairāk, nekā šajā joslā atļauts. Katrā retranslatorā iestati 10%:

```text
set dutycycle 10
```

### Frekvences precizitāte {#frequency}

EU/UK (Narrow) kanāls ar 869.618 MHz frekvenci un 62.5 kHz joslas platumu sniedzas līdz 869.649 MHz: mazāk nekā 1 kHz zem apakšjoslas augšējās robežas. Signālam jāpaliek joslā jebkurā temperatūrā. Tam vajag temperatūras kompensētu kvarca rezonatoru (TCXO). Tas ir gandrīz visās pašreizējās platēs. Vecākas plates bez tā, piemēram, Heltec V2, novirzās pārāk tālu, lai uzticami darbotos ar 62.5 kHz.

### Piezīmes par valstīm {#countries}

- **ES dalībvalstīm** šī apakšjosla jādara pieejama ar šiem nosacījumiem (Lēmums 2006/771/EK, 3. pants).
- **Apvienotā Karaliste:** tie paši ierobežojumi, Ofcom dokumentā [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Šveice un Lihtenšteina:** tie paši ierobežojumi, OFCOM dokumentā [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norvēģija:** tie paši ierobežojumi, [noteikumos par vispārējām atļaujām](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Šīs piezīmes nav juridiska konsultācija. Noteikumi mainās. Ja šaubies, jautā savas valsts regulatoram.

## Uzstādīšanas pārbaudes saraksts {#checklist}

Pirms uzstādi retranslatoru augstumā, izskati
[retranslatora pārbaudes sarakstu](/guides/repeater-checklist/). Tajā ir katrs
pārbaudāmais punkts kopā ar komandu, kas to parāda.
