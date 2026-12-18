---
title: Kad elektrības nav vairākas dienas
lead: MeshCore nevajag ne internetu, ne elektrotīklu, taču tikai tad, ja to sagatavo pirms elektrības pazušanas. Ko nokārtot jau tagad un kā lietot mesh tīklu, kamēr elektrības nav.
description: 'Sagatavo MeshCore ilgam elektrības pārtraukumam: uzlādē un pārbaudi savu companion, uzzini vietējās grupas kanālu, uzturi retranslatoru darbā ar akumulatoru vai sauli un sūti mazāk, kamēr elektrības nav.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Companion un retranslators ar akumulatoru turpina pārsūtīt ziņas, kad
elektrības un interneta vairs nav. Tas darbojas tikai tad, ja tu visu
sagatavo iepriekš. Elektrības pārtraukuma laikā tu nevari lejupielādēt
lietotni, sameklēt kanālu vai nopirkt plati. Šī lapa atbilst MeshCore
programmaparatūrai 1.19.0.

{{< callout type="warning" >}}
MeshCore nav ārkārtas dienests. Briesmās zvani 112. Neviens nezina, vai
mesh tīkls tavā apkārtnē krīzē nogādās ziņu: tas ir atkarīgs no
retranslatoriem tev apkārt, to akumulatoriem un datplūsmas.
{{< /callout >}}

## Pirms elektrība pazūd {#before}

- **Sagatavo savu companion jau tagad.** Companion ir mezgls, no kura tu
  sūti ziņas, un tas ir savienots pārī ar tavu tālruni. MeshCore lietotne ar
  to sazinās caur Bluetooth, bez interneta. Ieraksti tajā
  programmaparatūru, savieno to pārī un jau šodien iestati sava apgabala
  [priekšiestatījumu](/guides/settings/).
- **Saglabā kontaktus un kanālus.** Pievieno kā kontaktus cilvēkus, ar
  kuriem gribi sazināties, un pievienojies vietējiem kanāliem. Elektrības
  pārtraukuma laikā nebūs vietnes, kur tos sameklēt.
- **Vienojies ar mājiniekiem par kanālu.** Izvēlies vienu kanālu un
  laiku, kad to pārbaudīt, piemēram, katru pilnu stundu. Pieraksti to uz
  papīra.
- **Iepazīsti vietējo grupu.** Tava [vietējā grupa](/community/) zina,
  kuriem retranslatoriem ir akumulatori, un tai var būt kanāls tieši šim
  nolūkam. Pajautā jau tagad.
- **Uzlādē un uzturi uzlādētu.** Turi ārējo akumulatoru tālrunim un
  companion, un uzlādē abus katru mēnesi. Pārbaudi, cik ilgi tavs companion
  darbojas ar vienu uzlādi.
- **Pārbaudi to.** Reizi mēnesī nosūti ziņu kādam, kurš dzīvo dažas ielas
  tālāk. Tā tu zināsi, ka viss darbojas, pirms tas tev būs vajadzīgs.

## Tavs retranslators {#repeater}

Retranslators pārsūta ziņas tālāk visiem. Ja tas darbojas no elektrotīkla,
tas apstājas, tiklīdz pazūd elektrība. Lai tas turpinātu darboties:

- **Pievieno akumulatoru.** Rēķinies ar vismaz 5 līdz 7 dienām bez saules.
  [Retranslatoru ceļvedī](/repeater-guide/#power) aprakstīts, kā izmērīt
  slodzi un izvēlēties akumulatora un paneļa izmēru.
- **Ieslēdz enerģijas taupīšanu.** Ar `powersaving on` retranslators starp
  paketēm pāriet miega režīmā.
- **Parūpējies, lai pulkstenis nepazustu.** Retranslators bez pulksteņa
  moduļa katrā elektrības pārtraukumā zaudē laiku. Ar `clock sync` no
  tālruņa tu to iestati no jauna.

## Kamēr elektrības nav {#during}

- **Sūti mazāk.** Katrs retranslators, kas dzird tavu ziņu, to nosūta vēlreiz,
  un visi dala vienu ētera laiku. Raksti īsas ziņas un neatkārto ziņu, uz kuru
  vēl nav atbildēts.
- **Paliec savā reģionā.** Sūti uz mazāko
  [reģionu](/guides/settings/#traffic), kas sasniedz cilvēkus, kuriem raksti.
- **Taupi akumulatorus.** Samazini tālruņa ekrāna spilgtumu un pārbaudi
  mesh tīklu norunātajos laikos, nevis visu dienu.
- **Rēķinies ar pārrāvumiem.** [Pārklājuma kartēm](/map/) un analizatoriem
  vajag internetu, tāpēc tie pārstāj darboties. Retranslators, kuram izlādējas
  akumulators, izkrīt no mesh tīkla, un ziņas tad var iet pa citu ceļu vai
  nepienākt vispār.

## Kas vēl tev vajadzīgs {#else}

MeshCore pārraida īsas teksta ziņas. Tas neaizstāj radio ziņu klausīšanai
vai tālruņa līniju uz ārkārtas dienestiem. Ko vēl turēt mājās, norāda tavas
valsts iestādes, piemēram,
[Denk vooruit](https://www.denkvooruit.nl) Nīderlandē un
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
Vācijā.

Eiropas Komisijas 2026. gada novembra
[vadlīnijās par iedzīvotāju gatavību](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
ieteikts, lai mājsaimniecības plānā būtu norādīts, kā sazināties ar ģimeni
un draugiem, kad mobilie tīkli nedarbojas. Mesh tīkls var būt viens no
veidiem, kad būsi to pārbaudījis no mājām. Vadlīnijās nav minēts neviens
mesh radio.
