---
title: Ieteicamie iestatījumi
layout: settings
lead: Radio priekšiestatījums, ko lieto tavā apgabalā, un iestatījumi, ko nomainījuši tavi kaimiņi. Izvēlies valsti, iestati priekšiestatījumu un nokopē komandas.
description: MeshCore radio priekšiestatījums katram apgabalam Eiropā, tā reģioni un retranslatora un companion iestatījumi, ko mainīja vietējās grupas, ar komandām.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Katrā zemāk minētajā apgabalā izmanto savu radio priekšiestatījumu vai maina dažus MeshCore
noklusējuma iestatījumus. Viss, kas nav minēts, paliek pēc noklusējuma, tāpēc tu maini tikai to, ko
mainīja tavā apgabalā. Retranslators pārsūta ziņas tālāk visiem. Companion ir
mezgls, no kura tu sūti ziņas. Tu to savieno pārī ar tālruni vai klēpjdatoru pa Bluetooth vai
USB, vai arī tam ir savs ekrāns.

[Retranslatoru ceļvedis](/repeater-guide/#config) rāda, kā piekļūt tava
retranslatora komandrindai. Šīs vietnes [seriālajā konsolē](/firmware/console/) tu
pats ievadi komandas. Zem katras sadaļas tu vari arī nosūtīt tās
iestatījumus pa USB un apskatīt [likumā noteiktos ierobežojumus](/repeater-guide/#legal)
868 MHz joslā.

**Tev ir tikai companion?** Tad no šīs lapas tev vajag 2 lietas: savas apkārtnes priekšiestatījumu un tās reģionu, ja tādu lieto. Pārējais ir cilvēkiem, kas uztur retranslatoru.

## Samazini datplūsmu {#traffic}

Šie iestatījumi attiecas uz katru apgabalu. Katrs retranslators pārraida tālāk katru flood
ziņu, ko tas uztver. Viena tava ziņa prasa vienu raidījumu un vēl pa vienam par
katru retranslatoru, kas to uztver. Ievērojot 10% darba ciklu, retranslators drīkst
raidīt 360 sekundes stundā. Īsas kanāla ziņas raidīšana aizņem aptuveni 0,5
sekundes ar EU/UK (Narrow) priekšiestatījumu un 0,23 sekundes ar SF7 priekšiestatījumu,
piemēram, Netherlands. Tātad retranslators stundā var pārraidīt aptuveni 650 vai 1500 šādu ziņu,
un šis skaits jādala visiem tā apkārtnē. Ziņa, kas aizceļo tālāk, nekā vajag, patērē daļu no tā.

**Sūti uz mazāko reģionu, kas sasniedz cilvēkus, kuriem raksti.**
Reģioni ietilpst cits citā: valsts, province, vietējā grupa. Katram ir savs kods,
piemēram, `nl`, `nl-ov` un `nl-ov-zwo`. Ziņa, kas adresēta `nl-ov-zwo`, paliek pie
šīs grupas retranslatoriem. Retranslators pārsūta tikai to reģionu ziņas, kas tam pašam
ir iestatīti: ja tam ir `nl`, tas vēl nenozīmē, ka tas pārsūta `nl-ov`. Iekļauj katru
retranslatoru visos reģionos, ko tas apkalpo, un tikai tajos. Tava
[vietējā grupa](/community/) zina, kuri tie ir.

**Pie robežas vienojies ar kaimiņiem par reģioniem.** Retranslators netālu no citas
valsts var iekļaut arī tās valsts reģionu, piemēram, `fr` Reinas vācu pusē.
Tad tas pārsūta šī reģiona ziņas pāri robežai. Vispirms vienojies par to ar
grupu robežas otrā pusē.

**Ierobežo, ko tavs retranslators pārsūta tālāk.** Ar šiem iestatījumiem datplūsma,
kurai nav jāceļo tālu, paliek tuvu mājām:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: paziņojumi (adverts), ar kuriem mezgls piesaka sevi tīklam,
  veic ne vairāk kā 3 lēcienus.
- `flood.max.unscoped 1`: ziņa bez reģiona iziet cauri ne vairāk kā vienam retranslatoram.

**Paskaties, cik maksā adverti.** Monreālas mesh tīklā vairāk nekā 1 no 6 paketēm
bija advert: 188 927 no 1 051 112 paketēm 30 dienās, saskaitīts 2026. gada 20. septembrī.
Šī tīkla operatori tagad iesaka
[mazāk advert paziņojumu un zemāku lēcienu limitu](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Šīs vērtības attiecas uz Monreālu. Ja tavā apgabalā šos iestatījumus ir mainījuši, tā
vērtības ir sarakstā zemāk.

## Ātrāks priekšiestatījums vai mazāk datplūsmas? {#faster}

Noslogotā mesh tīklā paketes saduras, un ziņas pazūd. Tad dažas grupas pāriet uz ātrāku priekšiestatījumu. Zemāks izkliedes faktors (SF) katru paketi nosūta īsākā laikā, taču nesniedzas tik tālu.

Nīderlandes kopiena to mērīja 2026. gada 6.–8. martā, izmantojot 138 mezglu pārus
no 24 operatoriem. Viņu
[SF testa atskaitē](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) secināts:

- Tajos pašos pāros 33,5% trasēšanu sasniedza otru galu ar SF8, 59,6% ar
  SF7 un 51,5% ar SF6.
- Pēc atskaites aprēķina SF7 uztver par 3 dB sliktāk nekā SF8.
- Trasēšanas visbiežāk neizdevās pārslodzes dēļ. Izkliedes faktors bija
  otrajā vietā.

Tajā mesh tīklā īsākās paketes kompensēja šos 3 dB. Nīderlande tagad
izmanto SF7, un [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) soli pa solim
parāda tās iestatījumus.

Portugāle 2025. gada oktobrī izvēlējās SF7 joslai 868 MHz. Tās
[pētījumā](https://www.meshcore.pt/en/docs/articles/estudo868) aprēķināts,
cik laika aizņem katra pakete.
[Turpinājums](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
rāda, kāpēc šaurs kanāls 869.618 MHz frekvencē nepārklājas ar LoRaWAN, tīklu,
ko izmanto daudzi sensori.

2026. gada 14. novembrī Hamburgas un Ķīles grupas testēja SF7, un MeshCore
Analyzer veica mērījumus. Novērotāji, kas pārgāja uz SF7, uztveršanā pavadīja mazāk laika.
To savienojumu īpatsvars, kas noturējās, palika parasto dienu svārstību robežās.
[Rezultāti](https://meshcore-analyzer.eu/#sf7-hamburg-results) ir vācu valodā.
Pēc tam HanseMesh retranslatoru operatori ar 16 balsīm pret 2 nobalsoja par SF7. Hamburga un tās
apkārtne to
[izmanto kopš 2026. gada 6. decembra](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Vispirms mēģini samazināt datplūsmu.** Iestatījumi sadaļā
[samazini datplūsmu](#traffic) nesamazina darbības attālumu. Uz jaunu priekšiestatījumu pārej
reizē ar visiem apgabala mezgliem: mezgls dzird tikai tos mezglus, kuriem ir tāds pats priekšiestatījums.
Vienojies par to ar savu [vietējo grupu](/community/).
