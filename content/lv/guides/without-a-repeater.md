---
title: Ziņojies kā grupa bez retranslatora
lead: Pārgājienā, uz laivas vai festivāla laukā tevi var nesasniegt neviens retranslators. Tavi mezgli tik un tā dzird cits citu tiešā sasniedzamībā, un paša atvests retranslators ļauj tev tikt tālāk.
description: 'Izmanto MeshCore grupā tur, kur tevi nesasniedz neviens retranslators: sūti ziņas tiešā sasniedzamībā, atved savu retranslatoru vai izmanto Repeat Mode uz 869.495 MHz. Pārbaudīts ar programmaparatūru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-13'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Šī lapa atbilst MeshCore programmaparatūrai 1.19.0.

## Tiešā sasniedzamībā {#direct}

Companion ir mezgli, no kuriem tu sūti ziņas. Tiešā sasniedzamībā tie dzird
cits citu bez retranslatora. Neko papildus tev nevajag.

- Iestati visiem vienu un to pašu priekšiestatījumu.
- Tiešajām ziņām abiem mezgliem jābūt vienam otra kontaktos. Nosūti advert;
  sasniedzamībā pietiek ar advert bez lēcieniem.
- Visai grupai izmanto privātu kanālu ar kopīgu atslēgu vai hashtag kanālu.

Sienas, kalni un cilvēku ķermeņi samazina sasniedzamību.

## Paņem līdzi retranslatoru {#repeater}

Retranslators ir mezgls, kas pārsūta ziņas tālāk. Paša paņemts retranslators
ir labākais veids, kā sasniegt tālāk. Ar [flasher](/firmware/flasher/)
ieraksti platē retranslatora programmaparatūru. Pēc tam iestati tajā savu
priekšiestatījumu, nosaukumu un jaunu administratora paroli. Soļi ir
[retranslatora ceļvedī](/repeater-guide/#config).

Novieto to pēc iespējas augstāk: uz telts staba, masta vai kalna. Barošanu
nodrošina ārējais akumulators vai baterija.

Taviem mezgliem paliek parastie iestatījumi. Tiklīdz kāds mesh tīkla
retranslators ir tuvumā, tu atkal esi mesh tīklā.

- **Reģions.** Jauns retranslators pārsūta ziņas bez reģiona. Vai kādam
  lietotne sūta ziņas ar reģionu, kā noklusējuma reģionu vai kanālā? Pievieno
  šo reģionu retranslatoram vai noņem to lietotnē.
- **Ētera laiks.** Ievadi `set dutycycle 10`. Retranslators sāk ar 50%, bet
  Eiropas ierobežojums šajā joslā ir 10%.

Retranslators, kas pārvietojas, sabojā maršrutus, ko tavi mezgli apguvuši.
Atiestati lietotnē ceļu līdz kontaktam vai izmanto kanālu.

[Room server](/guides/room-server/) glabā pēdējos 32 ierakstus tiem, kas bija
ārpus sasniedzamības. Pēc noklusējuma tas ziņas nepārsūta.

## Repeat Mode {#repeat-mode}

Ja Repeat Mode ir ieslēgts, arī companion pārsūta ziņas tālāk. Tas ir pieejams
kopš programmaparatūras 1.13 un darbojas tikai uz 3 frekvencēm: 433.000,
869.495 un 918.000 MHz. Eiropā der tikai 869.495 MHz. 433.000 ir tieši
zem bezlicences joslas, bet 918 lielā daļā Eiropas ir ļoti stingrs ierobežojums.

Tā ierobežojumu dēļ izmanto to tikai kā pēdējo iespēju:

- **Tu pamet mesh tīklu.** Neviens Eiropas priekšiestatījums neizmanto
  869.495 MHz. Visi grupā pārslēdzas uz tām pašām 4 radio vērtībām un pēc tam
  atpakaļ.
- **Izmanto 62.5 vai 125 kHz joslas platumu.** 250 kHz pārsniedz joslas
  robežu, un josla ir no 869.4 līdz 869.65 MHz.
- **Vismaz vienā mezglā ir ieslēgts Repeat Mode.**
- **Turi grupu mazu.** Programmaparatūra neierobežo, cik tālu ziņu pārsūta.
- **Sūti maz.** Likumā noteiktais ierobežojums ir 10% laika, bet companion tevi
  neaptur līdz 50%.

## Pārbaudi mājās {#test}

Iestati visu pirms došanās ceļā. Aizej no pārējiem un skaties, kur ziņas vairs
nepienāk. Uzlādē katru mezglu un paņem līdzi rezerves bateriju.

## Ārkārtas situācijas {#emergencies}

Nepaļaujies uz MeshCore, ja jāizsauc palīdzība: sasniedzamībā var nebūt
neviena, un nevienam nav pienākuma klausīties. Kalnos ņem līdzi personīgo
avārijas bāku (PLB). Jūrā ņem līdzi PLB un VHF radio.
