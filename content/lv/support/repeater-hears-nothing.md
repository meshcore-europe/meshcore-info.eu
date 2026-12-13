---
title: Tavs retranslators neko nedzird
lead: Tavs retranslators darbojas, bet tā sarakstā neparādās neviens tuvumā esošs mezgls. Pārbaudi priekšiestatījumu, uztveršanas pastiprinājumu, antenu, trokšņu līmeni un traucējumus, tieši šādā secībā.
description: MeshCore retranslators neko nedzird? Pārbaudi tā radio priekšiestatījumu, pastiprināto uztveršanu, antenu, trokšņu līmeni un traucējumus tuvu tā frekvencei. Katram solim ir sava komanda. Pārbaudīts ar programmaparatūru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-13'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Šī lapa atbilst MeshCore programmaparatūrai 1.19.0. Komandas ievadi
[sērijas konsolē](/firmware/console/) caur USB vai attālināti pieslēdzoties no sava
companion. Lapā [CLI komandas](/guides/cli/) ir paskaidrota katra no tām.

## 1. Pārbaudi, ko tas dzird {#check}

`neighbors` parāda retranslatorus, ko tas dzirdējis tieši, pēc to pēdējiem 8 advert.
`stats-radio` darbojas tikai caur USB. Tā parāda trokšņu līmeni, pēdējā signāla stiprumu
un uztveršanas kļūdas.

## 2. Priekšiestatījums atbilst tavam apgabalam {#preset}

```
get radio
```

Visām 4 vērtībām jāsakrīt ar priekšiestatījumu sadaļā [iestatījumi tavam apgabalam](/guides/settings/).
Tās ir frekvence, joslas platums, izkliedes faktors un kodēšanas ātrums. Ja kaut
viena atšķiras, retranslators neko nedzird.

## 3. Paaugstinātais uztveres pastiprinājums ir ieslēgts {#rxgain}

```
get radio.rxgain
```

Atbildei jābūt `on`. Ja retranslatoru atjaunināji uz 1.14.1 vai jaunāku, neizdzēšot
flash atmiņu, tur var būt `off`. Ieslēdz to ar `set radio.rxgain on`.

## 4. Antena {#antenna}

Pārbaudi, vai antena ir cieši pieskrūvēta un paredzēta 868 MHz. Pārbaudi arī, vai tās kabelis
nav saspiests vai slapjš. [Antenu ceļvedī](/guides/antenna/) aprakstīti savienotāji un
zudumi kabelī.

## 5. Nolasi trokšņu līmeni {#noise}

`stats-radio` parāda trokšņu līmeni dBm: radio troksni, ko tavs retranslators
dzird, kad neviens neraida. Jo zemāks, jo klusāks. 2026. gada 2. decembrī puse no
1543 novērotājiem vietnē [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
rādīja -109 dBm vai zemāk. Klusākā ceturtdaļa rādīja -115 vai zemāk, trokšņainākā
desmitdaļa -91 vai augstāk.

- **-110 vai zemāk:** klusa vieta. Ja retranslators tik un tā neko nedzird,
  cēlonis meklējams 2. līdz 4. solī.
- **Virs -100:** tavs retranslators ir pa pusei kurls. Katrs dB virs -110 nozīmē, ka
  mezglam vajag par vienu dB stiprāku signālu, lai to sasniegtu. Tāpēc tavs retranslators nedzird vājos
  mezglus, ko dzird kluss retranslators. Meklē spēcīgu raidītāju antenas tuvumā,
  piemēram, mobilo sakaru torni uz tā paša jumta. Tad izmēģini 6. soli,
  un, ja tas nelīdz, filtru.

**Izvēlies filtru.** Filtrs starp radio un antenu laiž cauri tavu
joslu un bloķē pārējo. Mezglam ar mazu jaudu pietiek ar nelielu SAW filtru.
Uz masta ar mobilo sakaru antenām vai jaudai virs SAW filtra nominālās jaudas
izmanto rezonatora filtru: tam ir mazāki zudumi, un tas iztur vairākus vatus.
[Antenu ceļvedī](/guides/antenna/#filters) abi ir salīdzināti, un tur ir norādīts,
ko pārbaudīt datu lapā.

Ja tavs retranslators ir arī novērotājs, tā lapā vietnē MeshCore Analyzer redzams
grafiks ar tā trokšņu līmeni katrā stundā. Ja līmenis lec noteiktās stundās, tas norāda
uz raidītāju, kas tajās stundās ir ieslēgts.

## 6. Traucējumi padara radio kurlu {#agc}

Spēcīgs raidītājs tuvu tava retranslatora frekvencei var padarīt tā radio kurlu pret
vājiem signāliem. Palīdz, ja ik pēc dažām sekundēm atiestati radio pastiprinājuma vadību:

```
set agc.reset.interval 4
```

Vērtība ir sekundēs, noapaļota uz leju līdz 4 daudzkārtnim. `0` to izslēdz,
un tā ir noklusējuma vērtība.

**Joprojām neizdodas?** Jautā savai [vietējai grupai](/community/) vai apskati citas
[problēmas](/support/).
