---
title: Tava mezgla nav kartē
lead: Tavs mezgls darbojas, bet karte to nerāda. Katra karte uzzina par mezgliem savā veidā. Tāpēc vispirms noskaidro, kuru karti tu skaties.
description: MeshCore mezgla nav kartē? MeshCore kartē mezglu tev jāpievieno pašam, MeshCore Analyzer vajag, lai novērotājs dzird tā advert, un abām vajag atrašanās vietu. Pārbaudīts ar programmaparatūru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-13'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Šī lapa atbilst MeshCore programmaparatūrai 1.19.0. [Karšu lapā](/map/) atradīsi
kartes Eiropai un katrai valstij.

## MeshCore karte {#meshcore-map}

[MeshCore karte](https://map.meshcore.io) rāda tikai tos mezglus, kurus pievienojuši
to īpašnieki. Pats no sevis tur nekas neparādās.

- **Tavs companion:** lietotnē atver izvēlni augšējā labajā stūrī, tad
  `Internet Map` un izvēlies `Add me to the Map`.
- **Tavs retranslators vai room server:** kontaktu sarakstā atver izvēlni blakus
  tam, tad `Share` un izvēlies `Upload to Internet Map`.

Lai tos no kartes izņemtu, izmanto to pašu companion.

## MeshCore Analyzer un citas tiešsaistes kartes {#live}

Tiešsaistes karte parāda mezglu, kad novērotājs ir dzirdējis tā advert. Novērotājs
ir retranslators, kas pa MQTT ziņo, ko tas dzird.

- **Nosūti advert.** Pēc noklusējuma retranslators sūta flood advert tikai reizi
  47 stundās. Kad esi to uzstādījis, vienreiz nosūti `advert` no attālinātas
  pieteikšanās vai pa USB, lai karte par to uzzinātu uzreiz.
- **Novērotājam tas jādzird.** Ja tuvumā nav neviena novērotāja, tavi advert
  karti nekad nesasniedz. Lapā [Tīkls](/network/) redzams, kur ir novērotāji.
  Lapā [MQTT tavā novērotājā](/guides/mqtt/) uzzināsi, kā savu retranslatoru
  padarīt par novērotāju.

## Katrai kartei vajag atrašanās vietu {#location}

Mezglam bez atrašanās vietas nav vietas nevienā kartē. Companion ierīcē to iestati
lietotnē. Retranslatorā vai room server to iestati šādi:

```
set lat 52.0907
set lon 5.1214
```

Norādi retranslatora vietas ģeogrāfisko platumu un garumu, nevis savas mājas.

**Joprojām neizdodas?** Pajautā savai [vietējai grupai](/community/) vai apskati
citas [problēmas](/support/).
