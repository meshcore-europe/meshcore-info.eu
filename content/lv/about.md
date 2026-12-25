---
title: Kas ir MeshCore?
lead: MeshCore pa radio sūta īsziņas no mezgla uz mezglu. Tam nav vajadzīgs ne internets, ne abonements.
description: MeshCore sūta īsziņas pa LoRa radio no mezgla uz mezglu, bez interneta vai abonementa. Mezglu veidi, maršrutēšana, šifrēšana un 868 MHz josla.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '12801d33'
  seeded: '2026-12-25'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

MeshCore ir bezmaksas programmatūra maziem LoRa radio. LoRa ir radiotehnoloģija,
kas pārraida nelielu datu apjomu lielos attālumos un patērē ļoti maz enerģijas. Radio ar MeshCore
sauc par *mezglu*. Savienots pārī ar lietotni tavā telefonā vai klēpjdatorā, vai ar paša
ekrānu un tastatūru, tas sūta tekstu cilvēkiem kilometriem tālu. Pa vidu nav ne torņa, ne maršrutētāja, ne pakalpojumu sniedzēja.

Programmatūra ir atvērtā koda, un to izstrādā repozitorijā [meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) ar MIT licenci.

## Kas MeshCore nav {#not}

Radio tev ir kaut kas jauns? Šīs ir lietas, ko cilvēki no MeshCore gaida visbiežāk, bet ko tas nedara.

- **Tas nav internets vai telefons.** MeshCore sūta īsas teksta ziņas,
  apmēram tikpat garas kā īsziņa tavā telefonā. Nav balss, foto, video
  vai tīmekļa vietņu, un parastu telefona numuru tu nevari sasniegt.
- **Tas nav ārkārtas dienests.** Neviens ārkārtas dienests nesola klausīties
  mesh tīklā. Mēs zinām, ka mesh tīkls var strādāt. Vai tas strādās ārkārtas
  situācijā, neviens nezina.
- **Tas nav acumirklīgs un nav visur.** Ziņa lec no radio uz radio. Tas var
  ilgt dažas sekundes, vai arī ziņa nepienāk nemaz. Vai tā nonāk galā, ir
  atkarīgs no retranslatoriem tev apkārt, no augstuma, ēkām un tavas antenas.
  Mazs radio telpās bieži nesasniedz nevienu. Retranslators uz jumta aizsniedz
  kilometrus.
- **Tas nav pakalpojums, ko kāds tev nodrošina.** Nav pakalpojumu sniedzēja,
  nav palīdzības dienesta un nav pārklājuma solījuma. Mesh tīkls pastāv tur,
  kur kopienas cilvēki ir uzstādījuši retranslatorus.
