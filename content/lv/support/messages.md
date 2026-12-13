---
title: Ziņas nepienāk
lead: Tu nosūti ziņu, bet otra puse to nekad nesaņem. Noskaidro, vai tā ir tiešā ziņa vai kanāla ziņa, un tad pārbaudi šim veidam raksturīgos cēloņus.
description: MeshCore ziņas nepienāk? Pārbaudi kontaktus abās pusēs, reģionus retranslatoros, kanāla nosaukumu un atslēgu un sava mezgla sasniedzamību. Pārbaudīts ar programmaparatūru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-13'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Šī lapa atbilst MeshCore programmaparatūrai 1.19.0. Vispirms pārbaudi, vai tavs
mezgls vispār redz citus mezglus. Ja neredz, sāc ar lapu
[nav mezglu vai kontaktu](/support/no-nodes/).

## Tiešā ziņa nepienāk {#direct}

**Abiem jābūt vienam otra kontaktos.** Mezgls izmet ziņu no nepazīstama sūtītāja
un sūtītājam par to nepaziņo. Nosūti flood advert un palūdz otru cilvēku
izdarīt to pašu. Tad abi parādīsieties viens otra sarakstā.

**Vecie kontakti strādā, jaunie nekad.** Pirmā ziņa tiek sūtīta ar flood. Ja
tai ir reģions, retranslators to pārsūta tālāk tikai tad, ja tam ir šis
reģions. Ziņu bez reģiona retranslators pārsūta, ja vien tas tādas nebloķē.
Nākamās ziņas iet pa apgūtu maršrutu, un to neaptur neviena reģiona pārbaude.
Pajautā savai [vietējai grupai](/community/), kādi reģioni ir tavas apkārtnes
retranslatoriem, un pārbaudi [iestatījumus savam apgabalam](/guides/settings/#traffic).

**Ziņa pienāk, bet apstiprinājums ne.** Otrs cilvēks tavu ziņu izlasīja, bet
tava lietotne joprojām gaida. Atpakaļceļš var būt vājāks nekā ceļš turp. Uz
pirmo ziņu saņēmēja lietotne sūta apstiprinājumu ar flood savā reģionā. Ja
tavs un kontakta reģioni atšķiras un nevienam retranslatoram nav abu, apstiprinājums līdz
tev nenonāk. Vienojies ar savu kontaktu par vienu reģionu vai pajautā savai
[vietējai grupai](/community/), kuru izmantot.

**Agrāk strādāja, tagad vairs ne.** Ziņa zināmam kontaktam iet pa apgūto
maršrutu. Ja kāds retranslators šajā maršrutā vairs nav pieejams, ziņa pa ceļam pazūd.
Lietotnē atiestati ceļu līdz šim kontaktam. Tad nākamā ziņa tiks sūtīta ar
flood un atradīs jaunu maršrutu.

## Kanāla ziņa nepienāk {#channel}

**Abiem jābūt vienam un tam pašam kanālam.** Kanāls ir nosaukums un atslēga.
Hashtag kanālam, piemēram, `#nl`, atslēgu nosaka nosaukums, tāpēc vienāds
nosaukums dod vienu un to pašu kanālu. Pārbaudi rakstību kopā ar `#`. Privātam
kanālam abiem vajag vienu un to pašu atslēgu. Lapā
[Atrodi kanālus](/guides/channels/) redzami tavā valstī dzirdētie kanāli kopā ar
to atslēgām.

**Tavas apkārtnes retranslatoriem ir kanāla reģions.** Kanāla ziņa vienmēr tiek
sūtīta ar flood. Ja tai ir reģions, retranslators bez šī reģiona to tālāk
nepārsūta, tāpat kā pirmo tiešo ziņu iepriekš. Ziņu bez reģiona retranslators
pārsūta, ja vien tas tādas nebloķē.

## Tava ziņa netiek ārā {#reach}

Tu lasi, ko raksta citi, bet tev neviens neatbild. Tātad tavs priekšiestatījums
ir pareizs: ar nepareizu tu nedzirdētu vispār neko.

**Pārbaudi, vai kāds retranslators tevi dzirdēja.** Lietotne var saskaitīt,
cik reižu tavs mezgls dzirdēja retranslatoru pārsūtām tavu ziņu. Ja tas notika,
tavu ziņu ir saņēmis retranslators tavā tuvumā. Par saņēmēju tas neko nepasaka.
Uz tiešo ziņu saņēmējs atsūta apstiprinājumu, uz kanāla ziņu nekad.

**Retranslators sasniedz tevi, bet tu to ne.** Augstu novietots retranslators
ar labu antenu sasniedz mazu mezglu. Taču šī mezgla signāls ir par vāju, lai to
tur sadzirdētu pāri troksnim. Retranslators tavā kontaktu sarakstā ne vienmēr
ir sasniedzams: retranslatori pārsūta advert tālāk, pēc noklusējuma līdz 8
lēcieniem. [Kartēs](/map/) redzams, kur atrodas retranslatori. Iznes mezglu
ārā vai pie augsta loga un pārbaudi, vai antena ir pieskrūvēta. Būvētāji ziņo
par antenām, ko pārdod kā 868 MHz, lai gan tās paredzētas 915 MHz. Skaties
[antenu ceļvedi](/guides/antenna/).
[Izseko maršrutu](/support/reach-repeater/#ping), lai redzētu, kurš lēciens ir
vājš.

**Tavām ziņām nav reģiona.** Jaunam companion reģions nav iestatīts. Daudzos
apgabalos retranslatori ziņu bez reģiona izmet uzreiz vai pēc noteikta lēcienu
skaita. Tavs mezgls saņemto pēc reģiona nefiltrē, tāpēc tu citu ziņas joprojām
lasi. Pajautā savai [vietējai grupai](/community/), kuru reģionu iestatīt.

**Tu iestatīji garākus ceļa hešus.** Retranslatori ar programmaparatūru 1.13 vai
vecāku izmet ziņas, kuru ceļa hešs ir 2 vai 3 baiti. Lietotnes
eksperimentālajos iestatījumos atgriez to uz 1 baitu un sūti vēlreiz.

**Lietotne Heltec V4 ierīcei rāda 10 dBm.** Tas ir pareizi, tāpēc nepalielini to:
plates pastiprinātājs to pārvērš aptuveni 22 dBm.

**Joprojām neizdodas?** Pajautā savai [vietējai grupai](/community/) vai
apskati citas [problēmas](/support/).