- **Ne viss tajā ir privāts.** Tiešās ziņas ir šifrētas. Toties Public un
  hashtag kanālus var lasīt jebkurš. Tava mezgla nosaukumu un kopīgoto
  atrašanās vietu redz visi, kas ir uztveršanas zonā.
  [Novērotāji](/network/) nodod publiskām kartēm to, ko dzird. Sadaļa
  [par šifrēšanu](#encryption) izskaidro, kas paliek privāts.
- **Tas nav neierobežots.** Visi vienā apgabalā izmanto vienu kopīgu radio
  kanālu. [868 MHz joslas](#band) noteikumi ierobežo, cik ilgi katrs radio
  drīkst sūtīt. Katra ziņa atņem ētera laiku visiem pārējiem. Tāpēc boti,
  bieži adverti un testa ziņas palēnina mesh tīklu visiem.
- **Tas nav Meshtastic.** Meshtastic ir cita sistēma, kas darbojas uz
  gandrīz tām pašām platēm. Abas sistēmas nevar sazināties savā starpā.

## Mesh tīkls vienā minūtē {#mesh}

Viena LoRa radioierīce pilsētā aizsniedz dažus kilometrus, bet no pakalna vai jumta daudz tālāk. Lai aizsniegtu vēl tālāk, radioierīces nodod ziņas cita citai: to sauc par *mesh* tīklu. MeshCore tīklā ziņas tālāk nodod radioierīces, ko sauc par *retranslatoriem*. Retranslators sadzirdēto ziņu raida vēlreiz, tāpēc tā var šķērsot veselu reģionu.

Mesh tīkls nepieder nevienam. Katrs mezgls un katrs retranslators pieder kādam kopienas dalībniekam. Mesh tīkls sniedzas tik tālu, cik tālu sniedzas viņu retranslatori.

## Mezglu veidi {#roles}

Mezgla veidu izvēlies, kad instalē tajā MeshCore. Tavs pirmais mezgls ir companion. Bez 3 tālāk minētajiem ir arī sensora mezgls, kas mēra dažādas lietas: skati, [kam cilvēki to izmanto](#uses).

**Companion.** Tava personīgā radioierīce. Tu to savieno ar MeshCore lietotni telefonā vai klēpjdatorā pa Bluetooth vai USB. Dažām ierīcēm ir savs ekrāns un tastatūra. Lietotnē tu lasi un raksti. Companion mezgls glabā tavus kontaktus un kanālus, kā arī ziņas, kas pienāca, kamēr lietotne nebija savienota. Companion mezgls citu ziņas tālāk nenodod.

**Retranslators.** Augstu novietota radioierīce, kas tālāk nodod visu ziņas. Lielākā daļa retranslatoru darbojas ar saules enerģiju. Savs retranslators tev vajadzīgs tikai tur, kur mesh tīkls vēl nesniedzas. Tam nav savas lietotnes. Tu to iestati pa USB vai piesakies ar paroli un pārvaldi to pa radio. Kā to izdarīt, rāda [retranslatoru ceļvedis](/repeater-guide/).

**Istabas serveris (room server).** Neliels ziņojumu dēlis mesh tīklā. Kad piesakies, tu saņem ierakstus, ko palaidi garām, kamēr biji ārpus darbības rādiusa, ne vairāk kā pēdējos 32. Serveris tos glabā tikai atmiņā, tāpēc restartēšana vai elektrības pārrāvums tos izdzēš. Vietējā grupa istabas serveri izmanto paziņojumiem.

## Kā ziņa atrod ceļu {#routing}

Katram mezglam ir slepenā atslēga un publiskā atslēga. Publiskā atslēga ir mezgla identitāte. Mezgls par sevi paziņo ar *advert*: tā ir parakstīta pakete ar mezgla nosaukumu un, ja vēlies, atrašanās vietu. Kāds parādās tavos kontaktos, kad tevi sasniedz viņa advert vai kad tu noskenē viņa QR kodu. Lietotnē ir poga, ar kuru vari nosūtīt savu advert.

Tava pirmā ziņa kontaktam aiziet kā *flood*. Katrs retranslators, kas to
sadzird, pārsūta to vienu reizi un pa ceļam pievieno savu īso ID. Atbilde
atnes šo ID sarakstu atpakaļ. Turpmāk tavas ziņas šim kontaktam
iet pa saglabāto ceļu, un sūta tikai tie retranslatori, kas ir šajā ceļā. Kad ceļš
pārtrūkst, lietotne atkal sūta flood. Katram virzienam ir savs ceļš, tāpēc
tavas ziņas un atbildes var iet caur dažādiem retranslatoriem.

Saņēmējs apstiprina katru tiešo ziņu, un tava lietotne tad atzīmē to kā piegādātu. Dažreiz atpakaļceļā pazūd tikai apstiprinājums. Otrs cilvēks tavu ziņu jau ir izlasījis, kamēr tava lietotne vēl gaida.

Ziņām kanālā nav vienas adreses, tāpēc tās vienmēr izplatās kā flood. Tās neviens
neapstiprina: tu neredzi, kas ziņu saņēma, un mezgls ārpus uztveršanas zonas
to vairs nekad nesaņem. Ierakstus vēlākam saglabā tikai [room server](#roles).

Retranslatori atceras, ko nesen pārsūtīja, un atmet kopijas, kas atkal pienāk pa citu ceļu. Ziņa var iziet cauri līdz 64 retranslatoriem vai līdz 32, ja priekšiestatījums izmanto 2 baitu ID.

## Cik tālu ziņa aiziet {#reach}

Novērotāji ir mezgli, kas ziņo [meshcore-analyzer.eu](https://meshcore-analyzer.eu/), ko tie dzird. To ziņojumi rāda, cik tālu ziņas aiziet praksē. Šie skaitļi ir no 2026. gada 25. decembra.

Novērotāji 24 stundās dzirdēja aptuveni 590 000 dažādu pakešu no 38 valstīm. Kanālā Public vien cilvēki iepriekšējā nedēļā rakstīja 7500 līdz 9500 ziņu dienā.

Lielākā daļa savienojumu ir īsi. Vairāk nekā puse savienojumu starp 2 mezgliem ir īsāki par 20 km, un 9 no 10 ir īsāki par 100 km. Garākais savienojums no Nīderlandes, kas darbojas abos virzienos, sniedzas 149 km līdz Vācijai.

Lielākā daļa pakešu pienāk pēc dažiem lēcieniem. Lēciens ir viens solis no viena retranslatora līdz nākamajam. Puse no visiem advert ir dzirdami 4 lēcienu robežās, un 9 no 10 ir dzirdami 8 lēcienu robežās.

Tātad tu sasniedz savu pilsētu un savu reģionu, dažreiz arī kaimiņvalsti. Ar Eiropas otru galu tu netērzē, un tā ir ar nolūku: [reģioni](/guides/settings/) notur ziņas lokāli, un tā ētera laiks paliek tuvumā esošajiem cilvēkiem.

## Šifrēšana un privātums {#encryption}

Tavas tiešās ziņas ir šifrētas no gala līdz galam: tās var izlasīt tikai tu un otrs cilvēks. Par to, kam pakete paredzēta, retranslators redz tikai 1 baita norādi.

Kanāli ir šifrēti ar kopīgu atslēgu, tāpēc lasīt tos var tie, kam šī atslēga ir:

- **Public** ir iestatīts katrā companion mezglā. Tā atslēga ir publicēta, tāpēc to var lasīt jebkurš.
- **Tēmturu kanāli**, piemēram, `#utrecht`, atslēgu iegūst no sava nosaukuma. Pievienoties var jebkurš, kas zina nosaukumu, tāpēc arī tos uzskati par publiskiem.
- **Privātie kanāli** izmanto nejaušu atslēgu, ko kopīgo tu, piemēram, kā QR kodu.

Sūtītāja vārds kanāla ziņā ir parasts teksts. Neviens to nepārbauda, tāpēc
jebkurš, kam ir atslēga, var rakstīt ar jebkādu vārdu. Tiešo ziņu sūtītājs
paraksta ar savu atslēgu, tāpēc tur tu zini, kas to rakstīja.

Adverti ir parakstīti, bet nav šifrēti. Tava mezgla nosaukumu un atrašanās vietu, ja to kopīgo, redz visi, kas ir darbības rādiusā. Izvēlies nosaukumu, kas neatklāj vairāk, nekā vēlies.

## 868 MHz josla Eiropā {#band}

Eiropā MeshCore izmanto nelielu daļu no 868 MHz joslas, ko ikviens drīkst lietot bez licences. *Priekšiestatījums* ir gatavs radio vērtību komplekts. Eiropas priekšiestatījums, EU/UK (Narrow), izmanto 869.618 MHz ar 62.5 kHz kanālu. Tas atrodas apakšjoslā 869.40-869.65 MHz, kurā atļauts līdz 500 mW e.r.p. Ierīce tur drīkst raidīt ne vairāk kā 10% laika. [Retranslatoru ceļveža juridiskajā sadaļā](/repeater-guide/#legal) ir sīkāka informācija un ierobežojumi pa valstīm.

Visi vienā apvidū izmanto vienu un to pašu iestatījumu komplektu, citādi viņu radioierīces cita citu nedzird. Dažas valstis un reģioni izmanto citu variantu: kuru tieši, zina tava [vietējā grupa](/community/).

## Kam cilvēki to izmanto {#uses}

- Saziņai pārgājienos, jūrā un festivālos, kur mobilais tīkls ir pārslogots
  vai tā nav vispār. Tas strādā arī
  [bez retranslatora](/guides/without-a-repeater/).
- Rezerves kanāls ģimenei vai kaimiņiem, kad pazūd elektrība vai mobilie
  tīkli. 2025. gada 28. aprīlī Spānijā un Portugālē pazuda elektrība, dažviet
  līdz 20 stundām. Sadaļa [Kad elektrības nav vairākas dienas](/guides/power-cut/)
  rāda, kas jāsagatavo, pirms tas notiek.
- Rezerve vietējām iestādēm, kad to ierastie tīkli nedarbojas. Amsterdamā
  [Waag un pilsēta](https://waag.org/en/project/nodenet/)
  to testēja no 2025. gada decembra līdz 2026. gada maijam ar 30 MeshCore
  mezgliem, ko iedzīvotāji turēja mājās.
  Drentē [drošības reģions un 2 uzņēmumi](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/)
  testam uzstādīja retranslatoru uz Hoogersmilde TV torņa.
- Vietēja tērzēšana ar radioierīcēm, kas cilvēkiem pieder pašiem.
- Saziņa meklēšanas un glābšanas komandai tur, kur nav mobilā tīkla.
  MeshCore SAR, kopienas lietotne sadaļā [Projekti](/projects/), pievieno
  kartes un kopīgotas atrašanās vietas.
- Attālas vietas pārbaude no mājām. Retranslatori un sensoru mezgli ziņo
  par sava akumulatora spriegumu un citiem rādījumiem, kad tu tos pieprasi.
- Sensora uzraudzība. Sensora mezglā darbojas MeshCore programmaparatūra
  mērījumu veikšanai. Tas glabā sava akumulatora sprieguma vēsturi. Piesakies kā
  administrators, un tas tevi brīdinās, kad akumulators ir gandrīz tukšs.
  Brīdinājumus par citiem rādījumiem tu pievieno ar savu kodu.
- Attālas ierīces, piemēram, sūkņa, ieslēgšana vai izslēgšana. To tu pievieno
  sensora programmaparatūrā ar savu kodu.
- Eksperimenti ar radio, antenām, saules enerģiju un atvērtā koda programmatūru.

Dažas iestādes veido vai testē rezerves sakarus uz MeshCore bāzes. Šos piemērus mēs pārbaudījām 2026. gada novembrī.

- Ciklons Gabrielle pārrāva visus sakarus Tairāwhiti reģionā Jaunzēlandē. 2025. gada
  septembrī reģiona ārkārtas situāciju pārvaldība nosauca MeshCore
  [par vienu no vismaz 6 rezerves saziņas veidiem](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Pārvaldība arī būvēja saules enerģijas retranslatorus kā tīkla mugurkaulu.
- Vācijas apriņķis Bad Kissingen
  [būvē uz MeshCore balstītu teksta ziņu tīklu](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  iestādēm, glābšanas dienestiem un kritiski svarīgiem objektiem. Pirmie
  pieslēdzas ugunsdzēsēju depo.
- Hilversumas pašvaldības dome Nīderlandē
  [ar 34 balsīm pret 1 atbalstīja izmēģinājumu](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  ar retranslatoru rātsnama tornī. Pašvaldība
  [to izvērtēs 2027. gada rudenī](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 Nīderlandes drošības reģioni, kas organizē reaģēšanu krīzes situācijās,
  eksperimentē ar MeshCore:
  [Dienvidlimburga](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  un [Drente](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drente uzskata, ka vēl ir par agru teikt, kā vai kad tā to varētu izmantot.
- Dalfsenā, arī Nīderlandē, brīvprātīgie
  [kopā ar pašvaldībām īsteno izmēģinājumu](https://noodnetoverijssel.nl/).
  Vispirms viņi izmanto balss radio, un MeshCore ir otrais slānis teksta ziņām.

Vai mesh tīkls tavā apkārtnē darbosies ārkārtas situācijā, neviens nezina.
